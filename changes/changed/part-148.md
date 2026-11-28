# Changed — Bundle Modifications Report (Part 148 / 155)

- **Updated at**: `2026-11-29T03:52 JST`
- **Part**: `148 / 155` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 147](part-147.md) · [Part 149 →](part-149.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (2ftl9.b431fc5e → 75ii39.2d2d305d · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1085 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 842. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7417-L7418` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7287-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7287-L7288) · [Before (L7417-L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7417-L7418)

```diff
-             const dt = Math.max(tt, null !== (jt = zt) && void 0 !== jt ? jt : tt);
-             (0, Rt.g)("ready", Math.max(0, (null !== (bt = lt) && void 0 !== bt ? bt : dt) - dt) / 1e3)
+             const eJ = Math.max(JJ, null !== (ZJ = IJ) && void 0 !== ZJ ? ZJ : JJ);
+             (0, jJ.j)("ready", Math.max(0, (null !== (cJ = wJ) && void 0 !== cJ ? cJ : eJ) - eJ) / 1e3)
```

#### 843. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7420` → after: `L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7290) · [Before (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7420)

```diff
-           if (null !== lt && null !== Bt ? (0, Tt.w)("wasm_core_ready", Bt) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), tt.target.session && (0, EK.c)(tt.target.session.gameNameWithVariation)) null === (Mt = iD) || void 0 === Mt || Mt … [truncated]
+           if (null !== wJ && null !== LJ ? (0, CJ.w)("wasm_core_ready", LJ) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), JJ.target.session && (0, rn.b)(JJ.target.session.gameNameWithVariation)) null === (vJ = wP) || void 0 === vJ || vJ … [truncated]
```

#### 844. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7423` → after: `L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7293) · [Before (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7423)

```diff
-           kind: "Gt"
+           kind: "QJ"
```

#### 845. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7438` → after: `L7308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7308) · [Before (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7438)

```diff
-             pt = null !== (jt = null === (bt = tt.session) || void 0 === bt ? void 0 : bt.gameNameWithVariation) && void 0 !== jt ? jt : null;
+             SJ = null !== (ZJ = null === (cJ = JJ.session) || void 0 === cJ ? void 0 : cJ.gameNameWithVariation) && void 0 !== ZJ ? ZJ : null;
```

#### 846. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7444` → after: `L7314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7314) · [Before (L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7444)

```diff
-             (0, wj.k)(Vt, (0, wj.h)(qt))
+             (0, UZ.f)(hJ, (0, UZ.e)(sJ))
```

#### 847. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7453` → after: `L7323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7323) · [Before (L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7453)

```diff
-             if (jt.warmBeforeJoin(Hq(null !== (nt = null === (ot = tt.session) || void 0 === ot ? void 0 : ot.gameNameWithVariation) && void 0 !== nt ? nt : null), Xb.m.Play), tt.session && null !== xD) {
+             if (ZJ.warmBeforeJoin(zs(null !== (tJ = null === (gJ = JJ.session) || void 0 === gJ ? void 0 : gJ.gameNameWithVariation) && void 0 !== tJ ? tJ : null), yc.q.Play), JJ.session && null !== KP) {
```

#### 848. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7455` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7325) · [Before (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7455)

```diff
-               if ((0, UK.p)("webgpuloss")) {
+               if ((0, Mn.r)("webgpuloss")) {
```

#### 849. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7458` → after: `L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7328) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7458)

```diff
-                 (0, GK.c)((tt => tt.noteWasmJoin(bt, jt, dt)))
+                 (0, Yn.b)((JJ => JJ.noteWasmJoin(cJ, ZJ, eJ)))
```

#### 850. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7464` → after: `L7334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7334) · [Before (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7464)

```diff
-             }] = await sQ(Promise.all([(0, Et.o)(jt), cQ(tt), null === Dt || void 0 === Dt ? void 0 : Dt(), zQ()]), Vt.signal), dt = tt.session, qt = dt ? {
+             }] = await dF(Promise.all([(0, DJ.i)(ZJ), kF(JJ), null === PJ || void 0 === PJ ? void 0 : PJ(), AF()]), hJ.signal), eJ = JJ.session, sJ = eJ ? {
```

#### 851. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7483` → after: `L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7353) · [Before (L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7483)

```diff
-                 return void 0 === jt ? tt : HQ(new bj.b(tt.message, tt.stage, jt.code, null, tt.socketOpened), tt)
+                 return void 0 === ZJ ? JJ : GF(new ZZ.b(JJ.message, JJ.stage, ZJ.code, null, JJ.socketOpened), JJ)
```

#### 852. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7495-L7496` → after: `L7365-L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7365-L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7365-L7366) · [Before (L7495-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7495-L7496)

```diff
-                 game: null !== (bt = null === qt || void 0 === qt ? void 0 : qt.gameNameWithVariation) && void 0 !== bt ? bt : tt.roomName,
-                 lobby: String(null !== Kt && void 0 !== Kt ? Kt : null),
+                 game: null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ.gameNameWithVariation) && void 0 !== cJ ? cJ : JJ.roomName,
+                 lobby: String(null !== nJ && void 0 !== nJ ? nJ : null),
```

#### 853. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7498` → after: `L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7368) · [Before (L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7498)

```diff
-                 postCookies: null !== (dt = tt.postCookies) && void 0 !== dt ? dt : null
+                 postCookies: null !== (eJ = JJ.postCookies) && void 0 !== eJ ? eJ : null
```

#### 854. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7506` → after: `L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7376) · [Before (L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7506)

```diff
-                 game: null !== (it = null === (Rt = tt.session) || void 0 === Rt ? void 0 : Rt.gameNameWithVariation) && void 0 !== it ? it : "",
+                 game: null !== (qJ = null === (jJ = JJ.session) || void 0 === jJ ? void 0 : jJ.gameNameWithVariation) && void 0 !== qJ ? qJ : "",
```

#### 855. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7508` → after: `L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7378) · [Before (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7508)

```diff
-                 rejoinedAt: Qt ? pt : null,
+                 rejoinedAt: xJ ? SJ : null,
```

#### 856. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7550` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7420) · [Before (L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7550)

```diff
-                           console.warn(`${SW} the held seat of a game left while it reconnected couldn't be released`, qt)
+                           console.warn(`${QW} the held seat of a game left while it reconnected couldn't be released`, sJ)
```

#### 857. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7555` → after: `L7425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7425) · [Before (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7555)

```diff
-                     jU: tt => {
+                     oV: JJ => {
```

#### 858. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7571-L7572` → after: `L7441-L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7441-L7442) · [Before (L7571-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7571-L7572)

```diff
-                         console.warn(`${SW} gave up reconnecting (${bt.reason}, ${bt.attempts} attempts)`, bt.lastError), (0, Vd.reportReconnectGaveUp)(bt, QD);
-                         const Kt = null !== (dt = null === (qt = Ta) || void 0 === qt ? void 0 : qt.rejoin) && void 0 !== dt ? dt : null;
+                         console.warn(`${QW} gave up reconnecting (${cJ.reason}, ${cJ.attempts} attempts)`, cJ.lastError), (0, ie.reportReconnectGaveUp)(cJ, hP);
+                         const nJ = null !== (eJ = null === (sJ = px) || void 0 === sJ ? void 0 : sJ.rejoin) && void 0 !== eJ ? eJ : null;
```

#### 859. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7591` → after: `L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7461) · [Before (L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7591)

```diff
-               }(Ct, tt.endpoint), performance.mark(eW), (0, Tt.w)("wasm_joined", pt), jt.warmBeforeJoin(new Uint32Array, Xb.m.Joined), setTimeout((() => {
+               }(FJ, JJ.endpoint), performance.mark(YW), (0, CJ.w)("wasm_joined", SJ), ZJ.warmBeforeJoin(new Uint32Array, yc.q.Joined), setTimeout((() => {
```

#### 860. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7593` → after: `L7463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7463) · [Before (L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7593)

```diff
-               }), 0), vQ(), console.info(`${SW} joined ${tt.roomName} as ${Ct.seat.sessionId} at ${Math.round(performance.now())} ms`);
+               }), 0), vF(), console.info(`${QW} joined ${JJ.roomName} as ${FJ.seat.sessionId} at ${Math.round(performance.now())} ms`);
```

#### 861. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7614` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7484) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7614)

```diff
-           kind: "Gt"
+           kind: "QJ"
```

#### 862. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7620` → after: `L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7490) · [Before (L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7620)

```diff
-             console.warn(`${SW} the cached traffic code could not be dropped`, tt)
+             console.warn(`${QW} the cached traffic code could not be dropped`, JJ)
```

#### 863. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7629-L7630` → after: `L7499-L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7499-L7500) · [Before (L7629-L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7629-L7630)

```diff
-         const tt = st instanceof bj.b && st.code === dt.b.wasmClientNotAllowed.code,
-           jt = st instanceof bj.b && st.code === dt.b.outdatedVersion.code,
+         const JJ = VJ instanceof ZZ.b && VJ.code === eJ.e.wasmClientNotAllowed.code,
+           ZJ = VJ instanceof ZZ.b && VJ.code === eJ.e.outdatedVersion.code,
```

#### 864. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7637` → after: `L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7507) · [Before (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7637)

```diff
-             tt && (0, gj.B)(), bt(st, performance.now() - It)
+             JJ && (0, NZ.D)(), cJ(VJ, performance.now() - RJ)
```

#### 865. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7648` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7518) · [Before (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7648)

```diff
-         pt || Vt.end(), KK.c.releaseHold(Jt);
+         SJ || hJ.end(), sn.b.releaseHold(iJ);
```

#### 866. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7659` → after: `L7529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7529) · [Before (L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7659)

```diff
-       return tt.session ? (0, Et.r)(aD, tt.session.gameNameWithVariation) : Promise.resolve()
+       return JJ.session ? (0, DJ.q)(iP, JJ.session.gameNameWithVariation) : Promise.resolve()
```

#### 867. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7663` → after: `L7533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7533) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7663)

```diff
-       return (0, wj.t)(jt), new Promise(((bt, dt) => {
+       return (0, UZ.k)(ZJ), new Promise(((cJ, eJ) => {
```

#### 868. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7665` → after: `L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7535) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7665)

```diff
-           dt((0, wj.h)(jt))
+           eJ((0, UZ.e)(ZJ))
```

#### 869. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7686` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7556) · [Before (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7686)

```diff
-       }(), null === oD || oD.left) || (oD.left = !0, null === (dt = (0, Et.k)()) || void 0 === dt || dt.socketLeft(), (0, pt.s)({
+       }(), null === jP || jP.left) || (jP.left = !0, null === (eJ = (0, DJ.f)()) || void 0 === eJ || eJ.socketLeft(), (0, SJ.p)({
```

#### 870. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7689` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7559) · [Before (L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7689)

```diff
-       Qa && (0, wj.k)(Qa, new DOMException("the join was left", "AbortError")), gQ(null !== tt), null === (jt = xD) || void 0 === jt || jt.leave();
+       hx && (0, UZ.f)(hx, new DOMException("the join was left", "AbortError")), BF(null !== JJ), null === (ZJ = KP) || void 0 === ZJ || ZJ.leave();
```

#### 871. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7691` → after: `L7561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7561) · [Before (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7691)

```diff
-       null !== tt && KK.c.setGame(tt.game), ZQ(null, null !== (bt = null === tt || void 0 === tt ? void 0 : tt.controller) && void 0 !== bt ? bt : null), null === qt || void 0 === qt || qt.leave(), null === tt && (xQ = !0, hQ()), uQ(0), (0, yj.f)()
+       null !== JJ && sn.b.setGame(JJ.game), NF(null, null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.controller) && void 0 !== cJ ? cJ : null), null === sJ || void 0 === sJ || sJ.leave(), null === JJ && (KF = !0, lF()), DF(0), (0, rZ.g)()
```

#### 872. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7695` → after: `L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7565) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7695)

```diff
-       return null !== qD && 0 !== (qD.headerWord(Sb.I.LoadSteps) & Sb.S.PlayerBound) && JJ() && !QQ.isShown()
+       return null !== WP && 0 !== (WP.headerWord(ac.H.LoadSteps) & ac.U.PlayerBound) && th() && !hF.isShown()
```

#### 873. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7699` → after: `L7569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7569) · [Before (L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7699)

```diff
-       return performance.now() - Oa >= kb.e
+       return performance.now() - zx >= fc.f
```

#### 874. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7709` → after: `L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7579) · [Before (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7709)

```diff
-       null !== jt && jt !== Qa && (CQ = document.hidden), null === tt ? JQ.end() : null === Da && JQ.join(UQ), Da = tt, Qa = jt, null === Da && null === Qa || (xQ = !1), null === Da && null === Qa && KK.c.setGame(void 0)
+       null !== ZJ && ZJ !== hx && (SF = document.hidden), null === JJ ? RF.end() : null === Fx && RF.join(uF), Fx = JJ, hx = ZJ, null === Fx && null === hx || (KF = !1), null === Fx && null === hx && sn.b.setGame(void 0)
```

#### 875. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7718` → after: `L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7588) · [Before (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7718)

```diff
-       return null !== kW && !rQ && null !== jt && !jt.isStopped && (!!kW(bj.h, 0, (0, bj.v)(tt)) && (ta = !0, 0 === tt || fD || tJ(jt, !1, "all"), !0))
+       return null !== TW && !IF && null !== ZJ && !ZJ.isStopped && (!!TW(ZZ.i, 0, (0, ZZ.B)(JJ)) && (cx = !0, 0 === JJ || oP || sh(ZJ, !1, "all"), !0))
```

#### 876. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7724` → after: `L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7594) · [Before (L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7724)

```diff
-       const bt = null !== (tt = null === (jt = Ta) || void 0 === jt ? void 0 : jt.overflow) && void 0 !== tt ? tt : null;
+       const cJ = null !== (JJ = null === (ZJ = px) || void 0 === ZJ ? void 0 : ZJ.overflow) && void 0 !== JJ ? JJ : null;
```

#### 877. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7733` → after: `L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7603) · [Before (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7733)

```diff
-       console.warn(`${SW} the event buffer refused records in ${jt} frames (categories ${tt})`), rQ || (null !== Ta ? FQ(Ta, tt, jt) : null !== Qa && function(tt, jt, bt) {
+       console.warn(`${QW} the event buffer refused records in ${ZJ} frames (categories ${JJ})`), IF || (null !== px ? fF(px, JJ, ZJ) : null !== hx && function(JJ, ZJ, cJ) {
```

#### 878. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7737` → after: `L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7607) · [Before (L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7737)

```diff
-         }((null === (dt = va) || void 0 === dt ? void 0 : dt.join) === tt ? va : null, jt);
+         }((null === (eJ = vx) || void 0 === eJ ? void 0 : eJ.join) === JJ ? vx : null, ZJ);
```

#### 879. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7741` → after: `L7611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7611) · [Before (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7741)

```diff
-         } : "fail" === qt && (0, wj.k)(tt, new Error("the join's net session was lost to an event overflow"))
+         } : "fail" === sJ && (0, UZ.f)(JJ, new Error("the join's net session was lost to an event overflow"))
```

#### 880. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7781` → after: `L7651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7651) · [Before (L7781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7781)

```diff
-         "landingPage" === jt ? (null === bt || void 0 === bt || bt.stopWorkers(), null === dt || void 0 === dt || dt.stopWorker(), null === qt || void 0 === qt || qt.stopWorkers()) : ((0, pj.h)(jt) || "inGame" === jt) && (null === bt || void 0 === bt || bt.restartWorkers(), null  … [truncated]
+         "landingPage" === ZJ ? (null === cJ || void 0 === cJ || cJ.stopWorkers(), null === eJ || void 0 === eJ || eJ.stopWorker(), null === sJ || void 0 === sJ || sJ.stopWorkers()) : ((0, SZ.j)(ZJ) || "inGame" === ZJ) && (null === cJ || void 0 === cJ || cJ.restartWorkers(), null  … [truncated]
```

#### 881. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7786` → after: `L7656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7656) · [Before (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7786)

```diff
-       }, pj.e.get("gameState"))
+       }, SZ.d.get("gameState"))
```

#### 882. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7800` → after: `L7670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7670) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7800)

```diff
-         dt = null !== (jt = tt.joinOptions.lobbyName) && void 0 !== jt ? jt : null;
+         eJ = null !== (ZJ = JJ.joinOptions.lobbyName) && void 0 !== ZJ ? ZJ : null;
```

#### 883. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7807` → after: `L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7677) · [Before (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7807)

```diff
-       return bt.e(133).then((() => bt(55035))).then((tt => {
+       return cJ.e(133).then((() => cJ(55271))).then((JJ => {
```

#### 884. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7813` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7683) · [Before (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7813)

```diff
-         console.warn(`${SW} the cached traffic code could not be dropped`, tt)
+         console.warn(`${QW} the cached traffic code could not be dropped`, JJ)
```

#### 885. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7833-L7834` → after: `L7703-L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7703-L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7703-L7704) · [Before (L7833-L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7833-L7834)

