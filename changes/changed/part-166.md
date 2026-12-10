# Changed — Bundle Modifications Report (Part 166 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `166 / 168` (**442** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 165](part-165.md) · [Part 167 →](part-167.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/main.js` (2158 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1141. `bundles/bloxd.io/main.js` (Changed code · before: `L22120-L22121` → after: `L22132-L22133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22132-L22133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22132-L22133) · [Before (L22120-L22121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22120-L22121)

```diff
-               return eN ? null : "ipad" !== nN && "ipad_m" !== nN ? (0, VN.g)(NN) : null !== (tN = (0, FN.i)(NN)) && void 0 !== tN ? tN : 27
-             }(navigator.userAgent, (0, dN.b)(), (0, fN.q)()) : null
+               return Gs ? null : "ipad" !== ws && "ipad_m" !== ws ? (0, cs.g)(ss) : null !== (us = (0, os.f)(ss)) && void 0 !== us ? us : 27
+             }(navigator.userAgent, (0, Ps.c)(), (0, Zs.n)()) : null
```

#### 1142. `bundles/bloxd.io/main.js` (Changed code · before: `L22125-L22126` → after: `L22137-L22138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22137-L22138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22137-L22138) · [Before (L22125-L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22125-L22126)

```diff
-             const nN = KN.c.safari26_lite_v1;
-             return XN(nN, RN) || !ON.L.includes(NN) && XN(nN, RN, "iphone_lite_default") || !RN && ON.P.includes(NN)
+             const ws = Ks.b.safari26_lite_v1;
+             return Cs(ws, ls) || !ns.P.includes(ss) && Cs(ws, ls, "iphone_lite_default") || !ls && ns.R.includes(ss)
```

#### 1143. `bundles/bloxd.io/main.js` (Changed code · before: `L22130` → after: `L22142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22142) · [Before (L22130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22130)

```diff
-             return ON.T.includes(NN) && XN(KN.c.safari27_lite_v1, RN)
+             return ns.V.includes(ss) && Cs(Ks.b.safari27_lite_v1, ls)
```

#### 1144. `bundles/bloxd.io/main.js` (Changed code · before: `L22137-L22138` → after: `L22149-L22150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22149-L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22149-L22150) · [Before (L22137-L22138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22137-L22138)

```diff
-               const nN = oN.find((nN => Object.hasOwn(ON.$[nN].bucketWeights, NN)));
-               return KN.c[null !== nN && void 0 !== nN ? nN : "gpu_class_webgl_v1"]
+               const ws = Bs.find((ws => Object.hasOwn(ns.bb[ws].bucketWeights, ss)));
+               return Ks.b[null !== ws && void 0 !== ws ? ws : "gpu_class_webgl_v1"]
```

#### 1145. `bundles/bloxd.io/main.js` (Changed code · before: `L22141` → after: `L22153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22153) · [Before (L22141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22141)

```diff
-         }, , , , (NN, nN, eN) => {
+         }, , , (ss, ws, Gs) => {
```

#### 1146. `bundles/bloxd.io/main.js` (Changed code · before: `L22148-L22150` → after: `L22160-L22162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22160-L22162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22160-L22162) · [Before (L22148-L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22148-L22150)

```diff
-             VN = new RegExp(`^${ON}$`);
-           new RegExp(`^(?:(?:ios_app_)?${ON}|webview|(?:${tN.join("|")})(?:_${ON})?)$`);
-           var uN = eN(129),
+             cs = new RegExp(`^${ns}$`);
+           new RegExp(`^(?:(?:ios_app_)?${ns}|webview|(?:${us.join("|")})(?:_${ns})?)$`);
+           var Es = Gs(107),
```

#### 1147. `bundles/bloxd.io/main.js` (Changed code · before: `L22162` → after: `L22174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22174) · [Before (L22162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22162)

```diff
-               if (VN.test(NN)) return `ios_app_${NN}`;
+               if (cs.test(ss)) return `ios_app_${ss}`;
```

#### 1148. `bundles/bloxd.io/main.js` (Changed code · before: `L22170-L22171` → after: `L22182-L22183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22182-L22183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22182-L22183) · [Before (L22170-L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22170-L22171)

```diff
-               const tN = null !== (eN = null === nN || void 0 === nN ? void 0 : nN.split(".")[0]) && void 0 !== eN ? eN : "";
-               return VN.test(tN) ? `${NN}_${tN}` : NN
+               const us = null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.split(".")[0]) && void 0 !== Gs ? Gs : "";
+               return cs.test(us) ? `${ss}_${us}` : ss
```

#### 1149. `bundles/bloxd.io/main.js` (Changed code · before: `L22175` → after: `L22187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22187) · [Before (L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22175)

```diff
-             return VN.test(ON) ? ON : null
+             return cs.test(ns) ? ns : null
```

#### 1150. `bundles/bloxd.io/main.js` (Changed code · before: `L22184` → after: `L22196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22196) · [Before (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22184)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1151. `bundles/bloxd.io/main.js` (Changed code · before: `L22186-L22192` → after: `L22198-L22204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22198-L22204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22198-L22204) · [Before (L22186-L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22186-L22192)

```diff
-             C: () => wN,
-             F: () => sN,
-             c: () => HN,
-             g: () => LN,
-             h: () => BN,
-             i: () => ZN,
-             m: () => GN,
+             B: () => Is,
+             e: () => bs,
+             f: () => xs,
+             j: () => qs,
+             l: () => Fs,
+             n: () => Os,
+             o: () => zs,
```

#### 1152. `bundles/bloxd.io/main.js` (Changed code · before: `L22194` → after: `L22206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22206) · [Before (L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22194)

```diff
-             t: () => KN,
+             u: () => Ds,
```

#### 1153. `bundles/bloxd.io/main.js` (Changed code · before: `L22198-L22201` → after: `L22210-L22213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22210-L22213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22210-L22213) · [Before (L22198-L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22198-L22201)

```diff
-           var tN = eN(1069),
-             ON = eN(1089),
-             VN = eN(1091),
-             uN = eN(1131);
+           var us = Gs(995),
+             ns = Gs(1022),
+             cs = Gs(1025),
+             Es = Gs(1068);
```

#### 1154. `bundles/bloxd.io/main.js` (Changed code · before: `L22210` → after: `L22222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22222) · [Before (L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22210)

```diff
-             dN = ON.b,
+             Ps = ns.e,
```

#### 1155. `bundles/bloxd.io/main.js` (Changed code · before: `L22215` → after: `L22227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22227) · [Before (L22215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22215)

```diff
-             return "wasm" === nN || "js" === nN ? nN : null
+             return "wasm" === ws || "js" === ws ? ws : null
```

#### 1156. `bundles/bloxd.io/main.js` (Changed code · before: `L22247` → after: `L22259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22259) · [Before (L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22247)

```diff
-             return (0, uN.e)() ? Math.min(window.screen.width, window.screen.height) >= 600 ? "oldipad" : "oldios" : null
+             return (0, Es.g)() ? Math.min(window.screen.width, window.screen.height) >= 600 ? "oldipad" : "oldios" : null
```

#### 1157. `bundles/bloxd.io/main.js` (Changed code · before: `L22271-L22273` → after: `L22283-L22285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22283-L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22283-L22285) · [Before (L22271-L22273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22271-L22273)

```diff
-           VN.e.noteClient(RN.choice);
-           const XN = "undefined" !== typeof window && (0, ON.j)((0, ON.m)(), FN, Date.now(), dN),
-             YN = "undefined" !== typeof window && "reload" === (0, tN.w)(),
+           cs.d.noteClient(ls.choice);
+           const Cs = "undefined" !== typeof window && (0, ns.v)((0, ns.w)(), os, Date.now(), Ps),
+             ms = "undefined" !== typeof window && "reload" === (0, us.z)(),
```

#### 1158. `bundles/bloxd.io/main.js` (Changed code · before: `L22276` → after: `L22288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22288) · [Before (L22276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22276)

```diff
-             iN = YN && "undefined" !== typeof window && (0, ON.j)((0, ON.m)(), JN, Date.now(), dN);
+             Ds = ms && "undefined" !== typeof window && (0, ns.v)((0, ns.w)(), rs, Date.now(), Ps);
```

#### 1159. `bundles/bloxd.io/main.js` (Changed code · before: `L22279` → after: `L22291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22291) · [Before (L22279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22279)

```diff
-             (0, ON.i)(JN, Date.now(), dN)
+             (0, ns.u)(rs, Date.now(), Ps)
```

#### 1160. `bundles/bloxd.io/main.js` (Changed code · before: `L22283` → after: `L22295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22295) · [Before (L22283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22283)

```diff
-             const NN = (0, ON.m)(),
+             const ss = (0, ns.w)(),
```

#### 1161. `bundles/bloxd.io/main.js` (Changed code · before: `L22285-L22286` → after: `L22297-L22298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22297-L22298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22297-L22298) · [Before (L22285-L22286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22285-L22286)

```diff
-             if (XN || (0, ON.j)(NN, FN, nN, dN) || YN && (0, ON.j)((0, ON.d)(), fN, nN, rN)) return !1;
-             if (!(0, ON.i)(FN, nN, dN)) return !1;
+             if (Cs || (0, ns.v)(ss, os, ws, Ps) || ms && (0, ns.v)((0, ns.l)(), Zs, ws, Us)) return !1;
+             if (!(0, ns.u)(os, ws, Ps)) return !1;
```

#### 1162. `bundles/bloxd.io/main.js` (Changed code · before: `L22289` → after: `L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22301) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22289)

```diff
-               null === (eN = (0, ON.d)()) || void 0 === eN || eN.setItem(fN, String(nN))
+               null === (Gs = (0, ns.l)()) || void 0 === Gs || Gs.setItem(Zs, String(ws))
```

#### 1163. `bundles/bloxd.io/main.js` (Changed code · before: `L22296` → after: `L22308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22308) · [Before (L22296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22296)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1164. `bundles/bloxd.io/main.js` (Changed code · before: `L22298-L22299` → after: `L22310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22310) · [Before (L22298-L22299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22298-L22299)

```diff
-             $: () => qN,
-             D: () => XN,
+             B: () => Kw,
```

#### 1165. `bundles/bloxd.io/main.js` (Changed code · before: `L22301` → after: `L22312-L22313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22312-L22313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22312-L22313) · [Before (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22301)

```diff
-             I: () => On,
+             F: () => jw,
+             J: () => Cs,
```

#### 1166. `bundles/bloxd.io/main.js` (Changed code · before: `L22303-L22305` → after: `L22315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22315) · [Before (L22303-L22305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22303-L22305)

```diff
-             O: () => IN,
-             P: () => jn,
-             R: () => WN,
+             Q: () => Jw,
```

#### 1167. `bundles/bloxd.io/main.js` (Changed code · before: `L22308` → after: `L22318-L22319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22318-L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22318-L22319) · [Before (L22308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22308)

```diff
-             Y: () => DN,
+             Z: () => Qw,
+             ab: () => ds,
```

#### 1168. `bundles/bloxd.io/main.js` (Changed code · before: `L22312` → after: `L22322-L22323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22322-L22323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22322-L22323) · [Before (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22312)

```diff
-             g: () => SN,
+             f: () => Vs,
+             fb: () => Ts,
```

#### 1169. `bundles/bloxd.io/main.js` (Changed code · before: `L22314-L22321` → after: `L22325-L22333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22325-L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22325-L22333) · [Before (L22314-L22321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22314-L22321)

```diff
-             j: () => lN,
-             n: () => aN,
-             p: () => xN,
-             r: () => rn,
-             u: () => vN,
-             w: () => PN,
-             x: () => Vn,
-             y: () => Ln,
+             h: () => Ys,
+             jb: () => sw,
+             k: () => fs,
+             mb: () => is,
+             o: () => as,
+             qb: () => Xs,
+             s: () => Pw,
+             sb: () => As,
+             v: () => Rs,
```

#### 1170. `bundles/bloxd.io/main.js` (Changed code · before: `L22324-L22330` → after: `L22336-L22342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22336-L22342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22336-L22342) · [Before (L22324-L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22324-L22330)

```diff
-           var tN = eN(448),
-             ON = eN(748),
-             VN = eN(1071),
-             uN = eN(817),
-             KN = eN(40),
-             HN = eN(1079),
-             FN = eN(1087);
+           var us = Gs(418),
+             ns = Gs(710),
+             cs = Gs(997),
+             Es = Gs(763),
+             Ks = Gs(41),
+             bs = Gs(1005),
+             os = Gs(1013);
```

#### 1171. `bundles/bloxd.io/main.js` (Changed code · before: `L22340` → after: `L22352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22352) · [Before (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22340)

```diff
-             XN = (0, VN.g)();
+             Cs = (0, cs.e)();
```

#### 1172. `bundles/bloxd.io/main.js` (Changed code · before: `L22432-L22433` → after: `L22444-L22445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22444-L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22444-L22445) · [Before (L22432-L22433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22432-L22433)

```diff
-                 const nN = xN(NN, Date.now());
-                 cN = "reload" === PN() ? nN : {
+                 const ws = as(ss, Date.now());
+                 es = "reload" === Ns() ? ws : {
```

#### 1173. `bundles/bloxd.io/main.js` (Changed code · before: `L22450` → after: `L22462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22462) · [Before (L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22450)

```diff
-           function xN(NN, nN) {
+           function as(ss, ws) {
```

#### 1174. `bundles/bloxd.io/main.js` (Changed code · before: `L22457` → after: `L22469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22469) · [Before (L22457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22457)

```diff
-                 fL: eN
+                 oU: Gs
```

#### 1175. `bundles/bloxd.io/main.js` (Changed code · before: `L22478` → after: `L22490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22490) · [Before (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22478)

```diff
-                 } = null !== (NN = null === eN || void 0 === eN ? void 0 : eN.snapshot) && void 0 !== NN ? NN : {};
+                 } = null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.snapshot) && void 0 !== ss ? ss : {};
```

#### 1176. `bundles/bloxd.io/main.js` (Changed code · before: `L22481` → after: `L22493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22493) · [Before (L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22481)

```diff
-                 texturePack: "string" === typeof tN ? tN : null
+                 texturePack: "string" === typeof us ? us : null
```

#### 1177. `bundles/bloxd.io/main.js` (Changed code · before: `L22498` → after: `L22510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22510) · [Before (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22498)

```diff
-             return KN.i.removeItem(fN), NN
+             return Ks.h.removeItem(Zs), ss
```

#### 1178. `bundles/bloxd.io/main.js` (Changed code · before: `L22504` → after: `L22516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22516) · [Before (L22504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22504)

```diff
-             return KN.h.removeItem(dN), NN
+             return Ks.f.removeItem(Ps), ss
```

#### 1179. `bundles/bloxd.io/main.js` (Changed code · before: `L22509` → after: `L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22521) · [Before (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22509)

```diff
-             const NN = KN.h.getItem(dN);
+             const ss = Ks.f.getItem(Ps);
```

#### 1180. `bundles/bloxd.io/main.js` (Changed code · before: `L22517` → after: `L22529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22529) · [Before (L22517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22517)

```diff
-             }(NN) ? NN : null
+             }(ss) ? ss : null
```

#### 1181. `bundles/bloxd.io/main.js` (Changed code · before: `L22525` → after: `L22537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22537) · [Before (L22525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22525)

```diff
-             return null === NN || "string" === typeof NN && (0, tN.md)(NN)
+             return null === ss || "string" === typeof ss && (0, us.Uc)(ss)
```

#### 1182. `bundles/bloxd.io/main.js` (Changed code · before: `L22529-L22530` → after: `L22541-L22542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22541-L22542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22541-L22542) · [Before (L22529-L22530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22529-L22530)

```diff
-             const NN = KN.i.getItem(fN);
-             return tn(NN) ? NN : null
+             const ss = Ks.h.getItem(Zs);
+             return Ew(ss) ? ss : null
```

#### 1183. `bundles/bloxd.io/main.js` (Changed code · before: `L22539-L22540` → after: `L22551-L22552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22551-L22552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22551-L22552) · [Before (L22539-L22540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22539-L22540)

```diff
-             const NN = KN.i.getItem(rN);
-             return Array.isArray(NN) ? NN : []
+             const ss = Ks.h.getItem(Us);
+             return Array.isArray(ss) ? ss : []
```

#### 1184. `bundles/bloxd.io/main.js` (Changed code · before: `L22544` → after: `L22556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22556) · [Before (L22544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22544)

```diff
-             KN.i.setItem(rN, [...On(), NN].slice(-BN))
+             Ks.h.setItem(Us, [...Jw(), ss].slice(-qs))
```

#### 1185. `bundles/bloxd.io/main.js` (Changed code · before: `L22564` → after: `L22576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22576) · [Before (L22564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22564)

```diff
-             null === (NN = GN) || void 0 === NN || NN.close(), GN = null, KN.i.removeItem(fN), KN.h.removeItem(dN)
+             null === (ss = Os) || void 0 === ss || ss.close(), Os = null, Ks.h.removeItem(Zs), Ks.f.removeItem(Ps)
```

#### 1186. `bundles/bloxd.io/main.js` (Changed code · before: `L22583` → after: `L22595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22595) · [Before (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22583)

```diff
-                 release: String(ON.b),
+                 release: String(ns.e),
```

#### 1187. `bundles/bloxd.io/main.js` (Changed code · before: `L22586` → after: `L22598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22598) · [Before (L22586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22586)

```diff
-             if (KN.i.setItem(fN, eN)) {
+             if (Ks.h.setItem(Zs, Gs)) {
```

#### 1188. `bundles/bloxd.io/main.js` (Changed code · before: `L22589` → after: `L22601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22601) · [Before (L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22589)

```diff
-                 NN.hiddenAt = eN.visible ? null : null !== (tN = NN.hiddenAt) && void 0 !== tN ? tN : eN.beatAt;
+                 ss.hiddenAt = Gs.visible ? null : null !== (us = ss.hiddenAt) && void 0 !== us ? us : Gs.beatAt;
```