```diff
-       const pt = (0, jj.f)(jt, (0, cq.e)(tt));
-       if (console.info(`${SW} the game's connection closed with code ${jt} (${null!==(Wt=pt.name)&&void 0!==Wt?Wt:"unrecognised"})`), jt === dt.b.gameOrPluginKick.code || Dt || (0, Vd.reportDisconnect)(pt, QD, {
+       const SJ = (0, JZ.g)(ZJ, (0, Qs.h)(JJ));
+       if (console.info(`${QW} the game's connection closed with code ${ZJ} (${null!==(WJ=SJ.name)&&void 0!==WJ?WJ:"unrecognised"})`), ZJ === eJ.e.gameOrPluginKick.code || PJ || (0, ie.reportDisconnect)(SJ, hP, {
```

#### 886. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7840` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7710) · [Before (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7840)

```diff
-           bt = new Error(`the game's connection closed with code ${jt}`),
+           cJ = new Error(`the game's connection closed with code ${ZJ}`),
```

#### 887. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7852` → after: `L7722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7722) · [Before (L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7852)

```diff
-       const It = pt.canReconnect ? Ct : null,
+       const RJ = SJ.canReconnect ? FJ : null,
```

#### 888. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7864` → after: `L7734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7734) · [Before (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7864)

```diff
-       KK.c.unwantedLeave(bt && null !== jt && 0 === Ma.size), null === (dt = Sa) || void 0 === dt || dt.abort();
+       sn.b.unwantedLeave(cJ && null !== ZJ && 0 === Vx.size), null === (eJ = Qx) || void 0 === eJ || eJ.abort();
```

#### 889. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7872` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7742) · [Before (L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7872)

```diff
-         const tt = new Ib.b(kb.d, (() => {
+         const JJ = new Rc.c(fc.d, (() => {
```

#### 890. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7893-L7895` → after: `L7763-L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7763-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7763-L7765) · [Before (L7893-L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7893-L7895)

```diff
-           console.error(`${SW} an unwanted-leave listener threw`, Qt)
-         } else Mj((0, Nj.j)(tt, null !== Wt, bt), Kt.signal).then((jt => {
-           jt && (null !== Wt ? Wt() : tt.requiresRefresh && (0, Vj.h)())
+           console.error(`${QW} an unwanted-leave listener threw`, xJ)
+         } else vZ((0, bZ.k)(JJ, null !== WJ, cJ), nJ.signal).then((ZJ => {
+           ZJ && (null !== WJ ? WJ() : JJ.requiresRefresh && (0, hZ.k)())
```

#### 891. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7929` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7799) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7929)

```diff
-           aux: Ob.oc.AdEnd,
+           aux: Hc.dc.AdEnd,
```

#### 892. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7958` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7828) · [Before (L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7958)

```diff
-       if (tt.readyState === WebSocket.CLOSING || tt.readyState === WebSocket.CLOSED) return console.warn(`${SW} a closing or closed socket can't be attached`), null;
+       if (JJ.readyState === WebSocket.CLOSING || JJ.readyState === WebSocket.CLOSED) return console.warn(`${QW} a closing or closed socket can't be attached`), null;
```

#### 893. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7960-L7962` → after: `L7830-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7830-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7830-L7832) · [Before (L7960-L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7960-L7962)

```diff
-       if (!qt || qt.isStopped) return console.warn(`${SW} no core is running to attach a socket to`), tt.close(), null;
-       if (null === (0, Et.k)()) return console.warn(`${SW} the game has not started to attach a socket to`), tt.close(), null;
-       if (gD > Ob.C) return console.warn(`${SW} this core has attached all the sockets it can; reload to play on`), tt.close(), null;
+       if (!sJ || sJ.isStopped) return console.warn(`${QW} no core is running to attach a socket to`), JJ.close(), null;
+       if (null === (0, DJ.f)()) return console.warn(`${QW} the game has not started to attach a socket to`), JJ.close(), null;
+       if (BP > Hc.s) return console.warn(`${QW} this core has attached all the sockets it can; reload to play on`), JJ.close(), null;
```

#### 894. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7966-L7967` → after: `L7836-L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7836-L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7836-L7837) · [Before (L7966-L7967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7966-L7967)

```diff
-       if (!lC(qt, "open", Kt, dt ? Ob.mc.Resume : 0)) return tt.close(), null;
-       dt || Fj.e.reset(), va = null === Qa ? null : {
+       if (!Hi(sJ, "open", nJ, eJ ? Hc.cc.Resume : 0)) return JJ.close(), null;
+       eJ || BZ.b.reset(), vx = null === hx ? null : {
```

#### 895. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7972` → after: `L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7842) · [Before (L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7972)

```diff
-       const Wt = new qd.c((() => {
+       const WJ = new ee.e((() => {
```

#### 896. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7994` → after: `L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7864) · [Before (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7994)

```diff
-             Wt.heard(), Dt.token = null !== (jt = (0, Kd.c)(bt)) && void 0 !== jt ? jt : Dt.token,
+             WJ.heard(), PJ.token = null !== (ZJ = (0, se.b)(cJ)) && void 0 !== ZJ ? ZJ : PJ.token,
```

#### 897. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7997` → after: `L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7867) · [Before (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L7997)

```diff
-                   tt.rings.net.writeFrame(jt, bt) || tt.crash(Xb.t, `a socket frame of ${bt.byteLength} bytes did not fit the net-in ring`)
+                   JJ.rings.net.writeFrame(ZJ, cJ) || JJ.crash(yc.w, `a socket frame of ${cJ.byteLength} bytes did not fit the net-in ring`)
```

#### 898. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8016` → after: `L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7886) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8016)

```diff
-       return tt.addEventListener("message", Qt), tt.addEventListener("open", Ct), tt.addEventListener("close", Jt), oD = Dt, null === (jt = (0, Et.k)()) || void 0 === jt || jt.socketAttached(Kt), (0, pt.s)({
+       return JJ.addEventListener("message", xJ), JJ.addEventListener("open", FJ), JJ.addEventListener("close", iJ), jP = PJ, null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.socketAttached(nJ), (0, SJ.p)({
```

#### 899. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8040-L8041` → after: `L7910-L7911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7910-L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7910-L7911) · [Before (L8040-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8040-L8041)

```diff
-         token: `${dt.roomId}:${jt.token}`
-       }), lC(tt, "close", jt.conn), null === (bt = (0, Et.k)()) || void 0 === bt || bt.socketDetached(jt.conn), !0
+         token: `${eJ.roomId}:${ZJ.token}`
+       }), Hi(JJ, "close", ZJ.conn), null === (cJ = (0, DJ.f)()) || void 0 === cJ || cJ.socketDetached(ZJ.conn), !0
```

#### 900. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8050` → after: `L7920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7920) · [Before (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8050)

```diff
-         ED: Wt,
+         xx: WJ,
```

#### 901. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8055-L8056` → after: `L7925-L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7925-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7925-L7926) · [Before (L8055-L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8055-L8056)

```diff
-       if (!lC(tt, "close", jt.conn, Ob.K.Held)) return !0;
-       console.warn(`${SW} the game's connection ${qt?"went silent":`dropped with code ${bt}`}, holding it`);
+       if (!Hi(JJ, "close", ZJ.conn, Hc.w.Held)) return !0;
+       console.warn(`${QW} the game's connection ${sJ?"went silent":`dropped with code ${cJ}`}, holding it`);
```

#### 902. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8062` → after: `L7932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7932) · [Before (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8062)

```diff
-       return (0, Vd.reportDisconnect)((0, jj.f)(bt), QD, Jt, qt ? "silent" : void 0), Wt.heldConn = jt.conn, Wt.dropCode = bt, Wt.pendingHold = {
+       return (0, ie.reportDisconnect)((0, JZ.g)(cJ), hP, iJ, sJ ? "silent" : void 0), WJ.heldConn = ZJ.conn, WJ.dropCode = cJ, WJ.pendingHold = {
```

#### 903. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8064` → after: `L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7934) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8064)

```diff
-         token: `${Wt.roomId}:${Dt}`
+         token: `${WJ.roomId}:${PJ}`
```

#### 904. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8072-L8073` → after: `L7942-L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7942-L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7942-L7943) · [Before (L8072-L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8072-L8073)

```diff
-       return null === bt || null === qt || rQ || tt.left || qt.conn !== tt.conn || null === Kt || "" === Kt ? null : (0, dt.h)(jt) && bt.resume.canHoldSeat() ? {
-         ED: bt,
+       return null === cJ || null === sJ || IF || JJ.left || sJ.conn !== JJ.conn || null === nJ || "" === nJ ? null : (0, eJ.l)(ZJ) && cJ.resume.canHoldSeat() ? {
+         xx: cJ,
```

#### 905. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8082` → after: `L7952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7952) · [Before (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8082)

```diff
-       null === (bt = (0, Et.k)()) || void 0 === bt || bt.closeGame(tt), (0, iK.b)().close(tt), jt || (0, pt.s)({
+       null === (cJ = (0, DJ.f)()) || void 0 === cJ || cJ.closeGame(JJ), (0, jn.d)().close(JJ), ZJ || (0, SJ.p)({
```

#### 906. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8090-L8091` → after: `L7960-L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7960-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7960-L7961) · [Before (L8090-L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8090-L8091)

```diff
-       const jt = (0, Et.k)();
-       rQ || null === jt || jt.jU(tt) ? Ba = null : performance.now() - ja.pause >= EW && (ja.pause = performance.now(), console.warn(`${SW} the cmd ring had no room for SetPaused(${tt}): written before the next frame`))
+       const ZJ = (0, DJ.f)();
+       IF || null === ZJ || ZJ.oV(JJ) ? Ex = null : performance.now() - ex.pause >= mW && (ex.pause = performance.now(), console.warn(`${QW} the cmd ring had no room for SetPaused(${JJ}): written before the next frame`))
```

#### 907. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8104` → after: `L7974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L7974) · [Before (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8104)

```diff
-       tt.heldConn = 0, tt.pendingHold = null, na === tt && (na = null), "left" === jt ? tt.resume.leave() : tt.resume.dispose(), 0 === la || (null === (bt = oD) || void 0 === bt ? void 0 : bt.conn) !== la || "left" === jt && (null === (dt = Da) || void 0 === dt ? void 0 : dt.conn … [truncated]
+       JJ.heldConn = 0, JJ.pendingHold = null, qx === JJ && (qx = null), "left" === ZJ ? JJ.resume.leave() : JJ.resume.dispose(), 0 === bx || (null === (cJ = jP) || void 0 === cJ ? void 0 : cJ.conn) !== bx || "left" === ZJ && (null === (eJ = Fx) || void 0 === eJ ? void 0 : eJ.conn … [truncated]
```

#### 908. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8133` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8003) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8133)

```diff
-       (null === bt || void 0 === bt ? void 0 : bt.conn) === tt && (bt.left = !0, null === (jt = (0, Et.k)()) || void 0 === jt || jt.socketLeft(), (0, pt.s)({
+       (null === cJ || void 0 === cJ ? void 0 : cJ.conn) === JJ && (cJ.left = !0, null === (ZJ = (0, DJ.f)()) || void 0 === ZJ || ZJ.socketLeft(), (0, SJ.p)({
```

#### 909. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8137` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8007) · [Before (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8137)

```diff
-       }), bj.d) : QC())
+       }), ZZ.e) : Si())
```

#### 910. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8147` → after: `L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8017) · [Before (L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8147)

```diff
-         qt = "open" === jt ? Kt.writeOpen(bt, dt) : Kt.writeClose(bt, dt), qt || tt.crash(Xb.t, `a socket ${jt} did not fit the net-in ring`)
+         sJ = "open" === ZJ ? nJ.writeOpen(cJ, eJ) : nJ.writeClose(cJ, eJ), sJ || JJ.crash(yc.w, `a socket ${ZJ} did not fit the net-in ring`)
```

#### 911. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8162` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8032) · [Before (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8162)

```diff
-       return (0, ub.n)(tt) && vC(tt)
+       return (0, lc.q)(JJ) && Qi(JJ)
```

#### 912. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8166` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8036) · [Before (L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8166)

```diff
-       return 1 === tt.missing.length && tt.missing[0] === ub.e
+       return 1 === JJ.missing.length && JJ.missing[0] === lc.d
```

#### 913. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8172-L8174` → after: `L8042-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8042-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8042-L8044) · [Before (L8172-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8172-L8174)

```diff
-         dt = bt ? (0, ub.V)() : "",
-         qt = jt || (0, ub.O)(dt) ? "blockedAfterLoss" : bt ? "noContext" : "unsupported",
-         Kt = `No WebGPU or WebGL2, and WebGL1 lacks ${tt.missing.join(", ")}`;
+         eJ = cJ ? (0, lc.gb)() : "",
+         sJ = ZJ || (0, lc._)(eJ) ? "blockedAfterLoss" : cJ ? "noContext" : "unsupported",
+         nJ = `No WebGPU or WebGL2, and WebGL1 lacks ${JJ.missing.join(", ")}`;
```

#### 914. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8177` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8047) · [Before (L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8177)

```diff
-         detail: "" === dt ? Kt : `${Kt}; ${dt}`,
+         detail: "" === eJ ? nJ : `${nJ}; ${eJ}`,
```

#### 915. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8186` → after: `L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8056) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8186)

```diff
-       console.warn(`${SW} ${tt}: reloading once more onto the wasm client`), (0, IK.t)(), (0, Vd.flushCrashReports)(Vj.c).then(Vj.h, Vj.h)
+       console.warn(`${QW} ${JJ}: reloading once more onto the wasm client`), (0, Cn.n)(), (0, ie.flushCrashReports)(hZ.d).then(hZ.k, hZ.k)
```

#### 916. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8203` → after: `L8073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8073) · [Before (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8203)

```diff
-       return null !== (tt = null === (jt = WD) || void 0 === jt || null === (bt = jt.textures) || void 0 === bt ? void 0 : bt.files()) && void 0 !== tt ? tt : null
+       return null !== (JJ = null === (ZJ = xP) || void 0 === ZJ || null === (cJ = ZJ.textures) || void 0 === cJ ? void 0 : cJ.files()) && void 0 !== JJ ? JJ : null
```

#### 917. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8208` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8078) · [Before (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8208)

```diff
-         null !== jt && Promise.all([Promise.all([bt.e(232), bt.e(54)]).then((() => bt(55061))), (0, IK.U)()]).then((tt => {
+         null !== ZJ && Promise.all([Promise.all([cJ.e(232), cJ.e(54)]).then((() => cJ(55303))), (0, Cn.F)()]).then((JJ => {
```

#### 918. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8212-L8214` → after: `L8082-L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8082-L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8082-L8084) · [Before (L8212-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8212-L8214)

```diff
-           const qt = null === dt || (0, ub.n)(dt) ? "webgl" : dt.backend;
-           bt(jt, qK.e, qt, (tt => {
-             qK.e.setPageFiles(tt)
+           const sJ = null === eJ || (0, lc.q)(eJ) ? "webgl" : eJ.backend;
+           cJ(ZJ, en.d, sJ, (JJ => {
+             en.d.setPageFiles(JJ)
```

#### 919. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8217` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8087) · [Before (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8217)

```diff
-           console.warn(`${SW} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, jt), tt()
+           console.warn(`${QW} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ZJ), JJ()
```

#### 920. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8223` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8093) · [Before (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8223)

```diff
-       console.warn(`${SW} ${tt}`, jt)
+       console.warn(`${QW} ${JJ}`, ZJ)
```

#### 921. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8228` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8098) · [Before (L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8228)

```diff
-         load: tt => Promise.all([bt.e(232), bt.e(67)]).then((() => bt(55069))).then((jt => {
+         load: JJ => Promise.all([cJ.e(232), cJ.e(67)]).then((() => cJ(55306))).then((ZJ => {
```

#### 922. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8234-L8235` → after: `L8104-L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8104-L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8104-L8105) · [Before (L8234-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8234-L8235)

```diff
-         store: Vb.e,
-         KJ: tt => {
+         store: hc.h,
+         Eh: JJ => {
```

#### 923. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8274` → after: `L8144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8144) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8274)

```diff
-       }((tt => (0, sj.m)(tt) ? GC().request() : GC().forJoin()), vK.c, UC),
+       }((JJ => (0, VZ.k)(JJ) ? li().request() : li().forJoin()), Hn.d, Ki),
```

#### 924. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8311` → after: `L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8181) · [Before (L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8311)

```diff
-             return null !== (tt = null === (jt = xD) || void 0 === jt ? void 0 : jt.reachInJoinedGame()) && void 0 !== tt ? tt : null
+             return null !== (JJ = null === (ZJ = KP) || void 0 === ZJ ? void 0 : ZJ.reachInJoinedGame()) && void 0 !== JJ ? JJ : null
```

#### 925. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8313` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8183) · [Before (L8313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8313)

```diff
-           sT: () => mD,
+           Wg: () => MP,
```

#### 926. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8318` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8188) · [Before (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8318)

```diff
-             return null !== (tt = null === (jt = zD) || void 0 === jt ? void 0 : jt.takeFailedMeshJobs()) && void 0 !== tt ? tt : 0
+             return null !== (JJ = null === (ZJ = AP) || void 0 === ZJ ? void 0 : ZJ.takeFailedMeshJobs()) && void 0 !== JJ ? JJ : 0
```

#### 927. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8327` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8197) · [Before (L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8327)

```diff
-           Zm: tt => {
+           mV: JJ => {
```

#### 928. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8329` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8199) · [Before (L8329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8329)

```diff
-             return null !== (jt = null === (bt = Ga) || void 0 === bt || null === (dt = bt.Zm) || void 0 === dt ? void 0 : dt.call(bt, tt)) && void 0 !== jt ? jt : -1
+             return null !== (ZJ = null === (cJ = Ox) || void 0 === cJ || null === (eJ = cJ.mV) || void 0 === eJ ? void 0 : eJ.call(cJ, JJ)) && void 0 !== ZJ ? ZJ : -1
```

#### 929. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8333` → after: `L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8203) · [Before (L8333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8333)

```diff
-         console.error(`${SW} the frame telemetry didn't start`, Kt)
+         console.error(`${QW} the frame telemetry didn't start`, nJ)
```

#### 930. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8340-L8341` → after: `L8210-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8210-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8210-L8211) · [Before (L8340-L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8340-L8341)

```diff
-         const Kt = ea && null !== (bt = null === (dt = qD) || void 0 === dt || null === (qt = dt.lastHeader) || void 0 === qt ? void 0 : qt.renderPending) && void 0 !== bt ? bt : 0;
-         (0, fd.f)(jt, tt, EC() && !(null !== zK), Kt)
+         const nJ = Yx && null !== (cJ = null === (eJ = WP) || void 0 === eJ || null === (sJ = eJ.lastHeader) || void 0 === sJ ? void 0 : sJ.renderPending) && void 0 !== cJ ? cJ : 0;
+         (0, me.g)(ZJ, JJ, Xi() && !(null !== wn), nJ)
```

#### 931. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8343` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8213) · [Before (L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8343)

```diff
-         (0, fd.u)(), console.error(`${SW} the quality steps stopped`, Kt)
+         (0, me.x)(), console.error(`${QW} the quality steps stopped`, nJ)
```

#### 932. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8357` → after: `L8227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8227) · [Before (L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8357)

```diff
-       console.error(`${SW} the frame telemetry threw: it stops`, tt)
+       console.error(`${QW} the frame telemetry threw: it stops`, JJ)
```

#### 933. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8362-L8363` → after: `L8232-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8232-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8232-L8233) · [Before (L8362-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8362-L8363)

```diff
-       if ((0, iK.b)().fire(tt), "message" === tt.type) {
-         if (wD++, tt.VW === Ob.Uc.ERROR && null !== Qa) {
+       if ((0, jn.d)().fire(JJ), "message" === JJ.type) {
+         if (Jx++, JJ.HW === Hc.Nc.ERROR && null !== hx) {
```

#### 934. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8368` → after: `L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8238) · [Before (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8368)

```diff
-           } = (0, jj.l)((new TextDecoder).decode(tt.payload));
+           } = (0, JZ.k)((new TextDecoder).decode(JJ.payload));
```

#### 935. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8370` → after: `L8240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8240) · [Before (L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8370)

```diff
-         } else if (tt.VW === Sb.kc.ResumeComplete) {
+         } else if (JJ.HW === ac.yc.ResumeComplete) {
```

#### 936. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8376` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8246) · [Before (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8376)

```diff
-       tt.phase === Ob.M.Left ? AD = tt.conn : tt.phase === Ob.M.Activated && (null === (jt = va) || void 0 === jt ? void 0 : jt.conn) === tt.conn ? va.activated = !0 : tt.phase === Ob.M.Resumed ? function(tt) {
+       JJ.phase === Hc.y.Left ? Zx = JJ.conn : JJ.phase === Hc.y.Activated && (null === (ZJ = vx) || void 0 === ZJ ? void 0 : ZJ.conn) === JJ.conn ? vx.activated = !0 : JJ.phase === Hc.y.Resumed ? function(JJ) {
```

#### 937. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8381` → after: `L8251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8251) · [Before (L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8381)

```diff
-         console.info(`${SW} the game resumed on conn ${tt}, waiting for its InitialInfo`);
+         console.info(`${QW} the game resumed on conn ${JJ}, waiting for its InitialInfo`);
```

#### 938. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8386` → after: `L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8256) · [Before (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8386)

```diff
-         }), Fj.e.apply({
+         }), BZ.b.apply({
```

#### 939. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8388` → after: `L8258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8258) · [Before (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8388)

```diff
-           _shopVersion: mj.b
+           _shopVersion: GZ.e
```

#### 940. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8390` → after: `L8260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8260) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8390)

```diff
-       }(tt.conn) : tt.phase === Ob.M.Held ? function(tt) {
+       }(JJ.conn) : JJ.phase === Hc.y.Held ? function(JJ) {
```

#### 941. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8393-L8394` → after: `L8263-L8264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8263-L8264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8263-L8264) · [Before (L8393-L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8393-L8394)

```diff
-           dt = null !== (jt = null === bt || void 0 === bt ? void 0 : bt.pendingHold) && void 0 !== jt ? jt : null;
-         if (null !== bt && null !== dt && dt.conn === tt) return bt.pendingHold = null, bt.heldConn = tt, la = 0, console.warn(`${SW} the core holds the game, reconnecting`), void bt.resume.onDropped(dt.token);
+           eJ = null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.pendingHold) && void 0 !== ZJ ? ZJ : null;
+         if (null !== cJ && null !== eJ && eJ.conn === JJ) return cJ.pendingHold = null, cJ.heldConn = JJ, bx = 0, console.warn(`${QW} the core holds the game, reconnecting`), void cJ.resume.onDropped(eJ.token);
```

#### 942. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8398` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8268) · [Before (L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8398)

```diff
-           null === jt || jt.isStopped || (console.info(`${SW} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), lC(jt, "close", tt))
+           null === ZJ || ZJ.isStopped || (console.info(`${QW} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Hi(ZJ, "close", JJ))
```

#### 943. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8400` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8270) · [Before (L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8400)

```diff
-       }(tt.conn) : tt.phase === Ob.M.Closed && (null === (bt = na) || void 0 === bt || null === (dt = bt.pendingHold) || void 0 === dt ? void 0 : dt.conn) === tt.conn && (na.heldConn === tt.conn ? function(tt) {
+       }(JJ.conn) : JJ.phase === Hc.y.Closed && (null === (cJ = qx) || void 0 === cJ || null === (eJ = cJ.pendingHold) || void 0 === eJ ? void 0 : eJ.conn) === JJ.conn && (qx.heldConn === JJ.conn ? function(JJ) {
```

#### 944. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8403` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8273) · [Before (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8403)

```diff
-         oC(tt, "refused"), console.info(`${SW} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
+         wi(JJ, "refused"), console.info(`${QW} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
```

#### 945. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8406-L8409` → after: `L8276-L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8276-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8276-L8279) · [Before (L8406-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8406-L8409)

```diff
-       }(na) : na.pendingHold = null), tt.phase !== Ob.M.Held && tt.phase !== Ob.M.Left && tt.phase !== Ob.M.Closed || (ia.add(tt.conn), tt.conn === ra && (ra = 0));
-       const Dt = Object.keys(Ob.M).find((jt => Ob.M[jt] === tt.phase)),
-         Qt = 0 === tt.code ? "" : ` (code ${tt.code})`;
-       console.info(`${SW} conn ${tt.conn}: ${null!==Dt&&void 0!==Dt?Dt:tt.phase}${Qt}, ${wD} raw messages so far`), (null === (qt = Da) || void 0 === qt ? void 0 : qt.conn) !== tt.conn || tt.phase !== Ob.M.Left && tt.phase !== Ob.M.Closed || PQ(null), Va !== tt.conn || tt.phase ! … [truncated]
+       }(qx) : qx.pendingHold = null), JJ.phase !== Hc.y.Held && JJ.phase !== Hc.y.Left && JJ.phase !== Hc.y.Closed || (wx.add(JJ.conn), JJ.conn === Ix && (Ix = 0));
+       const PJ = Object.keys(Hc.y).find((ZJ => Hc.y[ZJ] === JJ.phase)),
+         xJ = 0 === JJ.code ? "" : ` (code ${JJ.code})`;
+       console.info(`${QW} conn ${JJ.conn}: ${null!==PJ&&void 0!==PJ?PJ:JJ.phase}${xJ}, ${Jx} raw messages so far`), (null === (sJ = Fx) || void 0 === sJ ? void 0 : sJ.conn) !== JJ.conn || JJ.phase !== Hc.y.Left && JJ.phase !== Hc.y.Closed || yF(null), Cx !== JJ.conn || JJ.phase ! … [truncated]
```

#### 946. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8413` → after: `L8283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8283) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8413)

```diff
-         (0, Mb.j)(Ct, `${SW} a connection listener threw`)
+         (0, vc.j)(FJ, `${QW} a connection listener threw`)
```

#### 947. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8420` → after: `L8290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8290) · [Before (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8420)

```diff
-       (0, IK.t)(), pQ.forget(), null === Da && null === Qa || (0, Nd.f)(), queueMicrotask((() => {
+       (0, Cn.n)(), tF.forget(), null === Fx && null === hx || (0, Le.e)(), queueMicrotask((() => {
```

#### 948. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8424-L8425` → after: `L8294-L8295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8294-L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8294-L8295) · [Before (L8424-L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8424-L8425)

```diff
-           console.warn(`${SW} stopping before the reload threw`, tt)
-         }(0, Vd.flushCrashReports)(Vj.c).then(Vj.h, Vj.h)
+           console.warn(`${QW} stopping before the reload threw`, JJ)
+         }(0, ie.flushCrashReports)(hZ.d).then(hZ.k, hZ.k)
```

#### 949. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8446` → after: `L8316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8316) · [Before (L8446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8446)

```diff
-         Kt && "all" !== dt && !document.hidden && iJ("backlog", `a shown tab's net-in is ${tt.rings.net.cursor} bytes behind: one frame reads it all`);
+         nJ && "all" !== eJ && !document.hidden && Ah("backlog", `a shown tab's net-in is ${JJ.rings.net.cursor} bytes behind: one frame reads it all`);
```

#### 950. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8452` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8322) · [Before (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8452)

```diff
-           TC(), XD = performance.now(), AD = null, ta = !1, (0, Xt.I)(), null === (Kt = OD) || void 0 === Kt || Kt.beforeFrame(), Jq(XD, tt), (0, Xt.A)(XD, dJ), kD = !0;
+           ji(), rP = performance.now(), Zx = null, cx = !1, (0, yJ.J)(), null === (nJ = zP) || void 0 === nJ || nJ.beforeFrame(), Fs(rP, JJ), (0, yJ.D)(rP, Ph), TP = !0;
```

#### 951. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8461` → after: `L8331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8331) · [Before (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8461)

```diff
-           ga.observe(null !== (Wt = null === (Dt = tt.lastHeader) || void 0 === Dt ? void 0 : Dt.chunksCancelled) && void 0 !== Wt ? Wt : 0);
+           Bx.observe(null !== (WJ = null === (PJ = JJ.lastHeader) || void 0 === PJ ? void 0 : PJ.chunksCancelled) && void 0 !== WJ ? WJ : 0);
```

#### 952. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8478` → after: `L8348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8348) · [Before (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8478)

```diff
-           null !== AD && (null === It || void 0 === It ? void 0 : It.conn) === AD && IJ(It, bj.k);
+           null !== Zx && (null === RJ || void 0 === RJ ? void 0 : RJ.conn) === Zx && qh(RJ, ZZ.m);
```

#### 953. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8481-L8482` → after: `L8351-L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8351-L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8351-L8352) · [Before (L8481-L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8481-L8482)

```diff
-               const jt = 0 !== (tt.headerWord(Sb.I.LoadSteps) & Sb.S.JoinPreload);
-               jt !== Ja && (Ja = jt, (0, Vd.setCrashAdPreload)(jt), (0, rd.P)())
+               const ZJ = 0 !== (JJ.headerWord(ac.H.LoadSteps) & ac.U.JoinPreload);
+               ZJ !== Rx && (Rx = ZJ, (0, ie.setCrashAdPreload)(ZJ), (0, ge.R)())
```

#### 954. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8486-L8488` → after: `L8356-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8356-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8356-L8358) · [Before (L8486-L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8486-L8488)

```diff
-               const Kt = tt.headerWord(Sb.I.LoadSteps);
-               null === dQ || WQ === Da && !dQ.frame(XD, 0 !== (Kt & Sb.U.TerrainDrawn)) || (dQ = null);
-               if (0 === (Kt & Sb.S.PlayerBound)) return;
+               const nJ = JJ.headerWord(ac.H.LoadSteps);
+               null === nF || xF === Fx && !nF.frame(rP, 0 !== (nJ & ac.W.TerrainDrawn)) || (nF = null);
+               if (0 === (nJ & ac.U.PlayerBound)) return;
```

#### 955. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8493-L8495` → after: `L8363-L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8363-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8363-L8365) · [Before (L8493-L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8493-L8495)

```diff
-               const Qt = null !== (jt = null === Wt || void 0 === Wt ? void 0 : Wt.firstView) && void 0 !== jt ? jt : Ob.gb.NotYet;
-               if (ea && Qt === Ob.gb.NotYet) return;
-               if (fa && (!0 !== (null === (dt = (0, Et.k)()) || void 0 === dt ? void 0 : dt.isSessionLive) || !Dt)) return;
+               const xJ = null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.firstView) && void 0 !== ZJ ? ZJ : Hc.bb.NotYet;
+               if (Yx && xJ === Hc.bb.NotYet) return;
+               if (ox && (!0 !== (null === (eJ = (0, DJ.f)()) || void 0 === eJ ? void 0 : eJ.isSessionLive) || !PJ)) return;
```

#### 956. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8498` → after: `L8368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8368) · [Before (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8498)

```diff
-                 let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.f;
+                 let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hc.k;
```

#### 957. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8506` → after: `L8376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8376) · [Before (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8506)

```diff
-               }(Ta.game, null !== (Ct = tt.firstViewTerrainCodes()) && void 0 !== Ct ? Ct : []);
+               }(px.game, null !== (FJ = JJ.firstViewTerrainCodes()) && void 0 !== FJ ? FJ : []);
```

#### 958. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8509` → after: `L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8379) · [Before (L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8509)

```diff
-                   Da === Jt && (0, Tt.o)()
+                   Fx === iJ && (0, CJ.p)()
```

#### 959. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8520` → after: `L8390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8390) · [Before (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8520)

```diff
-               fa = !0, qQ.shown(), performance.mark(UW), (0, UK.p)("render") && Promise.all([bt.e(91), bt.e(57)]).then((() => bt(5472))).then((tt => {
+               ox = !0, WF.shown(), performance.mark(uW), (0, Mn.r)("render") && Promise.all([cJ.e(91), cJ.e(57)]).then((() => cJ(5548))).then((JJ => {
```

#### 960. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8530` → after: `L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8400) · [Before (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8530)

```diff
-               null !== pt && (0, Tt.w)("wasm_view_links", Vt, (0, ot.ub)(pt));
+               null !== SJ && (0, CJ.w)("wasm_view_links", hJ, (0, gJ.tb)(SJ));
```

#### 961. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8534-L8536` → after: `L8404-L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8404-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8404-L8406) · [Before (L8534-L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8534-L8536)

```diff
-               null !== rt && (0, Tt.v)(rt);
-               if (ea && Qt !== Ob.gb.Drawn) {
-                 const jt = Qt === Ob.gb.HeldBackstop ? "held_draws" : "long",
+               null !== pJ && (0, CJ.u)(pJ);
+               if (Yx && xJ !== Hc.bb.Drawn) {
+                 const ZJ = xJ === Hc.bb.HeldBackstop ? "held_draws" : "long",
```

#### 962. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8540` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8410) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8540)

```diff
-                 if (console.warn(`${SW} playable at ${Vt} ms on the first view's ${jt} backstop, ${bt}: it wasn't drawn whole in time`), (0, Tt.w)("wasm_view_backstop", Vt, `${jt}:${bt}`), "long" === jt) {
+                 if (console.warn(`${QW} playable at ${hJ} ms on the first view's ${ZJ} backstop, ${cJ}: it wasn't drawn whole in time`), (0, CJ.w)("wasm_view_backstop", hJ, `${ZJ}:${cJ}`), "long" === ZJ) {
```

#### 963. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8542-L8543` → after: `L8412-L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8412-L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8412-L8413) · [Before (L8542-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8542-L8543)

```diff
-                   const jt = null !== (it = null === (Rt = Ta) || void 0 === Rt ? void 0 : Rt.game) && void 0 !== it ? it : "";
-                   dQ = new vd.b((() => {
+                   const ZJ = null !== (qJ = null === (jJ = px) || void 0 === jJ ? void 0 : jJ.game) && void 0 !== qJ ? qJ : "";
+                   nF = new Ae.d((() => {
```

#### 964. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8548` → after: `L8418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8418) · [Before (L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8548)

```diff
-                     (0, Vd.reportFirstViewNoTerrain)(jt, bt, dt, QD), (0, uj.t)("noTerrain")
+                     (0, ie.reportFirstViewNoTerrain)(ZJ, cJ, eJ, hP), (0, lZ.v)("noTerrain")
```

#### 965. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8551` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8421) · [Before (L8551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8551)

```diff
-               } else console.info(`${SW} playable at ${Vt} ms${ea?"":" (no renderer)"}`);
+               } else console.info(`${QW} playable at ${hJ} ms${Yx?"":" (no renderer)"}`);
```

#### 966. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8553` → after: `L8423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8423) · [Before (L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8553)

```diff
-                 console.error(`${SW} item sprites didn't load, so item particles show the missing texture`, tt)
+                 console.error(`${QW} item sprites didn't load, so item particles show the missing texture`, JJ)
```

#### 967. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8555-L8556` → after: `L8425-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8425-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8425-L8426) · [Before (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8555-L8556)

```diff
-             }(tt), pt && null !== Da && 0 !== (tt.headerWord(Sb.I.LoadSteps) & Sb.U.MeshLanded) && (DQ = Da), (0, kq.f)(null !== Da && DQ === Da && WQ !== Da), (0, kq.h)(null !== Da));
-           (0, Xb.L)(tt, {
+             }(JJ), SJ && null !== Fx && 0 !== (JJ.headerWord(ac.H.LoadSteps) & ac.W.MeshLanded) && (FF = Fx), (0, fs.h)(null !== Fx && FF === Fx && xF !== Fx), (0, fs.j)(null !== Fx));
+           (0, yc.N)(JJ, {
```

#### 968. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8563` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8433) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8563)

```diff
-               (0, Wq.e)(jt)
+               (0, ss.c)(ZJ)
```

#### 969. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8565-L8566` → after: `L8435-L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8435-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8435-L8436) · [Before (L8565-L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8565-L8566)

```diff
-               if ((0, Mb.f)(nt)) {
-                 tt.crashOn(Xb.j, nt);
+               if ((0, vc.h)(tJ)) {
+                 JJ.crashOn(yc.n, tJ);
```

#### 970. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8569` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8439) · [Before (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8569)

```diff
-               console.error(`${aq} an input action listener threw`, nt)
+               console.error(`${Ws} an input action listener threw`, tJ)
```

#### 971. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8581` → after: `L8451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8451) · [Before (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8581)

```diff
-       console.error(`${SW} a frame-start listener threw`, tt)
+       console.error(`${QW} a frame-start listener threw`, JJ)
```

#### 972. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8590` → after: `L8460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8460) · [Before (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8590)

```diff
-       console.error(`${SW} a before-frame listener threw`, tt)
+       console.error(`${QW} a before-frame listener threw`, JJ)
```

#### 973. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8597` → after: `L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8467) · [Before (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8597)

```diff
-       if (dt.isStopped || rQ || (0, IK.e)()) return void qQ.shown();
+       if (eJ.isStopped || IF || (0, Cn.d)()) return void WF.shown();
```

#### 974. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8606-L8607` → after: `L8476-L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8476-L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8476-L8477) · [Before (L8606-L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8606-L8607)

```diff
-         bound: 0 !== (Dt & Sb.S.PlayerBound),
-         preload: 0 !== (Dt & Sb.S.JoinPreload),
+         bound: 0 !== (PJ & ac.U.PlayerBound),
+         preload: 0 !== (PJ & ac.U.JoinPreload),
```

#### 975. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8609` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8479) · [Before (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8609)

```diff
-         renderPending: null !== (jt = null === (bt = dt.lastHeader) || void 0 === bt ? void 0 : bt.renderPending) && void 0 !== jt ? jt : 0,
+         renderPending: null !== (ZJ = null === (cJ = eJ.lastHeader) || void 0 === cJ ? void 0 : cJ.renderPending) && void 0 !== ZJ ? ZJ : 0,
```

#### 976. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8611` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8481) · [Before (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8611)

```diff
-         canvasEmpty: null !== Ea && (0, Od.g)(Ea.canvas)
+         canvasEmpty: null !== mx && (0, be.e)(mx.canvas)
```

#### 977. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8613` → after: `L8483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8483) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8613)

```diff
-       Qt.bound && null === Qt.wait && console.warn(`${SW} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Vd.reportFirstViewUnshown)(KQ, qt, Qt, Wt, QD), "hidden" !== tt && "pagehide" !== tt || (0, Vd.flushCrashReports)(Vj.c)
+       xJ.bound && null === xJ.wait && console.warn(`${QW} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ie.reportFirstViewUnshown)(PF, sJ, xJ, WJ, hP), "hidden" !== JJ && "pagehide" !== JJ || (0, ie.flushCrashReports)(hZ.d)
```

#### 978. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8625-L8626` → after: `L8495-L8496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8495-L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8495-L8496) · [Before (L8625-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8625-L8626)

```diff
-       const jt = (0, Et.k)(),
-         bt = (0, Et.u)(),
+       const ZJ = (0, DJ.f)(),
+         cJ = (0, DJ.t)(),
```

#### 979. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8628` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8498) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8628)

```diff
-         qt = tt.headerWord(Sb.I.LoadSteps);
+         sJ = JJ.headerWord(ac.H.LoadSteps);
```

#### 980. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8630` → after: `L8500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8500) · [Before (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8630)

```diff
-         cause: (0, vd.g)(qt, dt),
+         cause: (0, Ae.m)(sJ, eJ),
```

#### 981. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8646` → after: `L8516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8516) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8646)

```diff
-       if (null === tQ && JJ() && (tQ = performance.now()), null === Da || 0 === (tt.headerWord(Sb.I.LoadSteps) & Sb.S.PlayerBound) ? bQ = null : bQ ??= performance.now(), null === Qa && null === Da) return;
+       if (null === cF && th() && (cF = performance.now()), null === Fx || 0 === (JJ.headerWord(ac.H.LoadSteps) & ac.U.PlayerBound) ? sF = null : sF ??= performance.now(), null === hx && null === Fx) return;
```

#### 982. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8649-L8650` → after: `L8519-L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8519-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8519-L8520) · [Before (L8649-L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8649-L8650)

```diff
-       null !== Da ? bt = -1 : !0 === (null === (jt = va) || void 0 === jt ? void 0 : jt.activated) && (bt = ~Sb.U.TerrainDrawn);
-       const dt = tt.headerWord(Sb.I.LoadSteps) & bt & ~Aa;
+       null !== Fx ? cJ = -1 : !0 === (null === (ZJ = vx) || void 0 === ZJ ? void 0 : ZJ.activated) && (cJ = ~ac.W.TerrainDrawn);
+       const eJ = JJ.headerWord(ac.H.LoadSteps) & cJ & ~ZF;
```

#### 983. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8655-L8656` → after: `L8525-L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8525-L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8525-L8526) · [Before (L8655-L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8655-L8656)

```diff
-       0 !== (dt & Sb.U.PlayerChunk) && (qQ.playerChunk(qt, document.hidden), KQ = null !== (Kt = null !== (Wt = null === (Dt = Ta) || void 0 === Dt ? void 0 : Dt.game) && void 0 !== Wt ? Wt : Ca) && void 0 !== Kt ? Kt : "", (0, Vd.warmCrashCounts)());
-       for (const [Qt, Ct] of Object.entries(aJ)) 0 !== (dt & Sb.U[Qt]) && (0, Tt.w)(Ct, qt)
+       0 !== (eJ & ac.W.PlayerChunk) && (WF.playerChunk(sJ, document.hidden), PF = null !== (nJ = null !== (WJ = null === (PJ = px) || void 0 === PJ ? void 0 : PJ.game) && void 0 !== WJ ? WJ : Sx) && void 0 !== nJ ? nJ : "", (0, ie.warmCrashCounts)());
+       for (const [xJ, FJ] of Object.entries(Sh)) 0 !== (eJ & ac.W[xJ]) && (0, CJ.w)(FJ, sJ)
```

#### 984. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8689` → after: `L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8559) · [Before (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8689)

```diff
-       rQ = !0, QQ.stop(), JQ.end(), (0, xK.endLookDebugTake)(), gK = null, nC(), (0, Xt.H)().unlockPointer(), (0, Xt.D)(null), null === (tt = SD) || void 0 === tt || tt(), SD = null, null === (jt = (0, Et.u)()) || void 0 === jt || jt.followCursorAim(null), (0, ab.D)(), (0, Et.g)( … [truncated]
+       IF = !0, hF.stop(), RF.end(), (0, un.endLookDebugTake)(), Dn = null, Ii(), (0, yJ.I)().unlockPointer(), (0, yJ.F)(null), null === (JJ = QP) || void 0 === JJ || JJ(), QP = null, null === (ZJ = (0, DJ.t)()) || void 0 === ZJ || ZJ.followCursorAim(null), (0, Pc.C)(), (0, DJ.d)( … [truncated]
```

#### 985. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8691` → after: `L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8561) · [Before (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8691)

```diff
-       lD = null, rt && (rt.stop(), vJ(rt)), null === (Vt = eD) || void 0 === Vt || Vt.dispose(), eD = null, null === (pt = UD) || void 0 === pt || pt.dispose(), UD = null, MD = null, null === (It = cD) || void 0 === It || It(), cD = null, null === (Tt = vD) || void 0 === Tt || Tt … [truncated]
+       bP = null, pJ && (pJ.stop(), Qh(pJ)), null === (hJ = YP) || void 0 === hJ || hJ.dispose(), YP = null, null === (SJ = uP) || void 0 === SJ || SJ.dispose(), uP = null, VP = null, null === (RJ = kP) || void 0 === RJ || RJ(), kP = null, null === (CJ = vP) || void 0 === CJ || CJ … [truncated]
```

#### 986. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8697-L8698` → after: `L8567-L8568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8567-L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8567-L8568) · [Before (L8697-L8698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8697-L8698)

```diff
-         console.warn(`${SW} the sky's images didn't release`, Rt)
-       }(0, fq.h)(null), null === (ot = bD) || void 0 === ot || ot.pagePreviews().endSession(null === (0, Uj.s)())
+         console.warn(`${QW} the sky's images didn't release`, jJ)
+       }(0, Xs.i)(null), null === (gJ = sP) || void 0 === gJ || gJ.pagePreviews().endSession(null === (0, dZ.o)())
```

#### 987. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8703-L8709` → after: `L8573-L8579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8573-L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8573-L8579) · [Before (L8703-L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8703-L8709)

```diff
-       const qt = null !== (bt = null === (dt = lD) || void 0 === dt ? void 0 : dt.details()) && void 0 !== bt ? bt : {},
-         Kt = tt.site === HW || tt.site === cW || tt.site === Vd.RENDER_RELOAD_SITE || tt.site === sW ? tt.error instanceof WebAssembly.RuntimeError || tt.error instanceof xb.d : !(0, ub.o)(tt.error) && (0, Xb.I)(tt);
-       Kt && tt.error instanceof Error && (0, Uj.V)(tt.error);
-       const Wt = Kt || tt.site === Xb.x ? (0, Vd.readTrap)(tt.error) : null,
-         Dt = null !== Wt && (0, cb.f)(Wt.kind, Wt.refusedBytes) ? Wt.refusedBytes : 0,
-         Qt = (0, Dd.o)(),
-         Ct = null === BD ? (0, Eq.t)(function() {
+       const sJ = null !== (cJ = null === (eJ = bP) || void 0 === eJ ? void 0 : eJ.details()) && void 0 !== cJ ? cJ : {},
+         nJ = JJ.site === GW || JJ.site === kW || JJ.site === ie.RENDER_RELOAD_SITE || JJ.site === dW ? JJ.error instanceof WebAssembly.RuntimeError || JJ.error instanceof Yc.d : !(0, lc.t)(JJ.error) && (0, yc.L)(JJ);
+       nJ && JJ.error instanceof Error && (0, dZ.R)(JJ.error);
+       const WJ = nJ || JJ.site === yc.A ? (0, ie.readTrap)(JJ.error) : null,
+         PJ = null !== WJ && (0, Qc.g)(WJ.kind, WJ.refusedBytes) ? WJ.refusedBytes : 0,
+         xJ = (0, We.n)(),
+         FJ = null === EP ? (0, Ds.w)(function() {
```

#### 988. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8711` → after: `L8581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8581) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8711)

```diff
-             return (0, Uj.x)().buffer.byteLength
+             return (0, dZ.t)().buffer.byteLength
```

#### 989. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8716` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8586) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8716)

```diff
-         Jt = Dt > 0 && !Ct && HC() && !(0, IK.e)() ? (0, Dd.q)() : void 0;
+         iJ = PJ > 0 && !FJ && di() && !(0, Cn.d)() ? (0, We.o)() : void 0;
```

#### 990. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8718` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8588) · [Before (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8718)

```diff
-       if (nJ(), (0, IK.e)()) return pQ.releaseNow(), console.warn(`${SW} the session stopped at ${tt.site} as the page reloads`, tt.error), void((0, ub.o)(tt.error) || (null === (Vt = tt.header) || void 0 === Vt ? void 0 : Vt.lastError) === Ob.R.CoreBusy || (0, Vd.reportStoppedCo … [truncated]
+       if (Ih(), (0, Cn.d)()) return tF.releaseNow(), console.warn(`${QW} the session stopped at ${JJ.site} as the page reloads`, JJ.error), void((0, lc.t)(JJ.error) || (null === (hJ = JJ.header) || void 0 === hJ ? void 0 : hJ.lastError) === Hc.G.CoreBusy || (0, ie.reportStoppedCo … [truncated]
```

#### 991. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8736-L8737` → after: `L8606-L8607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8606-L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8606-L8607) · [Before (L8736-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8736-L8737)

```diff
-       oQ = !0, (0, rd.Y)(), null === (jt = Sa) || void 0 === jt || jt.abort(), Sa = null, KK.c.release();
-       const Wt = IQ ? null !== (bt = dt.cancel) && void 0 !== bt ? bt : "general:back" : null;
+       jF = !0, (0, ge.cb)(), null === (ZJ = Qx) || void 0 === ZJ || ZJ.abort(), Qx = null, sn.b.release();
+       const WJ = gF ? null !== (cJ = eJ.cancel) && void 0 !== cJ ? cJ : "general:back" : null;
```

#### 992. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8741` → after: `L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8611) · [Before (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8741)

```diff
-           if (null === bt || pb(!1) || pb(!0)) return void(0, Vj.h)();
+           if (null === cJ || Sc(!1) || Sc(!0)) return void(0, hZ.k)();
```

#### 993. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8744` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8614) · [Before (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8744)

```diff
-         IQ && (0, Vj.d)("/")
+         gF && (0, hZ.h)("/")
```

#### 994. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8756` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8626) · [Before (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8756)

```diff
-       return !(bt - ja[tt] < EW) && (ja[tt] = bt, console.warn(`${SW} ${jt}`), !0)
+       return !(cJ - ex[JJ] < mW) && (ex[JJ] = cJ, console.warn(`${QW} ${ZJ}`), !0)
```

#### 995. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8765` → after: `L8635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8635) · [Before (L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8765)

```diff
-       Kt !== ba && iJ("dropped", `${Kt} records dropped so far (input ${jt.dropped}, options ${qt}, net ${bt.dropped}, worker ${dt.dropped}, net-out ${da})`) && (ba = Kt)
+       nJ !== sx && Ah("dropped", `${nJ} records dropped so far (input ${ZJ.dropped}, options ${sJ}, net ${cJ.dropped}, worker ${eJ.dropped}, net-out ${nx})`) && (sx = nJ)
```

#### 996. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8770` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8640) · [Before (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8770)

```diff
-       const bt = (0, od.e)();
+       const cJ = (0, te.f)();
```

#### 997. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8772` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8642) · [Before (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8772)

```diff
-       const dt = (0, Yd.k)(bt);
+       const eJ = (0, we.r)(cJ);
```

#### 998. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8775` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8645) · [Before (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8775)

```diff
-         horizontal: Math.min(dt.horizontal, null !== (tt = null === (jt = lD) || void 0 === jt ? void 0 : jt.shedDistanceInUse()) && void 0 !== tt ? tt : 1 / 0)
+         horizontal: Math.min(eJ.horizontal, null !== (JJ = null === (ZJ = bP) || void 0 === ZJ ? void 0 : ZJ.shedDistanceInUse()) && void 0 !== JJ ? JJ : 1 / 0)
```

#### 999. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8783` → after: `L8653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8653) · [Before (L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8783)

```diff
-         samples: ea ? Xa : null,
+         samples: Yx ? rx : null,
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8785` → after: `L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8655) · [Before (L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8785)

```diff
-         renderDistance: null !== (jt = null === (bt = zJ()) || void 0 === bt ? void 0 : bt.horizontal) && void 0 !== jt ? jt : null
+         renderDistance: null !== (ZJ = null === (cJ = Eh()) || void 0 === cJ ? void 0 : cJ.horizontal) && void 0 !== ZJ ? ZJ : null
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8790` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8660) · [Before (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8790)

```diff
-       Ca = tt, (0, rd.P)()
+       Sx = JJ, (0, ge.R)()
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8798-L8799` → after: `L8668-L8669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8668-L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8668-L8669) · [Before (L8798-L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8798-L8799)

```diff
-         renderDistance: null !== (jt = null === dt || void 0 === dt ? void 0 : dt.horizontal) && void 0 !== jt ? jt : null,
-         renderDistanceVertical: null !== (bt = null === dt || void 0 === dt ? void 0 : dt.vertical) && void 0 !== bt ? bt : null,
+         renderDistance: null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.horizontal) && void 0 !== ZJ ? ZJ : null,
+         renderDistanceVertical: null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.vertical) && void 0 !== cJ ? cJ : null,
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8802` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8672) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8802)

```diff
-         renderBackend: (0, IK.K)(),
+         renderBackend: (0, Cn.y)(),
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8810` → after: `L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8680) · [Before (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8810)

```diff
-       console.info(`${SW} wasm memory at the session's end`, tt.details());
+       console.info(`${QW} wasm memory at the session's end`, JJ.details());
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8822` → after: `L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8692) · [Before (L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8822)

```diff
-         renderBackend: null !== (jt = (0, IK.K)()) && void 0 !== jt ? jt : "none",
+         renderBackend: null !== (ZJ = (0, Cn.y)()) && void 0 !== ZJ ? ZJ : "none",
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8824` → after: `L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8694) · [Before (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8824)

```diff
-         deviceMemory: String(null !== Kt && void 0 !== Kt ? Kt : "unreported")
+         deviceMemory: String(null !== nJ && void 0 !== nJ ? nJ : "unreported")
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8832` → after: `L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8702) · [Before (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8832)

```diff
-         tt.crash(Xb.y, bt)
+         JJ.crash(yc.C, cJ)
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8837` → after: `L8707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8707) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8837)

```diff
-       return RD ??= bt.e(84).then((() => bt(55073))).catch((tt => {
+       return LP ??= cJ.e(84).then((() => cJ(55309))).catch((JJ => {
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8882` → after: `L8752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8752) · [Before (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8882)

```diff
-         const Wt = await (0, Bq.i)(tt, {
+         const WJ = await (0, Ls.n)(JJ, {
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8885` → after: `L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8755) · [Before (L8885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8885)

```diff
-             dt(), await Promise.all([(0, Vd.flushCrashReports)(Vj.c), null === Kt || void 0 === Kt ? void 0 : Kt()])
+             eJ(), await Promise.all([(0, ie.flushCrashReports)(hZ.d), null === nJ || void 0 === nJ ? void 0 : nJ()])
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8887` → after: `L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8757) · [Before (L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8887)

```diff
-           reload: Vj.h
+           reload: hZ.k
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8901` → after: `L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8771) · [Before (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8901)

```diff
-         } = await bt.e(132).then((() => bt(42875)));
+         } = await cJ.e(132).then((() => cJ(43023)));
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8929` → after: `L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8799) · [Before (L8929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8929)

```diff
-       hJ || (hJ = !0, Oj = (tt, jt) => (0, rj.D)(ij.g.get().getCurrentLanguageCode(), tt, jt), NQ("play", Cj), (0, pt.r)(new bV), Dt.gameBridge.attach(tj), kJ().catch((() => {})), (0, Et.w)((tt => {
+       yh || (yh = !0, HZ = (JJ, ZJ) => (0, pZ.t)(qZ.d.get().getCurrentLanguageCode(), JJ, ZJ), aF("play", FZ), (0, SJ.l)(new WS), PJ.gameBridge.attach(oJ), JS().catch((() => {})), (0, DJ.u)((JJ => {
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8939-L8941` → after: `L8809-L8811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8809-L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8809-L8811) · [Before (L8939-L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8939-L8941)

```diff
-       booted: Kt.k.INITIALISE_NOA,
-       texturesIn: Kt.k.REGISTRATION,
-       modelsIn: Kt.k.SETUP_LIFEFORMS
+       booted: nJ.j.INITIALISE_NOA,
+       texturesIn: nJ.j.REGISTRATION,
+       modelsIn: nJ.j.SETUP_LIFEFORMS
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8945` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8815) · [Before (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8945)

```diff
-       Qt.k.kC("matchmakeAndPlayStepCompleted", {
+       xJ.j.ph("matchmakeAndPlayStepCompleted", {
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8956-L8958` → after: `L8826-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8826-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8826-L8828) · [Before (L8956-L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8956-L8958)

```diff
-       } = (0, pt.e)();
-       if (tt.code === dt.b.serverUpdating.code) return (new bV).leaveLive(), void LJ(jt, bt);
-       ht.c.leftGame(jt, tt.code), Qt.k.kC("unwantedLeftGame", {
+       } = (0, SJ.b)();
+       if (JJ.code === eJ.e.serverUpdating.code) return (new WS).leaveLive(), void oh(ZJ, cJ);
+       uJ.b.leftGame(ZJ, JJ.code), xJ.j.ph("unwantedLeftGame", {
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8972` → after: `L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8842) · [Before (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8972)

```diff
-       } : "gameOrPluginKick" === tt.name ? (0, Hj.c)(tt.reason) : `You have disconnected from the server.\n${tt.reason}`
+       } : "gameOrPluginKick" === JJ.name ? (0, zZ.e)(JJ.reason) : `You have disconnected from the server.\n${JJ.reason}`
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8977` → after: `L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8847) · [Before (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8977)

```diff
-       dt = (0, Ct.A)(tt, jt), Promise.resolve().then((() => bt(1600))).then((tt => {
+       eJ = (0, FJ.B)(JJ, ZJ), Promise.resolve().then((() => cJ(1610))).then((JJ => {
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8983` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8853) · [Before (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8983)

```diff
-         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", tt), (0, Vj.d)(dt)
+         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", JJ), (0, hZ.h)(eJ)
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8988` → after: `L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8858) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8988)

```diff
-       return ZJ ??= Promise.all([bt.e(85), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(105), bt.e(102), bt.e(307), bt.e(127), bt.e(281), bt.e(255), bt.e(247), bt.e(55)]).then((() => bt(42835))).then((tt => {
+       return Dh ??= Promise.all([cJ.e(85), cJ.e(89), cJ.e(86), cJ.e(87), cJ.e(88), cJ.e(105), cJ.e(102), cJ.e(307), cJ.e(127), cJ.e(281), cJ.e(255), cJ.e(247), cJ.e(55)]).then((() => cJ(42981))).then((JJ => {
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8995` → after: `L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8865) · [Before (L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L8995)

```diff
-                 null === jt || jt.isStopped || rQ ? console.warn(`${SW} the play sources threw as they attached, after the client stopped`, tt) : oJ({
+                 null === ZJ || ZJ.isStopped || IF ? console.warn(`${QW} the play sources threw as they attached, after the client stopped`, JJ) : wh({
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9004` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8874) · [Before (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9004)

```diff
-         throw ZJ = null, new Et.e(tt)
+         throw Dh = null, new DJ.b(JJ)
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9014` → after: `L8884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8884) · [Before (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9014)

```diff
-       const Dt = (0, Vt.d)();
+       const PJ = (0, hJ.h)();
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9029` → after: `L8899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8899) · [Before (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9029)

```diff
-             target: await (0, qj.f)(tt.userContext, jt.place, hC(), Dt),
+             target: await (0, eZ.g)(JJ.userContext, ZJ.place, yi(), PJ),
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9031` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8901) · [Before (L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9031)

```diff
-             freshMs: qj.b
+             freshMs: eZ.c
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9056-L9057` → after: `L8926-L8927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8926-L8927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8926-L8927) · [Before (L9056-L9057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9056-L9057)

```diff
-             (0, Vt.m)((() => {
-               tt.endJoinAd() && ((0, Tt.r)(), et.adEnded())
+             (0, hJ.q)((() => {
+               JJ.endJoinAd() && ((0, CJ.q)(), kJ.adEnded())
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9060` → after: `L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8930) · [Before (L9060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9060)

```diff
-           return uJ || (uJ = !0, (0, Gt.b)()), PJ ? (EJ(Kt.k.CONNECT_TO_GAME_SERVER), EJ(Kt.k.SHADER_PACK), function() {
+           return rh || (rh = !0, (0, MJ.c)()), Bh ? (Xh(nJ.j.CONNECT_TO_GAME_SERVER), Xh(nJ.j.SHADER_PACK), function() {
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9063` → after: `L8933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8933) · [Before (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9063)

```diff
-           }() && (0, Ut.f)(tt.userContext, Wt).catch((tt => {
+           }() && (0, dJ.c)(JJ.userContext, WJ).catch((JJ => {
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9068` → after: `L8938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8938) · [Before (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9068)

```diff
-               return null !== (tt = null === (jt = xD) || void 0 === jt ? void 0 : jt.couldntRunInJoinedGame()) && void 0 !== tt ? tt : null
+               return null !== (JJ = null === (ZJ = KP) || void 0 === ZJ ? void 0 : ZJ.couldntRunInJoinedGame()) && void 0 !== JJ ? JJ : null
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9070` → after: `L8940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8940) · [Before (L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9070)

```diff
-             null !== tt && (0, Ut.e)(tt)
+             null !== JJ && (0, dJ.b)(JJ)
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9075` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8945) · [Before (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9075)

```diff
-             if ((Ct.error instanceof bj.l || Ct.error instanceof bj.b) && Ct.error.code === dt.b.serverUpdating.code) {
+             if ((FJ.error instanceof ZZ.o || FJ.error instanceof ZZ.b) && FJ.error.code === eJ.e.serverUpdating.code) {
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9080` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8950) · [Before (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9080)

```diff
-               } = (0, pt.e)();
+               } = (0, SJ.b)();
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9083` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8953) · [Before (L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9083)

```diff
-             return Ct.error instanceof Jj.e ? qt.b.errorWithCode(Ct.error.messageKey, Kt.k.SHADER_PACK, {
+             return FJ.error instanceof iZ.e ? sJ.b.errorWithCode(FJ.error.messageKey, nJ.j.SHADER_PACK, {
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9086-L9089` → after: `L8956-L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8956-L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8956-L8959) · [Before (L9086-L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9086-L9089)

```diff
-               if (tt instanceof bj.u || tt instanceof ut.g) return tt.message;
-               if (wJ(tt)) return (0, jj.j)(tt.code, tt.serverText);
-               return jj.e
-             }(Ct.error), Kt.k.CONNECT_TO_GAME_SERVER, {
+               if (JJ instanceof ZZ.z || JJ instanceof lJ.d) return JJ.message;
+               if (cS(JJ)) return (0, JZ.h)(JJ.code, JJ.serverText);
+               return JZ.d
+             }(FJ.error), nJ.j.CONNECT_TO_GAME_SERVER, {
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9095` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8965) · [Before (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9095)

```diff
-               gameRefused: (0, Pt.e)(Ct.error)
+               gameRefused: (0, KJ.b)(FJ.error)
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9101` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8971) · [Before (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9101)

```diff
-         case "Gt":
+         case "QJ":
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9107` → after: `L8977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8977) · [Before (L9107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9107)

```diff
-       return tt instanceof bj.l || tt instanceof bj.b && "attach" !== tt.stage
+       return JJ instanceof ZZ.o || JJ instanceof ZZ.b && "attach" !== JJ.stage
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9111` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8981) · [Before (L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9111)

```diff
-       return !(tt instanceof bj.u) && !wJ(tt) && void 0 === (0, dj.d)(tt)
+       return !(JJ instanceof ZZ.z) && !cS(JJ) && void 0 === (0, cZ.d)(JJ)
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9115` → after: `L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8985) · [Before (L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9115)

```diff
-       return wJ(tt) ? tt instanceof bj.b && (0, jj.f)(tt.code).requiresRefresh ? "medium" : "low" : AJ(tt) || tt instanceof bj.u ? "medium" : "low"
+       return cS(JJ) ? JJ instanceof ZZ.b && (0, JZ.g)(JJ.code).requiresRefresh ? "medium" : "low" : eS(JJ) || JJ instanceof ZZ.z ? "medium" : "low"
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9119` → after: `L8989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8989) · [Before (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9119)

```diff
-       return qt.b.errorWithCode(tt, Kt.k.CONNECT_TO_GAME_SERVER, {
+       return sJ.b.errorWithCode(JJ, nJ.j.CONNECT_TO_GAME_SERVER, {
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9121` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8991) · [Before (L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9121)

```diff
-         Gt: !0
+         QJ: !0
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9126` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8996) · [Before (L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9126)

```diff
-         if ((0, gt.b)()) {
+         if ((0, NJ.d)()) {
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9128` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L8998) · [Before (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9128)

```diff
-           if ((0, Wt.e)()) return;
+           if ((0, WJ.c)()) return;
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9136` → after: `L9006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9006) · [Before (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9136)

```diff
-         PJ = !1, (0, xt.e)();
+         Bh = !1, (0, YJ.i)();
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9139` → after: `L9009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9009) · [Before (L9139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9139)

```diff
-           null === (jt = (0, Et.u)()) || void 0 === jt || jt.clearWasmCameraScreen()
+           null === (ZJ = (0, DJ.t)()) || void 0 === ZJ || ZJ.clearWasmCameraScreen()
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9145` → after: `L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9015) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9145)

```diff
-         } = (0, pt.e)();
+         } = (0, SJ.b)();
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9149` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9019) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9149)

```diff
-           (0, pt.s)({
+           (0, SJ.p)({
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9151` → after: `L9021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9021) · [Before (L9151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9151)

```diff
-           }), Qt.k.kC("leaveGame", {
+           }), xJ.j.ph("leaveGame", {
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9153` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9023) · [Before (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9153)

```diff
-           }), (0, Jt.L)()
+           }), (0, iJ.R)()
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9157` → after: `L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9027) · [Before (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9157)

```diff
-         return (0, gt.b)()
+         return (0, NJ.d)()
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9161` → after: `L9031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9031) · [Before (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9161)

```diff
-   42779: (tt, jt, bt) => {
+   42911: (JJ, ZJ, cJ) => {
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9163` → after: `L9033-L9034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9033-L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9033-L9034) · [Before (L9163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9163)

```diff
-       e: () => qt,
+       d: () => sJ,
+       f: () => eJ,
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9165-L9166` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9036) · [Before (L9165-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9165-L9166)

```diff
-       l: () => Dt,
-       o: () => Wt
+       k: () => WJ
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9178` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9048) · [Before (L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9178)

```diff
-       return `it sent no start within ${Math.round(tt)} ms`
+       return `it sent no start within ${Math.round(JJ)} ms`
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9221` → after: `L9091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9091) · [Before (L9221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9221)

```diff
-   41219: (tt, jt, bt) => {
+   41381: (JJ, ZJ, cJ) => {
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9223` → after: `L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9093) · [Before (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9223)

```diff
-       c: () => Dt
+       b: () => PJ
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9225-L9226` → after: `L9095-L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9095-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9095-L9096) · [Before (L9225-L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9225-L9226)

```diff
-     var dt = bt(348),
-       qt = bt(1076);
+     var eJ = cJ(378),
+       sJ = cJ(1084);
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9231-L9232` → after: `L9101-L9102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9101-L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9101-L9102) · [Before (L9231-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9231-L9232)

```diff
-       const jt = (0, dt._b)(tt);
-       return "greenville" === jt ? !(0, dt.Tb)(tt) : "classic" !== jt ? Kt.has(jt) : !(0, qt.m)(tt) && !Wt.has((0, dt.Tb)(tt))
+       const ZJ = (0, eJ.cc)(JJ);
+       return "greenville" === ZJ ? !(0, eJ._b)(JJ) : "classic" !== ZJ ? nJ.has(ZJ) : !(0, sJ.k)(JJ) && !WJ.has((0, eJ._b)(JJ))
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9235` → after: `L9105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9105) · [Before (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9235)

```diff
-   39216: (tt, jt, bt) => {
+   39235: (JJ, ZJ, cJ) => {
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9240-L9241` → after: `L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9110) · [Before (L9240-L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9240-L9241)

```diff
-       A: () => rt,
-       E: () => nt,
+       c: () => gJ,
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9244-L9245` → after: `L9114-L9116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9114-L9116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9114-L9116) · [Before (L9244-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9244-L9245)

```diff
-       k: () => lt,
-       o: () => Yt,
+       i: () => PJ,
+       j: () => WJ,
+       n: () => nJ,
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9247-L9249` → after: `L9118-L9119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9118-L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9118-L9119) · [Before (L9247-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9247-L9249)

```diff
-       u: () => Wt,
-       v: () => Kt,
-       y: () => Qt
+       t: () => pJ,
+       u: () => tJ
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9273` → after: `L9143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9143) · [Before (L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9273)

```diff
-       return `~${function(tt){return tt.length<2?tt:":"===tt[1]?tt[0]:tt[0]+tt[1]}(jt)}~${tt}`
+       return `~${function(JJ){return JJ.length<2?JJ:":"===JJ[1]?JJ[0]:JJ[0]+JJ[1]}(ZJ)}~${JJ}`
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9319` → after: `L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9189) · [Before (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9319)

```diff
-       if (bt <= jt) return `t ${tt}`;
+       if (cJ <= ZJ) return `t ${JJ}`;
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9353` → after: `L9223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9223) · [Before (L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9353)

```diff
-   42714: (tt, jt, bt) => {
+   42856: (JJ, ZJ, cJ) => {
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9355` → after: `L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9225) · [Before (L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9355)

```diff
-       b: () => dt
+       d: () => eJ
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9381` → after: `L9251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9251) · [Before (L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9381)

```diff
-   40235: (tt, jt, bt) => {
+   40315: (JJ, ZJ, cJ) => {
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9383` → after: `L9253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9253) · [Before (L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9383)

```diff
-       d: () => Kt
+       c: () => nJ
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9385` → after: `L9255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9255) · [Before (L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9385)

```diff
-     var dt = bt(2395);
+     var eJ = cJ(2407);
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9389` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9259) · [Before (L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9389)

```diff
-       const tt = () => (0, dt.H)();
+       const JJ = () => (0, eJ.D)();
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9391-L9393` → after: `L9261-L9263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9261-L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9261-L9263) · [Before (L9391-L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9391-L9393)

```diff
-         memoryBytes: () => (0, dt.x)().buffer.byteLength,
-         reserveUpFront: jt => tt().cJ(jt),
-         reserveAhead: jt => tt().HJ(jt),
+         memoryBytes: () => (0, eJ.t)().buffer.byteLength,
+         reserveUpFront: ZJ => JJ().cS(ZJ),
+         reserveAhead: ZJ => JJ().ZS(ZJ),
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9395` → after: `L9265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9265) · [Before (L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9395)

```diff
-           tt().sJ(jt)
+           JJ().eS(ZJ)
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9397` → after: `L9267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9267) · [Before (L9397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9397)

```diff
-         lowWater: () => qt[tt().MJ()] ?? "none",
+         lowWater: () => sJ[JJ().oh()] ?? "none",
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9399` → after: `L9269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9269) · [Before (L9399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9399)

```diff
-           const jt = new Uint32Array((0, dt.x)().buffer, tt, 17),
+           const ZJ = new Uint32Array((0, eJ.t)().buffer, JJ, 17),
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9420-L9422` → after: `L9290-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9290-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9290-L9292) · [Before (L9420-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9420-L9422)

```diff
-         }(tt().mJ()),
-         takeBallast: () => tt().eJ(),
-         takePressure: () => tt().UJ()
+         }(JJ().sS()),
+         takeBallast: () => JJ().nS(),
+         takePressure: () => JJ().WS()
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9426` → after: `L9296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9296) · [Before (L9426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9426)

```diff
-   5970: (tt, jt, bt) => {
+   6045: (JJ, ZJ, cJ) => {
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9431` → after: `L9300-L9301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9300-L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9300-L9301) · [Before (L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9431)

```diff
-       i: () => nt,
+       j: () => eJ,
+       k: () => tJ,
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9433` → after: `L9303-L9304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9303-L9304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9303-L9304) · [Before (L9433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9433)

```diff
-       m: () => qt,
+       n: () => sJ,
+       o: () => nJ,
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9435-L9437` → after: `L9306-L9307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9306-L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9306-L9307) · [Before (L9435-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9435-L9437)

```diff
-       u: () => Ct,
-       w: () => Jt,
-       x: () => pt
+       r: () => iJ,
+       t: () => SJ
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9456` → after: `L9326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9326) · [Before (L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9456)

```diff
-         if ("string" !== typeof dt) return `${bt} isn't text.`;
+         if ("string" !== typeof eJ) return `${cJ} isn't text.`;
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9465` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9335) · [Before (L9465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9465)

```diff
-           if (tt.length > Dt) return `The pack has more than ${Dt} .wgsl files.`;
+           if (JJ.length > PJ) return `The pack has more than ${PJ} .wgsl files.`;
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9473` → after: `L9343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9343) · [Before (L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9473)

```diff
-             if (jt.has(bt)) return `The pack has two files at ${bt}.`;
+             if (ZJ.has(cJ)) return `The pack has two files at ${cJ}.`;
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9476` → after: `L9346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9346) · [Before (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9476)

```diff
-           return pt(tt) > Wt ? `The pack's .wgsl files are over ${Wt/1024} KB in total.` : null
+           return SJ(JJ) > WJ ? `The pack's .wgsl files are over ${WJ/1024} KB in total.` : null
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9501-L9504` → after: `L9371-L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9371-L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9371-L9374) · [Before (L9501-L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9501-L9504)

```diff
-       if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
-       if (tt.length > Qt) return `A file path is over ${Qt} characters.`;
-       if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
-       return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
+       if (!JJ.toLowerCase().endsWith(".wgsl")) return `${JJ} isn't a .wgsl file.`;
+       if (JJ.length > xJ) return `A file path is over ${xJ} characters.`;
+       if (JJ.includes("\\") || /[\u0000-\u001f]/.test(JJ)) return `${JJ} isn't a valid file path.`;
+       return JJ.split("/").some((JJ => "" === JJ || "." === JJ || ".." === JJ)) ? `${JJ} isn't a valid file path.` : null
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9537` → after: `L9407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmPlay.js#L9407) · [Before (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmPlay.js#L9537)

```diff
-           return (jt[bt]?.numAnimStates ?? 0) > 1 && !Dt.has(dt) ? dt : tt
+           return (ZJ[cJ]?.numAnimStates ?? 0) > 1 && !PJ.has(eJ) ? eJ : JJ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmRecorder.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/wasmRecorder.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864)

#### 1. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L4-L5)

```diff
-   64860: (tt, jt, bt) => {
-     tt.exports = bt.p + "static/media/bloxd_wasm_recorder_bg.eb10db1d8f3d83705d81.wasm"
+   65089: (JJ, ZJ, cJ) => {
+     JJ.exports = cJ.p + "static/media/bloxd_wasm_recorder_bg.8b1e53985ec3a1e1dfe2.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L7)

```diff
-   64853: (tt, jt, bt) => {
+   65082: (JJ, ZJ, cJ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L19-L21` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L19-L21) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L19-L21)

```diff
-       KDt: () => qt,
-       tQt: () => Ht,
-       AC: () => Kt,
+       onJ: () => sJ,
+       bPJ: () => zJ,
+       OF: () => nJ,
```

#### 4. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L24-L26` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L24-L26) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L24-L26)

```diff
-       SJ: () => Wt,
-       dDt: () => Dt,
-       kWt: () => Qt
+       Th: () => WJ,
+       UnJ: () => PJ,
+       ynJ: () => xJ
```

#### 5. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L35)

```diff
-         Nt.xbWo(tt, 0)
+         bJ.ZgJL(JJ, 0)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L38)

```diff
-         return 0 !== Nt.Fx9I(this.__wbg_ptr)
+         return 0 !== bJ.P0VE(this.__wbg_ptr)
```

#### 7. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L41-L59` → after: `L41-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L41-L59) · [Before (L41-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L41-L59)

```diff
-         return 0 !== Nt.gpVd(this.__wbg_ptr, tt, jt)
-       }
-       fWt(tt) {
-         return Nt.OAH8(this.__wbg_ptr, tt) >>> 0
-       }
-       yWt() {
-         Nt.XnGf(this.__wbg_ptr)
-       }
-       FWt() {
-         return Nt.Bx1q(this.__wbg_ptr) >>> 0
-       }
-       EWt() {
-         return Nt.KqFG(this.__wbg_ptr)
-       }
-       tDt() {
-         return Nt.SF4B(this.__wbg_ptr) >>> 0
- ... (3 more removed lines; see GitHub link above)
+         return 0 !== bJ.n0ir(this.__wbg_ptr, JJ, ZJ)
+       }
+       DnJ(JJ) {
+         return bJ.g4Ly(this.__wbg_ptr, JJ) >>> 0
+       }
+       NnJ() {
+         bJ.f75u(this.__wbg_ptr)
+       }
+       lnJ() {
+         return bJ.yYLA(this.__wbg_ptr) >>> 0
+       }
+       KnJ() {
+         return bJ.f6UQ(this.__wbg_ptr)
+       }
+       mnJ() {
+         return bJ.cOWR(this.__wbg_ptr) >>> 0
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L62)

```diff
-         return Nt.vfde(this.__wbg_ptr, tt) >>> 0
+         return bJ.gCmm(this.__wbg_ptr, JJ) >>> 0
```

#### 9. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L65)

```diff
-         const tt = Nt.qqyf();
+         const JJ = bJ.Ickt();
```

#### 10. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L68-L75` → after: `L68-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L68-L75) · [Before (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L68-L75)

```diff
-       AWt() {
-         return Nt.gDPL(this.__wbg_ptr) >>> 0
-       }
-       jQt() {
-         return Nt.dgSZ(this.__wbg_ptr) >>> 0
-       }
-       XWt(tt, jt, bt) {
-         return 0 !== Nt.ZnOP(this.__wbg_ptr, tt, jt, bt)
+       rnJ() {
+         return bJ.ebld(this.__wbg_ptr) >>> 0
+       }
+       EPJ() {
+         return bJ.kHbS(this.__wbg_ptr) >>> 0
+       }
+       OnJ(JJ, ZJ, cJ) {
+         return 0 !== bJ.vR7F(this.__wbg_ptr, JJ, ZJ, cJ)
```

#### 11. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L78)

```diff
-         return Nt.SJvB(this.__wbg_ptr, tt) >>> 0
+         return bJ.Fvcr(this.__wbg_ptr, JJ) >>> 0
```

#### 12. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L81)

```diff
-         return Nt.kZXE(this.__wbg_ptr) >>> 0
+         return bJ.oX6f(this.__wbg_ptr) >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L107)

```diff
-         }(tt, Nt.uMSq, Nt.Q90K),
+         }(JJ, bJ.NsFD, bJ.MrqS),
```

#### 14. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L109)

```diff
-         qt = Nt.OGnG(bt, dt, jt);
+         sJ = bJ.XI5w(cJ, eJ, ZJ);
```

#### 15. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L114-L122` → after: `L114-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L114-L122) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L114-L122)

```diff
-       Nt.nl1b()
-     }
- 
-     function Dt() {
-       return Nt.jk4A() >>> 0
-     }
- 
-     function Qt() {
-       return rt(Nt.BdaL())
+       bJ.MmqD()
+     }
+ 
+     function PJ() {
+       return bJ.uAXo() >>> 0
+     }
+ 
+     function xJ() {
+       return pJ(bJ.Wdzu())
```

#### 16. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L128)

```diff
-         sXGT: {
+         Njqs: {
```

#### 17. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L130)

```diff
-           i9Ct: function(tt, jt) {
+           xBHk: function(JJ, ZJ) {
```

#### 18. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L133)

```diff
-           JeG7: function() {
+           yiQI: function() {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L136)

```diff
-           D7w7: function(tt, jt) {
+           UVXx: function(JJ, ZJ) {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L139)

```diff
-           yprF: function(tt, jt) {
+           Jcxa: function(JJ, ZJ) {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L142)

```diff
-           TMwP: function() {
+           yRbR: function() {
```

#### 22. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L204)

```diff
-       return Yt = tt, Nt = tt.exports, Bt = jt, It = null, Nt.yNHS(), Nt
+       return AJ = JJ, bJ = JJ.exports, LJ = ZJ, RJ = null, bJ.mkdk(), bJ
```

#### 23. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L228)

```diff
-           if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
+           if (!JJ.ok) throw new Error(`failed to fetch Wasm: ${JJ.status} ${JJ.statusText} fetching '${JJ.url}'`);
```

#### 24. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L259-L260)

```diff
-     var ct = bt(2404),
-       st = bt(7578);
+     var QJ = cJ(2414),
+       VJ = cJ(7686);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L265)

```diff
-         super((0, ct.B)(tt, jt), {
+         super((0, QJ.C)(JJ, ZJ), {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L279)

```diff
-           return bt = jt ??= (0, ct.F)(tt.url(), (0, st.b)(tt.name)), await bt
+           return cJ = ZJ ??= (0, QJ.E)(JJ.url(), (0, VJ.c)(JJ.name)), await cJ
```

#### 27. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L281)

```diff
-           throw jt === bt && (jt = null), tt.error((0, ct.K)(dt), dt)
+           throw ZJ === cJ && (ZJ = null), JJ.error((0, QJ.J)(eJ), eJ)
```

#### 28. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L315)

```diff
-       url: () => new bt.U(bt(64860)),
+       url: () => new cJ.U(cJ(65089)),
```

#### 29. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L348)

```diff
-   7578: (tt, jt, bt) => {
+   7686: (JJ, ZJ, cJ) => {
```

#### 30. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L350-L352` → after: `L350-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L350-L352) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L350-L352)

```diff
-       b: () => Wt
-     });
-     var dt = bt(2404);
+       c: () => WJ
+     });
+     var eJ = cJ(2414);
```

#### 31. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L354-L365` → after: `L354-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L354-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L354-L365) · [Before (L354-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L354-L365)

```diff
-       bloxd_wasm: () => "50c7085a2399dca97e37e05c069f99aea0d205a5cceca6908ba771d57b684cd0",
-       bloxd_wasm_client: () => "7f9fa7f7318503b0f90e18aba9bc237b2148c6e02a8767a3f372026555d16915",
-       bloxd_wasm_workers: () => "5b8ce2faefe4d1651937185e995819aa8fd159a28fc27c6b5156db62a351275b",
-       bloxd_wasm_models: () => "8abf2c6aeb2d0a9aaacd1c7a5230ca6e5d1053d2490209aa140f84f841eb6e6d",
-       bloxd_wasm_webgpu: () => "995d22dd3af3a8508fe9766eafb529048d340b73d22416112fb8ad68aff198d0",
-       bloxd_wasm_webgl: () => "29f96392c66b8acd61d7701a96daa6e26403d380a4f4d666f55ee9e25e8ee301",
-       bloxd_wasm_webgl1: () => "91d48e1a6299074394bcb41a399932e56ab19b62a83d2142ddee4aaef6534208",
-       bloxd_wasm_replay: () => "cab7a914a58948ac85cf84508104813afa67486331775c97d2e65379d9a4669b",
-       bloxd_wasm_recorder: () => "217e4540fa3c9ec64a17b147583aafdb444cd2ebb5b8142ac0011448d2e2960a",
-       bloxd_wasm_anim: () => "94666bb0633e6d863f815a7e664f8cbe73980916aa10f88eeef725e4ec6e39c4",
-       bloxd_wasm_textures: () => "8f214bd6926344a2a048132f501b86de56a0136bc3cff1fe098114c6d31f5b1e",
-       bloxd_wasm_shader_pack: () => "cfea49348eb36e65c5c344edbd940df3dbe50189242f85b89df8fb789fb588e3"
+       bloxd_wasm: () => "a499e41c9676e9d6b0e4422d296bc0358d2b111321431982cf1934c8099886e4",
+       bloxd_wasm_client: () => "9f341263d117b87c69c1ca107aabd92ecf783158ca3adf5e74452552d41e1e96",
+       bloxd_wasm_workers: () => "d82cd23baf4e9cdf4290bb45c3fe98b92363d942bfb190043bf7602511bd3f0a",
+       bloxd_wasm_models: () => "d87490f85a2b862abfa33e25beb678b104a4e4b8e8bd0ff792b1fa4e195e86ea",
+       bloxd_wasm_webgpu: () => "6f2ba89d3255e52645ff096dae8039ebd40e2fafa2ba7799cb475e68e71556fc",
+       bloxd_wasm_webgl: () => "707049ef4ab26f93d07a955e8e6bbfbc494cab725a732e5ecc12b419680a6f0f",
+       bloxd_wasm_webgl1: () => "85ce287f7746e5ff85b5be8c45dd4de99e3b625365562018c384ed357a2bbef3",
+       bloxd_wasm_replay: () => "9ba5a83a1072e5351cfd3f63a13e60dab8c7fca7256e25d73d7b72bd3f644937",
+       bloxd_wasm_recorder: () => "c7d49e11d8ba9f031b9e3c5b89257dbea1f7af37d3c1486ff90a5e78c8112ed3",
+       bloxd_wasm_anim: () => "da8814428fd3d23df076d3695c0316f379e39ccd76cbc27e57118021c8739884",
+       bloxd_wasm_textures: () => "d679437066e0e5026b13b017ea28accb7b62e3ad8e87266464ef1eccd0dd461e",
+       bloxd_wasm_shader_pack: () => "0931fb821684e5dea694b7a7cacd8aeefec5f06507b49316b9243a2d8d6714a9"
```

#### 32. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L367)

```diff
-     var Kt = bt(5479);
+     var nJ = cJ(5560);
```

#### 33. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L373)

```diff
-         onMismatch: Kt.C
+         onMismatch: nJ.v
```

#### 34. `bundles/bloxd.io/chunks/js/wasmRecorder.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-04e0faf9f5256762654ae5b17ec421a989cf4685ad31f737075dd3428efc6864) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmRecorder.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmRecorder.js#L375)

```diff
-       throw new dt.i(`${tt} has no release digest, so this build refuses it`)
+       throw new eJ.g(`${JJ} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmReplay.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/wasmReplay.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581)

#### 1. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L4-L5)

```diff
-   64874: (tt, jt, bt) => {
-     tt.exports = bt.p + "static/media/bloxd_wasm_replay_bg.97de4b4551fe5c9cdb30.wasm"
+   65098: (JJ, ZJ, cJ) => {
+     JJ.exports = cJ.p + "static/media/bloxd_wasm_replay_bg.9ae1db7bec2a16a90eb5.wasm"
```

#### 2. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L7)

```diff
-   7578: (tt, jt, bt) => {
+   7686: (JJ, ZJ, cJ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L9-L11)

```diff
-       b: () => Wt
-     });
-     var dt = bt(2404);
+       c: () => WJ
+     });
+     var eJ = cJ(2414);
```

#### 4. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L13-L24` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L13-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L13-L24) · [Before (L13-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L13-L24)

```diff
-       bloxd_wasm: () => "50c7085a2399dca97e37e05c069f99aea0d205a5cceca6908ba771d57b684cd0",
-       bloxd_wasm_client: () => "7f9fa7f7318503b0f90e18aba9bc237b2148c6e02a8767a3f372026555d16915",
-       bloxd_wasm_workers: () => "5b8ce2faefe4d1651937185e995819aa8fd159a28fc27c6b5156db62a351275b",
-       bloxd_wasm_models: () => "8abf2c6aeb2d0a9aaacd1c7a5230ca6e5d1053d2490209aa140f84f841eb6e6d",
-       bloxd_wasm_webgpu: () => "995d22dd3af3a8508fe9766eafb529048d340b73d22416112fb8ad68aff198d0",
-       bloxd_wasm_webgl: () => "29f96392c66b8acd61d7701a96daa6e26403d380a4f4d666f55ee9e25e8ee301",
-       bloxd_wasm_webgl1: () => "91d48e1a6299074394bcb41a399932e56ab19b62a83d2142ddee4aaef6534208",
-       bloxd_wasm_replay: () => "cab7a914a58948ac85cf84508104813afa67486331775c97d2e65379d9a4669b",
-       bloxd_wasm_recorder: () => "217e4540fa3c9ec64a17b147583aafdb444cd2ebb5b8142ac0011448d2e2960a",
-       bloxd_wasm_anim: () => "94666bb0633e6d863f815a7e664f8cbe73980916aa10f88eeef725e4ec6e39c4",
-       bloxd_wasm_textures: () => "8f214bd6926344a2a048132f501b86de56a0136bc3cff1fe098114c6d31f5b1e",
-       bloxd_wasm_shader_pack: () => "cfea49348eb36e65c5c344edbd940df3dbe50189242f85b89df8fb789fb588e3"
+       bloxd_wasm: () => "a499e41c9676e9d6b0e4422d296bc0358d2b111321431982cf1934c8099886e4",
+       bloxd_wasm_client: () => "9f341263d117b87c69c1ca107aabd92ecf783158ca3adf5e74452552d41e1e96",
+       bloxd_wasm_workers: () => "d82cd23baf4e9cdf4290bb45c3fe98b92363d942bfb190043bf7602511bd3f0a",
+       bloxd_wasm_models: () => "d87490f85a2b862abfa33e25beb678b104a4e4b8e8bd0ff792b1fa4e195e86ea",
+       bloxd_wasm_webgpu: () => "6f2ba89d3255e52645ff096dae8039ebd40e2fafa2ba7799cb475e68e71556fc",
+       bloxd_wasm_webgl: () => "707049ef4ab26f93d07a955e8e6bbfbc494cab725a732e5ecc12b419680a6f0f",
+       bloxd_wasm_webgl1: () => "85ce287f7746e5ff85b5be8c45dd4de99e3b625365562018c384ed357a2bbef3",
+       bloxd_wasm_replay: () => "9ba5a83a1072e5351cfd3f63a13e60dab8c7fca7256e25d73d7b72bd3f644937",
+       bloxd_wasm_recorder: () => "c7d49e11d8ba9f031b9e3c5b89257dbea1f7af37d3c1486ff90a5e78c8112ed3",
+       bloxd_wasm_anim: () => "da8814428fd3d23df076d3695c0316f379e39ccd76cbc27e57118021c8739884",
+       bloxd_wasm_textures: () => "d679437066e0e5026b13b017ea28accb7b62e3ad8e87266464ef1eccd0dd461e",
+       bloxd_wasm_shader_pack: () => "0931fb821684e5dea694b7a7cacd8aeefec5f06507b49316b9243a2d8d6714a9"
```

#### 5. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L26)

```diff
-     var Kt = bt(5479);
+     var nJ = cJ(5560);
```

#### 6. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L32)

```diff
-         onMismatch: Kt.C
+         onMismatch: nJ.v
```

#### 7. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L34)

```diff
-       throw new dt.i(`${tt} has no release digest, so this build refuses it`)
+       throw new eJ.g(`${JJ} has no release digest, so this build refuses it`)
```

#### 8. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L37)

```diff
-   64868: (tt, jt, bt) => {
+   65096: (JJ, ZJ, cJ) => {
```

#### 9. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L47-L49)

```diff
-       DDt: () => qt,
-       tQt: () => ct,
-       AC: () => Kt,
+       cWJ: () => sJ,
+       bPJ: () => QJ,
+       OF: () => nJ,
```

#### 10. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L52-L54` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L52-L54) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L52-L54)

```diff
-       SJ: () => Wt,
-       dDt: () => Dt,
-       aDt: () => Qt
+       Th: () => WJ,
+       UnJ: () => PJ,
+       eWJ: () => xJ
```

#### 11. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L63-L66` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L63-L66) · [Before (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L63-L66)

```diff
-         vt.rjxN(tt, 0)
-       }
-       VDt(tt, jt, bt, dt, qt, Kt) {
-         vt.Gweq(this.__wbg_ptr, tt, jt, bt, dt, qt, Kt)
+         EJ.PFHz(JJ, 0)
+       }
+       PWJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
+         EJ.J50x(this.__wbg_ptr, JJ, ZJ, cJ, eJ, sJ, nJ)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L69)

```diff
-         vt.fSxT(this.__wbg_ptr)
+         EJ.UH1j(this.__wbg_ptr)
```

#### 13. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L72-L90` → after: `L72-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L72-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L72-L90) · [Before (L72-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L72-L90)

```diff
-         vt.KYpz(this.__wbg_ptr, tt, jt)
-       }
-       nDt(tt, jt) {
-         vt.lFqt(this.__wbg_ptr, tt, jt)
-       }
-       rDt() {
-         return vt.L8T8(this.__wbg_ptr) >>> 0
-       }
-       oDt() {
-         return vt.O9FE(this.__wbg_ptr) >>> 0
-       }
-       iDt() {
-         return vt.c7qJ(this.__wbg_ptr) >>> 0
-       }
-       RDt() {
-         return vt.UEXw(this.__wbg_ptr) >>> 0
- ... (3 more removed lines; see GitHub link above)
+         EJ.IxzC(this.__wbg_ptr, JJ, ZJ)
+       }
+       iWJ(JJ, ZJ) {
+         EJ.QHu5(this.__wbg_ptr, JJ, ZJ)
+       }
+       SWJ() {
+         return EJ.F7JW(this.__wbg_ptr) >>> 0
+       }
+       hWJ() {
+         return EJ.tKH9(this.__wbg_ptr) >>> 0
+       }
+       RWJ() {
+         return EJ.p2eI(this.__wbg_ptr) >>> 0
+       }
+       CWJ() {
+         return EJ.zo35(this.__wbg_ptr) >>> 0
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L93)

```diff
-         const tt = vt.s41N();
+         const JJ = EJ.mLHW();
```

#### 15. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L97-L100` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L97-L100) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L97-L100)

```diff
-         vt.lp21(this.__wbg_ptr)
-       }
-       AWt() {
-         return vt.wUUI(this.__wbg_ptr) >>> 0
+         EJ.I3GU(this.__wbg_ptr)
+       }
+       rnJ() {
+         return EJ.BH80(this.__wbg_ptr) >>> 0
```

#### 16. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L103)

```diff
-         vt.Djph(this.__wbg_ptr)
+         EJ.auMy(this.__wbg_ptr)
```

#### 17. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L106)

```diff
-         vt.CsFP(this.__wbg_ptr)
+         EJ.MN3G(this.__wbg_ptr)
```

#### 18. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L109-L112` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L109-L112) · [Before (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L109-L112)

```diff
-         return vt.O2gm(this.__wbg_ptr) >>> 0
-       }
-       zDt() {
-         vt.SoMW(this.__wbg_ptr)
+         return EJ.kEAI(this.__wbg_ptr) >>> 0
+       }
+       tWJ() {
+         EJ.pZjz(this.__wbg_ptr)
```

#### 19. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L115-L120` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L115-L120) · [Before (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L115-L120)

```diff
-         vt.bR9m(this.__wbg_ptr, tt, jt)
-       }
-       BDt(tt) {
-         vt.q6ht(this.__wbg_ptr, tt)
-       }
-       pDt(tt, jt) {
+         EJ.McO4(this.__wbg_ptr, JJ, ZJ)
+       }
+       pWJ(JJ) {
+         EJ.Yejh(this.__wbg_ptr, JJ)
+       }
+       xWJ(JJ, ZJ) {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L127)

```diff
-           }(jt, vt.mcof),
+           }(ZJ, EJ.fqgc),
```

#### 21. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L129-L135` → after: `L129-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L129-L135) · [Before (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L129-L135)

```diff
-         vt.YqgU(this.__wbg_ptr, tt, bt, dt)
-       }
-       JDt(tt, jt) {
-         vt.Jnjl(this.__wbg_ptr, tt, jt)
-       }
-       lDt(tt) {
-         vt.n4DF(this.__wbg_ptr, tt)
+         EJ.DYoS(this.__wbg_ptr, JJ, cJ, eJ)
+       }
+       WWJ(JJ, ZJ) {
+         EJ.StBa(this.__wbg_ptr, JJ, ZJ)
+       }
+       gWJ(JJ) {
+         EJ.oR29(this.__wbg_ptr, JJ)
```

#### 22. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L138)

```diff
-         return vt.p4Mf(this.__wbg_ptr, tt) >>> 0
+         return EJ.SAfo(this.__wbg_ptr, JJ) >>> 0
```

#### 23. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L141)

```diff
-         return vt.JCGK(this.__wbg_ptr, tt, jt) >>> 0
+         return EJ.ruJn(this.__wbg_ptr, JJ, ZJ) >>> 0
```

#### 24. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L167)

```diff
-         }(tt, vt.mcof, vt.CR8m),
+         }(JJ, EJ.fqgc, EJ.zayG),
```

#### 25. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L169)

```diff
-         qt = vt.DsKg(bt, dt, jt);
+         sJ = EJ.mNPl(cJ, eJ, ZJ);
```

#### 26. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L174-L182` → after: `L174-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L174-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L174-L182) · [Before (L174-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L174-L182)

```diff
-       vt.gQKn()
-     }
- 
-     function Dt() {
-       return vt.rxCP() >>> 0
-     }
- 
-     function Qt() {
-       return it(vt.fbFO())
+       EJ.VVWV()
+     }
+ 
+     function PJ() {
+       return EJ.AQu9() >>> 0
+     }
+ 
+     function xJ() {
+       return qJ(EJ.kvRk())
```

#### 27. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L188)

```diff
-         ITIH: {
+         gO9q: {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L190)

```diff
-           gsYm: function(tt, jt) {
+           WNBP: function(JJ, ZJ) {
```

#### 29. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L193)

```diff
-           QuhL: function() {
+           UEbH: function() {
```

#### 30. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L196)

```diff
-           YuPF: function(tt, jt) {
+           VcQf: function(JJ, ZJ) {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L199)

```diff
-           k9wk: function(tt, jt) {
+           EC55: function(JJ, ZJ) {
```

#### 32. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L202)

```diff
-           QhZd: function() {
+           wlc3: function() {
```

#### 33. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L265)

```diff
-       return Nt = tt, vt = tt.exports, Yt = jt, pt = null, Tt = null, vt.pUCZ(), vt
+       return bJ = JJ, EJ = JJ.exports, AJ = ZJ, SJ = null, CJ = null, EJ.ZP4r(), EJ
```

#### 34. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L289)

```diff
-           if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
+           if (!JJ.ok) throw new Error(`failed to fetch Wasm: ${JJ.status} ${JJ.statusText} fetching '${JJ.url}'`);
```

#### 35. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L320-L321` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L320-L321) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L320-L321)

```diff
-     var st = bt(2404),
-       mt = bt(7578);
+     var VJ = cJ(2414),
+       GJ = cJ(7686);
```

#### 36. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L325)

```diff
-         super((0, st.B)(tt, jt), {
+         super((0, VJ.C)(JJ, ZJ), {
```

#### 37. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L344)

```diff
-           await jt, Ut ??= (0, st.F)(new bt.U(bt(64874)), (0, mt.b)("bloxd_wasm_replay"));
+           await ZJ, dJ ??= (0, VJ.E)(new cJ.U(cJ(65098)), (0, GJ.c)("bloxd_wasm_replay"));
```

#### 38. `bundles/bloxd.io/chunks/js/wasmReplay.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-32ab818058f1fafb5b3069f9592a4825eb296a945c90bcb1c2773cb3b93fa581) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplay.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplay.js#L348)

```diff
-             throw Ut = null, new et((0, st.K)(Kt), Kt)
+             throw dJ = null, new kJ((0, VJ.J)(nJ), nJ)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (2ftl9.b431fc5e → 75ii39.2d2d305d)

- **File**: `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d)

#### 1. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L4)

```diff
-   38438: (tt, jt, bt) => {
+   38475: (JJ, ZJ, cJ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L6-L7)

```diff
-       d: () => Vt,
-       e: () => pt
+       b: () => hJ,
+       f: () => SJ
```

#### 3. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L9-L11)

```diff
-     var dt = bt(645),
-       qt = bt(27),
-       Kt = bt(38408);
+     var eJ = cJ(640),
+       sJ = cJ(31),
+       nJ = cJ(38426);
```

#### 4. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L24)

```diff
-         Ct = await Promise.race([(async () => await qt.e.setItem(Dt, bt) && qt.e.setItem(Wt, Kt))(), (0, dt.K)(Jt).then((() => !1))]);
+         FJ = await Promise.race([(async () => await sJ.h.setItem(PJ, cJ) && sJ.h.setItem(WJ, nJ))(), (0, eJ.M)(iJ).then((() => !1))]);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L28)

```diff
-         tJ: Ct
+         Ih: FJ
```

#### 6. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L30)

```diff
-       qt.j.setItem(Qt, Vt)
+       sJ.m.setItem(xJ, hJ)
```

#### 7. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L34-L35)

```diff
-       const jt = qt.j.getItem(Qt);
-       null !== jt && qt.j.removeItem(Qt);
+       const ZJ = sJ.m.getItem(xJ);
+       null !== ZJ && sJ.m.removeItem(xJ);
```

#### 8. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L37)

```diff
-         dt = await qt.e.getItem(Dt),
+         eJ = await sJ.h.getItem(PJ),
```

#### 9. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L41-L42)

```diff
-       if (null !== dt && (Vt || ("number" !== typeof dt || bt - dt > Ct)) && (pt = Jt && Vt && jt.tJ ? await qt.e.getItem(Wt) : null, await Promise.all([qt.e.removeItem(Dt), qt.e.removeItem(Wt)])), !Jt) return null;
-       if ((null === (tt = pt) || void 0 === tt ? void 0 : tt.at) !== jt.at) throw new Error(Kt.e.replayNotKept.text);
+       if (null !== eJ && (hJ || ("number" !== typeof eJ || cJ - eJ > FJ)) && (SJ = iJ && hJ && ZJ.Ih ? await sJ.h.getItem(WJ) : null, await Promise.all([sJ.h.removeItem(PJ), sJ.h.removeItem(WJ)])), !iJ) return null;
+       if ((null === (JJ = SJ) || void 0 === JJ ? void 0 : JJ.at) !== ZJ.at) throw new Error(nJ.b.replayNotKept.text);
```

#### 10. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L49)

```diff
-   38435: (tt, jt, bt) => {
+   38467: (JJ, ZJ, cJ) => {
```

#### 11. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L51-L53)

```diff
-       d: () => dt,
-       h: () => Kt,
-       k: () => qt
+       c: () => eJ,
+       g: () => nJ,
+       i: () => sJ
```

#### 12. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L65)

```diff
-   38408: (tt, jt, bt) => {
+   38426: (JJ, ZJ, cJ) => {
```

#### 13. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L68-L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L68-L69)

```diff
-       f: () => Ct,
-       h: () => Qt
+       f: () => xJ
```

#### 14. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L71)

```diff
-     var dt = bt(19);
+     var eJ = cJ(18);
```

#### 15. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L173-L174` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L173-L174) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L173-L174)

```diff
-       const bt = null !== (jt = tt.timeoutMs) && void 0 !== jt ? jt : "Error" === tt.type ? qt : Kt;
-       dt.k.kC("showBottomMessage", {
+       const cJ = null !== (ZJ = JJ.timeoutMs) && void 0 !== ZJ ? ZJ : "Error" === JJ.type ? sJ : nJ;
+       eJ.j.ph("showBottomMessage", {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L181)

```diff
-   38446: (tt, jt, bt) => {
+   38488: (JJ, ZJ, cJ) => {
```

#### 17. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L184)

```diff
-       g: () => qt
+       f: () => sJ
```

#### 18. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L237)

```diff
-   38449: (tt, jt, bt) => {
+   38490: (JJ, ZJ, cJ) => {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L239-L241` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L239-L241) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L239-L241)

```diff
-       d: () => Ct,
-       g: () => Vt,
-       h: () => Jt
+       b: () => FJ,
+       f: () => hJ,
+       i: () => iJ
```

#### 20. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L244-L245` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L244-L245) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L244-L245)

```diff
-       qt = bt(19),
-       Kt = bt(38446);
+       sJ = cJ(18),
+       nJ = cJ(38488);
```

#### 21. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L252)

```diff
-         of Kt.g) tt[jt] = !0;
+         of nJ.f) JJ[ZJ] = !0;
```

#### 22. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L258)

```diff
-       qt.k.kC("replayViewer|uiVisibilityChanged")
+       sJ.j.ph("replayViewer|uiVisibilityChanged")
```

#### 23. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L269)

```diff
-       }, "nametag" === tt && dt.e.set({
+       }, "nametag" === JJ && eJ.d.set({
```

#### 24. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L275)

```diff
-       Dt = Wt(), dt.e.set({
+       PJ = WJ(), eJ.d.set({
```

#### 25. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L280)

```diff
-   40740: (tt, jt, bt) => {
+   40886: (JJ, ZJ, cJ) => {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L284-L286` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L284-L286) · [Before (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L284-L286)

```diff
-     var dt = bt(1893),
-       qt = bt(1461),
-       Kt = bt(44),
+     var eJ = cJ(1892),
+       sJ = cJ(1427),
+       nJ = cJ(45),
```

#### 27. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L289-L290` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L289-L290) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L289-L290)

```diff
-       Qt = bt(1545),
-       Ct = bt(75);
+       xJ = cJ(1536),
+       FJ = cJ(80);
```

#### 28. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L295)

```diff
-       return "webm" === tt ? Jt : Vt
+       return "webm" === JJ ? iJ : hJ
```

#### 29. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L376)

```diff
-             children: `Your device does not support exporting. Try recording with an external software like ${tt}.`
+             children: `Your device does not support exporting. Try recording with an external software like ${JJ}.`
```

#### 30. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L379)

```diff
-             children: (0, nt.jsx)(Qt.H, {
+             children: (0, tJ.jsx)(xJ.Q, {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L451)

```diff
-           children: [(0, nt.jsx)(Qt.q, {
+           children: [(0, tJ.jsx)(xJ.o, {
```

#### 32. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L461)

```diff
-           }), (0, nt.jsx)(Qt.H, {
+           }), (0, tJ.jsx)(xJ.Q, {
```

#### 33. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L471-L473` → after: `L471-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L471-L473) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L471-L473)

```diff
-     var zt = bt(5645),
-       lt = bt(38446),
-       Bt = bt(38449);
+     var IJ = cJ(5730),
+       wJ = cJ(38488),
+       LJ = cJ(38490);
```

#### 34. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L478)

```diff
-         const tt = (0, Bt.d)();
+         const JJ = (0, LJ.b)();
```

#### 35. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L483)

```diff
-           of lt.g)
+           of wJ.f)
```

#### 36. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L512)

```diff
-     var Ot = bt(40563);
+     var HJ = cJ(40661);
```

#### 37. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L516)

```diff
-       tt.holdInput(!1), (0, Ot.h)(!1)
+       JJ.holdInput(!1), (0, HJ.d)(!1)
```

#### 38. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L520)

```diff
-       if ((0, Ot.e)() || St) return;
+       if ((0, HJ.c)() || aJ) return;
```

#### 39. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L562)

```diff
-       const Jt = null !== (jt = null === (bt = Kt.startFailure) || void 0 === bt ? void 0 : bt.call(Kt)) && void 0 !== jt ? jt : null;
+       const iJ = null !== (ZJ = null === (cJ = nJ.startFailure) || void 0 === cJ ? void 0 : cJ.call(nJ)) && void 0 !== ZJ ? ZJ : null;
```

#### 40. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L568)

```diff
-           return !(0, Ot.e)() && ((0, Ot.h)(!0), tt.holdInput(!0), !0)
+           return !(0, HJ.c)() && ((0, HJ.d)(!0), JJ.holdInput(!0), !0)
```

#### 41. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L572)

```diff
-         Vt = await vt(Wt.includeUi, (() => Kt.canvas()), Kt.hG)
+         hJ = await EJ(WJ.includeUi, (() => nJ.canvas()), nJ.Nk)
```

#### 42. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L585)

```diff
-         Tt = Kt.playbackSpeed(), Kt.closeViewer(), Kt.setPlaybackSpeed(1), Kt.pause(), Kt.seekToTick(null !== Dt && void 0 !== Dt ? Dt : 0);
+         CJ = nJ.playbackSpeed(), nJ.closeViewer(), nJ.setPlaybackSpeed(1), nJ.pause(), nJ.seekToTick(null !== PJ && void 0 !== PJ ? PJ : 0);
```

#### 43. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L593)

```diff
-           return null !== bt && void 0 !== bt ? bt : null
+           return null !== cJ && void 0 !== cJ ? cJ : null
```

#### 44. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L600)

```diff
-           if (!jt) throw new Error(`No MediaRecorder mime type available for ${tt}`);
+           if (!ZJ) throw new Error(`No MediaRecorder mime type available for ${JJ}`);
```

#### 45. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L643)

```diff
-         const Jt = null !== (Bt = null === (Ht = Kt.playbackFailure) || void 0 === Ht ? void 0 : Ht.call(Kt)) && void 0 !== Bt ? Bt : null;
+         const iJ = null !== (LJ = null === (zJ = nJ.playbackFailure) || void 0 === zJ ? void 0 : zJ.call(nJ)) && void 0 !== LJ ? LJ : null;
```

#### 46. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L646)

```diff
-           subtitle: `${Jt} Nothing was saved.`
+           subtitle: `${iJ} Nothing was saved.`
```

#### 47. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L651)

```diff
-         nt.size > 0 ? (0, dt.e)(nt, function(tt, jt) {
+         tJ.size > 0 ? (0, eJ.b)(tJ, function(JJ, ZJ) {
```

#### 48. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L655-L656` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L655-L656) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L655-L656)

```diff
-           if (tt) return `${tt.replace(/\.bloxdreplay$/i,"")}.${bt}`;
-           return `bloxd-replay-${Date.now()}.${bt}`
+           if (JJ) return `${JJ.replace(/\.bloxdreplay$/i,"")}.${cJ}`;
+           return `bloxd-replay-${Date.now()}.${cJ}`
```

#### 49. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L689` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L689) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L689)

```diff
-   5645: (tt, jt, bt) => {
+   5730: (JJ, ZJ, cJ) => {
```

#### 50. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L696-L698` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L696-L698) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L696-L698)

```diff
-     var dt, qt = bt(5648),
-       Kt = bt(4690),
-       Wt = bt(5390);
+     var eJ, sJ = cJ(5734),
+       nJ = cJ(4764),
+       WJ = cJ(5477);
```

#### 51. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L703)

```diff
-       if (Dt.ctx || !Dt.usingWebAudio || "undefined" === typeof AudioContext || !(0, Wt.i)()) return;
+       if (PJ.ctx || !PJ.usingWebAudio || "undefined" === typeof AudioContext || !(0, WJ.j)()) return;
```

#### 52. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L715)

```diff
-       qt.gain.setValueAtTime(Dt._muted ? 0 : null !== (tt = Dt._volume) && void 0 !== tt ? tt : 1, dt.currentTime), qt.connect(dt.destination), Dt.ctx = dt, Dt.masterGain = qt, null === (jt = Dt._setup) || void 0 === jt || jt.call(Dt)
+       sJ.gain.setValueAtTime(PJ._muted ? 0 : null !== (JJ = PJ._volume) && void 0 !== JJ ? JJ : 1, eJ.currentTime), sJ.connect(eJ.destination), PJ.ctx = eJ, PJ.masterGain = sJ, null === (ZJ = PJ._setup) || void 0 === ZJ || ZJ.call(PJ)
```

#### 53. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L742)

```diff
-     }, (0, Wt.i)() && (Dt._unlockAudio = () => {
+     }, (0, WJ.j)() && (PJ._unlockAudio = () => {
```

#### 54. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L775) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L775)

```diff
-       for (const Kt of Wt.c) document.addEventListener(Kt, Ct, {
+       for (const nJ of WJ.d) document.addEventListener(nJ, FJ, {
```

#### 55. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L809)

```diff
-   54962: (tt, jt, bt) => {
+   55216: (JJ, ZJ, cJ) => {
```

#### 56. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L812)

```diff
-       e: () => qt
+       f: () => sJ
```

#### 57. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L821)

```diff
-   64635: (tt, jt, bt) => {
+   64869: (JJ, ZJ, cJ) => {
```

#### 58. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L826-L831` → after: `L826-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L826-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L826-L831) · [Before (L826-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L826-L831)

```diff
-     var dt = bt(38408),
-       qt = bt(38438),
-       Kt = bt(38435),
-       Wt = bt(38449),
-       Dt = bt(5589),
-       Qt = bt(54962);
+     var eJ = cJ(38426),
+       sJ = cJ(38475),
+       nJ = cJ(38467),
+       WJ = cJ(38490),
+       PJ = cJ(5680),
+       xJ = cJ(55216);
```

#### 59. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L833)

```diff
-       Jt = new Set(["JI"]);
+       iJ = new Set(["QC"]);
```

#### 60. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L837` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L837) · [Before (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L837)

```diff
-         this.deps = tt, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
+         this.deps = JJ, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L846)

```diff
-         return null !== this.lastView && this.lastView.state !== Dt.ud.None
+         return null !== this.lastView && this.lastView.state !== PJ.wd.None
```

#### 62. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L858)

```diff
-         return this.cropping ? dt.e.cropBusy.text : null
+         return this.cropping ? eJ.b.cropBusy.text : null
```

#### 63. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L869)

```diff
-           if (!Ct.setPlayback(!0)) throw new Error(dt.e.cantOpen.text);
+           if (!FJ.setPlayback(!0)) throw new Error(eJ.b.cantOpen.text);
```

#### 64. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L876)

```diff
-           Vt = await Ct.open(tt, (() => (0, qt.d)(tt, jt)))
+           hJ = await FJ.open(JJ, (() => (0, sJ.b)(JJ, ZJ)))
```

#### 65. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L880)

```diff
-         if (Jt !== this.epoch && "reloading" !== Vt) throw new Error(dt.e.coreStopped.text);
+         if (iJ !== this.epoch && "reloading" !== hJ) throw new Error(eJ.b.coreStopped.text);
```

#### 66. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L888-L893` → after: `L888-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L888-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L888-L893) · [Before (L888-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L888-L893)

```diff
-               case Dt.kd.ModuleTrap:
-                 return dt.e.coreStopped;
-               case Dt.kd.ModuleLoad:
-                 return dt.e.viewerLoadFailed;
-               case Dt.kd.TooLarge:
-                 return dt.e.cantOpen
+               case PJ.gd.ModuleTrap:
+                 return eJ.b.coreStopped;
+               case PJ.gd.ModuleLoad:
+                 return eJ.b.viewerLoadFailed;
+               case PJ.gd.TooLarge:
+                 return eJ.b.cantOpen
```

#### 67. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L899) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L899)

```diff
-         return this.rejectSave(new Error(dt.e.saveClosed.text)), this.fileName = null !== (bt = null !== (Kt = jt.fileName) && void 0 !== Kt ? Kt : null === (Wt = jt.fileHandle) || void 0 === Wt ? void 0 : Wt.name) && void 0 !== bt ? bt : null, this.fileHandle = null !== (Qt = jt … [truncated]
+         return this.rejectSave(new Error(eJ.b.saveClosed.text)), this.fileName = null !== (cJ = null !== (nJ = ZJ.fileName) && void 0 !== nJ ? nJ : null === (WJ = ZJ.fileHandle) || void 0 === WJ ? void 0 : WJ.name) && void 0 !== cJ ? cJ : null, this.fileHandle = null !== (xJ = ZJ … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L907)

```diff
-         this.holds.has("JI") || this.deps.client.play()
+         this.holds.has("QC") || this.deps.client.play()
```

#### 69. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L913)

```diff
-         this.isOpen && this.pause(), this.hold("JI")
+         this.isOpen && this.pause(), this.hold("QC")
```

#### 70. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L918)

```diff
-         null !== bt && (jt || tt < bt.BJ) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(tt, jt)
+         null !== cJ && (ZJ || JJ < cJ.rh) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(JJ, ZJ)
```

#### 71. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L928)

```diff
-         null !== tt && tt.state !== Dt.ud.None && this.setCameraMode(Qt.c[(Qt.c.indexOf(tt.cameraMode) + 1) % Qt.c.length])
+         null !== JJ && JJ.state !== PJ.wd.None && this.setCameraMode(xJ.c[(xJ.c.indexOf(JJ.cameraMode) + 1) % xJ.c.length])
```

#### 72. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L946)

```diff
-         return !(jt <= tt) && (null !== this.pendingSave ? (this.deps.notify(dt.e.saveBusy), !1) : !!this.deps.client.crop(tt, jt) && (this.cropAsked = !0, this.hold("crop"), !0))
+         return !(ZJ <= JJ) && (null !== this.pendingSave ? (this.deps.notify(eJ.b.saveBusy), !1) : !!this.deps.client.crop(JJ, ZJ) && (this.cropAsked = !0, this.hold("crop"), !0))
```

#### 73. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L949)

```diff
-         return null !== this.pendingSave ? Promise.reject(new Error(dt.e.saveBusy.text)) : new Promise(((tt, jt) => {
+         return null !== this.pendingSave ? Promise.reject(new Error(eJ.b.saveBusy.text)) : new Promise(((JJ, ZJ) => {
```

#### 74. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L954)

```diff
-           this.pendingSave = bt, this.editsAtSave = this.edits, this.deps.client.save((0, Qt.e)()).then((tt => {
+           this.pendingSave = cJ, this.editsAtSave = this.edits, this.deps.client.save((0, xJ.f)()).then((JJ => {
```

#### 75. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L957` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L957) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L957)

```diff
-             this.pendingSave === bt && this.rejectSave(tt instanceof Error ? tt : new Error(String(tt)))
+             this.pendingSave === cJ && this.rejectSave(JJ instanceof Error ? JJ : new Error(String(JJ)))
```

#### 76. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L975` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L975) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L975)

```diff
-         this.fileHandle = tt, this.fileName = null !== (bt = null !== (dt = null === tt || void 0 === tt ? void 0 : tt.name) && void 0 !== dt ? dt : jt) && void 0 !== bt ? bt : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
+         this.fileHandle = JJ, this.fileName = null !== (cJ = null !== (eJ = null === JJ || void 0 === JJ ? void 0 : JJ.name) && void 0 !== eJ ? eJ : ZJ) && void 0 !== cJ ? cJ : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
```

#### 77. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L978)

```diff
-         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(dt.e.coreStopped.text)), this.rejectSave(new Error(dt.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
+         this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(eJ.b.coreStopped.text)), this.rejectSave(new Error(eJ.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
```

#### 78. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L984-L985` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L984-L985) · [Before (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L984-L985)

```diff
-         this.lastView = dt, this.opening && null !== dt && dt.state !== Dt.ud.None && dt.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Wt.g)()), this.cropAsked ? (this.cropAsked = !1, null !== dt && dt.state === Dt.ud.Cropping ? this.crop … [truncated]
-         const Kt = 0 === this.settleFrames && 0 === (null !== (tt = null === (jt = (bt = this.deps).meshPending) || void 0 === jt ? void 0 : jt.call(bt)) && void 0 !== tt ? tt : 0);
+         this.lastView = eJ, this.opening && null !== eJ && eJ.state !== PJ.wd.None && eJ.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, WJ.f)()), this.cropAsked ? (this.cropAsked = !1, null !== eJ && eJ.state === PJ.wd.Cropping ? this.crop … [truncated]
+         const nJ = 0 === this.settleFrames && 0 === (null !== (JJ = null === (ZJ = (cJ = this.deps).meshPending) || void 0 === ZJ ? void 0 : ZJ.call(cJ)) && void 0 !== JJ ? JJ : 0);
```

#### 79. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L992)

```diff
-         (0, Wt.g)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
+         (0, WJ.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
```

#### 80. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L996) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L996)

```diff
-           case Dt.kd.TooLarge:
+           case PJ.gd.TooLarge:
```

#### 81. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L998-L999) · [Before (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L998-L999)

```diff
-           case Dt.kd.Open:
-           case Dt.kd.NothingStaged: {
+           case PJ.gd.Open:
+           case PJ.gd.NothingStaged: {
```

#### 82. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1001)

```diff
-             const jt = (0, Kt.h)(tt.version) ? dt.e.replayTooOld : dt.e.cantOpen;
+             const ZJ = (0, nJ.g)(JJ.version) ? eJ.b.replayTooOld : eJ.b.cantOpen;
```

#### 83. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1005-L1006` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1005-L1006) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1005-L1006)

```diff
-           case Dt.kd.Crop:
-             if (tt.code === Dt.hd.Busy) {
+           case PJ.gd.Crop:
+             if (JJ.code === PJ.cd.Busy) {
```

#### 84. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1014)

```diff
-             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(dt.e.cropFailed);
+             this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(eJ.b.cropFailed);
```

#### 85. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1016-L1019` → after: `L1016-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1016-L1019) · [Before (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1016-L1019)

```diff
-           case Dt.kd.ModuleTrap:
-           case Dt.kd.ModuleLoad:
-           case Dt.kd.Port:
-             this.moduleEnded(tt.reason === Dt.kd.ModuleTrap ? dt.e.coreStopped : dt.e.cantOpen);
+           case PJ.gd.ModuleTrap:
+           case PJ.gd.ModuleLoad:
+           case PJ.gd.Port:
+             this.moduleEnded(JJ.reason === PJ.gd.ModuleTrap ? eJ.b.coreStopped : eJ.b.cantOpen);
```

#### 86. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1021)

```diff
-           case Dt.kd.NotLive:
+           case PJ.gd.NotLive:
```

#### 87. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1025` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1025) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1025)

```diff
-             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${tt.reason})`), this.seekAsked = !1, this.release("seek")
+             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${JJ.reason})`), this.seekAsked = !1, this.release("seek")
```

#### 88. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1037)

```diff
-         this.rejectSave(new Error(tt ? dt.e.saveBusy.text : "The replay couldn't be saved"))
+         this.rejectSave(new Error(JJ ? eJ.b.saveBusy.text : "The replay couldn't be saved"))
```

#### 89. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1043` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1043) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1043)

```diff
-         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(dt.e.cropBusy.text)) : this.deps.notify(dt.e.cropBusy)
+         null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(eJ.b.cropBusy.text)) : this.deps.notify(eJ.b.cropBusy)
```

#### 90. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1068)

```diff
-   64632: (tt, jt, bt) => {
+   64866: (JJ, ZJ, cJ) => {
```

#### 91. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1074-L1077` → after: `L1074-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1074-L1077) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1074-L1077)

```diff
-     var dt = bt(40740),
-       qt = bt(64635),
-       Kt = bt(5589),
-       Wt = bt(3343);
+     var eJ = cJ(40886),
+       sJ = cJ(64869),
+       nJ = cJ(5680),
+       WJ = cJ(3460);
```

#### 92. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1084)

```diff
-       return (null === (jt = tt.view) || void 0 === jt ? void 0 : jt.state) === Kt.ud.Cropping || tt.ED.includes("crop")
+       return (null === (ZJ = JJ.view) || void 0 === ZJ ? void 0 : ZJ.state) === nJ.wd.Cropping || JJ.xx.includes("crop")
```

#### 93. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1091)

```diff
-           Tt = null !== (jt = null === It || void 0 === It ? void 0 : It.view) && void 0 !== jt ? jt : null,
+           CJ = null !== (ZJ = null === RJ || void 0 === RJ ? void 0 : RJ.view) && void 0 !== ZJ ? ZJ : null,
```

#### 94. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1093-L1094` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1093-L1094) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1093-L1094)

```diff
-         if (!It || !Tt || Tt.state === Kt.ud.None || 0 === Tt.totalTicks || !nt || Jt(It)) return null;
-         const ot = null !== (bt = tt.now) && void 0 !== bt ? bt : () => performance.now(),
+         if (!RJ || !CJ || CJ.state === nJ.wd.None || 0 === CJ.totalTicks || !tJ || iJ(RJ)) return null;
+         const gJ = null !== (cJ = JJ.now) && void 0 !== cJ ? cJ : () => performance.now(),
```

#### 95. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1098)

```diff
-             return jt === It && jt.id === rt && jt.isOpen ? jt : null
+             return ZJ === RJ && ZJ.id === pJ && ZJ.isOpen ? ZJ : null
```

#### 96. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1100` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1100) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1100)

```diff
-           Rt = Math.min(null !== (dt = null === (qt = Tt.mark) || void 0 === qt ? void 0 : qt.outTick) && void 0 !== dt ? dt : 1 / 0, Tt.totalTicks - 1);
+           jJ = Math.min(null !== (eJ = null === (sJ = CJ.mark) || void 0 === sJ ? void 0 : sJ.outTick) && void 0 !== eJ ? eJ : 1 / 0, CJ.totalTicks - 1);
```

#### 97. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1105)

```diff
-           return (null === (tt = it()) || void 0 === tt || null === (jt = tt.view) || void 0 === jt ? void 0 : jt.state) === Kt.ud.Playing
+           return (null === (JJ = qJ()) || void 0 === JJ || null === (ZJ = JJ.view) || void 0 === ZJ ? void 0 : ZJ.state) === nJ.wd.Playing
```

#### 98. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1108-L1109` → after: `L1108-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1108-L1109) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1108-L1109)

```diff
-           hG: Kt.Kd,
-           playbackMarkInTick: null !== (Vt = null === (pt = Tt.mark) || void 0 === pt ? void 0 : pt.inTick) && void 0 !== Vt ? Vt : null,
+           Nk: nJ.Od,
+           playbackMarkInTick: null !== (hJ = null === (SJ = CJ.mark) || void 0 === SJ ? void 0 : SJ.inTick) && void 0 !== hJ ? hJ : null,
```

#### 99. `bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39dR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e93e9fb0554ea56b353f7657906a279d0bc28ca5...build/bloxd.io/75ii39.2d2d305d#diff-cd9bfd40231d6b5750eb0d3def5c2749800c57f127d51b60936ef28acef0a39d) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/75ii39.2d2d305d/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e93e9fb0554ea56b353f7657906a279d0bc28ca5/bundles/bloxd.io/chunks/js/wasmReplayVideoExport.js#L1116)

```diff
-             return null !== (tt = null === (jt = it()) || void 0 === jt ? void 0 : jt.fileName) && void 0 !== tt ? tt : null
+             return null !== (JJ = null === (ZJ = qJ()) || void 0 === ZJ ? void 0 : ZJ.fileName) && void 0 !== JJ ? JJ : null
```