#### 1189. `bundles/bloxd.io/main.js` (Changed code · before: `L22595` → after: `L22607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22607) · [Before (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22595)

```diff
-                 KN.h.setItem(dN, ON) || (NN.appCopy = !1, KN.h.removeItem(dN))
+                 Ks.f.setItem(Ps, ns) || (ss.appCopy = !1, Ks.f.removeItem(Ps))
```

#### 1190. `bundles/bloxd.io/main.js` (Changed code · before: `L22645-L22648` → after: `L22657-L22660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22657-L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22657-L22660) · [Before (L22645-L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22645-L22648)

```diff
-               deviceMemory: null !== (NN = navigator.deviceMemory) && void 0 !== NN ? NN : null,
-               cores: null !== (nN = navigator.hardwareConcurrency) && void 0 !== nN ? nN : null,
-               jsHeapMiB: eN ? jn(eN.RY) : null,
-               jsHeapLimitMiB: eN ? jn(eN.JY) : null
+               deviceMemory: null !== (ss = navigator.deviceMemory) && void 0 !== ss ? ss : null,
+               cores: null !== (ws = navigator.hardwareConcurrency) && void 0 !== ws ? ws : null,
+               jsHeapMiB: Gs ? Qw(Gs.JC) : null,
+               jsHeapLimitMiB: Gs ? Qw(Gs.bC) : null
```

#### 1191. `bundles/bloxd.io/main.js` (Changed code · before: `L22671` → after: `L22683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22683) · [Before (L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22671)

```diff
-             g: () => tN
+             e: () => us
```

#### 1192. `bundles/bloxd.io/main.js` (Changed code · before: `L22689-L22691` → after: `L22701-L22703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22701-L22703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22701-L22703) · [Before (L22689-L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22689-L22691)

```diff
-           var tN = eN(1071),
-             ON = eN(1085),
-             VN = eN(40);
+           var us = Gs(997),
+             ns = Gs(1009),
+             cs = Gs(41);
```

#### 1193. `bundles/bloxd.io/main.js` (Changed code · before: `L22712` → after: `L22724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22724) · [Before (L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22712)

```diff
-             let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VN.i;
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cs.h;
```

#### 1194. `bundles/bloxd.io/main.js` (Changed code · before: `L22714-L22716` → after: `L22726-L22728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22726-L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22726-L22728) · [Before (L22714-L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22714-L22716)

```diff
-               eN = null !== nN && (0, ON.h)(NN, FN),
-               uN = eN ? nN : (0, tN.g)();
-             (0, ON.n)(NN, FN, uN);
+               Gs = null !== ws && (0, ns.g)(ss, os),
+               Es = Gs ? ws : (0, us.e)();
+             (0, ns.l)(ss, os, Es);
```

#### 1195. `bundles/bloxd.io/main.js` (Changed code · before: `L22728` → after: `L22740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22740) · [Before (L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22728)

```diff
-             let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VN.i;
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cs.h;
```

#### 1196. `bundles/bloxd.io/main.js` (Changed code · before: `L22730` → after: `L22742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22742) · [Before (L22730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22730)

```diff
-             return null !== nN && (0, ON.h)(NN, FN) ? nN : null
+             return null !== ws && (0, ns.g)(ss, os) ? ws : null
```

#### 1197. `bundles/bloxd.io/main.js` (Changed code · before: `L22734` → after: `L22746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22746) · [Before (L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22734)

```diff
-             let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN.i;
+             let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs.h;
```

#### 1198. `bundles/bloxd.io/main.js` (Changed code · before: `L22737` → after: `L22749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22749) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22737)

```diff
-               NN() ? (0, ON.h)(nN, FN) ? (0, ON.k)(nN, FN) : jN(nN) : fN === eN && XN()
+               ss() ? (0, ns.g)(ws, os) ? (0, ns.k)(ws, os) : ks(ws) : Zs === Gs && Cs()
```

#### 1199. `bundles/bloxd.io/main.js` (Changed code · before: `L22779` → after: `L22791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22791) · [Before (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22779)

```diff
-         }, , , , , , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1200. `bundles/bloxd.io/main.js` (Changed code · before: `L22782` → after: `L22794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22794) · [Before (L22782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22782)

```diff
-             h: () => VN,
+             g: () => cs,
```

#### 1201. `bundles/bloxd.io/main.js` (Changed code · before: `L22784` → after: `L22796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22796) · [Before (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22784)

```diff
-             n: () => KN
+             l: () => Ks
```

#### 1202. `bundles/bloxd.io/main.js` (Changed code · before: `L22786` → after: `L22798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22798) · [Before (L22786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22786)

```diff
-           var tN = eN(448);
+           var us = Gs(418);
```

#### 1203. `bundles/bloxd.io/main.js` (Changed code · before: `L22790` → after: `L22802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22802) · [Before (L22790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22790)

```diff
-             return "string" === typeof eN && (0, tN.md)(eN) ? eN : null
+             return "string" === typeof Gs && (0, us.Uc)(Gs) ? Gs : null
```

#### 1204. `bundles/bloxd.io/main.js` (Changed code · before: `L22805` → after: `L22817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22817) · [Before (L22805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22805)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1205. `bundles/bloxd.io/main.js` (Changed code · before: `L22808` → after: `L22820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22820) · [Before (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22808)

```diff
-             return null !== (NN = "hvkwon") ? NN : ""
+             return null !== (ss = "usu52f") ? ss : ""
```

#### 1206. `bundles/bloxd.io/main.js` (Changed code · before: `L22818` → after: `L22830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22830) · [Before (L22818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22818)

```diff
-             b: () => ON,
+             c: () => ns,
```

#### 1207. `bundles/bloxd.io/main.js` (Changed code · before: `L22821` → after: `L22833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22833) · [Before (L22821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22821)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , , , , , , (ss, ws, Gs) => {
```

#### 1208. `bundles/bloxd.io/main.js` (Changed code · before: `L22827-L22830` → after: `L22836-L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22836-L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22836-L22842) · [Before (L22827-L22830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22827-L22830)

```diff
-             f: () => uN,
-             i: () => rN,
-             j: () => fN,
-             m: () => FN
+             h: () => cs,
+             l: () => Ks,
+             o: () => ns,
+             q: () => Es,
+             u: () => Us,
+             v: () => Zs,
+             w: () => os
```

#### 1209. `bundles/bloxd.io/main.js` (Changed code · before: `L22832` → after: `L22844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22844) · [Before (L22832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22832)

```diff
-           var tN = eN(748);
+           var us = Gs(710);
```

#### 1210. `bundles/bloxd.io/main.js` (Changed code · before: `L22837-L22838` → after: `L22849-L22850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22849-L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22849-L22850) · [Before (L22837-L22838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22837-L22838)

```diff
-             const [VN, HN] = null !== (nN = null === (eN = uN(ON, NN)) || void 0 === eN ? void 0 : eN.split(":")) && void 0 !== nN ? nN : [];
-             return VN === String(tN.b) && void 0 !== HN ? HN : null
+             const [cs, bs] = null !== (ws = null === (Gs = Es(ns, ss)) || void 0 === Gs ? void 0 : Gs.split(":")) && void 0 !== ws ? ws : [];
+             return cs === String(us.e) && void 0 !== bs ? bs : null
```

#### 1211. `bundles/bloxd.io/main.js` (Changed code · before: `L22844` → after: `L22856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22856) · [Before (L22844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22844)

```diff
-               null === eN || void 0 === eN || eN.setItem(NN, `${String(tN.b)}:${nN}`)
+               null === Gs || void 0 === Gs || Gs.setItem(ss, `${String(us.e)}:${ws}`)
```

#### 1212. `bundles/bloxd.io/main.js` (Changed code · before: `L22851` → after: `L22863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22863) · [Before (L22851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22851)

```diff
-               return null !== (eN = null === NN || void 0 === NN ? void 0 : NN.getItem(nN)) && void 0 !== eN ? eN : null
+               return null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.getItem(ws)) && void 0 !== Gs ? Gs : null
```

#### 1213. `bundles/bloxd.io/main.js` (Changed code · before: `L22876` → after: `L22888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22888) · [Before (L22876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22876)

```diff
-             const VN = Number(null !== (ON = uN(NN, nN)) && void 0 !== ON ? ON : NaN);
+             const cs = Number(null !== (ns = Es(ss, ws)) && void 0 !== ns ? ns : NaN);
```

#### 1214. `bundles/bloxd.io/main.js` (Changed code · before: `L22889` → after: `L22901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22901) · [Before (L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22889)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , (ss, ws, Gs) => {
```

#### 1215. `bundles/bloxd.io/main.js` (Changed code · before: `L22891` → after: `L22903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22903) · [Before (L22891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22891)

```diff
-             e: () => LN
+             d: () => xs
```

#### 1216. `bundles/bloxd.io/main.js` (Changed code · before: `L22893-L22894` → after: `L22905-L22906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22905-L22906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22905-L22906) · [Before (L22893-L22894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22893-L22894)

```diff
-           var tN = eN(1115),
-             ON = eN(1100);
+           var us = Gs(1053),
+             ns = Gs(1033);
```

#### 1217. `bundles/bloxd.io/main.js` (Changed code · before: `L22923` → after: `L22935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22935) · [Before (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22923)

```diff
-             return "missing" in NN ? "no renderer runs" : `drew ${NN.backend}${HN.includes(NN.reason)?"":`: ${NN.reason}`}`
+             return "missing" in ss ? "no renderer runs" : `drew ${ss.backend}${bs.includes(ss.reason)?"":`: ${ss.reason}`}`
```

#### 1218. `bundles/bloxd.io/main.js` (Changed code · before: `L22932` → after: `L22944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22944) · [Before (L22932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22932)

```diff
-               return VN = "client" === HN ? nN.client === fN ? null : `played ${nN.client}: ${nN.reason}` : "js" === nN.client ? "played js" : "renderer" === HN ? function(NN, nN) {
+               return cs = "client" === bs ? ws.client === Zs ? null : `played ${ws.client}: ${ws.reason}` : "js" === ws.client ? "played js" : "renderer" === bs ? function(ss, ws) {
```

#### 1219. `bundles/bloxd.io/main.js` (Changed code · before: `L22936` → after: `L22948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22948) · [Before (L22936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22936)

```diff
-                 return void 0 === eN ? FN(nN) : `${eN}, ${FN(nN)}`
+                 return void 0 === Gs ? os(ws) : `${Gs}, ${os(ws)}`
```

#### 1220. `bundles/bloxd.io/main.js` (Changed code · before: `L22939` → after: `L22951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22951) · [Before (L22939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22939)

```diff
-                 if ("missing" in eN || eN.backend !== uN(tN.i[NN].renderer)) return FN(eN);
+                 if ("missing" in Gs || Gs.backend !== Es(us.c[ss].renderer)) return os(Gs);
```

#### 1221. `bundles/bloxd.io/main.js` (Changed code · before: `L22941` → after: `L22953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22953) · [Before (L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22941)

```diff
-                 return null !== VN && VN !== nN ? `address ?${NN}=${VN}` : "uploadCopies" === NN && "compatibility_mode" !== eN.reason ? "core WebGPU device, which never reads it" : null
+                 return null !== cs && cs !== ws ? `address ?${ss}=${cs}` : "uploadCopies" === ss && "compatibility_mode" !== Gs.reason ? "core WebGPU device, which never reads it" : null
```

#### 1222. `bundles/bloxd.io/main.js` (Changed code · before: `L22959-L22960` → after: `L22971-L22972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22971-L22972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22971-L22972) · [Before (L22959-L22960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22959-L22960)

```diff
-               of NN) null === VN ? nN.push(`${tN} ${ON}`) : eN.push(`${tN} ${ON} (${VN})`);
-             return 0 === eN.length ? `diag arm applied: ${nN.join(", ")}` : `diag arm not applied: ${eN.join(", ")}${0===nN.length?"":`; applied: ${nN.join(", ")}`}`
+               of ss) null === cs ? ws.push(`${us} ${ns}`) : Gs.push(`${us} ${ns} (${cs})`);
+             return 0 === Gs.length ? `diag arm applied: ${ws.join(", ")}` : `diag arm not applied: ${Gs.join(", ")}${0===ws.length?"":`; applied: ${ws.join(", ")}`}`
```

#### 1223. `bundles/bloxd.io/main.js` (Changed code · before: `L22968` → after: `L22980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22980) · [Before (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22968)

```diff
-               this.held = NN, this.search = nN, this.chosen = null, this.oL = void 0, this.line = null, this.done = !1, this.send = null
+               this.held = ss, this.search = ws, this.chosen = null, this.IU = void 0, this.line = null, this.done = !1, this.send = null
```

#### 1224. `bundles/bloxd.io/main.js` (Changed code · before: `L22981` → after: `L22993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L22993) · [Before (L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22981)

```diff
-                 const NN = `force ended: ${nN.badOutcome}`;
+                 const ss = `force ended: ${ws.badOutcome}`;
```

#### 1225. `bundles/bloxd.io/main.js` (Changed code · before: `L22991` → after: `L23003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23003) · [Before (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22991)

```diff
-               this.oL = NN
+               this.IU = ss
```

#### 1226. `bundles/bloxd.io/main.js` (Changed code · before: `L22995` → after: `L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23007) · [Before (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L22995)

```diff
-               null === NN || null === this.chosen || this.done || void 0 === this.oL || this.finish(dN(NN.claim.arm, this.chosen, this.oL, this.search()))
+               null === ss || null === this.chosen || this.done || void 0 === this.IU || this.finish(Ps(ss.claim.arm, this.chosen, this.IU, this.search()))
```

#### 1227. `bundles/bloxd.io/main.js` (Changed code · before: `L23009-L23010` → after: `L23021-L23022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23021-L23022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23021-L23022) · [Before (L23009-L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23009-L23010)

```diff
-           }(ON.n, (() => "undefined" === typeof window ? "" : window.location.search))
-         }, , , , , , , , , (NN, nN, eN) => {
+           }(ns.p, (() => "undefined" === typeof window ? "" : window.location.search))
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1228. `bundles/bloxd.io/main.js` (Changed code · before: `L23013-L23014` → after: `L23025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23025) · [Before (L23013-L23014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23013-L23014)

```diff
-             f: () => hN,
-             i: () => TN,
+             h: () => Ms,
```

#### 1229. `bundles/bloxd.io/main.js` (Changed code · before: `L23019-L23020` → after: `L23032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23032) · [Before (L23019-L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23019-L23020)

```diff
-             v: () => BN,
-             y: () => LN
+             v: () => xs
```

#### 1230. `bundles/bloxd.io/main.js` (Changed code · before: `L23022-L23025` → after: `L23034-L23037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23034-L23037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23034-L23037) · [Before (L23022-L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23022-L23025)

```diff
-           var tN, ON = eN(1107),
-             VN = eN(1122),
-             uN = eN(880),
-             KN = eN(1089);
+           var us, ns = Gs(1040),
+             cs = Gs(1062),
+             Es = Gs(824),
+             Ks = Gs(1022);
```

#### 1231. `bundles/bloxd.io/main.js` (Changed code · before: `L23041-L23042` → after: `L23053-L23054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23053-L23054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23053-L23054) · [Before (L23041-L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23041-L23042)

```diff
-             } = eN, HN = (0, ON.e)(tN);
-             return null === HN || nN >= HN.expMs || null !== uN && "string" !== typeof uN || null !== KN && !VN.d.includes(KN) ? null : {
+             } = Gs, bs = (0, ns.c)(us);
+             return null === bs || ws >= bs.expMs || null !== Es && "string" !== typeof Es || null !== Ks && !cs.b.includes(Ks) ? null : {
```

#### 1232. `bundles/bloxd.io/main.js` (Changed code · before: `L23048-L23049` → after: `L23060-L23061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23060-L23061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23060-L23061) · [Before (L23048-L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23048-L23049)

```diff
-           const fN = FN((0, KN.f)((0, KN.d)(), HN), Date.now()),
-             rN = null !== (tN = null === fN || void 0 === fN ? void 0 : fN.claim) && void 0 !== tN ? tN : null,
+           const Zs = os((0, Ks.q)((0, Ks.l)(), bs), Date.now()),
+             Us = null !== (us = null === Zs || void 0 === Zs ? void 0 : Zs.claim) && void 0 !== us ? us : null,
```

#### 1233. `bundles/bloxd.io/main.js` (Changed code · before: `L23053` → after: `L23065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23065) · [Before (L23053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23053)

```diff
-             const nN = (0, KN.d)();
+             const ws = (0, Ks.l)();
```

#### 1234. `bundles/bloxd.io/main.js` (Changed code · before: `L23062` → after: `L23074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23074) · [Before (L23062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23062)

```diff
-             return FN((0, KN.f)((0, KN.d)(), HN), Date.now())
+             return os((0, Ks.q)((0, Ks.l)(), bs), Date.now())
```

#### 1235. `bundles/bloxd.io/main.js` (Changed code · before: `L23076` → after: `L23088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23088) · [Before (L23076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23076)

```diff
-             return null !== (NN = null === nN || void 0 === nN ? void 0 : nN.arm.renderer) && void 0 !== NN ? NN : null
+             return null !== (ss = null === ws || void 0 === ws ? void 0 : ws.arm.renderer) && void 0 !== ss ? ss : null
```

#### 1236. `bundles/bloxd.io/main.js` (Changed code · before: `L23082` → after: `L23094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23094) · [Before (L23082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23082)

```diff
-             return null !== (nN = null === eN || void 0 === eN ? void 0 : eN.arm.clientOptions[NN]) && void 0 !== nN ? nN : null
+             return null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.arm.clientOptions[ss]) && void 0 !== ws ? ws : null
```

#### 1237. `bundles/bloxd.io/main.js` (Changed code · before: `L23092` → after: `L23104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23104) · [Before (L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23092)

```diff
-               abTestName: uN.Db.diagRule,
+               abTestName: Es.Eb.diagRule,
```

#### 1238. `bundles/bloxd.io/main.js` (Changed code · before: `L23095` → after: `L23107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23107) · [Before (L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23095)

```diff
-               abTestName: uN.Db.diagArm,
+               abTestName: Es.Eb.diagArm,
```

#### 1239. `bundles/bloxd.io/main.js` (Changed code · before: `L23098` → after: `L23110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23110) · [Before (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23098)

```diff
-               abTestName: uN.Db.diagClaim,
+               abTestName: Es.Eb.diagClaim,
```

#### 1240. `bundles/bloxd.io/main.js` (Changed code · before: `L23104` → after: `L23116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23116) · [Before (L23104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23104)

```diff
-             e: () => rN
+             c: () => Us
```

#### 1241. `bundles/bloxd.io/main.js` (Changed code · before: `L23106-L23107` → after: `L23118-L23119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23118-L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23118-L23119) · [Before (L23106-L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23106-L23107)

```diff
-           var tN = eN(874),
-             ON = eN(1109);
+           var us = Gs(806),
+             ns = Gs(1048);
```

#### 1242. `bundles/bloxd.io/main.js` (Changed code · before: `L23109-L23110` → after: `L23121-L23122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23121-L23122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23121-L23122) · [Before (L23109-L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23109-L23110)

```diff
-           (0, ON.l)(tN.l);
-           var uN = eN(1115);
+           (0, ns.k)(us.m);
+           var Es = Gs(1053);
```

#### 1243. `bundles/bloxd.io/main.js` (Changed code · before: `L23115` → after: `L23127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23127) · [Before (L23115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23115)

```diff
-             const nN = Object.keys(uN.i);
+             const ws = Object.keys(Es.c);
```

#### 1244. `bundles/bloxd.io/main.js` (Changed code · before: `L23119` → after: `L23131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23131) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23119)

```diff
-               const nN = NN.oneOf(tN, uN.i[tN].values);
+               const ws = ss.oneOf(us, Es.c[us].values);
```

#### 1245. `bundles/bloxd.io/main.js` (Changed code · before: `L23128` → after: `L23140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23140) · [Before (L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23128)

```diff
-               armId: null !== nN && void 0 !== nN ? nN : NN.string("armId", HN),
+               armId: null !== ws && void 0 !== ws ? ws : ss.string("armId", bs),
```

#### 1246. `bundles/bloxd.io/main.js` (Changed code · before: `L23130` → after: `L23142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23142) · [Before (L23130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23130)

```diff
-               topics: null !== (tN = NN.list("topics", uN.o, uN.o.length, 0)) && void 0 !== tN ? tN : [],
+               topics: null !== (us = ss.list("topics", Es.h, Es.h.length, 0)) && void 0 !== us ? us : [],
```

#### 1247. `bundles/bloxd.io/main.js` (Changed code · before: `L23132` → after: `L23144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23144) · [Before (L23132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23132)

```diff
-               renderer: NN.oneOf("renderer", uN.r),
+               renderer: ss.oneOf("renderer", Es.j),
```

#### 1248. `bundles/bloxd.io/main.js` (Changed code · before: `L23139` → after: `L23151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23151) · [Before (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23139)

```diff
-             if (!(0, ON.f)(NN)) return null;
+             if (!(0, ns.h)(ss)) return null;
```

#### 1249. `bundles/bloxd.io/main.js` (Changed code · before: `L23141` → after: `L23153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23153) · [Before (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23141)

```diff
-               tN = new ON.e(NN, "", eN);
+               us = new ns.d(ss, "", Gs);
```

#### 1250. `bundles/bloxd.io/main.js` (Changed code · before: `L23144` → after: `L23156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23156) · [Before (L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23144)

```diff
-               claimId: tN.string("claimId", uN.e),
+               claimId: us.string("claimId", Es.b),
```

#### 1251. `bundles/bloxd.io/main.js` (Changed code · before: `L23147` → after: `L23159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23159) · [Before (L23147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23147)

```diff
-               perClientLines: tN.whole("perClientLines", 1, uN.m),
+               perClientLines: us.whole("perClientLines", 1, Es.e),
```

#### 1252. `bundles/bloxd.io/main.js` (Changed code · before: `L23153` → after: `L23165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23165) · [Before (L23153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23153)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1253. `bundles/bloxd.io/main.js` (Changed code · before: `L23155-L23156` → after: `L23167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23167) · [Before (L23155-L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23155-L23156)

```diff
-             e: () => KN,
-             f: () => ON,
+             d: () => Ks,
```

#### 1254. `bundles/bloxd.io/main.js` (Changed code · before: `L23158` → after: `L23169-L23170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23169-L23170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23169-L23170) · [Before (L23158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23158)

```diff
-             l: () => uN
+             j: () => cs,
+             k: () => Es
```

#### 1255. `bundles/bloxd.io/main.js` (Changed code · before: `L23160` → after: `L23172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23172) · [Before (L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23160)

```diff
-           var tN = eN(878);
+           var us = Gs(820);
```

#### 1256. `bundles/bloxd.io/main.js` (Changed code · before: `L23171` → after: `L23183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23183) · [Before (L23171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23171)

```diff
-             return NN.filter((NN => NN !== tN.j))
+             return ss.filter((ss => ss !== us.k))
```

#### 1257. `bundles/bloxd.io/main.js` (Changed code · before: `L23178` → after: `L23190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23190) · [Before (L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23178)

```diff
-               this.errors.push(`${this.where}${NN}`)
+               this.errors.push(`${this.where}${ss}`)
```

#### 1258. `bundles/bloxd.io/main.js` (Changed code · before: `L23181` → after: `L23193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23193) · [Before (L23181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23181)

```diff
-               for (const nN of Object.keys(this.fields)) NN.includes(nN) || this.fail(`unknown field ${JSON.stringify(nN)}`)
+               for (const ws of Object.keys(this.fields)) ss.includes(ws) || this.fail(`unknown field ${JSON.stringify(ws)}`)
```

#### 1259. `bundles/bloxd.io/main.js` (Changed code · before: `L23188-L23189` → after: `L23200-L23201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23200-L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23200-L23201) · [Before (L23188-L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23188-L23189)

```diff
-               const ON = null !== (tN = this.fields[NN]) && void 0 !== tN ? tN : eN;
-               return "string" === typeof ON && nN.test(ON) ? ON : (this.fail(`${NN} must be a string matching ${String(nN)}`), "")
+               const ns = null !== (us = this.fields[ss]) && void 0 !== us ? us : Gs;
+               return "string" === typeof ns && ws.test(ns) ? ns : (this.fail(`${ss} must be a string matching ${String(ws)}`), "")
```

#### 1260. `bundles/bloxd.io/main.js` (Changed code · before: `L23193` → after: `L23205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23205) · [Before (L23193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23193)

```diff
-               const VN = null !== (ON = this.fields[NN]) && void 0 !== ON ? ON : tN;
+               const cs = null !== (ns = this.fields[ss]) && void 0 !== ns ? ns : us;
```

#### 1261. `bundles/bloxd.io/main.js` (Changed code · before: `L23196` → after: `L23208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23208) · [Before (L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23196)

```diff
-               }(VN, nN, eN) ? VN : (this.fail(`${NN} must be a whole number from ${nN} to ${eN}`), nN)
+               }(cs, ws, Gs) ? cs : (this.fail(`${ss} must be a whole number from ${ws} to ${Gs}`), ws)
```

#### 1262. `bundles/bloxd.io/main.js` (Changed code · before: `L23200` → after: `L23212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23212) · [Before (L23200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23200)

```diff
-               return null === (null !== (tN = this.fields[NN]) && void 0 !== tN ? tN : null) ? null : this.whole(NN, nN, eN)
+               return null === (null !== (us = this.fields[ss]) && void 0 !== us ? us : null) ? null : this.whole(ss, ws, Gs)
```

#### 1263. `bundles/bloxd.io/main.js` (Changed code · before: `L23205` → after: `L23217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23217) · [Before (L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23205)

```diff
-               void 0 !== nN && this.fail(`${NN} must be true or false`)
+               void 0 !== ws && this.fail(`${ss} must be true or false`)
```

#### 1264. `bundles/bloxd.io/main.js` (Changed code · before: `L23210` → after: `L23222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23222) · [Before (L23210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23210)

```diff
-               return VN(nN, tN) ? tN : ((eN || void 0 !== tN && null !== tN) && this.fail(`${NN} must be one of ${nN.join(", ")}`), null)
+               return cs(ws, us) ? us : ((Gs || void 0 !== us && null !== us) && this.fail(`${ss} must be one of ${ws.join(", ")}`), null)
```

#### 1265. `bundles/bloxd.io/main.js` (Changed code · before: `L23219-L23220` → after: `L23231-L23232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23231-L23232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23231-L23232) · [Before (L23219-L23220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23219-L23220)

```diff
-                 const ON = nN instanceof RegExp ? `strings matching ${String(nN)}` : `values from ${nN.join(", ")}`;
-                 this.fail(`${NN} must be a list of ${tN} to ${eN} distinct ${ON}`)
+                 const ns = ws instanceof RegExp ? `strings matching ${String(ws)}` : `values from ${ws.join(", ")}`;
+                 this.fail(`${ss} must be a list of ${us} to ${Gs} distinct ${ns}`)
```

#### 1266. `bundles/bloxd.io/main.js` (Changed code · before: `L23236` → after: `L23248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23248) · [Before (L23236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23236)

```diff
-               this.fail(`${NN} must be {min?, max?}, numbers with min no more than max`)
+               this.fail(`${ss} must be {min?, max?}, numbers with min no more than max`)
```

#### 1267. `bundles/bloxd.io/main.js` (Changed code · before: `L23241-L23242` → after: `L23253-L23254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23253-L23254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23253-L23254) · [Before (L23241-L23242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23241-L23242)

```diff
-               const tN = null !== (nN = this.fields[NN]) && void 0 !== nN ? nN : eN ? null : {};
-               return ON(tN) || this.fail(`${NN} must be an object`), new KN(ON(tN) ? tN : {}, `${this.where}${NN}.`, this.errors)
+               const us = null !== (ws = this.fields[ss]) && void 0 !== ws ? ws : Gs ? null : {};
+               return ns(us) || this.fail(`${ss} must be an object`), new Ks(ns(us) ? us : {}, `${this.where}${ss}.`, this.errors)
```

#### 1268. `bundles/bloxd.io/main.js` (Changed code · before: `L23246` → after: `L23258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23258) · [Before (L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23246)

```diff
-               return !Array.isArray(tN) || tN.length < nN || tN.length > eN || !tN.every(ON) ? (this.fail(`${NN} must be a list of ${nN} to ${eN} objects`), []) : tN.map(((nN, eN) => new KN(nN, `${this.where}${NN}[${eN}].`, this.errors)))
+               return !Array.isArray(us) || us.length < ws || us.length > Gs || !us.every(ns) ? (this.fail(`${ss} must be a list of ${ws} to ${Gs} objects`), []) : us.map(((ws, Gs) => new Ks(ws, `${this.where}${ss}[${Gs}].`, this.errors)))
```

#### 1269. `bundles/bloxd.io/main.js` (Changed code · before: `L23249` → after: `L23261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23261) · [Before (L23249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23249)

```diff
-         }, , , , , , (NN, nN, eN) => {
+         }, , , , , (ss, ws, Gs) => {
```

#### 1270. `bundles/bloxd.io/main.js` (Changed code · before: `L23252-L23255` → after: `L23266-L23267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23266-L23267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23266-L23267) · [Before (L23252-L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23252-L23255)

```diff
-             i: () => VN,
-             m: () => uN,
-             o: () => tN,
-             r: () => ON
+             h: () => us,
+             j: () => ns
```

#### 1271. `bundles/bloxd.io/main.js` (Changed code · before: `L23311` → after: `L23323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23323) · [Before (L23311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23311)

```diff
-         }, , , , , , , (NN, nN, eN) => {
+         }, , , , , , , , , (ss, ws, Gs) => {
```

#### 1272. `bundles/bloxd.io/main.js` (Changed code · before: `L23313` → after: `L23325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23325) · [Before (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23313)

```diff
-             d: () => ON,
+             b: () => ns,
```

#### 1273. `bundles/bloxd.io/main.js` (Changed code · before: `L23318` → after: `L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23330) · [Before (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23318)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , , , (ss, ws, Gs) => {
```

#### 1274. `bundles/bloxd.io/main.js` (Changed code · before: `L23320-L23321` → after: `L23332-L23333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23332-L23333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23332-L23333) · [Before (L23320-L23321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23320-L23321)

```diff
-             b: () => VN,
-             e: () => ON
+             c: () => cs,
+             g: () => ns
```

#### 1275. `bundles/bloxd.io/main.js` (Changed code · before: `L23323` → after: `L23335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23335) · [Before (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23323)

```diff
-           var tN = eN(125);
+           var us = Gs(100);
```

#### 1276. `bundles/bloxd.io/main.js` (Changed code · before: `L23332` → after: `L23344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23344) · [Before (L23332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23332)

```diff
-         }, , , , , , , (NN, nN, eN) => {
+         }, , , , , , (ss, ws, Gs) => {
```

#### 1277. `bundles/bloxd.io/main.js` (Changed code · before: `L23338-L23340` → after: `L23350-L23352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23350-L23352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23350-L23352) · [Before (L23338-L23340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23338-L23340)

```diff
-             c: () => ON,
-             g: () => tN,
-             i: () => VN
+             d: () => ns,
+             e: () => us,
+             f: () => cs
```

#### 1278. `bundles/bloxd.io/main.js` (Changed code · before: `L23346` → after: `L23358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23358) · [Before (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23346)

```diff
-             const uN = null !== (nN = null !== (eN = tN(NN)) && void 0 !== eN ? eN : null === (VN = /\bVersion\/(\d+)/.exec(NN)) || void 0 === VN ? void 0 : VN[1]) && void 0 !== nN ? nN : null,
+             const Es = null !== (ws = null !== (Gs = us(ss)) && void 0 !== Gs ? Gs : null === (cs = /\bVersion\/(\d+)/.exec(ss)) || void 0 === cs ? void 0 : cs[1]) && void 0 !== ws ? ws : null,
```

#### 1279. `bundles/bloxd.io/main.js` (Changed code · before: `L23350` → after: `L23362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23362) · [Before (L23350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23350)

```diff
-         }, , , , , (NN, nN, eN) => {
+         }, , , , , , , , , (ss, ws, Gs) => {
```

#### 1280. `bundles/bloxd.io/main.js` (Changed code · before: `L23356-L23357` → after: `L23368-L23369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23368-L23369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23368-L23369) · [Before (L23356-L23357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23356-L23357)

```diff
-             q: () => dN,
-             u: () => hN
+             n: () => Ps,
+             q: () => Ms
```

#### 1281. `bundles/bloxd.io/main.js` (Changed code · before: `L23359-L23362` → after: `L23371-L23374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23371-L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23371-L23374) · [Before (L23359-L23362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23359-L23362)

```diff
-           var tN = eN(935),
-             ON = eN(125),
-             VN = eN(1138),
-             uN = eN(1148);
+           var us = Gs(890),
+             ns = Gs(100),
+             cs = Gs(1074),
+             Es = Gs(1090);
```

#### 1282. `bundles/bloxd.io/main.js` (Changed code · before: `L23377` → after: `L23389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23389) · [Before (L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23377)

```diff
-             const ON = (0, VN.i)(nN);
+             const ns = (0, cs.f)(ws);
```

#### 1283. `bundles/bloxd.io/main.js` (Changed code · before: `L23395` → after: `L23407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23407) · [Before (L23395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23395)

```diff
-               return LN() && (NN = (0, ON.getOperatingSystem)(), nN = navigator.userAgent, eN = dN(), VN = uN.e, KN = tN.c.ios26_app_webgpu_hold_v1, fN(NN, nN, eN, VN) || "webgl_hold" === KN && rN(NN, eN, VN))
+               return xs() && (ss = (0, ns.getOperatingSystem)(), ws = navigator.userAgent, Gs = Ps(), cs = Es.f, Ks = us.b.ios26_app_webgpu_hold_v1, Zs(ss, ws, Gs, cs) || "webgl_hold" === Ks && Us(ss, Gs, cs))
```

#### 1284. `bundles/bloxd.io/main.js` (Changed code · before: `L23404` → after: `L23416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23416) · [Before (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23404)

```diff
-               return LN() && rN((0, ON.getOperatingSystem)(), dN(), uN.e)
+               return xs() && Us((0, ns.getOperatingSystem)(), Ps(), Es.f)
```

#### 1285. `bundles/bloxd.io/main.js` (Changed code · before: `L23411` → after: `L23423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23423) · [Before (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23411)

```diff
-             return "webgpu_packs_paused" === tN.c.ios26_app_webgpu_hold_v1 && jN()
+             return "webgpu_packs_paused" === us.b.ios26_app_webgpu_hold_v1 && ks()
```

#### 1286. `bundles/bloxd.io/main.js` (Changed code · before: `L23417` → after: `L23429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23429) · [Before (L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23417)

```diff
-         }, , , , , (NN, nN, eN) => {
+         }, , , , , , , (ss, ws, Gs) => {
```

#### 1287. `bundles/bloxd.io/main.js` (Changed code · before: `L23419-L23420` → after: `L23431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23431) · [Before (L23419-L23420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23419-L23420)

```diff
-             d: () => hN,
-             e: () => RN,
+             b: () => Ms,
```

#### 1288. `bundles/bloxd.io/main.js` (Changed code · before: `L23422` → after: `L23433-L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23433-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23433-L23434) · [Before (L23422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23422)

```diff
-             h: () => ZN
+             h: () => ys,
+             k: () => Fs
```

#### 1289. `bundles/bloxd.io/main.js` (Changed code · before: `L23424-L23429` → after: `L23436-L23441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23436-L23441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23436-L23441) · [Before (L23424-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23424-L23429)

```diff
-           var tN = eN(880),
-             ON = eN(1109),
-             VN = eN(125),
-             uN = eN(817),
-             KN = eN(133),
-             HN = eN(40);
+           var us = Gs(824),
+             ns = Gs(1048),
+             cs = Gs(100),
+             Es = Gs(763),
+             Ks = Gs(110),
+             bs = Gs(41);
```

#### 1290. `bundles/bloxd.io/main.js` (Changed code · before: `L23441-L23442` → after: `L23453-L23454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23453-L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23453-L23454) · [Before (L23441-L23442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23441-L23442)

```diff
-             } = null !== NN && void 0 !== NN ? NN : {};
-             return "string" === typeof nN && tN.m.test(nN) && Number.isSafeInteger(eN) && eN > 0
+             } = null !== ss && void 0 !== ss ? ss : {};
+             return "string" === typeof ws && us.p.test(ws) && Number.isSafeInteger(Gs) && Gs > 0
```

#### 1291. `bundles/bloxd.io/main.js` (Changed code · before: `L23451` → after: `L23463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23463) · [Before (L23451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23451)

```diff
-                 return KN.currentUrl.removeSearchParam(FN), KN.currentUrl.removeSearchParam(fN), (0, VN.isMobileApp)() && jN(NN) ? (HN.i.setItem(dN, NN), NN) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", NN), null)
+                 return Ks.currentUrl.removeSearchParam(os), Ks.currentUrl.removeSearchParam(Zs), (0, cs.isMobileApp)() && ks(ss) ? (bs.h.setItem(Ps, ss), ss) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", ss), null)
```

#### 1292. `bundles/bloxd.io/main.js` (Changed code · before: `L23453-L23454` → after: `L23465-L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23465-L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23465-L23466) · [Before (L23453-L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23453-L23454)

```diff
-               const NN = HN.i.getItem(dN);
-               return (0, VN.isMobileApp)() && jN(NN) ? NN : null
+               const ss = bs.h.getItem(Ps);
+               return (0, cs.isMobileApp)() && ks(ss) ? ss : null
```

#### 1293. `bundles/bloxd.io/main.js` (Changed code · before: `L23459` → after: `L23471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23471) · [Before (L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23459)

```diff
-                 return KN.currentUrl.removeSearchParam(rN), "mobileIos" === uN.siteUsed && BN.test(NN) ? (HN.i.setItem(LN, NN), NN) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", NN), null)
+                 return Ks.currentUrl.removeSearchParam(Us), "mobileIos" === Es.siteUsed && qs.test(ss) ? (bs.h.setItem(xs, ss), ss) : (console.warn("Ignoring an iOS version that isn't one, or passed outside the iOS app", ss), null)
```

#### 1294. `bundles/bloxd.io/main.js` (Changed code · before: `L23461-L23462` → after: `L23473-L23474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23473-L23474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23473-L23474) · [Before (L23461-L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23461-L23462)

```diff
-               const NN = HN.i.getItem(LN);
-               return "mobileIos" === uN.siteUsed && "string" === typeof NN && BN.test(NN) ? NN : null
+               const ss = bs.h.getItem(xs);
+               return "mobileIos" === Es.siteUsed && "string" === typeof ss && qs.test(ss) ? ss : null
```

#### 1295. `bundles/bloxd.io/main.js` (Changed code · before: `L23474` → after: `L23486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23486) · [Before (L23474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23474)

```diff
-             return null === NN ? null : (0, ON.h)(XN, NN) ? NN : (console.warn("Ignoring an unknown renderer gone reason from the app", NN), null)
+             return null === ss ? null : (0, ns.j)(Cs, ss) ? ss : (console.warn("Ignoring an unknown renderer gone reason from the app", ss), null)
```

#### 1296. `bundles/bloxd.io/main.js` (Changed code · before: `L23481` → after: `L23493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23493) · [Before (L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23481)

```diff
-             return (0, ON.h)(YN, eN) ? {
+             return (0, ns.j)(ms, Gs) ? {
```

#### 1297. `bundles/bloxd.io/main.js` (Changed code · before: `L23496` → after: `L23508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23508) · [Before (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23496)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1298. `bundles/bloxd.io/main.js` (Changed code · before: `L23498-L23499` → after: `L23510-L23511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23510-L23511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23510-L23511) · [Before (L23498-L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23498-L23499)

```diff
-             b: () => TN,
-             f: () => hN,
+             c: () => Qs,
+             g: () => Ms,
```

#### 1299. `bundles/bloxd.io/main.js` (Changed code · before: `L23503-L23506` → after: `L23515-L23518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23515-L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23515-L23518) · [Before (L23503-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23503-L23506)

```diff
-           var tN = eN(435),
-             ON = eN(1160),
-             VN = eN(40),
-             uN = eN(1164);
+           var us = Gs(405),
+             ns = Gs(1101),
+             cs = Gs(41),
+             Es = Gs(1104);
```

#### 1300. `bundles/bloxd.io/main.js` (Changed code · before: `L23513` → after: `L23525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23525) · [Before (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23513)

```diff
-             return NN ? (ON = nN, fN.includes(ON) ? nN : eN ? tN ? "bothNoticeDue" : "packNoticeDue" : tN ? "webGpuNoticeDue" : null) : null;
+             return ss ? (ns = ws, Zs.includes(ns) ? ws : Gs ? us ? "bothNoticeDue" : "packNoticeDue" : us ? "webGpuNoticeDue" : null) : null;
```

#### 1301. `bundles/bloxd.io/main.js` (Changed code · before: `L23520` → after: `L23532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23532) · [Before (L23520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23520)

```diff
-             return "packsOnly" === NN ? HN : KN
+             return "packsOnly" === ss ? bs : Ks
```

#### 1302. `bundles/bloxd.io/main.js` (Changed code · before: `L23527-L23530` → after: `L23539-L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23539-L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23539-L23542) · [Before (L23527-L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23527-L23530)

```diff
-                 eN = VN.h.getItem(nN),
-                 KN = "guard" === NN && (!0 === VN.h.getItem(tN.nc) || !0 === VN.h.getItem(uN.d)),
-                 HN = !(!0 === VN.h.getItem(FN)) && !0 === VN.h.getItem(ON.e);
-               dN = rN(null !== NN, eN, HN, KN), null !== dN && dN !== eN && ("guard" === NN && (VN.h.removeItem(tN.nc), VN.h.removeItem(uN.d)), VN.h.setItem(nN, dN))
+                 Gs = cs.f.getItem(ws),
+                 Ks = "guard" === ss && (!0 === cs.f.getItem(us.kc) || !0 === cs.f.getItem(Es.d)),
+                 bs = !(!0 === cs.f.getItem(os)) && !0 === cs.f.getItem(ns.e);
+               Ps = Us(null !== ss, Gs, bs, Ks), null !== Ps && Ps !== Gs && ("guard" === ss && (cs.f.removeItem(us.kc), cs.f.removeItem(Es.d)), cs.f.setItem(ws, Ps))
```

#### 1303. `bundles/bloxd.io/main.js` (Changed code · before: `L23546` → after: `L23558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23558) · [Before (L23546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23546)

```diff
-             null !== NN && ("webGpu" !== NN && VN.h.setItem(FN, !0), dN = "paused", VN.h.setItem(BN(LN), dN))
+             null !== ss && ("webGpu" !== ss && cs.f.setItem(os, !0), Ps = "paused", cs.f.setItem(qs(xs), Ps))
```

#### 1304. `bundles/bloxd.io/main.js` (Changed code · before: `L23553` → after: `L23565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23565) · [Before (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23553)

```diff
-         }, , , , (NN, nN, eN) => {
+         }, , , (ss, ws, Gs) => {
```

#### 1305. `bundles/bloxd.io/main.js` (Changed code · before: `L23558` → after: `L23570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23570) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23558)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , , , (ss, ws, Gs) => {
```

#### 1306. `bundles/bloxd.io/main.js` (Changed code · before: `L23562-L23563` → after: `L23574-L23575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23574-L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23574-L23575) · [Before (L23562-L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23562-L23563)

```diff
-           var tN = eN(992);
-           const ON = "undefined" !== typeof navigator && (VN = navigator.userAgent, (0, tN.f)(VN));
+           var us = Gs(938);
+           const ns = "undefined" !== typeof navigator && (cs = navigator.userAgent, (0, us.e)(cs));
```

#### 1307. `bundles/bloxd.io/main.js` (Changed code · before: `L23567` → after: `L23579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23579) · [Before (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23567)

```diff
-             b: () => tN
+             c: () => us
```

#### 1308. `bundles/bloxd.io/main.js` (Changed code · before: `L23574` → after: `L23586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23586) · [Before (L23574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23574)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , (ss, ws, Gs) => {
```

#### 1309. `bundles/bloxd.io/main.js` (Changed code · before: `L23576-L23577` → after: `L23588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23588) · [Before (L23576-L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23576-L23577)

```diff
-             c: () => uN,
-             d: () => tN,
+             b: () => Es,
```

#### 1310. `bundles/bloxd.io/main.js` (Changed code · before: `L23579` → after: `L23590-L23591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23590-L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23590-L23591) · [Before (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23579)

```diff
-             i: () => ON
+             g: () => cs,
+             k: () => ns
```

#### 1311. `bundles/bloxd.io/main.js` (Changed code · before: `L23585` → after: `L23597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23597) · [Before (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23585)

```diff
-         }, , , (NN, nN, eN) => {
+         }, , , , , , , (ss, ws, Gs) => {
```

#### 1312. `bundles/bloxd.io/main.js` (Changed code · before: `L23589-L23590` → after: `L23600-L23602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23600-L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23600-L23602) · [Before (L23589-L23590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23589-L23590)

```diff
-             f: () => TN,
-             i: () => BN
+             i: () => ks,
+             k: () => Qs,
+             m: () => qs
```

#### 1313. `bundles/bloxd.io/main.js` (Changed code · before: `L23592-L23597` → after: `L23604-L23609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23604-L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23604-L23609) · [Before (L23592-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23592-L23597)

```diff
-           var tN = eN(435),
-             ON = eN(1192),
-             VN = eN(1224),
-             uN = eN(935),
-             KN = eN(40),
-             HN = eN(1241);
+           var us = Gs(405),
+             ns = Gs(1131),
+             cs = Gs(1155),
+             Es = Gs(890),
+             Ks = Gs(41),
+             bs = Gs(1181);
```

#### 1314. `bundles/bloxd.io/main.js` (Changed code · before: `L23600-L23601` → after: `L23612-L23613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23612-L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23612-L23613) · [Before (L23600-L23601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23600-L23601)

```diff
-             const NN = (0, ON.c)();
-             return "new" === NN ? "on" === uN.c.mobile_action_buttons_v2 : "kept_on" === NN
+             const ss = (0, ns.b)();
+             return "new" === ss ? "on" === Es.b.mobile_action_buttons_v2 : "kept_on" === ss
```

#### 1315. `bundles/bloxd.io/main.js` (Changed code · before: `L23606-L23607` → after: `L23618-L23619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23618-L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23618-L23619) · [Before (L23606-L23607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23606-L23607)

```diff
-               cameraFOV: VN.c,
-               cameraFOVPortrait: (0, HN.k)(),
+               cameraFOV: cs.e,
+               cameraFOVPortrait: (0, bs.l)(),
```

#### 1316. `bundles/bloxd.io/main.js` (Changed code · before: `L23613` → after: `L23625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23625) · [Before (L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23613)

```diff
-               touchEdgeGuard: "off" !== uN.c.mobile_edge_guard_v1
+               touchEdgeGuard: "off" !== Es.b.mobile_edge_guard_v1
```

#### 1317. `bundles/bloxd.io/main.js` (Changed code · before: `L23618` → after: `L23630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23630) · [Before (L23618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23618)

```diff
-             return "long" === uN.c.mobile_edge_guard_v1
+             return "long" === Es.b.mobile_edge_guard_v1
```

#### 1318. `bundles/bloxd.io/main.js` (Changed code · before: `L23624` → after: `L23636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23636) · [Before (L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23624)

```diff
-             return rN() ? LN : dN
+             return Us() ? xs : Ps
```

#### 1319. `bundles/bloxd.io/main.js` (Changed code · before: `L23632` → after: `L23644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23644) · [Before (L23632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23632)

```diff
-                 return [eN, null !== (nN = KN.h.getItem(eN)) && void 0 !== nN ? nN : tN]
+                 return [Gs, null !== (ws = Ks.f.getItem(Gs)) && void 0 !== ws ? ws : us]
```

#### 1320. `bundles/bloxd.io/main.js` (Changed code · before: `L23634` → after: `L23646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23646) · [Before (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23634)

```diff
-             return nN.cameraFOVPortrait = (0, HN.g)(), tN.Fb.includes(nN.joystickMode) || (console.warn("Dropping stored joystick mode", nN.joystickMode), KN.h.removeItem("joystickMode"), nN.joystickMode = NN.joystickMode), nN
+             return ws.cameraFOVPortrait = (0, bs.j)(), us.Bb.includes(ws.joystickMode) || (console.warn("Dropping stored joystick mode", ws.joystickMode), Ks.f.removeItem("joystickMode"), ws.joystickMode = ss.joystickMode), ws
```

#### 1321. `bundles/bloxd.io/main.js` (Changed code · before: `L23639-L23642` → after: `L23651-L23654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23651-L23654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23651-L23654) · [Before (L23639-L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23639-L23642)

```diff
-               tN = (0, HN.b)(),
-               ON = (0, HN.n)();
-             for (const VN of Object.keys(eN)) NN[VN] !== nN[VN] && "cameraFOVPortrait" !== VN && (NN[VN] === eN[VN] ? KN.h.removeItem(VN) : KN.h.setItem(VN, NN[VN]));
-             (0, HN.q)(NN, nN, tN, ON)
+               us = (0, bs.c)(),
+               ns = (0, bs.p)();
+             for (const cs of Object.keys(Gs)) ss[cs] !== ws[cs] && "cameraFOVPortrait" !== cs && (ss[cs] === Gs[cs] ? Ks.f.removeItem(cs) : Ks.f.setItem(cs, ss[cs]));
+             (0, bs.t)(ss, ws, us, ns)
```

#### 1322. `bundles/bloxd.io/main.js` (Changed code · before: `L23644` → after: `L23656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23656) · [Before (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23644)

```diff
-         }, , , (NN, nN, eN) => {
+         }, , , , , , , (ss, ws, Gs) => {
```

#### 1323. `bundles/bloxd.io/main.js` (Changed code · before: `L23646` → after: `L23658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23658) · [Before (L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23646)

```diff
-             c: () => HN
+             b: () => bs
```

#### 1324. `bundles/bloxd.io/main.js` (Changed code · before: `L23648-L23652` → after: `L23660-L23664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23660-L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23660-L23664) · [Before (L23648-L23652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23648-L23652)

```diff
-           var tN = eN(943),
-             ON = eN(125),
-             VN = eN(1200),
-             uN = eN(40);
-           const KN = new VN.d({
+           var us = Gs(896),
+             ns = Gs(100),
+             cs = Gs(1135),
+             Es = Gs(41);
+           const Ks = new cs.b({
```

#### 1325. `bundles/bloxd.io/main.js` (Changed code · before: `L23659` → after: `L23671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23671) · [Before (L23659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23659)

```diff
-                 const NN = parseFloat(uN.h.getItem("ab_p_mobile_action_buttons_v1"));
+                 const ss = parseFloat(Es.f.getItem("ab_p_mobile_action_buttons_v1"));
```

#### 1326. `bundles/bloxd.io/main.js` (Changed code · before: `L23665` → after: `L23677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23677) · [Before (L23665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23665)

```diff
-               return null !== nN ? "on" === nN ? "kept_on" : "kept_off" : NN && null === uN.h.getItem("touchActionButtons") ? ON.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
+               return null !== ws ? "on" === ws ? "kept_on" : "kept_off" : ss && null === Es.f.getItem("touchActionButtons") ? ns.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
```

#### 1327. `bundles/bloxd.io/main.js` (Changed code · before: `L23674` → after: `L23686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23686) · [Before (L23674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23674)

```diff
-         }, , , , , , , , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1328. `bundles/bloxd.io/main.js` (Changed code · before: `L23676` → after: `L23688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23688) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23676)

```diff
-             d: () => VN
+             b: () => cs
```

#### 1329. `bundles/bloxd.io/main.js` (Changed code · before: `L23678-L23679` → after: `L23690-L23691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23690-L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23690-L23691) · [Before (L23678-L23679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23678-L23679)

```diff
-           var tN = eN(40),
-             ON = eN(1208);
+           var us = Gs(41),
+             ns = Gs(1140);
```

#### 1330. `bundles/bloxd.io/main.js` (Changed code · before: `L23686-L23687` → after: `L23698-L23699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23698-L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23698-L23699) · [Before (L23686-L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23686-L23687)

```diff
-                 const NN = tN.h.getItem(this.options.storageKey);
-                 this.options.isCohort(NN) ? this.decided = NN : (this.decided = this.decideAtBoot(), this.final = ON.l.then((NN => {
+                 const ss = us.f.getItem(this.options.storageKey);
+                 this.options.isCohort(ss) ? this.decided = ss : (this.decided = this.decideAtBoot(), this.final = ns.n.then((ss => {
```

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L23697` → after: `L23709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23709) · [Before (L23697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23697)

```diff
-               const NN = this.options.decide(ON.v),
+               const ss = this.options.decide(ns.x),
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L23699` → after: `L23711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23711) · [Before (L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23699)

```diff
-               return null === nN || this.storageKeeps(NN) ? NN : nN
+               return null === ws || this.storageKeeps(ss) ? ss : ws
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L23704-L23705` → after: `L23716-L23717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23716-L23717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23716-L23717) · [Before (L23704-L23705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23704-L23705)

```diff
-                 ON = tN.h.setItem(this.options.storageKey, nN);
-               this.decided = ON || null === eN ? nN : eN
+                 ns = us.f.setItem(this.options.storageKey, ws);
+               this.decided = ns || null === Gs ? ws : Gs
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L23708-L23709` → after: `L23720-L23721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23720-L23721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23720-L23721) · [Before (L23708-L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23708-L23709)

```diff
-               const nN = tN.h.setItem(this.options.storageKey, NN);
-               return tN.h.removeItem(this.options.storageKey), nN
+               const ws = us.f.setItem(this.options.storageKey, ss);
+               return us.f.removeItem(this.options.storageKey), ws
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L23712` → after: `L23724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23724) · [Before (L23712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23712)

```diff
-         }, , , , , , , , (NN, nN, eN) => {
+         }, , , , , (ss, ws, Gs) => {
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L23714-L23717` → after: `L23726-L23729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23726-L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23726-L23729) · [Before (L23714-L23717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23714-L23717)

```diff
-             d: () => IN,
-             h: () => wN,
-             i: () => bN,
-             l: () => UN,
+             e: () => Ws,
+             f: () => ys,
+             j: () => zs,
+             n: () => ps,
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L23722` → after: `L23733-L23734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23733-L23734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23733-L23734) · [Before (L23722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23722)

```diff
-             v: () => SN,
+             u: () => Ys,
+             x: () => Vs,
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L23724` → after: `L23736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23736) · [Before (L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23724)

```diff
-             z: () => xN
+             z: () => as
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L23726-L23731` → after: `L23738-L23743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23738-L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23738-L23743) · [Before (L23726-L23731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23726-L23731)

```diff
-           var tN = eN(1218),
-             ON = eN(1071),
-             VN = eN(821),
-             uN = eN(834),
-             KN = eN(40),
-             HN = eN(1211);
+           var us = Gs(1149),
+             ns = Gs(997),
+             cs = Gs(766),
+             Es = Gs(779),
+             Ks = Gs(41),
+             bs = Gs(1145);
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L23733-L23734` → after: `L23745-L23746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23745-L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23745-L23746) · [Before (L23733-L23734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23733-L23734)

```diff
-           var fN = eN(125),
-             rN = eN(847);
+           var Zs = Gs(100),
+             Us = Gs(791);
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L23751` → after: `L23763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23763) · [Before (L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23751)

```diff
-             return (0, KN.o)(nN) ? nN : null
+             return (0, Ks.s)(ws) ? ws : null
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L23755-L23756` → after: `L23767-L23768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23767-L23768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23767-L23768) · [Before (L23755-L23756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23755-L23756)

```diff
-             const NN = KN.h.getItem(BN);
-             return "string" === typeof NN ? NN : null
+             const ss = Ks.f.getItem(qs);
+             return "string" === typeof ss ? ss : null
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L23769` → after: `L23781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23781) · [Before (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23769)

```diff
-             return null !== (NN = null !== (nN = JN(dN, hN)) && void 0 !== nN ? nN : JN(LN, RN)) && void 0 !== NN ? NN : function() {
+             return null !== (ss = null !== (ws = rs(Ps, Ms)) && void 0 !== ws ? ws : rs(xs, ls)) && void 0 !== ss ? ss : function() {
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L23771` → after: `L23783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23783) · [Before (L23771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23771)

```diff
-                 nN = KN.h.getItem(hN);
+                 ws = Ks.f.getItem(Ms);
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L23774` → after: `L23786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23786) · [Before (L23774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23774)

```diff
-                 recoveredGuestId: "string" === typeof nN ? nN : null
+                 recoveredGuestId: "string" === typeof ws ? ws : null
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L23781` → after: `L23793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23793) · [Before (L23781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23781)

```diff
-             return null !== (NN = null === (nN = iN()) || void 0 === nN ? void 0 : nN.token) && void 0 !== NN ? NN : null
+             return null !== (ss = null === (ws = Ds()) || void 0 === ws ? void 0 : ws.token) && void 0 !== ss ? ss : null
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L23785` → after: `L23797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23797) · [Before (L23785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23785)

```diff
-             return (0, tN.h)((0, ON.g)(), (0, ON.g)(), (0, ON.g)())
+             return (0, us.f)((0, ns.e)(), (0, ns.e)(), (0, ns.e)())
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L23790` → after: `L23802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23802) · [Before (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23790)

```diff
-             return null !== (nN = null === (eN = (0, tN.d)(NN)) || void 0 === eN ? void 0 : eN.x) && void 0 !== nN ? nN : null
+             return null !== (ws = null === (Gs = (0, us.b)(ss)) || void 0 === Gs ? void 0 : Gs.x) && void 0 !== ws ? ws : null
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L23797` → after: `L23809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23809) · [Before (L23797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23797)

```diff
-             const eN = null !== (NN = jN) && void 0 !== NN ? NN : ZN();
+             const Gs = null !== (ss = ks) && void 0 !== ss ? ss : Fs();
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L23807` → after: `L23819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23819) · [Before (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23807)

```diff
-             KN.h.setItem(BN, NN.token), null !== NN.recoveredGuestId ? KN.h.setItem(hN, NN.recoveredGuestId) : KN.h.removeItem(hN)
+             Ks.f.setItem(qs, ss.token), null !== ss.recoveredGuestId ? Ks.f.setItem(Ms, ss.recoveredGuestId) : Ks.f.removeItem(Ms)
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L23816` → after: `L23828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23828) · [Before (L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23816)

```diff
-             sN(dN, hN, tN), (0, rN.d)() ? YN(dN) === NN ? function() {
+             Is(Ps, Ms, us), (0, Us.f)() ? ms(Ps) === ss ? function() {
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L23819` → after: `L23831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23831) · [Before (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23819)

```diff
-               null !== gN() && (KN.h.removeItem(BN), KN.h.removeItem(hN))
+               null !== gs() && (Ks.f.removeItem(qs), Ks.f.removeItem(Ms))
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L23832` → after: `L23844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23844) · [Before (L23832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23832)

```diff
-               accountId: null !== (nN = bN(NN)) && void 0 !== nN ? nN : void 0
+               accountId: null !== (ws = zs(ss)) && void 0 !== ws ? ws : void 0
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L23838-L23839` → after: `L23850-L23851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23850-L23851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23850-L23851) · [Before (L23838-L23839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23838-L23839)

```diff
-             const tN = null !== (nN = null === (eN = iN()) || void 0 === eN ? void 0 : eN.recoveredGuestId) && void 0 !== nN ? nN : null;
-             return null !== tN && bN(NN) === tN ? tN : null
+             const us = null !== (ws = null === (Gs = Ds()) || void 0 === Gs ? void 0 : Gs.recoveredGuestId) && void 0 !== ws ? ws : null;
+             return null !== us && zs(ss) === us ? us : null
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L23843` → after: `L23855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23855) · [Before (L23843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23843)

```diff
-             return TN(null), KN.c.removeItem(dN), KN.c.removeItem(hN), KN.c.removeItem(LN, XN), KN.c.removeItem(RN, XN), KN.h.removeItem(BN), KN.h.removeItem(hN), IN.keep(null)
+             return Qs(null), Ks.c.removeItem(Ps), Ks.c.removeItem(Ms), Ks.c.removeItem(xs, Cs), Ks.c.removeItem(ls, Cs), Ks.f.removeItem(qs), Ks.f.removeItem(Ms), Ws.keep(null)
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L23846` → after: `L23858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23858) · [Before (L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23846)

```diff
-             vN = pN ? (0, VN.e)() : null,
+             Rs = ts ? (0, cs.c)() : null,
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L23895` → after: `L23907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23907) · [Before (L23895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23895)

```diff
-                     eN || (nN = new HN.c(3500, (() => {
+                     Gs || (ws = new bs.d(3500, (() => {
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L23905` → after: `L23917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23917) · [Before (L23905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23905)

```diff
-                 this.read || KN.h.setItem(FN, NN)
+                 this.read || Ks.f.setItem(os, ss)
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L23914` → after: `L23926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23926) · [Before (L23914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23914)

```diff
-                   unread: KN.h.getItem(FN) === nN
+                   unread: Ks.f.getItem(os) === ws
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L23935` → after: `L23947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23947) · [Before (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23935)

```diff
-                     await nN.request("guestBackup.store", null !== NN && void 0 !== NN ? NN : {
+                     await ws.request("guestBackup.store", null !== ss && void 0 !== ss ? ss : {
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L23938` → after: `L23950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23950) · [Before (L23938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23938)

```diff
-                     }), this.held = NN, null !== NN && NN.accountId === KN.h.getItem(FN) && KN.h.removeItem(FN)
+                     }), this.held = ss, null !== ss && ss.accountId === Ks.f.getItem(os) && Ks.f.removeItem(os)
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L23947` → after: `L23959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23959) · [Before (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23947)

```diff
-                 return void 0 === nN || null === NN || null === nN ? nN === NN : nN.token === NN.token && nN.fromRecovery === NN.fromRecovery && nN.accountId === NN.accountId
+                 return void 0 === ws || null === ss || null === ws ? ws === ss : ws.token === ss.token && ws.fromRecovery === ss.fromRecovery && ws.accountId === ss.accountId
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L23958` → after: `L23970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23970) · [Before (L23958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23958)

```diff
-                 return null !== eN && (null !== tN && tN.accountId !== eN.accountId ? (this.conflicting = eN, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (KN.h.removeItem(FN), null === tN && (this.page.re … [truncated]
+                 return null !== Gs && (null !== us && us.accountId !== Gs.accountId ? (this.conflicting = Gs, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (Ks.f.removeItem(os), null === us && (this.page.re … [truncated]
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L23962` → after: `L23974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23974) · [Before (L23962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23962)

```diff
-                 return this.repliesWithHello || this.listsGuestBackup() || null !== NN && (0, uN.j)(NN, "storeAccount")
+                 return this.repliesWithHello || this.listsGuestBackup() || null !== ss && (0, Es.i)(ss, "storeAccount")
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L23965` → after: `L23977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23977) · [Before (L23965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23965)

```diff
-                 return null !== this.appHello && (0, uN.j)(this.appHello, "guestBackup")
+                 return null !== this.appHello && (0, Es.i)(this.appHello, "guestBackup")
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L23970` → after: `L23982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23982) · [Before (L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23970)

```diff
-             }((async () => (await Promise.resolve().then((() => eN(2103)))).appBridge), {
+             }((async () => (await Promise.resolve().then((() => Gs(2045)))).appBridge), {
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L23983` → after: `L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L23995) · [Before (L23983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23983)

```diff
-             }, vN, pN && null === vN && (0, VN.i)(), pN ? (0, VN.l)() : void 0),
+             }, Rs, ts && null === Rs && (0, cs.f)(), ts ? (0, cs.i)() : void 0),
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L23993` → after: `L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24005) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23993)

```diff
-             return await kN, null !== (NN = wN()) && void 0 !== NN ? NN : QN(GN())
+             return await Ls, null !== (ss = ys()) && void 0 !== ss ? ss : vs(Os())
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L23996` → after: `L24008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24008) · [Before (L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L23996)

```diff
-           function xN() {
+           function as() {
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L24003` → after: `L24015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24015) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24003)

```diff
-         }, , , (NN, nN, eN) => {
+         }, , , , , (ss, ws, Gs) => {
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L24008` → after: `L24019-L24020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24019-L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24019-L24020) · [Before (L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24008)

```diff
-             k: () => uN
+             h: () => us,
+             l: () => Es
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L24022` → after: `L24034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24034) · [Before (L24022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24022)

```diff
-                 this.kr()
+                 this.vo()
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L24054` → after: `L24066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24066) · [Before (L24054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24054)

```diff
-         }, , , , , , , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L24056-L24058` → after: `L24068-L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24068-L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24068-L24070) · [Before (L24056-L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24056-L24058)

```diff
-             d: () => KN,
-             g: () => ON,
-             h: () => uN
+             b: () => Ks,
+             e: () => ns,
+             f: () => Es
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L24088-L24089` → after: `L24100-L24101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24100-L24101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24100-L24101) · [Before (L24088-L24089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24088-L24089)

```diff
-             C: () => gN,
-             D: () => sN,
+             B: () => gs,
+             E: () => Is,
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L24091-L24094` → after: `L24103-L24105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24103-L24105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24103-L24105) · [Before (L24091-L24094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24091-L24094)

```diff
-             J: () => CN,
-             M: () => iN,
-             c: () => uN,
-             f: () => HN,
+             I: () => Ts,
+             K: () => Ds,
+             e: () => Es,
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L24098-L24103` → after: `L24111-L24115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24111-L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24111-L24115) · [Before (L24098-L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24098-L24103)

```diff
-             q: () => JN,
-             r: () => oN,
-             u: () => cN,
-             y: () => rN
-           });
-           var tN = eN(1229);
+             s: () => Bs,
+             w: () => es,
+             z: () => Us
+           });
+           var us = Gs(1164);
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L24120` → after: `L24132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24132) · [Before (L24120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24120)

```diff
-             return fN() && (0, tN.f)(rN)
+             return Zs() && (0, us.g)(Us)
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L24154` → after: `L24166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24166) · [Before (L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24154)

```diff
-               TN = document.documentElement.clientWidth, FN = dN(), (0, tN.o)(XN), window.addEventListener("focusout", YN)
+               Qs = document.documentElement.clientWidth, os = Ps(), (0, us.r)(Cs), window.addEventListener("focusout", ms)
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L24161` → after: `L24173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24173) · [Before (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24161)

```diff
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gN()) && null !== (nN = NN.cameraFOVPortrait) && void 0 !== nN ? nN : NN.cameraFOV
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gs()) && null !== (ws = ss.cameraFOVPortrait) && void 0 !== ws ? ws : ss.cameraFOV
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L24203` → after: `L24215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24215) · [Before (L24203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24203)

```diff
-             return nN > 0 && eN > 0 ? nN / eN : 1
+             return ws > 0 && Gs > 0 ? ws / Gs : 1
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L24214` → after: `L24226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24226) · [Before (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24214)

```diff
-         }, , , , , (NN, nN, eN) => {
+         }, , , , , , , , , (ss, ws, Gs) => {
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L24216-L24221` → after: `L24228-L24233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24228-L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24228-L24233) · [Before (L24216-L24221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24216-L24221)

```diff
-             b: () => RN,
-             f: () => XN,
-             h: () => BN,
-             k: () => jN,
-             n: () => gN,
-             o: () => YN
+             e: () => ls,
+             g: () => Cs,
+             j: () => qs,
+             l: () => ks,
+             p: () => gs,
+             r: () => ms
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L24223-L24225` → after: `L24235-L24237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24235-L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24235-L24237) · [Before (L24223-L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24223-L24225)

```diff
-           var tN = eN(77),
-             ON = eN(99),
-             VN = eN(1236);
+           var us = Gs(67),
+             ns = Gs(81),
+             cs = Gs(1173);
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L24265` → after: `L24277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24277) · [Before (L24265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24265)

```diff
-             const nN = "function" === typeof window.matchMedia ? (0, VN.i)("(orientation: portrait)", NN) : null;
+             const ws = "function" === typeof window.matchMedia ? (0, cs.g)("(orientation: portrait)", ss) : null;
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L24286` → after: `L24298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24298) · [Before (L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24286)

```diff
-         }, , , , , , , (NN, nN, eN) => {
+         }, , , , , , , , , (ss, ws, Gs) => {
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L24288-L24290` → after: `L24300-L24302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24300-L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24300-L24302) · [Before (L24288-L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24288-L24290)

```diff
-             b: () => ON,
-             e: () => uN,
-             i: () => VN
+             d: () => ns,
+             f: () => Es,
+             g: () => cs
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L24292` → after: `L24304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24304) · [Before (L24292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24292)

```diff
-           var tN = eN(77);
+           var us = Gs(67);
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L24312` → after: `L24324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24324) · [Before (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24312)

```diff
-         }, , , , , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L24317-L24320` → after: `L24328-L24332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24328-L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24328-L24332) · [Before (L24317-L24320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24317-L24320)

```diff
-             g: () => jN,
-             k: () => FN,
-             n: () => LN,
-             q: () => TN
+             h: () => qs,
+             j: () => ks,
+             l: () => os,
+             p: () => xs,
+             t: () => Qs
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L24322-L24324` → after: `L24334-L24336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24334-L24336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24334-L24336) · [Before (L24322-L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24322-L24324)

```diff
-           var tN = eN(1224),
-             ON = eN(935),
-             VN = eN(40);
+           var us = Gs(1155),
+             ns = Gs(890),
+             cs = Gs(41);
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L24330` → after: `L24342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24342) · [Before (L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24330)

```diff
-             return "wide" === ON.c.portrait_fov_v1 ? uN : tN.c
+             return "wide" === ns.b.portrait_fov_v1 ? Es : us.e
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L24334` → after: `L24346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24346) · [Before (L24334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24334)

```diff
-             return null !== VN.h.getItem("cameraFOV")
+             return null !== cs.f.getItem("cameraFOV")
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L24338` → after: `L24350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24350) · [Before (L24338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24338)

```diff
-             return null !== VN.h.getItem("cameraFOVPortrait")
+             return null !== cs.f.getItem("cameraFOVPortrait")
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L24342-L24343` → after: `L24354-L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24354-L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24354-L24355) · [Before (L24342-L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24342-L24343)

```diff
-             const NN = VN.h.getItem("cameraFOV");
-             return null !== NN && !0 !== VN.h.getItem(KN) ? NN : FN()
+             const ss = cs.f.getItem("cameraFOV");
+             return null !== ss && !0 !== cs.f.getItem(Ks) ? ss : os()
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L24347-L24348` → after: `L24359-L24360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24359-L24360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24359-L24360) · [Before (L24347-L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24347-L24348)

```diff
-             const NN = VN.h.getItem(HN);
-             return "eligible" === NN || "saved" === NN ? NN : fN() || rN() ? "saved" : "eligible"
+             const ss = cs.f.getItem(bs);
+             return "eligible" === ss || "saved" === ss ? ss : Zs() || Us() ? "saved" : "eligible"
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L24357` → after: `L24369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24369) · [Before (L24357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24357)

```diff
-             return null !== (NN = VN.h.getItem("cameraFOVPortrait")) && void 0 !== NN ? NN : dN()
+             return null !== (ss = cs.f.getItem("cameraFOVPortrait")) && void 0 !== ss ? ss : Ps()
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L24362` → after: `L24374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24374) · [Before (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24362)

```diff
-             (ON || NN.cameraFOVPortrait !== nN.cameraFOVPortrait) && VN.h.setItem(HN, tN);
+             (ns || ss.cameraFOVPortrait !== ws.cameraFOVPortrait) && cs.f.setItem(bs, us);
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L24364` → after: `L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24376) · [Before (L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24364)

```diff
-             uN && !eN && VN.h.setItem(KN, !0), (NN.cameraFOVPortrait !== nN.cameraFOVPortrait || uN) && (NN.cameraFOVPortrait === dN() ? VN.h.removeItem("cameraFOVPortrait") : VN.h.setItem("cameraFOVPortrait", NN.cameraFOVPortrait))
+             Es && !Gs && cs.f.setItem(Ks, !0), (ss.cameraFOVPortrait !== ws.cameraFOVPortrait || Es) && (ss.cameraFOVPortrait === Ps() ? cs.f.removeItem("cameraFOVPortrait") : cs.f.setItem("cameraFOVPortrait", ss.cameraFOVPortrait))
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L24366` → after: `L24378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24378) · [Before (L24366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24366)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , , , , (ss, ws, Gs) => {
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L24368-L24369` → after: `L24380-L24381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24380-L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24380-L24381) · [Before (L24368-L24369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24368-L24369)

```diff
-             d: () => VN,
-             g: () => uN
+             b: () => cs,
+             e: () => Es
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L24371` → after: `L24383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24383) · [Before (L24371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24371)

```diff
-           var tN = eN(40);
+           var us = Gs(41);
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L24375` → after: `L24387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24387) · [Before (L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24375)

```diff
-             return tN.h.getItem(ON)
+             return us.f.getItem(ns)
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L24379` → after: `L24391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24391) · [Before (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24379)

```diff
-             null === NN ? tN.h.removeItem(ON) : tN.h.setItem(ON, NN)
+             null === ss ? us.f.removeItem(ns) : us.f.setItem(ns, ss)
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L24381` → after: `L24393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24393) · [Before (L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24381)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , , , , , , (ss, ws, Gs) => {
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L24383` → after: `L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24395) · [Before (L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24383)

```diff
-             c: () => rN
+             d: () => Us
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L24388` → after: `L24400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24400) · [Before (L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24388)

```diff
-             uN = `${tN}, ${ON}`,
+             Es = `${us}, ${ns}`,
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L24428` → after: `L24440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24440) · [Before (L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24428)

```diff
-         }, , , (NN, nN, eN) => {
+         }, , , , , , , (ss, ws, Gs) => {
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L24430-L24433` → after: `L24442-L24443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24442-L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24442-L24443) · [Before (L24430-L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24430-L24433)

```diff
-             b: () => XN,
-             d: () => pN,
-             e: () => IN,
-             f: () => vN,
+             c: () => Cs,
+             g: () => ts,
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L24435-L24436` → after: `L24445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24445) · [Before (L24435-L24436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24435-L24436)

```diff
-             i: () => oN,
-             m: () => yN,
+             l: () => Rs,
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L24438` → after: `L24447-L24450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24447-L24450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24447-L24450) · [Before (L24438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24438)

```diff
-             o: () => SN
+             q: () => Bs,
+             s: () => Hs,
+             t: () => Ts,
+             x: () => Vs
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L24440-L24453` → after: `L24452-L24455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24452-L24455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24452-L24455) · [Before (L24440-L24453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24440-L24453)

```diff
-           var tN = eN(1348),
-             ON = eN(143),
-             VN = eN(1292),
-             uN = eN(1295),
-             KN = eN(1301),
-             HN = eN(1307),
-             FN = eN(1316),
-             fN = eN(1320),
-             rN = eN(1340),
-             dN = eN(817),
-             LN = eN(401),
-             BN = eN(742),
-             jN = eN(435),
-             TN = eN(757),
+           var us = Gs(1292),
+             ns = Gs(123),
+             cs = Gs(1247),
+             Es = Gs(1253),
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L24455` → after: `L24457-L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24457-L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24457-L24467) · [Before (L24455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24455)

```diff
-             RN = eN(1276);
+             bs = Gs(1265),
+             os = Gs(1267),
+             Zs = Gs(1275),
+             Us = Gs(1286),
+             Ps = Gs(763),
+             xs = Gs(370),
+             qs = Gs(701),
+             ks = Gs(405),
+             Qs = Gs(716),
+             Ms = Gs(1208),
+             ls = Gs(1234);
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L24480` → after: `L24492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24492) · [Before (L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24480)

```diff
-             (0, LN.m)() || (0, dN.isDiscordClient)() && ((0, LN.h)() ? (console.log("Discord: in discord preprod, loading preprod"), NN = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), NN = "bloxd.io"));
+             (0, xs.l)() || (0, Ps.isDiscordClient)() && ((0, xs.f)() ? (console.log("Discord: in discord preprod, loading preprod"), ss = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), ss = "bloxd.io"));
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L24482-L24484` → after: `L24494-L24496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24494-L24496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24494-L24496) · [Before (L24482-L24484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24482-L24484)

```diff
-               crazyGamesNinetyNineNightsBundle: VN.e,
-               coolmathgames: uN.d,
-               preprod: KN.b,
+               crazyGamesNinetyNineNightsBundle: cs.d,
+               coolmathgames: Es.c,
+               preprod: Ks.c,
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L24486` → after: `L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24498) · [Before (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24486)

```diff
-               "bloxd.io": FN.b
+               "bloxd.io": os.d
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L24492` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24504) · [Before (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24492)

```diff
-               } if (console.log(`Aggregator is ${NN}`), "bloxd.io" === NN && RN.q) return sN = !0,
+               } if (console.log(`Aggregator is ${ss}`), "bloxd.io" === ss && ls.j) return Is = !0,
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L24499` → after: `L24511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24511) · [Before (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24499)

```diff
-                   VN = NN => !tN.has(NN) && !(0, BN.G)(ON.b[NN]) && (tN.add(NN), !0),
+                   cs = ss => !us.has(ss) && !(0, qs.H)(ns.d[ss]) && (us.add(ss), !0),
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L24517-L24518` → after: `L24529-L24530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24529-L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24529-L24530) · [Before (L24517-L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24517-L24518)

```diff
-               }(FN.b);
-             if ("bloxd.io" === NN && hN.e) {
+               }(os.d);
+             if ("bloxd.io" === ss && Ms.d) {
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L24527` → after: `L24539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24539) · [Before (L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24527)

```diff
-                   return 0 !== nN ? ON : 0 === eN ? [...ON, YN] : [...ON, ...null !== (tN = gN[eN]) && void 0 !== tN ? tN : []]
+                   return 0 !== ws ? ns : 0 === Gs ? [...ns, ms] : [...ns, ...null !== (us = gs[Gs]) && void 0 !== us ? us : []]
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L24536-L24537` → after: `L24548-L24549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24548-L24549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24548-L24549) · [Before (L24536-L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24536-L24537)

```diff
-               }(FN.b);
-               return eN = FN.b, GN = eN.homeRowSize + XN, NN
+               }(os.d);
+               return Gs = os.d, Os = Gs.homeRowSize + Cs, ss
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L24544` → after: `L24556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24556) · [Before (L24544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24544)

```diff
-             return sN ? wN : jN.Ub
+             return Is ? ys : ks.Lb
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L24557` → after: `L24569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24569) · [Before (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24557)

```diff
-               const NN = ON.b[kN];
+               const ss = ns.d[Ls];
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L24567-L24568` → after: `L24579-L24580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24579-L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24579-L24580) · [Before (L24567-L24568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24567-L24568)

```diff
-             const nN = null !== (NN = DN().availableGameNamesWithVariation.categoryGroup) && void 0 !== NN ? NN : [];
-             return (0, fN.i)(nN)
+             const ws = null !== (ss = Ss().availableGameNamesWithVariation.categoryGroup) && void 0 !== ss ? ss : [];
+             return (0, Zs.j)(ws)
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L24579-L24580` → after: `L24591-L24592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24591-L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24591-L24592) · [Before (L24579-L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24579-L24580)

```diff
-             const NN = (0, rN.c)(DN());
-             return tN.e.filter((nN => NN.includes(nN)))
+             const ss = (0, Us.b)(Ss());
+             return us.h.filter((ws => ss.includes(ws)))
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L24586-L24590` → after: `L24598-L24602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24598-L24602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24598-L24602) · [Before (L24586-L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24586-L24590)

```diff
-             const tN = new Set((0, jN.ec)(eN));
-             return [...new Set((0, rN.c)(DN()))].filter((NN => {
-               if ((0, TN.k)(NN)) return !1;
-               const VN = ON.b[NN];
-               return !(0, BN.G)(VN) && (nN(VN.title).toLowerCase().includes(eN) || nN(VN.description).toLowerCase().includes(eN) || tN.has(VN.type))
+             const us = new Set((0, ks.ac)(Gs));
+             return [...new Set((0, Us.b)(Ss()))].filter((ss => {
+               if ((0, Qs.l)(ss)) return !1;
+               const cs = ns.d[ss];
+               return !(0, qs.H)(cs) && (ws(cs.title).toLowerCase().includes(Gs) || ws(cs.description).toLowerCase().includes(Gs) || us.has(cs.type))
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L24593` → after: `L24605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24605) · [Before (L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24593)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L24595` → after: `L24607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24607) · [Before (L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24595)

```diff
-             e: () => LN,
+             d: () => xs,
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L24597-L24598` → after: `L24609-L24610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24609-L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24609-L24610) · [Before (L24597-L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24597-L24598)

```diff
-             i: () => rN,
-             l: () => TN
+             h: () => Us,
+             i: () => Qs
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L24600-L24603` → after: `L24612-L24615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24612-L24615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24612-L24615) · [Before (L24600-L24603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24600-L24603)

```diff
-           var tN = eN(1263),
-             ON = eN(935),
-             VN = eN(817),
-             uN = eN(40);
+           var us = Gs(1214),
+             ns = Gs(890),
+             cs = Gs(763),
+             Es = Gs(41);
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L24616` → after: `L24628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24628) · [Before (L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24616)

```diff
-             fN = (0, tN.b)("cg_first_screen_v1", (() => (0, tN.d)("cg_first_screen_v1"))),
+             Zs = (0, us.e)("cg_first_screen_v1", (() => (0, us.f)("cg_first_screen_v1"))),
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L24618` → after: `L24630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24630) · [Before (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24618)

```diff
-             dN = fN.inCohort ? ON.c.cg_first_screen_v1 : null,
+             Ps = Zs.inCohort ? ns.b.cg_first_screen_v1 : null,
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L24622` → after: `L24634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24634) · [Before (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24622)

```diff
-             return null !== dN && dN in HN ? dN : null
+             return null !== Ps && Ps in bs ? Ps : null
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L24626-L24627` → after: `L24638-L24639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24638-L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24638-L24639) · [Before (L24626-L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24626-L24627)

```diff
-             const NN = uN.h.getItem(KN);
-             return "number" === typeof NN && Number.isFinite(NN) ? NN : 0
+             const ss = Es.f.getItem(Ks);
+             return "number" === typeof ss && Number.isFinite(ss) ? ss : 0
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L24631` → after: `L24643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24643) · [Before (L24631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24631)

```diff
-             null !== BN() && uN.h.setItem(KN, jN() + 1)
+             null !== qs() && Es.f.setItem(Ks, ks() + 1)
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L24640-L24641` → after: `L24652-L24653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24652-L24653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24652-L24653) · [Before (L24640-L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24640-L24641)

```diff
-             b: () => dN,
-             d: () => LN
+             e: () => Ps,
+             f: () => xs
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L24643-L24648` → after: `L24655-L24660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24655-L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24655-L24660) · [Before (L24643-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24643-L24648)

```diff
-           var tN = eN(1269),
-             ON = eN(935),
-             VN = eN(817),
-             uN = eN(133),
-             KN = eN(1271),
-             HN = eN(40);
+           var us = Gs(1223),
+             ns = Gs(890),
+             cs = Gs(763),
+             Es = Gs(110),
+             Ks = Gs(1231),
+             bs = Gs(41);
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L24657` → after: `L24669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24669) · [Before (L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24657)

```diff
-             if ("undefined" === typeof window || !(0, ON.l)(NN)) return {
+             if ("undefined" === typeof window || !(0, ns.g)(ss)) return {
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L24661` → after: `L24673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24673) · [Before (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24661)

```diff
-             const eN = HN.h.getItem(FN[NN]);
+             const Gs = bs.f.getItem(os[ss]);
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L24667` → after: `L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24679) · [Before (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24667)

```diff
-               VN = HN.h.setItem(FN[NN], tN ? "in" : "out"),
+               cs = bs.f.setItem(os[ss], us ? "in" : "out"),
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L24677-L24679` → after: `L24689-L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24689-L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24689-L24691) · [Before (L24677-L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24677-L24679)

```diff
-             if ("crazygames" !== VN.siteUsed || "true" !== uN.currentUrl.getSearchParam("isFirstSession") || !KN.n || (0, tN.j)()) return !1;
-             if ((0, VN.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === NN && "in" !== HN.h.getItem(FN.classic_home_v1);
-             const eN = null !== (nN = rN) && void 0 !== nN ? nN : HN.h.getItem(fN);
+             if ("crazygames" !== cs.siteUsed || "true" !== Es.currentUrl.getSearchParam("isFirstSession") || !Ks.n || (0, us.h)()) return !1;
+             if ((0, cs.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === ss && "in" !== bs.f.getItem(os.classic_home_v1);
+             const Gs = null !== (ws = Us) && void 0 !== ws ? ws : bs.f.getItem(Zs);
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L24684` → after: `L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24696) · [Before (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24684)

```diff
-               const nN = HN.h.getItem(FN[NN]);
+               const ws = bs.f.getItem(os[ss]);
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L24686` → after: `L24698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24698) · [Before (L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24686)

```diff
-             }(LN) && (!(0, ON.l)(LN) || (rN = Math.random() < .5 ? NN : LN, HN.h.setItem(fN, rN), rN === NN))
+             }(xs) && (!(0, ns.g)(xs) || (Us = Math.random() < .5 ? ss : xs, bs.f.setItem(Zs, Us), Us === ss))
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L24688` → after: `L24700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24700) · [Before (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24688)

```diff
-         }, , , , , , (NN, nN, eN) => {
+         }, , , , , , , , , (ss, ws, Gs) => {
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L24690` → after: `L24702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24702) · [Before (L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24690)

```diff
-             b: () => dN,
+             c: () => Ps,
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L24692-L24693` → after: `L24704-L24705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24704-L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24704-L24705) · [Before (L24692-L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24692-L24693)

```diff
-             j: () => KN,
-             l: () => fN
+             h: () => Ks,
+             j: () => Zs
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L24695-L24698` → after: `L24707-L24710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24707-L24710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24707-L24710) · [Before (L24695-L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24695-L24698)

```diff
-           var tN = eN(27),
-             ON = eN(817),
-             VN = eN(133),
-             uN = eN(1271);
+           var us = Gs(25),
+             ns = Gs(763),
+             cs = Gs(110),
+             Es = Gs(1231);
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L24720` → after: `L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24732) · [Before (L24720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24720)

```diff
-                 tN.k.unsubscribe(fN), FN.delete(KN), nN()
+                 us.j.unsubscribe(Zs), os.delete(Ks), ws()
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L24725` → after: `L24737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24737) · [Before (L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24725)

```diff
-               fN = tN.k.subscribe("appManagerUpdated|gameState", (NN => {
+               Zs = us.j.subscribe("appManagerUpdated|gameState", (ss => {
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L24730` → after: `L24742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24742) · [Before (L24730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24730)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L24740` → after: `L24752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24752) · [Before (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24740)

```diff
-             o: () => HN,
+             r: () => bs,
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L24742` → after: `L24754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24754) · [Before (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24742)

```diff
-             v: () => uN
+             u: () => Es
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L24759` → after: `L24771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24771) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24759)

```diff
-         }, , , , , (NN, nN, eN) => {
+         }, , , (ss, ws, Gs) => {
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L24761` → after: `L24773-L24774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24773-L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24773-L24774) · [Before (L24761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24761)

```diff
-             e: () => rN,
+             c: () => Us,
+             g: () => bs,
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L24763-L24764` → after: `L24776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24776) · [Before (L24763-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24763-L24764)

```diff
-             m: () => fN,
-             q: () => dN
+             j: () => Ps
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L24766-L24770` → after: `L24778-L24782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24778-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24778-L24782) · [Before (L24766-L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24766-L24770)

```diff
-           var tN = eN(935),
-             ON = eN(1263),
-             VN = eN(817),
-             uN = eN(1281),
-             KN = eN(40);
+           var us = Gs(890),
+             ns = Gs(1214),
+             cs = Gs(763),
+             Es = Gs(1241),
+             Ks = Gs(41);
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L24772-L24773` → after: `L24784-L24785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24784-L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24784-L24785) · [Before (L24772-L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24772-L24773)

```diff
-           const FN = (0, ON.b)("classic_home_v1", (function() {
-               return "crazygames" === VN.siteUsed ? (0, ON.d)("classic_home_v1") : uN.g
+           const os = (0, ns.e)("classic_home_v1", (function() {
+               return "crazygames" === cs.siteUsed ? (0, ns.f)("classic_home_v1") : Es.d
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L24776-L24778` → after: `L24788-L24790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24788-L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24788-L24790) · [Before (L24776-L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24776-L24778)

```diff
-             rN = FN.inCohort ? tN.c.classic_home_v1 : null,
-             dN = "classic" === rN && !0 !== KN.h.getItem(HN) && !(0, VN.is99NightsCrazyGamesBundle)()
-         }, , , , , (NN, nN, eN) => {
+             Us = os.inCohort ? us.b.classic_home_v1 : null,
+             Ps = "classic" === Us && !0 !== Ks.f.getItem(bs) && !(0, cs.is99NightsCrazyGamesBundle)()
+         }, , , , , , , (ss, ws, Gs) => {
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L24780-L24781` → after: `L24792-L24793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24792-L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24792-L24793) · [Before (L24780-L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24780-L24781)

```diff
-             e: () => LN,
-             g: () => dN
+             c: () => xs,
+             d: () => Ps
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L24783-L24788` → after: `L24795-L24800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24795-L24800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24795-L24800) · [Before (L24783-L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24783-L24788)

```diff
-           var tN = eN(1290),
-             ON = eN(1269),
-             VN = eN(125),
-             uN = eN(1271),
-             KN = eN(40),
-             HN = eN(1208);
+           var us = Gs(1244),
+             ns = Gs(1223),
+             cs = Gs(100),
+             Es = Gs(1231),
+             Ks = Gs(41),
+             bs = Gs(1140);
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L24792` → after: `L24804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24804) · [Before (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24792)

```diff
-             return VN.featureFlags.tellsNewPlayers && uN.n && !(0, ON.j)() && !tN.e
+             return cs.featureFlags.tellsNewPlayers && Es.n && !(0, ns.h)() && !us.b
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L24796` → after: `L24808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24808) · [Before (L24796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24796)

```diff
-             const NN = KN.h.getItem(FN);
+             const ss = Ks.f.getItem(os);
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L24799` → after: `L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24811) · [Before (L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24799)

```diff
-           const dN = "undefined" !== typeof window && HN.v && fN() && !rN(),
+           const Ps = "undefined" !== typeof window && bs.x && Zs() && !Us(),
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L24802-L24803` → after: `L24814-L24815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24814-L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24814-L24815) · [Before (L24802-L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24802-L24803)

```diff
-               const NN = fN() && await HN.l;
-               return KN.h.setItem(FN, NN ? "in" : "out"), NN
+               const ss = Zs() && await bs.n;
+               return Ks.f.setItem(os, ss ? "in" : "out"), ss
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L24805` → after: `L24817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24817) · [Before (L24805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24805)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , (ss, ws, Gs) => {
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L24807-L24808` → after: `L24819-L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24819-L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24819-L24820) · [Before (L24807-L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24807-L24808)

```diff
-             e: () => tN,
-             h: () => ON
+             b: () => us,
+             f: () => ns
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L24814` → after: `L24826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24826) · [Before (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24814)

```diff
-             const nN = null !== (NN = window.bloxdRecoveryLink) && void 0 !== NN ? NN : null;
+             const ws = null !== (ss = window.bloxdRecoveryLink) && void 0 !== ss ? ss : null;
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L24817` → after: `L24829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24829) · [Before (L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24817)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , (ss, ws, Gs) => {
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L24819` → after: `L24831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24831) · [Before (L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24819)

```diff
-             e: () => tN
+             d: () => us
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L24838` → after: `L24850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24850) · [Before (L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24838)

```diff
-         }, , , (NN, nN, eN) => {
+         }, , , , , , (ss, ws, Gs) => {
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L24840` → after: `L24852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24852) · [Before (L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24840)

```diff
-             d: () => tN
+             c: () => us
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L24871` → after: `L24883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24883) · [Before (L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24871)

```diff
-         }, , , , , , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L24873` → after: `L24885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24885) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24873)

```diff
-             b: () => ON
+             c: () => ns
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L24887` → after: `L24899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24899) · [Before (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24887)

```diff
-         }, , , , , , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L24905` → after: `L24917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24917) · [Before (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24905)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , (ss, ws, Gs) => {
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L24907` → after: `L24919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24919) · [Before (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24907)

```diff
-             b: () => tN
+             d: () => us
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L24924` → after: `L24936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24936) · [Before (L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24924)

```diff
-         }, , , , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L24926-L24928` → after: `L24938-L24940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24938-L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24938-L24940) · [Before (L24926-L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24926-L24928)

```diff
-             c: () => FN,
-             f: () => fN,
-             i: () => rN
+             e: () => os,
+             i: () => Zs,
+             j: () => Us
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L24930-L24935` → after: `L24942-L24947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24942-L24947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24942-L24947) · [Before (L24930-L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24930-L24935)

```diff
-           var tN = eN(757),
-             ON = eN(1329),
-             VN = eN(1338),
-             uN = eN(762),
-             KN = eN(143);
-           const HN = new Set([...VN.f, uN.i]);
+           var us = Gs(716),
+             ns = Gs(1277),
+             cs = Gs(1282),
+             Es = Gs(725),
+             Ks = Gs(123);
+           const bs = new Set([...cs.h, Es.j]);
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L24939` → after: `L24951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24951) · [Before (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24939)

```diff
-             for (const eN of Object.keys(KN.b)) {
+             for (const Gs of Object.keys(Ks.d)) {
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L24941` → after: `L24953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24953) · [Before (L24941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24941)

```diff
-               if (!HN.has(eN) || (0, tN.k)(VN)) continue;
+               if (!bs.has(Gs) || (0, us.l)(cs)) continue;
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L24955` → after: `L24967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24967) · [Before (L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24955)

```diff
-             return null !== (nN = FN.find((nN => nN === NN))) && void 0 !== nN ? nN : null
+             return null !== (ws = os.find((ws => ws === ss))) && void 0 !== ws ? ws : null
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L24966` → after: `L24978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24978) · [Before (L24966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24966)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , (ss, ws, Gs) => {
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L24968` → after: `L24980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24980) · [Before (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24968)

```diff
-             c: () => HN,
+             e: () => bs,
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L24970` → after: `L24982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24982) · [Before (L24970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24970)

```diff
-             k: () => FN
+             j: () => os
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L24972-L24974` → after: `L24984-L24986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24984-L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24984-L24986) · [Before (L24972-L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24972-L24974)

```diff
-           var tN = eN(757),
-             ON = eN(448),
-             VN = eN(762);
+           var us = Gs(716),
+             ns = Gs(418),
+             cs = Gs(725);
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L24978` → after: `L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24990) · [Before (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24978)

```diff
-             return (0, tN.k)(NN) ? HN((0, tN.o)(NN)) : NN !== VN.e || nN ? uN.includes(NN) ? "classic_survivalFactory" : "classic" === (0, ON.sc)(NN) ? NN : (0, ON.sc)(NN) : "classic_worlds"
+             return (0, us.l)(ss) ? bs((0, us.o)(ss)) : ss !== cs.h || ws ? Es.includes(ss) ? "classic_survivalFactory" : "classic" === (0, ns.ac)(ss) ? ss : (0, ns.ac)(ss) : "classic_worlds"
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L24987` → after: `L24999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L24999) · [Before (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24987)

```diff
-             return nN && (0, ON.md)(nN) ? nN : null
+             return ws && (0, ns.Uc)(ws) ? ws : null
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L24989` → after: `L25001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25001) · [Before (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24989)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , , (ss, ws, Gs) => {
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L24991-L24992` → after: `L25003-L25004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25003-L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25003-L25004) · [Before (L24991-L24992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24991-L24992)

```diff
-             c: () => ON,
-             f: () => tN
+             e: () => ns,
+             h: () => us
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L24996` → after: `L25008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25008) · [Before (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L24996)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L25008` → after: `L25020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25020) · [Before (L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25008)

```diff
-             c: () => tN
+             b: () => us
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L25010` → after: `L25022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25022) · [Before (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25010)

```diff
-         }, , , , , , , , (NN, nN, eN) => {
+         }, , , , , , (ss, ws, Gs) => {
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L25013-L25016` → after: `L25025-L25028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25025-L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25025-L25028) · [Before (L25013-L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25013-L25016)

```diff
-             e: () => tN,
-             i: () => HN,
-             k: () => FN,
-             o: () => ON
+             h: () => us,
+             j: () => bs,
+             l: () => os,
+             m: () => ns
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L25096` → after: `L25108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25108) · [Before (L25096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25096)

```diff
-         }, , , , , , (NN, nN) => {
+         }, , (ss, ws) => {
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L25124` → after: `L25136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25136) · [Before (L25124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25124)

```diff
-         }, , , , , , , , , (NN, nN, eN) => {
+         }, , , , , , , , (ss, ws, Gs) => {
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L25126` → after: `L25138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25138) · [Before (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25126)

```diff
-             b: () => PN
+             d: () => Ns
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L25128-L25134` → after: `L25140-L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25140-L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25140-L25146) · [Before (L25128-L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25128-L25134)

```diff
-           var tN = eN(77),
-             ON = eN(1368),
-             VN = eN(1373),
-             uN = eN(2386),
-             KN = eN(1441),
-             HN = eN(125),
-             FN = eN(1354),
+           var us = Gs(67),
+             ns = Gs(1307),
+             cs = Gs(1311),
+             Es = Gs(2277),
+             Ks = Gs(1389),
+             bs = Gs(100),
+             os = Gs(1294),
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L25136-L25169` → after: `L25148-L25181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25148-L25181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25148-L25181) · [Before (L25136-L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25136-L25169)

```diff
-             rN = eN(2602),
-             dN = eN(1811),
-             LN = eN(1709),
-             BN = eN(817),
-             jN = eN(2631),
-             TN = eN(21),
-             hN = eN(435),
-             RN = eN(4138),
-             XN = eN(4206),
-             YN = eN(2015),
-             gN = eN(1676),
-             JN = eN(1666),
-             iN = eN(3916),
-             wN = eN(4214),
-             ZN = eN(4222),
-             bN = eN(2004),
- ... (18 more removed lines; see GitHub link above)
+             Us = Gs(2478),
+             Ps = Gs(1749),
+             xs = Gs(1656),
+             qs = Gs(763),
+             ks = Gs(2505),
+             Qs = Gs(22),
+             Ms = Gs(405),
+             ls = Gs(4036),
+             Cs = Gs(4111),
+             ms = Gs(1941),
+             gs = Gs(1629),
+             rs = Gs(1618),
+             Ds = Gs(3797),
+             ys = Gs(4117),
+             Fs = Gs(4126),
+             zs = Gs(1935),
+ ... (18 more added lines; see GitHub link above)
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L25180` → after: `L25192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25192) · [Before (L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25180)

```diff
-             } = (0, KN.D)(), {
+             } = (0, Ks.B)(), {
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L25183-L25185` → after: `L25195-L25197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25195-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25195-L25197) · [Before (L25183-L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25183-L25185)

```diff
-             } = (0, VN.b)();
-             (0, TN.s)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
-             const AN = (0, ON.n)(),
+             } = (0, cs.d)();
+             (0, Qs.t)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
+             const ww = (0, ns.m)(),
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L25189-L25192` → after: `L25201-L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25201-L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25201-L25204) · [Before (L25189-L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25189-L25192)

```diff
-               } = (0, YN.i)(),
-               en = (0, YN.e)(Nn).length,
-               tn = `${WN("socialBar:onlineFriendCount",{count:en})}. ${WN("socialBar:friendRequestCount",{count:nn.length})}`,
-               On = (0, DN.L)(),
+               } = (0, ms.n)(),
+               nw = (0, ms.i)(Gw).length,
+               Ew = `${ds("socialBar:onlineFriendCount",{count:nw})}. ${ds("socialBar:friendRequestCount",{count:uw.length})}`,
+               Jw = (0, Ss.H)(),
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L25196-L25197` → after: `L25208-L25209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25208-L25209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25208-L25209) · [Before (L25196-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25196-L25197)

```diff
-               } = (0, vN.i)(),
-               Kn = (0, SN.P)(),
+               } = (0, Rs.f)(),
+               bw = (0, Vs.S)(),
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L25200-L25201` → after: `L25212-L25213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25212-L25213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25212-L25213) · [Before (L25200-L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25200-L25201)

```diff
-               rn = null !== (nN = null === Fn || void 0 === Fn ? void 0 : Fn.querySelector(".TitleContainer")) && void 0 !== nN ? nN : null,
-               dn = null !== (eN = null === Fn || void 0 === Fn ? void 0 : Fn.querySelector(".HomeHeaderRightContainer")) && void 0 !== eN ? eN : null,
+               Pw = null !== (ws = null === Zw || void 0 === Zw ? void 0 : Zw.querySelector(".TitleContainer")) && void 0 !== ws ? ws : null,
+               xw = null !== (Gs = null === Zw || void 0 === Zw ? void 0 : Zw.querySelector(".HomeHeaderRightContainer")) && void 0 !== Gs ? Gs : null,
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L25208` → after: `L25220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25220) · [Before (L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25208)

```diff
-               Tn = (0, xN.j)(),
+               Mw = (0, as.j)(),
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L25216-L25219` → after: `L25228-L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25228-L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25228-L25231) · [Before (L25216-L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25216-L25219)

```diff
-                   return nN && ((0, GN.W)(), (0, iN.f)().then((NN => {
-                     ON || 0 === NN.length || "popup" === (0, wN.e)((0, ZN.g)(NN[0]), {
-                       gameState: TN.d.get("gameState"),
-                       isMenuOpen: (0, bN.s)()
+                   return ws && ((0, Os.O)(), (0, Ds.d)().then((ss => {
+                     ns || 0 === ss.length || "popup" === (0, ys.d)((0, Fs.h)(ss[0]), {
+                       gameState: Qs.e.get("gameState"),
+                       isMenuOpen: (0, zs.j)()
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L25232` → after: `L25244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25244) · [Before (L25232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25232)

```diff
-                     ON = !0, clearTimeout(tN), eN && eN.tearDownNotification(), nN && (0, GN.Y)()
+                     ns = !0, clearTimeout(us), Gs && Gs.tearDownNotification(), ws && (0, Os.S)()
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L25238` → after: `L25250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25250) · [Before (L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25238)

```diff
-               Yn = Xn && (0, cN.jsx)(gN.g, {
+               gw = mw && (0, es.jsx)(gs.e, {
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L25249-L25251` → after: `L25261-L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25261-L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25261-L25263) · [Before (L25249-L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25249-L25251)

```diff
-                   ...MN.d,
-                   onPointerEnter: DN.n,
-                   onPointerDown: DN.n,
+                   ...hs.g,
+                   onPointerEnter: Ss.p,
+                   onPointerDown: Ss.p,
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L25253` → after: `L25265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25265) · [Before (L25253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25253)

```diff
-                     un && (0, vN.h)("homeHeader", NN.target), (0, DN.m)({
+                     jw && (0, Rs.c)("homeHeader", ss.target), (0, Ss.n)({
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L25255` → after: `L25267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25267) · [Before (L25255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25255)

```diff
-                       source: (0, SN.l)(un, Hn, "homeHeader")
+                       source: (0, Vs.p)(jw, ow, "homeHeader")
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L25258` → after: `L25270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25270) · [Before (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25258)

```diff
-                   children: [(0, cN.jsx)(pN.O, {}), (0, cN.jsx)(LN.d, {
+                   children: [(0, es.jsx)(ts.R, {}), (0, es.jsx)(xs.e, {
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L25264` → after: `L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25276) · [Before (L25264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25264)

```diff
-                   }), Hn && (0, cN.jsx)(kN.b, {
+                   }), ow && (0, es.jsx)(Ls.e, {
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L25268` → after: `L25280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25280) · [Before (L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25268)

```diff
-                   }), un && (0, cN.jsx)(vN.e, {
+                   }), jw && (0, es.jsx)(Rs.b, {
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L25278-L25279` → after: `L25290-L25291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25290-L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25290-L25291) · [Before (L25278-L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25278-L25279)

```diff
-                 TN.d.set({
-                   openEverythingMenuName: hN.o.SETTINGS
+                 Qs.e.set({
+                   openEverythingMenuName: Ms.u.SETTINGS
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L25306` → after: `L25318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25318) · [Before (L25306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25306)

```diff
-                       ...MN.d,
+                       ...hs.g,
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L25308-L25309` → after: `L25320-L25321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25320-L25321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25320-L25321) · [Before (L25308-L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25308-L25309)

```diff
-                         TN.d.set({
-                           openEverythingMenuName: hN.o.SETTINGS,
+                         Qs.e.set({
+                           openEverythingMenuName: Ms.u.SETTINGS,
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L25313` → after: `L25325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25325) · [Before (L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25313)

```diff
-                       children: [EN ? (0, cN.jsx)(LN.d, {
+                       children: [Xs ? (0, es.jsx)(xs.e, {
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L25315` → after: `L25327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25327) · [Before (L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25315)

```diff
-                       }) : qN ? (0, cN.jsx)(dN.c, {
+                       }) : sw ? (0, es.jsx)(Ps.d, {
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L25323` → after: `L25335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25335) · [Before (L25323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25323)

```diff
-                         children: (0, cN.jsx)(LN.d, {
+                         children: (0, es.jsx)(xs.e, {
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L25331` → after: `L25343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25343) · [Before (L25331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25331)

```diff
-                       children: [(0, cN.jsx)(rN.c, {}), EN && !qN && !zN.isLoggedIn() && (0, cN.jsxs)("div", {
+                       children: [(0, es.jsx)(Us.b, {}), Xs && !sw && !is.isLoggedIn() && (0, es.jsxs)("div", {
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L25333` → after: `L25345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25345) · [Before (L25333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25333)

```diff
-                         children: [(0, cN.jsx)(LN.d, {
+                         children: [(0, es.jsx)(xs.e, {
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L25340` → after: `L25352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25352) · [Before (L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25340)

```diff
-                         ...MN.d,
+                         ...hs.g,
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L25342` → after: `L25354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25354) · [Before (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25342)

```diff
-                         children: (0, cN.jsx)(dN.c, {
+                         children: (0, es.jsx)(Ps.d, {
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L25354` → after: `L25366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25366) · [Before (L25354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25354)

```diff
-                         ...MN.d,
+                         ...hs.g,
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L25362-L25364` → after: `L25374-L25376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25374-L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25374-L25376) · [Before (L25362-L25364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25362-L25364)

```diff
-                       onPointerEnter: DN.n,
-                       onPointerDown: DN.n,
-                       children: [(0, cN.jsx)(QN.c, {
+                       onPointerEnter: Ss.p,
+                       onPointerDown: Ss.p,
+                       children: [(0, es.jsx)(vs.d, {
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L25366` → after: `L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25378) · [Before (L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25366)

```diff
-                       }), null !== Tn && (0, cN.jsx)(aN.e, {
+                       }), null !== Mw && (0, es.jsx)(fs.d, {
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L25368` → after: `L25380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25380) · [Before (L25368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25368)

```diff
-                         labelKeys: (0, lN.t)(Date.now()).socialBarKeys,
+                         labelKeys: (0, Ys.l)(Date.now()).socialBarKeys,
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L25372` → after: `L25384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25384) · [Before (L25372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25372)

```diff
-                     }), HN.featureFlags.useSocialFeatures && !EN && (0, cN.jsx)(gN.g, {
+                     }), bs.featureFlags.useSocialFeatures && !Xs && (0, es.jsx)(gs.e, {
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L25394` → after: `L25406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25406) · [Before (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25394)

```diff
-                         ...MN.d,
+                         ...hs.g,
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L25396-L25397` → after: `L25408-L25409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25408-L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25408-L25409) · [Before (L25396-L25397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25396-L25397)

```diff
-                           TN.d.set({
-                             openEverythingMenuName: hN.o.SOCIAL
+                           Qs.e.set({
+                             openEverythingMenuName: Ms.u.SOCIAL
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L25400` → after: `L25412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25412) · [Before (L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25400)

```diff
-                         children: [(0, cN.jsx)(LN.d, {
+                         children: [(0, es.jsx)(xs.e, {
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L25405` → after: `L25417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25417) · [Before (L25405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25405)

```diff
-                   }), (0, cN.jsx)(XN.e, {
+                   }), (0, es.jsx)(Cs.b, {
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L25411` → after: `L25423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25423) · [Before (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25411)

```diff
-                     children: [!AN && (0, cN.jsx)(RN.d, {
+                     children: [!ww && (0, es.jsx)(ls.e, {
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L25428` → after: `L25440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25440) · [Before (L25428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25428)

```diff
-             e: () => uN,
+             c: () => Es,
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L25430-L25432` → after: `L25442-L25444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25442-L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25442-L25444) · [Before (L25430-L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25430-L25432)

```diff
-             j: () => ON,
-             k: () => VN,
-             n: () => HN
+             i: () => ns,
+             l: () => cs,
+             m: () => bs
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L25434` → after: `L25446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25446) · [Before (L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25434)

```diff
-           var tN = eN(1229);
+           var us = Gs(1164);
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L25444` → after: `L25456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25456) · [Before (L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25444)

```diff
-             KN = `(orientation: landscape) and (max-height: ${uN}px)`;
+             Ks = `(orientation: landscape) and (max-height: ${Es}px)`;
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L25447` → after: `L25459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25459) · [Before (L25447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25447)

```diff
-             return (0, tN.n)(tN.h)
+             return (0, us.p)(us.j)
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L25449` → after: `L25461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25461) · [Before (L25449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25449)

```diff
-         }, , , , , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L25451` → after: `L25463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25463) · [Before (L25451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25451)

```diff
-             b: () => LN
+             d: () => xs
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L25453-L25456` → after: `L25465-L25468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25465-L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25465-L25468) · [Before (L25453-L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25453-L25456)

```diff
-           var tN = eN(77),
-             ON = eN(99),
-             VN = eN(27),
-             uN = eN(1375);
+           var us = Gs(67),
+             ns = Gs(81),
+             cs = Gs(25),
+             Es = Gs(1315);
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L25474` → after: `L25486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25486) · [Before (L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25474)

```diff
-             return (0, tN.useEffect)((() => (FN || (FN = !0, VN.k.subscribe("userContextUpdated", (NN => {
+             return (0, us.useEffect)((() => (os || (os = !0, cs.j.subscribe("userContextUpdated", (ss => {
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L25479` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25491) · [Before (L25479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25479)

```diff
-             })), VN.k.subscribe("userContextIsUpdating", (() => {
+             })), cs.j.subscribe("userContextIsUpdating", (() => {
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L25500` → after: `L25512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25512) · [Before (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25500)

```diff
-         }, , (NN, nN, eN) => {
+         }, , , , (ss, ws, Gs) => {
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L25524-L25525` → after: `L25536-L25537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25536-L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25536-L25537) · [Before (L25524-L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25524-L25525)

```diff
-           var tN = eN(1218),
-             ON = eN(1377),
+           var us = Gs(1149),
+             ns = Gs(1320),
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L25527-L25533` → after: `L25539-L25545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25539-L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25539-L25545) · [Before (L25527-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25527-L25533)

```diff
-             uN = eN(730),
-             KN = eN(748),
-             HN = eN(1425),
-             FN = eN(2350),
-             fN = eN(728),
-             rN = eN(416),
-             dN = eN(762);
+             Es = Gs(676),
+             Ks = Gs(710),
+             bs = Gs(1375),
+             os = Gs(2242),
+             Zs = Gs(674),
+             Us = Gs(381),
+             Ps = Gs(725);
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L25538-L25540` → after: `L25550-L25552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25550-L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25550-L25552) · [Before (L25538-L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25538-L25540)

```diff
-           var BN = eN(143),
-             jN = eN(757),
-             TN = eN(423);
+           var qs = Gs(123),
+             ks = Gs(716),
+             Qs = Gs(394);
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L25544` → after: `L25556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25556) · [Before (L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25544)

```diff
-             const ON = null === (tN = BN.b[nN]) || void 0 === tN ? void 0 : tN.recentlyPlayedAs;
+             const ns = null === (us = qs.d[ws]) || void 0 === us ? void 0 : us.recentlyPlayedAs;
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L25546` → after: `L25558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25558) · [Before (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25546)

```diff
-             VN = (0, jN.k)(nN) ? {
+             cs = (0, ks.l)(ws) ? {
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L25551` → after: `L25563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25563) · [Before (L25551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25551)

```diff
-             } : "classic" === nN && eN && !(0, TN.E)(eN) ? {
+             } : "classic" === ws && Gs && !(0, Qs.C)(Gs) ? {
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L25557` → after: `L25569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25569) · [Before (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25557)

```diff
-               gameNameWithVariation: null !== ON && void 0 !== ON ? ON : nN,
+               gameNameWithVariation: null !== ns && void 0 !== ns ? ns : ws,
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L25583` → after: `L25595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25595) · [Before (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25583)

```diff
-             }(NN, VN, !!eN && (0, TN.s)(eN) === dN.c.STANDARD && !ON ? eN : void 0)
+             }(ss, cs, !!Gs && (0, Qs.p)(Gs) === Ps.c.STANDARD && !ns ? Gs : void 0)
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L25585-L25586` → after: `L25597-L25598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25597-L25598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25597-L25598) · [Before (L25585-L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25585-L25586)

```diff
-           var RN = eN(27),
-             XN = eN(1380);
+           var ls = Gs(25),
+             Cs = Gs(1328);
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L25600` → after: `L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25612) · [Before (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25600)

```diff
-               return nN instanceof Error ? nN : JN(nN)
+               return ws instanceof Error ? ws : rs(ws)
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L25661-L25662` → after: `L25673-L25674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25673-L25674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25673-L25674) · [Before (L25661-L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25661-L25662)

```diff
-                 }).intervalCap && NN.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${NN.intervalCap?.toString()??""}\` (${typeof NN.intervalCap})`);
-               if (void 0 === NN.interval || !(Number.isFinite(NN.interval) && NN.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${NN.interval?.toString()??""}\` (${typeof NN.interval})`);
+                 }).intervalCap && ss.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${ss.intervalCap?.toString()??""}\` (${typeof ss.intervalCap})`);
+               if (void 0 === ss.interval || !(Number.isFinite(ss.interval) && ss.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${ss.interval?.toString()??""}\` (${typeof ss.interval})`);
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L25684` → after: `L25696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25696) · [Before (L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25684)

```diff
-                 this.#tN = this.#nN ? this.#fN : 0
+                 this.#us = this.#ws ? this.#Zs : 0
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L25705` → after: `L25717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25717) · [Before (L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25705)

```diff
-               0 === this.#tN && 0 === this.#fN && this.#KN && (clearInterval(this.#KN), this.#KN = void 0), this.#tN = this.#nN ? this.#fN : 0, this.#JN()
+               0 === this.#us && 0 === this.#Zs && this.#Ks && (clearInterval(this.#Ks), this.#Ks = void 0), this.#us = this.#ws ? this.#Zs : 0, this.#rs()
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L25714` → after: `L25726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25726) · [Before (L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25714)

```diff
-               if (!("number" === typeof NN && NN >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${NN}\` (${typeof NN})`);
+               if (!("number" === typeof ss && ss >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ss}\` (${typeof ss})`);
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L25752` → after: `L25764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25764) · [Before (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25752)

```diff
-                         if ("number" !== typeof eN || 1 !== Math.sign(eN)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${eN}\``);
+                         if ("number" !== typeof Gs || 1 !== Math.sign(Gs)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${Gs}\``);
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L25768` → after: `L25780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25780) · [Before (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25768)

```diff
-                           } else "function" === typeof NN.cancel && NN.cancel(), !1 === ON ? KN() : ON instanceof Error ? HN(ON) : (FN.message = ON ?? `Promise timed out after ${eN} milliseconds`, HN(FN))
+                           } else "function" === typeof ss.cancel && ss.cancel(), !1 === ns ? Ks() : ns instanceof Error ? bs(ns) : (os.message = ns ?? `Promise timed out after ${Gs} milliseconds`, bs(os))
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L25838` → after: `L25850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25850) · [Before (L25838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25838)

```diff
-           var bN = eN(1385),
+           var zs = Gs(1332),
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L25840-L25858` → after: `L25852-L25870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25852-L25870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25852-L25870) · [Before (L25840-L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25840-L25858)

```diff
-             sN = eN(40),
-             cN = (eN(1406), eN(1413)),
-             oN = eN(1421),
-             yN = eN(1434),
-             CN = eN(1593),
-             MN = eN(1602),
-             DN = eN(1635);
-           var pN = eN(2378),
-             vN = eN(1666),
-             IN = eN(1448),
-             SN = eN(742),
-             kN = eN(1485),
-             UN = eN(2146),
-             QN = eN(1441),
-             lN = eN(817),
-             xN = eN(2179),
- ... (3 more removed lines; see GitHub link above)
+             Is = Gs(41),
+             es = (Gs(1351), Gs(1355)),
+             Bs = Gs(1371),
+             Hs = Gs(1383),
+             Ts = Gs(1542),
+             hs = Gs(1552),
+             Ss = Gs(1583);
+           var ts = Gs(2269),
+             Rs = Gs(1618),
+             Ws = Gs(1396),
+             Vs = Gs(701),
+             Ls = Gs(1436),
+             ps = Gs(2088),
+             vs = Gs(1389),
+             Ys = Gs(763),
+             as = Gs(2114),
+ ... (3 more added lines; see GitHub link above)
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L25873` → after: `L25885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25885) · [Before (L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25873)

```diff
-               return tN = !0 === eN.deleted ? this.deletedReplacement(NN) : null, null === tN ? eN : await nN(tN, (() => {}))
+               return us = !0 === Gs.deleted ? this.deletedReplacement(ss) : null, null === us ? Gs : await ws(us, (() => {}))
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L25876-L25877` → after: `L25888-L25889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25888-L25889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25888-L25889) · [Before (L25876-L25877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25876-L25877)

```diff
-               if (!(NN instanceof uN.e && 401 === NN.httpCode)) return null;
-               const eN = (0, PN.h)();
+               if (!(ss instanceof Es.c && 401 === ss.httpCode)) return null;
+               const Gs = (0, Ns.f)();
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L25881` → after: `L25893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25893) · [Before (L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25881)

```diff
-               return null !== ON && (console.error(`guest_token_fallback: the index refused recovered guest ${tN}'s token, so the page plays as a fresh guest`), (0, EN.c)((0, PN.i)(ON))), ON
+               return null !== ns && (console.error(`guest_token_fallback: the index refused recovered guest ${us}'s token, so the page plays as a fresh guest`), (0, Xs.i)((0, Ns.j)(ns))), ns
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L25884` → after: `L25896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25896) · [Before (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25884)

```diff
-               const nN = (0, PN.h)();
+               const ws = (0, Ns.f)();
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L25886-L25887` → after: `L25898-L25899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25898-L25899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25898-L25899) · [Before (L25886-L25887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25886-L25887)

```diff
-               const eN = "none" === PN.d.state() ? null : this.freshGuest("deleted");
-               return null !== eN && console.warn(`guest_token_fallback: the page's guest ${(0,PN.i)(NN)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), eN
+               const Gs = "none" === Ns.e.state() ? null : this.freshGuest("deleted");
+               return null !== Gs && console.warn(`guest_token_fallback: the page's guest ${(0,Ns.j)(ss)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Gs
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L25893-L25894` → after: `L25905-L25906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25905-L25906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25905-L25906) · [Before (L25893-L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25893-L25894)

```diff
-           var WN = eN(2184),
-             zN = eN(1572);
+           var ds = Gs(2123),
+             is = Gs(1527);
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L25896-L25899` → after: `L25908-L25911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25908-L25911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25908-L25911) · [Before (L25896-L25899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25896-L25899)

```diff
-           var AN = eN(1496),
-             Nn = eN(2074),
-             nn = eN(2190),
-             en = eN(2058);
+           var ww = Gs(1454),
+             Gw = Gs(2007),
+             uw = Gs(2128),
+             nw = Gs(1993);
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L25903` → after: `L25915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25915) · [Before (L25903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25903)

```diff
-             return NN instanceof uN.e && 435 === NN.httpCode ? NN.responseBody : null
+             return ss instanceof Es.c && 435 === ss.httpCode ? ss.responseBody : null
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L25934` → after: `L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25946) · [Before (L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25934)

```diff
-             const nN = (0, AN.b)(NN.name, !aN.featureFlags.canSeeRealPlayerNames),
+             const ws = (0, ww.c)(ss.name, !fs.featureFlags.canSeeRealPlayerNames),
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L25968` → after: `L25980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25980) · [Before (L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25968)

```diff
-                   typedConfirm: (0, QN.x)(kN.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, vs.z)(Ls.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L25980` → after: `L25992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25992) · [Before (L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25980)

```diff
-                 const eN = await (0, Nn.c)(`${IN.clientSideServerUrls.indexUrl}${NN}`, {
+                 const Gs = await (0, Gw.e)(`${Ws.clientSideServerUrls.indexUrl}${ss}`, {
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L25983` → after: `L25995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L25995) · [Before (L25983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25983)

```diff
-                 if (eN.status >= 500) throw new uN.e(eN.status, `${eN.status} ${NN}`, null, null, null, (0, en.g)(eN));
+                 if (Gs.status >= 500) throw new Es.c(Gs.status, `${Gs.status} ${ss}`, null, null, null, (0, nw.e)(Gs));
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L25989` → after: `L26001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L26001) · [Before (L25989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25989)

```diff
-               console.error(`Failed to post ${NN}:`, tN), eN = "accountDeletion:failed"
+               console.error(`Failed to post ${ss}:`, us), Gs = "accountDeletion:failed"
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L25996-L26007` → after: `L26008-L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26008-L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L26008-L26019) · [Before (L25996-L26007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L25996-L26007)

```diff
-           var Fn = eN(2103),
-             fn = eN(21),
-             rn = eN(860),
-             dn = eN(2111),
-             Ln = eN(2130),
-             Bn = eN(2196),
-             jn = eN(2236),
-             Tn = eN(2263),
-             hn = eN(1060),
-             Rn = eN(1459),
-             Xn = eN(1596);
-           const Yn = dn.b.requests["appCheck.getToken"].timeoutMs;
+           var Zw = Gs(2045),
+             Uw = Gs(22),
+             Pw = Gs(799),
+             xw = Gs(2055),
+             qw = Gs(2066),
+             kw = Gs(2132),
+             Qw = Gs(2155),
+             Mw = Gs(2170),
+             lw = Gs(987),
+             Cw = Gs(1412),
+             mw = Gs(1546);
+           const gw = xw.d.requests["appCheck.getToken"].timeoutMs;
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L26012-L26013` → after: `L26024-L26025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26024-L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L26024-L26025) · [Before (L26012-L26013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L26012-L26013)

```diff
-               if (NN instanceof uN.e) return String(NN.httpCode);
-               if (NN instanceof Ln.c && "timeout" === NN.code) return;
+               if (ss instanceof Es.c) return String(ss.httpCode);
+               if (ss instanceof qw.e && "timeout" === ss.code) return;
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L26016` → after: `L26028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L26028) · [Before (L26016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L26016)

```diff
-             (0, Bn.reportClientError)("app_check", nN, void 0 === eN ? NN : `${NN}_${eN}`)
+             (0, kw.reportClientError)("app_check", ws, void 0 === Gs ? ss : `${ss}_${Gs}`)
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L26022` → after: `L26034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L26034) · [Before (L26022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L26022)

```diff
-               } = await (0, Tn.b)(Yn);
+               } = await (0, Mw.e)(gw);
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L26029` → after: `L26041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L26041) · [Before (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L26029)

```diff
-                 return NN instanceof Ln.c && "failed" === NN.code ? "failed" : NN instanceof Ln.c && "timeout" === NN.code ? "timeout" : "error"
+                 return ss instanceof qw.e && "failed" === ss.code ? "failed" : ss instanceof qw.e && "timeout" === ss.code ? "timeout" : "error"
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L26057` → after: `L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/main.js#L26069) · [Before (L26057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/main.js#L26057)

```diff
-             return NN >= 0 && NN < 18e4 ? wn : null
+             return ss >= 0 && ss < 18e4 ? yw : null
```
