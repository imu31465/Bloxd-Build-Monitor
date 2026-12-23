# Changed — Bundle Modifications Report (Part 023 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `23 / 99` (**312** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L335-L572` → after: `L146-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L146-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L146-L185) · [Before (L335-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L335-L572)

```diff
-       ShaderPackPublishForm: () => qk
-     });
-     var Qk = Gk(68),
-       hk = Gk(7872),
-       ck = Gk(420),
-       xk = Gk(8058),
-       Hk = Gk(1807),
-       Jk = Gk(1913),
-       dk = Gk(2214),
-       Zk = Gk(1355),
-       jk = Gk(10334),
-       Mk = Gk(10337),
-       nk = Gk(1958),
-       ek = Gk(1424),
-       Xk = Gk(10349),
-       Uk = Gk(10378),
- ... (222 more removed lines; see GitHub link above)
+       fetchGuestContext: () => jV,
+       guestJoinTarget: () => OV,
+       guestJoinWithPack: () => eV,
+       guestPackForGame: () => RV,
+       invalidateGuestTrafficCode: () => oV
+     });
+     var kV = FV(1614),
+       iV = FV(1572),
+       lV = FV(2019),
+       fV = FV(116),
+       KV = FV(42102),
+       yV = FV(13157),
+       IV = FV(1475),
+       dV = FV(41744),
+       XV = FV(44358),
+       MV = FV(44127);
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L575-L606` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L188-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L188-L198) · [Before (L575-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L575-L606)

```diff
- 
-     function xk() {
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: mk,
-           textureNameToIndex: Gk,
-           textureAnimationData: ck
-         } = kk;
-         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
-       })), ck
-     }
- 
-     function Hk() {
-       if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return hk
-     }
- ... (16 more removed lines; see GitHub link above)
+     async function wV() {
+       if ((null === gV || gV.hasExpired()) && (YV ??= (0, IV.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((VV => {
+           gV = VV
+         })).finally((() => {
+           YV = null
+         })), await YV), null === gV) throw new Error("no guest context to post as");
+       return gV.getMetricsCookies()
+     }
+     async function oV() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L608-L683` → after: `L200-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L200-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L200-L217) · [Before (L608-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L608-L683)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
-         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
-       return Qk ? {
-         forWarnings: Qk,
-         errors: Gk,
-         warnings: []
-       } : {
-         forWarnings: Qk,
-         errors: kk.errors,
-         warnings: Gk
-       }
-     }
- 
-     function jk(kk, mk, Gk) {
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
- ... (60 more removed lines; see GitHub link above)
+       await (null === (VV = gV) || void 0 === VV ? void 0 : VV.invalidateTrafficCode())
+     }
+     async function OV(VV, GV, FV) {
+       let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       LV();
+       const dV = null !== fV && void 0 !== fV ? fV : await (0, IV.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (gV = dV, dV.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const XV = await async function(VV, GV, FV) {
+         const iV = async iV => {
+           const fV = performance.now();
+           let IV;
+           try {
+             const fV = await lV.e.matchmakePlayer(VV, GV, FV, (0, KV.d)(), iV);
+             IV = "gameServerHost" in fV ? kV.c.value(fV) : (0, yV.h)(fV.failReason)
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L685-L689` → after: `L219-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L219-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L219-L239) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L685-L689)

```diff
-         };
-       return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
-     }
- 
-     function ek(kk, mk, Gk) {
+           return {
+             result: IV,
+             at: performance.now(),
+             askedAt: fV
+           }
+         }, fV = new yV.e((new AbortController).signal, (() => {})), IV = await (0, yV.q)(await iV(!1), iV, fV);
+         if (!IV.result.isError()) return IV.result.getValue();
+         const dV = IV.result.asError(),
+           {
+             error: XV
+           } = dV.debugResult;
+         if (XV instanceof Error) throw XV;
+         if (void 0 !== XV) throw new Error(dV.message);
+         throw new Error(`matchmaking refused: ${dV.message}`)
+       }(dV, GV, VV), jV = performance.now(), RV = iV.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(XV.gameServerHost);
+       if (RV.isError()) throw new Error(`no socket URL for ${XV.gameServerHost}: ${RV.asError().message}`);
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L691-L803` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L241-L243) · [Before (L691-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L691-L803)

```diff
-         headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
-         ok: 0 === mk.length,
-         errors: mk.slice(0, Jk),
-         moreErrors: Math.max(0, mk.length - Jk),
-         offInStrict: Gk.offInStrict,
-         warnings: Gk.warnings
-       }
-     }
-   },
-   8058: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Hk,
-       f: () => xk,
-       h: () => Qk,
-       i: () => Xk,
-       m: () => jk,
- ... (97 more removed lines; see GitHub link above)
+         target: {
+           ...await (0, MV.h)(dV, eV, FV, !1),
+           postCookies: wV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L805-L878` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/158.js#L245-L246) · [Before (L805-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/158.js#L805-L878)

```diff
-         Hk = new Set(hk.map((kk => {
-           let [mk] = kk;
-           return xk(mk)?.root ?? mk
-         }))),
-         Jk = (kk, Gk) => {
-           const Qk = kk.replace(/_?0$/, "");
-           return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
-         },
-         dk = new Map;
-       for (const [ek, Xk] of hk) dk.set(Xk, Jk(xk(ek)?.root ?? ek, Xk));
-       const Zk = hk.reduce(((kk, mk) => {
-           let [, Gk] = mk;
-           return Math.max(kk, Gk + 1)
-         }), 0),
-         jk = Array.from({
-           length: Zk
- ... (58 more removed lines; see GitHub link above)
+         matchedAt: jV,
+         freshMs: MV.d
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 293];
+ export const ids = [159];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L16098` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4-L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L16098)

```diff
-   39232: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk
-     });
-     var Qk = Gk(68);
-     const hk = 2e3,
-       ck = 10;
- 
-     function xk(kk) {
-       let {
-         waiting: mk,
-         store: Gk,
-         data: xk,
-         arrived: Hk,
-         onArrived: Jk,
-         onGaveUp: dk
- ... (16079 more removed lines; see GitHub link above)
+   8101: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L16102-L16320` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L9-L10) · [Before (L16102-L16320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L16102-L16320)

```diff
-     const Qk = (0, Gk(1849).j)((kk => kk.PadLobbyShortcuts))
-   },
-   39173: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => Jk,
-       C: () => Zk,
-       E: () => lk,
-       d: () => ck,
-       e: () => hk,
-       i: () => Hk,
-       j: () => jk,
-       m: () => dk,
-       n: () => xk,
-       o: () => Xk,
-       p: () => Uk,
-       r: () => pk,
- ... (203 more removed lines; see GitHub link above)
+     var kV = FV(1572),
+       iV = FV(2019);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L16428-L16435` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L13) · [Before (L16428-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L16428-L16435)

```diff
-         const kk = dk(),
-           mk = navigator.gpu;
-         if (void 0 === kk || void 0 === mk) return !1;
-         const Gk = await (0, xk.l)(mk, {
-           seed: !1,
-           compatibility: kk
-         });
-         return "string" !== typeof Gk && Gk.compatibility && !(0, xk.g)(Gk.adapter)
+         return await iV.e.getGame(VV, GV, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L16437-L16869` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L15-L16) · [Before (L16437-L16869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L16437-L16869)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", kk), !1
-       }
-     }
-   },
-   9745: (kk, mk, Gk) => {
-     function Qk(kk) {
-       let mk = ck[kk];
-       const Gk = kk.split(" ");
-       if (Gk.splice(Gk.length - 2, 2), Gk.length > 0) {
-         const kk = Gk.join(" "),
-           Qk = hk[kk];
-         Qk && (mk = Qk)
-       }
-       return mk
-     }
-     Gk.d(mk, {
- ... (417 more removed lines; see GitHub link above)
+         if ((0, iV.f)(FV)) throw FV;
+         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L16893-L17028` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L19-L22) · [Before (L16893-L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L16893-L17028)

```diff
-   },
-   38911: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk
-     });
-     var Qk = Gk(906);
- 
-     function hk(kk) {
-       return [Math.max(Qk.f.maxChunkHorizAddDistance, kk[0]), Math.max(Qk.f.maxChunkVertAddDistance, kk[1])]
-     }
-   },
-   9736: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Uk,
-       f: () => gk,
-       h: () => ek,
- ... (120 more removed lines; see GitHub link above)
+     async function fV(VV) {
+       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
+         headers: {
+           Accept: "application/json"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L17030-L17199` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L24-L27) · [Before (L17030-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L17030-L17199)

```diff
-       };
- 
-     function xk(kk) {
-       var mk;
-       return null !== (mk = ck[kk]) && void 0 !== mk ? mk : {
-         translationKey: ""
-       }
-     }
-     const Hk = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
- ... (154 more removed lines; see GitHub link above)
+       });
+       if (404 === GV.status || 403 === GV.status) return null;
+       if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
+       return await GV.json()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L17202-L17214` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L30-L32) · [Before (L17202-L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L17202-L17214)

```diff
-   39274: () => {},
-   8058: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Hk,
-       f: () => xk,
-       h: () => Qk,
-       i: () => Xk,
-       m: () => jk,
-       o: () => hk,
-       s: () => ck,
-       v: () => dk,
-       x: () => Zk,
-       z: () => Mk
+   44358: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       gamePackSource: () => iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L17216-L17275` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L34) · [Before (L17216-L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L17216-L17275)

```diff
-     const Qk = 5;
- 
-     function hk(kk) {
-       return kk === Qk
-     }
- 
-     function ck(kk) {
-       return [...kk.features]
-     }
-     const xk = 262144,
-       Hk = 256,
-       Jk = 256;
- 
-     function dk(kk) {
-       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
-       const mk = [];
- ... (44 more removed lines; see GitHub link above)
+     var kV = FV(8101);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L17370-L17381` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/159.js#L38-L39) · [Before (L17370-L17381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/159.js#L17370-L17381)

```diff
-         named: [...Mk].sort(((kk, mk) => {
-           let [Gk] = kk, [Qk] = mk;
-           return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
-         })).map((kk => {
-           let [mk, Gk] = kk;
-           return {
-             name: mk,
-             id: Gk
-           }
-         })),
-         aliases: [...nk.values()],
-         layers: jk
+         packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
+         fetchPack: kV.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 163, 201];
+ export const ids = [160, 165, 202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   8050: (kk, mk, Gk) => {
+   8133: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L557) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L6)

```diff
-       c: () => Qk.h,
+       b: () => dV,
+       c: () => IV
+     });
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
+ 
+     function IV() {
+       return !(0, fV.isMobile)()
+     }
+ 
+     function dV(VV) {
+       let {
+ ... (536 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L8-L10` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L559-L561) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L8-L10)

```diff
-       i: () => Qk.o
-     });
-     var Qk = Gk(8058);
+       h: () => kV.q
+     });
+     var kV = FV(8124);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L16` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L567) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L16)

```diff
-   43920: (kk, mk, Gk) => {
+   10393: (VV, GV, FV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L104` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L572) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L104)

```diff
-     var Qk = Gk(8058);
+     var kV = FV(8124);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L109` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L577) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L109)

```diff
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L115` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L583) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L115)

```diff
-         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L124` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L592) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L124)

```diff
-   10378: (kk, mk, Gk) => {
+   10405: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L126-L134` → after: `L594-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L594-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L594-L602) · [Before (L126-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L126-L134)

```diff
-       c: () => Zk,
-       g: () => nk,
-       i: () => jk
-     });
-     var Qk = Gk(5878),
-       hk = Gk(10381),
-       ck = Gk(10383),
-       xk = Gk(10371),
-       Hk = Gk(787);
+       b: () => dV,
+       e: () => LV,
+       h: () => XV
+     });
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L140` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L608) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L140)

```diff
-       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L154-L155` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L622-L623) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L154-L155)

```diff
-       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
-       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L161` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L629) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L161)

```diff
-         return (0, Hk.c)(kk, "validate the shader pack")
+         return (0, KV.b)(VV, "validate the shader pack")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L164` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L632) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L164)

```diff
-       if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L197` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L665) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L197)

```diff
-         return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L206` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L674) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L206)

```diff
-       let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L208` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L676) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L208)

```diff
-       const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L213` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L681) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L213)

```diff
-           validation: Zk ? dk : {
+           validation: dV ? IV : {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L232` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L700) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L232)

```diff
-   8058: (kk, mk, Gk) => {
+   8124: (VV, GV, FV) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L234-L235` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L702) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L234-L235)

```diff
-       b: () => Hk,
-       f: () => xk,
+       e: () => KV,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L237-L238` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L704) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L237-L238)

```diff
-       i: () => Xk,
-       m: () => jk,
+       l: () => kV,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L240` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L706-L709) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L240)

```diff
-       s: () => ck,
+       p: () => XV,
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L242-L243` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L711) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L242-L243)

```diff
-       x: () => Zk,
-       z: () => Mk
+       y: () => MV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L262` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L730) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L262)

```diff
-         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L271` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L739) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L271)

```diff
-           if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L279` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L747) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L279)

```diff
-             if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L282` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L750) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L282)

```diff
-           return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L307-L310` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L775-L778) · [Before (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L307-L310)

```diff
-       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
-       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
-       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
-       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L343` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/160.js#L811) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/160.js#L343)

```diff
-           return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 163, 201, 202, 206];
+ export const ids = [161, 292];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8050: (kk, mk, Gk) => {
+   39356: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6` → after: `L6-L16093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6-L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L16093) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L6)

```diff
-       c: () => Qk.h,
+       d: () => fV
+     });
+     var kV = FV(76);
+     const iV = 2e3,
+       lV = 10;
+ 
+     function fV(VV) {
+       let {
+         waiting: GV,
+         store: FV,
+         data: fV,
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       } = VV;
+       const dV = (0, kV.useRef)({
+ ... (16072 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L8` → after: `L16095-L16100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16095-L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16095-L16100) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L8)

```diff
-       i: () => Qk.o
+       i: () => XV,
+       m: () => IV,
+       q: () => fV,
+       r: () => RV,
+       u: () => eV,
+       y: () => wV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L10-L45` → after: `L16102-L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16102-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16102-L16104) · [Before (L10-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L10-L45)

```diff
-     var Qk = Gk(8058);
-     const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
-       strict: kk,
-       program: mk
-     })))))
-   },
-   10383: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       forgetOwnShaderPack: () => Ck,
-       forgetShaderPackActiveHint: () => wk,
-       isOtherApiVersion: () => Sk,
-       isShaderPackActive: () => Tk,
-       loadOwnShaderPack: () => qk,
-       pageShaderPackValidationVersion: () => uk,
-       reconcileStoredShaderPackHint: () => ak,
-       removeShaderPack: () => ik,
- ... (20 more removed lines; see GitHub link above)
+     var kV = FV(169);
+     const iV = "bedwarsHud:",
+       lV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L54` → after: `L16106-L16109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16106-L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16106-L16109) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L47-L54)

```diff
-     function nk(kk, mk, Gk) {
-       return {
-         manifest: kk.manifest,
-         files: (0, Qk.x)(kk.files),
-         validation: mk,
-         ...Gk && {
-           listing: Gk
-         }
+     function fV(VV) {
+       if ("" !== VV) return {
+         "--team": (0, kV.I)(VV),
+         "--teamText": (0, kV.M)(VV)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L59-L62` → after: `L16114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16114) · [Before (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L59-L62)

```diff
-       return Object.keys(kk.files).map((mk => ({
-         path: mk,
-         source: kk.files[mk]
-       })))
+       return `${(0,kV.E)(VV)} Bed`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L67-L68` → after: `L16118-L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16118-L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16118-L16119) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L67-L68)

```diff
-       const mk = Xk.then(kk);
-       return Xk = mk.catch((() => {})), mk
+       const GV = /^_?(\w+) Bed$/.exec(VV);
+       return GV ? (0, kV.w)(GV[1]) : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L72-L75` → after: `L16123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16123) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L72-L75)

```diff
-       return Uk((async () => {
-         const Gk = await Pk(kk, mk);
-         return Gk && void 0 === kk.preset && await ck.f.removeItem(jk), Gk
-       }))
+       return VV(`${iV}team_${GV}`)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L79-L82` → after: `L16127-L16179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16127-L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16127-L16179) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L79-L82)

```diff
-       return Uk((async () => {
-         const Gk = await (0, dk.g)(!0);
-         return !(null !== Gk && void 0 === Gk.preset && !await ck.f.setItem(jk, Gk)) && (null === kk ? (await Lk(), !0) : Pk(kk, mk))
-       }))
+       return [...VV.filter((VV => {
+         let [FV] = VV;
+         return FV === GV
+       })), ...VV.filter((VV => {
+         let [FV] = VV;
+         return FV !== GV
+       }))]
+     }
+ 
+     function XV(VV, GV) {
+       return VV(`${iV}phase_${GV}`)
+     }
+ 
+     function MV(VV) {
+       switch (VV) {
+         case "moonstone2":
+ ... (37 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L86` → after: `L16183-L16199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16183-L16199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16183-L16199) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L86)

```diff
-       return Uk((async () => {
+       return VV.split(",").map(Number)
+     }
+ 
+     function YV(VV, GV) {
+       const FV = null === GV ? void 0 : gV(GV);
+       return Object.fromEntries(lV.map(((GV, kV) => {
+         var iV;
+         const lV = VV[GV],
+           fV = null !== (iV = null === lV || void 0 === lV ? void 0 : lV.amount) && void 0 !== iV ? iV : 0,
+           KV = null === lV || void 0 === lV ? void 0 : lV.inventoryAmount;
+         return [GV, FV && void 0 !== KV ? Math.max(0, fV + FV[kV] - KV) : fV]
+       })))
+     }
+ 
+     function wV(VV, GV) {
+       const FV = gV(GV);
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L88-L89` → after: `L16201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16201) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L88-L89)

```diff
-         const Gk = null !== (mk = await ck.f.getItem(jk)) && void 0 !== mk ? mk : null;
-         return null !== Gk && await Pk(Gk, kk) ? (await ck.f.removeItem(jk), Gk) : null
+         return (null === (iV = VV[GV]) || void 0 === iV ? void 0 : iV.inventoryAmount) === FV[kV]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L94` → after: `L16226-L16227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16226-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16226-L16227) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L94)

```diff
-       return null !== (kk = await ck.f.getItem(jk)) && void 0 !== kk ? kk : null
+       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L97-L100` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16249-L16250) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L97-L100)

```diff
-     function Ck() {
-       return Uk((async () => {
-         await ck.f.removeItem(jk)
-       }))
+     function IV(VV) {
+       return yV[VV]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L103-L108` → after: `L16253-L16254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16253-L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16253-L16254) · [Before (L103-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L103-L108)

```diff
-     function Rk(kk, mk, Gk) {
-       return Uk((async () => JSON.stringify(await (0, dk.g)()) === JSON.stringify(kk) && (null === mk ? (await Lk(), !0) : Pk(mk, Gk))))
-     }
-     async function Pk(kk, mk) {
-       const Gk = await ck.f.setItem(dk.d, kk);
-       return Gk && Ek(kk, mk), Gk
+     function dV(VV) {
+       return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L110-L111` → after: `L16256-L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16256-L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16256-L16263) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L110-L111)

```diff
-     async function Lk() {
-       await ck.f.removeItem(dk.d), (0, Hk.g)(null)
+ 
+     function XV(VV, GV, FV) {
+       return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
+         retries: 3
+       }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
+         outcome: "failed",
+         failure: dV(VV)
+       })))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L114-L115` → after: `L16266-L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16266-L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16266-L16267) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L114-L115)

```diff
-     function ik() {
-       return Uk(Lk)
+     function MV(VV) {
+       return "outcome" in VV && "failed" === VV.outcome
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L119-L122` → after: `L16271-L16292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16271-L16292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16271-L16292) · [Before (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L119-L122)

```diff
-       return Uk((async () => {
-         const mk = await (0, dk.g)(!0);
-         return !(null === mk || !kk(mk)) && (await Lk(), !0)
-       }))
+       return console.error("Error when trying to get with new name from DB", VV), {
+         outcome: "refused",
+         message: VV
+       }
+     }
+     async function jV(VV) {
+       const GV = await XV(VV, "/index/name/random", {});
+       return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
+         outcome: "changed",
+         name: GV.name
+       })
+     }
+     async function RV(VV, GV) {
+       const FV = await XV(VV, "/index/name/update", {
+         name: GV
+       });
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L126` → after: `L16296-L16312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16296-L16312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16296-L16312) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L126)

```diff
-       return "active" === vk(kk, mk).kind
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const kV = 1 === GV ? 1 : 10 ** (GV - 1),
+         lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
+       return `${VV.slice(0,iV.k-GV)}${lV}`
+     }
+     const gV = [1, 2, 3, 4];
+     async function YV(VV, GV) {
+       const FV = await RV(VV, GV);
+       if ("taken" !== FV.outcome) return FV;
+       for (const kV of gV) {
+         const FV = eV(GV, kV),
+           iV = await RV(VV, FV);
+         if ("taken" !== iV.outcome) return iV
+       }
+       return {
+         outcome: "taken"
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L129-L158` → after: `L16324-L16326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16324-L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16324-L16326) · [Before (L129-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L129-L158)

```diff
-     function vk(kk, mk) {
-       var Gk;
-       if (null === kk) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if ((0, xk.i)(kk)) return {
-         kind: "active"
-       };
-       if (Sk(kk)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
- ... (14 more removed lines; see GitHub link above)
+     function lV(VV) {
+       iV = null === VV ? null : {
+         ...VV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L163` → after: `L16331-L16334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16331-L16334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16331-L16334) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L163)

```diff
-       return !(0, hk.i)(kk.manifest.apiVersion)
+       return null === iV ? VV : {
+         horizontal: Math.min(VV.horizontal, iV.horizontal),
+         vertical: Math.min(VV.vertical, iV.vertical)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L167` → after: `L16338-L16339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16338-L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16338-L16339) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L167)

```diff
-       return Mk ??= kk.bY((0, Zk.shaderPackTextures)()), Mk
+       const [GV, FV] = (0, kV.c)(VV);
+       return null === iV ? [GV, FV] : [Math.max(VV[0], Math.min(GV, iV.horizontal)), Math.max(VV[1], Math.min(FV, iV.vertical))]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L170` → after: `L16352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16352) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L170)

```diff
-     function Dk(kk, mk) {
+     function KV() {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L172` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16354) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L172)

```diff
-       return (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.headerVersion) !== uk(mk)
+       return null === (VV = kV.e.get("showDistantNametags")) || void 0 === VV || VV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L175-L179` → after: `L16357-L16363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16357-L16363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16357-L16363) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L175-L179)

```diff
-     function ak(kk) {
-       return Uk((async () => {
-         const mk = await (0, dk.g)(!0);
-         (null !== kk || null !== mk && null !== (0, xk.k)(mk)) && Ek(mk, kk)
-       }))
+     function yV() {
+       var VV;
+       return null !== (VV = function() {
+         const VV = new URLSearchParams(window.location.search).get(lV),
+           GV = null === VV || "" === VV ? NaN : Number(VV);
+         return Number.isFinite(GV) && GV >= 0 ? Math.min(GV, fV) : null
+       }()) && void 0 !== VV ? VV : KV() ? 0 : iV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L183-L185` → after: `L16380-L16400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16380-L16400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16380-L16400) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L183-L185)

```diff
-       return Uk((async () => {
-         (0, Hk.g)(null)
-       }))
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yV;
+       if (KV.h) return;
+       const GV = (0, lV.pageOperatingSystem)();
+       if ("android" !== GV && "windows" !== GV) return;
+       if ("windows" === GV) {
+         if ((0, KV.e)("webgl_default")) return;
+         return VV => "qualcomm" === (0, lV.normaliseGpuVendor)((0, fV.b)(VV).vendor)
+       }
+       const FV = (0, kV.s)();
+       return null !== FV && VV.has(FV) ? VV => (0, kV.r)((0, fV.b)(VV).vendor, FV) : "compat" === (0, iV.e)() ? function(VV) {
+         if (null !== VV && iV.b.has(VV)) return;
+         return GV => {
+           const {
+             vendor: FV,
+             architecture: KV
+           } = (0, fV.b)(GV);
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L189` → after: `L16405-L16419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16405-L16419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16405-L16419) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L189)

```diff
-       null !== kk && Tk(kk, mk) && !(0, Jk.shaderPackPresetTestStopsForcing)(kk) ? (0, Hk.g)(null !== (0, xk.k)(kk) ? "builtIn" : "active") : (0, Hk.g)(null)
+       return "override" === VV ? () => !0 : GV()
+     }
+     async function MV() {
+       try {
+         const VV = IV(),
+           GV = navigator.gpu;
+         if (void 0 === VV || void 0 === GV) return !1;
+         const FV = await (0, fV.o)(GV, {
+           seed: !1,
+           compatibility: VV
+         });
+         return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
+       } catch (VV) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L192` → after: `L16422-L16432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16422-L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16422-L16432) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L192)

```diff
-   10389: (kk, mk, Gk) => {
+   9784: (VV, GV, FV) => {
+     function kV(VV) {
+       let GV = lV[VV];
+       const FV = VV.split(" ");
+       if (FV.splice(FV.length - 2, 2), FV.length > 0) {
+         const VV = FV.join(" "),
+           kV = iV[VV];
+         kV && (GV = kV)
+       }
+       return GV
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L194-L195` → after: `L16434-L16435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16434-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16434-L16435) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L194-L195)

```diff
-       d: () => hk,
-       g: () => ck
+       b: () => lV,
+       d: () => kV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L197-L202` → after: `L16437-L16624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16437-L16624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16437-L16624) · [Before (L197-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L197-L202)

```diff
-     var Qk = Gk(39);
-     const hk = "shaderPack";
-     async function ck() {
-       var kk;
-       let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
+     const iV = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (172 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L205` → after: `L16627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16627) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L205)

```diff
-   10371: (kk, mk, Gk) => {
+   9974: (VV, GV, FV) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L208` → after: `L16630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16630) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L208)

```diff
-       shaderPackTextures: () => Hk
+       f: () => fV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L210-L212` → after: `L16632-L16812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16632-L16812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16632-L16812) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L210-L212)

```diff
-     var Qk = Gk(8058);
-     let hk = null,
-       ck = null;
+     const kV = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L214-L222` → after: `L16814-L16907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16814-L16907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16814-L16907) · [Before (L214-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L214-L222)

```diff
-     function xk() {
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: mk,
-           textureNameToIndex: Gk,
-           textureAnimationData: ck
-         } = kk;
-         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
-       })), ck
+     function iV(VV) {
+       let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof VV) {
+         if (!Number.isFinite(VV)) return "0";
+         if (Math.abs(VV) < 100) {
+           const GV = VV < 0 ? "-" : "",
+             FV = Math.abs(VV);
+           return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         GV = BigInt(Math.floor(VV))
+       } else GV = VV;
+       const iV = GV < 0n ? -GV : GV,
+         lV = GV < 0n ? "-" : "",
+         fV = iV.toString();
+       if (fV.length <= FV) return `${lV}${fV}`;
+       const KV = 3 * Math.floor((fV.length - 1) / 3);
+ ... (78 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L226-L227` → after: `L16921-L17119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R16921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L16921-L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L16921-L17119) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L226-L227)

```diff
-       if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return hk
+       return null === RV && (iV.i.finish(), RV = Object.keys(iV.m).filter(dV).sort(((VV, GV) => Number(void 0 === iV.m[VV].type) - Number(void 0 === iV.m[GV].type)))), RV
+     }
+ 
+     function gV(VV) {
+       var GV, FV;
+       return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
+     }
+   },
+   39253: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => XV,
+       e: () => fV,
+       g: () => IV,
+       h: () => yV
+     });
+     var kV = FV(169);
+ ... (183 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L230` → after: `L17122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17122) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L230)

```diff
-   8058: (kk, mk, Gk) => {
+   9778: (VV, GV, FV) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L233` → after: `L17125-L17147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17125-L17147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17125-L17147) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L233)

```diff
-       f: () => xk,
+       f: () => iV
+     });
+     const kV = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       iV = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   9924: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV,
+       e: () => lV
+     });
+     var kV = FV(9845);
+     const iV = "Air",
+       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   39427: (VV, GV, FV) => {
+     FV.d(GV, {
+ ... (7 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L235` → after: `L17149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17149) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L235)

```diff
-       i: () => Xk,
+       l: () => KV,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L240-L241` → after: `L17195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17195) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L240-L241)

```diff
-       x: () => Zk,
-       z: () => Mk
+       y: () => MV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L260` → after: `L17214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17214) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L260)

```diff
-         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L269` → after: `L17223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17223) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L269)

```diff
-           if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L277` → after: `L17231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17231) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L277)

```diff
-             if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L280` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17234) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L280)

```diff
-           return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L305-L308` → after: `L17259-L17262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17259-L17262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17259-L17262) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L305-L308)

```diff
-       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
-       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
-       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
-       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L341` → after: `L17295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R17295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L17295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/161.js#L17295) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/161.js#L341)

```diff
-           return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 163, 201];
+ export const ids = [162, 165, 202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8050: (kk, mk, Gk) => {
+   8120: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L6)

```diff
-       c: () => Qk.h,
+       b: () => kV.l,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L8)

```diff
-       i: () => Qk.o
+       h: () => kV.q
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L10)

```diff
-     var Qk = Gk(8058);
+     var kV = FV(8124);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16-L152` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L16) · [Before (L16-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L16-L152)

```diff
-   42072: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       ShaderPackPage: () => nk,
-       harnessShaderPackMode: () => gk,
-       setHarnessUrlShaderPack: () => Uk,
-       shaderPackPage: () => Xk
-     });
-     var Qk = Gk(110),
-       hk = (Gk(5861), Gk(5878)),
-       ck = Gk(5865),
-       xk = (Gk(8050), Gk(5853)),
-       Hk = Gk(1062),
-       Jk = Gk(10389),
-       dk = Gk(5844),
-       Zk = Gk(5869);
-     Gk(10371);
- ... (121 more removed lines; see GitHub link above)
+   43874: (VV, GV, FV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L155` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L19) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L155)

```diff
-       g: () => ck
+       installListedShaderPack: () => MV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L157-L162` → after: `L21-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L21-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L21-L96) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L157-L162)

```diff
-     var Qk = Gk(39);
-     const hk = "shaderPack";
-     async function ck() {
-       var kk;
-       let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
+     var kV = FV(7961),
+       iV = FV(8124),
+       lV = FV(1572),
+       fV = FV(10375),
+       KV = FV(8120),
+       yV = FV(5846),
+       IV = FV(5860),
+       dV = FV(10411),
+       XV = FV(10405);
+     async function MV(VV) {
+       const GV = await (0, fV.loadPageShaderPackCompiler)();
+       if (null === GV) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FV = await LV(VV, GV);
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L165` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L99) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L165)

```diff
-   10371: (kk, mk, Gk) => {
+   10393: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L167` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L101) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L167)

```diff
-       b: () => xk,
+       e: () => fV,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L170` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L104) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L170)

```diff
-     var Qk = Gk(8058);
+     var kV = FV(8124);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L175` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L109) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L175)

```diff
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L181` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L115) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L181)

```diff
-         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L190` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L124) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L190)

```diff
-   8058: (kk, mk, Gk) => {
+   10405: (VV, GV, FV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L193` → after: `L127-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L127-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L127-L234) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L193)

```diff
-       f: () => xk,
+       e: () => LV,
+       h: () => XV
+     });
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
+     const yV = 100,
+       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function dV(VV) {
+       var GV;
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
+         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
+       return kV ? {
+ ... (92 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L195-L196` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L236) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L195-L196)

```diff
-       i: () => Xk,
-       m: () => jk,
+       l: () => kV,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L198` → after: `L238-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L238-L241) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L198)

```diff
-       s: () => ck,
+       p: () => XV,
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L200-L201` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L243) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L200-L201)

```diff
-       x: () => Zk,
-       z: () => Mk
+       y: () => MV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L220` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L262) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L220)

```diff
-         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L229` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L271) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L229)

```diff
-           if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L237` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L279) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L237)

```diff
-             if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L240` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L282) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L240)

```diff
-           return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L265-L268` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L307-L310) · [Before (L265-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L265-L268)

```diff
-       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
-       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
-       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
-       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L301` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/162.js#L343) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/162.js#L301)

```diff
-           return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 201];
+ export const ids = [163, 165, 202, 203, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   10371: (kk, mk, Gk) => {
+   8120: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L207) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       b: () => xk,
+       b: () => kV.l,
+       f: () => iV,
+       h: () => kV.q
+     });
+     var kV = FV(8124);
+     const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
+       strict: VV,
+       program: GV
+     })))))
+   },
+   10411: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       forgetOwnShaderPack: () => OV,
+       forgetShaderPackActiveHint: () => UV,
+       isOtherApiVersion: () => BV,
+       isShaderPackActive: () => pV,
+ ... (186 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L9` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L210) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L9)

```diff
-     var Qk = Gk(8058);
+     var kV = FV(8124);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L14` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L215) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L14)

```diff
-       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L20` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L221) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L20)

```diff
-         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L29` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L230) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L29)

```diff
-   8058: (kk, mk, Gk) => {
+   8124: (VV, GV, FV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L31-L32` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L232) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L31-L32)

```diff
-       b: () => Hk,
-       f: () => xk,
+       e: () => KV,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L34-L35` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L234) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L34-L35)

```diff
-       i: () => Xk,
-       m: () => jk,
+       l: () => kV,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L37` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L236-L239) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L37)

```diff
-       s: () => ck,
+       p: () => XV,
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L39-L40` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L241) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L39-L40)

```diff
-       x: () => Zk,
-       z: () => Mk
+       y: () => MV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L59` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L260) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L59)

```diff
-         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L68` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L269) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L68)

```diff
-           if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L76` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L277) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L76)

```diff
-             if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L79` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L280) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L79)

```diff
-           return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L104-L107` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L305-L308) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L104-L107)

```diff
-       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
-       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
-       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
-       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L140` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/163.js#L341) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/163.js#L140)

```diff
-           return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L3)

```diff
- export const ids = [164];
+ export const ids = [164, 165, 202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L5-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L8) · [Before (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L5-L13)

```diff
-   9510: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       Graph: () => tk,
-       debug: () => uG,
-       default: () => aG,
-       graphlib: () => ck,
-       layout: () => XG,
-       util: () => DG,
-       version: () => xm
+   8120: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV.l,
+       f: () => iV,
+       h: () => kV.q
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L15-L30` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L10-L21) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L15-L30)

```diff
-     var Qk = Object.defineProperty,
-       hk = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? Qk(kk, mk, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Gk
-       }) : kk[mk] = Gk)(kk, "symbol" != typeof mk ? mk + "" : mk, Gk),
-       ck = {};
-     ((kk, mk) => {
-       for (var Gk in mk) Qk(kk, Gk, {
-         get: mk[Gk],
-         enumerable: !0
-       })
-     })(ck, {
-       Graph: () => tk,
-       alg: () => gk
+     var kV = FV(8124);
+     const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
+       strict: VV,
+       program: GV
+     })))))
+   },
+   42096: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       ShaderPackPage: () => LV,
+       harnessShaderPackMode: () => gV,
+       setHarnessUrlShaderPack: () => eV,
+       shaderPackPage: () => RV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L32-L240` → after: `L23-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L23-L38) · [Before (L32-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L32-L240)

```diff
-     var xk = Object.defineProperty,
-       Hk = (kk, mk) => {
-         for (var Gk in mk) xk(kk, Gk, {
-           get: mk[Gk],
-           enumerable: !0
-         })
-       },
-       Jk = class {
-         constructor(kk) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (193 more removed lines; see GitHub link above)
+     var kV = FV(116),
+       iV = (FV(5841), FV(5868)),
+       lV = FV(5846),
+       fV = (FV(8120), FV(5834)),
+       KV = FV(1114),
+       yV = FV(10419),
+       IV = FV(5822),
+       dV = FV(5860);
+     FV(10393);
+     const XV = {
+         status: "active",
+         pack: {
+           name: "Low Preset",
+           builtIn: "low",
+           preset: "low",
+           fromTestArm: !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L243-L257` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L44-L46) · [Before (L243-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L243-L257)

```diff
- 
-     function dk(kk, mk) {
-       kk[mk] ? kk[mk]++ : kk[mk] = 1
-     }
- 
-     function Zk(kk, mk) {
-       void 0 !== kk[mk] && !--kk[mk] && delete kk[mk]
-     }
- 
-     function jk(kk, mk, Gk, Qk) {
-       let hk = "" + mk,
-         ck = "" + Gk;
-       if (!kk && hk > ck) {
-         let kk = hk;
-         hk = ck, ck = kk
+     class LV {
+       constructor() {
+         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L259-L387` → after: `L48-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L48-L55) · [Before (L259-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L259-L387)

```diff
-       return hk + "\x01" + ck + "\x01" + (void 0 === Qk ? "\0" : Qk)
-     }
- 
-     function Mk(kk, mk) {
-       return jk(kk, mk.v, mk.w, mk.name)
-     }
- 
-     function nk(kk) {
-       let mk = {
-           options: {
-             directed: kk.isDirected(),
-             multigraph: kk.isMultigraph(),
-             compound: kk.isCompound()
-           },
-           nodes: ek(kk),
-           edges: Xk(kk)
- ... (113 more removed lines; see GitHub link above)
+       preload() {
+         if (null === this.stored) {
+           if ((0, fV.g)(kV.featureFlags.settings.canUseShaderPacks) && !(0, dV.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), jV().then((VV => {
+             VV && (0, KV.i)(null)
+           })), this.stored;
+           this.prefetchHint() && !(0, KV.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
+         }
+         return this.stored
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L389-L530` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L57-L58) · [Before (L389-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L389-L530)

```diff
-       return kk.nodes().forEach((function(kk) {
-         mk = [], hk(kk), mk.length && Qk.push(mk)
-       })), Qk
-     }
-     var Ck = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((kk => kk.key))
-         }
-         has(kk) {
-           return kk in this._keyIndices
- ... (126 more removed lines; see GitHub link above)
+       prefetchHint() {
+         return (0, fV.f)(kV.featureFlags.settings.canUseShaderPacks)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L532-L583` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L60-L70) · [Before (L532-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L532-L583)

```diff
-       return kk.nodes().forEach((function(kk) {
-         kk in Qk || ck(kk)
-       })), hk
-     }
- 
-     function Ik(kk) {
-       return ik(kk).filter((function(mk) {
-         var Gk;
-         let Qk = mk[0];
-         return !!Qk && (mk.length > 1 || 1 === mk.length && (null != (Gk = kk.outEdges(Qk, Qk)) ? Gk : []).length > 0)
-       }))
-     }
-     var Tk = () => 1;
- 
-     function vk(kk, mk, Gk) {
-       return function(kk, mk, Gk) {
- ... (36 more removed lines; see GitHub link above)
+       async loadActivePreset() {
+         const VV = await this.load();
+         return "active" === VV.status ? VV.pack : null
+       }
+       loadAhead() {
+         return this.loadOnce()
+       }
+       load() {
+         return !this.taken && (0, lV.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((VV => "active" === VV.status && (0, IV.shaderPackPresetTestDroppedHere)(VV.pack) ? MV : VV))
+       }
+       hasNone() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L585-L590` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L72) · [Before (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L585-L590)

```diff
-         return null != (Gk = kk.outEdges(mk)) ? Gk : []
-       })
-     }
-     var Sk = class extends Error {
-       constructor(kk) {
-         super(kk), this.name = "CycleException"
+         return "none" === (null === (VV = this.resolved) || void 0 === VV ? void 0 : VV.status)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L592-L611` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L74-L76) · [Before (L592-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L592-L611)

```diff
-     };
- 
-     function uk(kk) {
-       let mk = {},
-         Gk = {},
-         Qk = [];
-       if (kk.sinks().forEach((function hk(ck) {
-           var xk;
-           if (ck in Gk) throw new Sk;
-           ck in mk || (Gk[ck] = !0, mk[ck] = !0, null == (xk = kk.predecessors(ck)) || xk.forEach(hk), delete Gk[ck], Qk.push(ck))
-         })), Object.keys(mk).length !== kk.nodeCount()) throw new Sk;
-       return Qk
-     }
- 
-     function Dk(kk) {
-       try {
- ... (4 more removed lines; see GitHub link above)
+       presetLabel(VV) {
+         var GV, FV;
+         return VV && "active" === (null === (GV = this.resolved) || void 0 === GV ? void 0 : GV.status) ? null !== (FV = this.resolved.pack.preset) && void 0 !== FV ? FV : "custom" : "none"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L613-L661` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L78-L83) · [Before (L613-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L613-L661)

```diff
-       return !0
-     }
- 
-     function ak(kk, mk, Gk, Qk, hk) {
-       Array.isArray(mk) || (mk = [mk]);
-       let ck = mk => {
-           var Gk;
-           return null != (Gk = kk.isDirected() ? kk.successors(mk) : kk.neighbors(mk)) ? Gk : []
-         },
-         xk = {};
-       return mk.forEach((function(mk) {
-         if (!kk.hasNode(mk)) throw new Error("Graph does not have node: " + mk);
-         hk = wk(kk, mk, "post" === Gk, xk, ck, Qk, hk)
-       })), hk
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+       block(VV) {
+         this.resolved = {
+           status: "blocked",
+           messageKey: VV,
+           variants: null
+         }, this.pagePack = Promise.resolve(this.resolved)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L663-L674` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L85-L88) · [Before (L663-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L663-L674)

```diff
-       if (0 === kk.nodeCount()) return hk;
-       kk.nodes().forEach((function(kk) {
-         xk.add(kk, Number.POSITIVE_INFINITY), hk.setNode(kk)
-       }));
-       let dk = kk.nodes()[0];
-       void 0 !== dk && xk.decrease(dk, 0);
-       let Zk = !1;
-       for (; xk.size() > 0;) {
-         if (Qk = xk.removeMin(), Qk in ck) hk.setEdge(Qk, ck[Qk]);
-         else {
-           if (Zk) throw new Error("Input graph is not connected: " + kk);
-           Zk = !0
+       loadOnce() {
+         if (null === this.pagePack) {
+           const VV = this.read().catch((VV => (console.error("Failed to load the shader pack", VV), MV))).then((GV => (this.pagePack === VV && (this.resolved = GV), GV)));
+           this.pagePack = VV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L676` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L90) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L676)

```diff
-         null == (Gk = kk.nodeEdges(Qk)) || Gk.forEach(Hk)
+         return this.pagePack
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L678-L736` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L92-L93) · [Before (L678-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L678-L736)

```diff
-       return hk
-     }
- 
-     function bk(kk, mk, Gk, Qk) {
-       return function(kk, mk, Gk, Qk) {
-         if (void 0 === Gk) return Pk(kk, mk, Gk, Qk);
-         let hk = !1,
-           ck = kk.nodes();
-         for (let xk = 0; xk < ck.length; xk++) {
-           let Hk = ck[xk];
-           if (void 0 === Hk) continue;
-           let Jk = Qk(Hk);
-           for (let kk = 0; kk < Jk.length; kk++) {
-             let mk = Jk[kk];
-             if (!mk) continue;
-             let Qk = mk.v === Hk ? mk.v : mk.w;
- ... (43 more removed lines; see GitHub link above)
+       compiler() {
+         return this.compiling ??= Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(206)]).then((() => FV(54396))).then((VV => (VV.prefetchCompiler(), VV))), this.compiling
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L738-L765` → after: `L95-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L95-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L95-L126) · [Before (L738-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L738-L765)

```diff
-     }
- 
-     function Vk(kk) {
-       let mk = mm(Fk(kk) + 1).map((() => []));
-       return kk.nodes().forEach((Gk => {
-         let Qk = kk.node(Gk),
-           hk = Qk.rank;
-         void 0 !== hk && (mk[hk] || (mk[hk] = []), mk[hk][Qk.order] = Gk)
-       })), mk
-     }
- 
-     function zk(kk, mk, Gk, Qk) {
-       let hk = {
-         width: 0,
-         height: 0
-       };
- ... (12 more removed lines; see GitHub link above)
+       async readStored() {
+         const VV = await jV();
+         if (!VV) return VV;
+         const GV = null !== (0, iV.s)(VV);
+         void 0 === VV.preset || GV || FV.e(336).then((() => FV(43870))).catch((() => {}));
+         return (GV ? FV.e(207).then((() => FV(10411))).then((VV => {
+           let {
+             reconcileStoredShaderPackHint: GV
+           } = VV;
+           return () => GV(null)
+         })) : this.compiler().then((VV => VV.reconcileHint))).then((async VV => (await this.pagePack, VV()))).catch((VV => {
+           console.error("Failed to correct the shader pack hint", VV)
+         })), VV
+       }
+       async read() {
+         const VV = await this.preload();
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L767-L769` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L128) · [Before (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L767-L769)

```diff
-           return Gk
-         }(mk);
-         return kk(...Gk.map((mk => kk(...mk))))
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L781-L783` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L131-L132) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L781-L783)

```diff
- 
-     function fk(kk, mk) {
-       let Gk = Date.now();
+     async function jV() {
+       if (!(0, fV.j)(kV.featureFlags.settings.canUseShaderPacks)) return null;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L785-L787` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L134-L137) · [Before (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L785-L787)

```diff
-         return mk()
-       } finally {
-         console.log(kk + " time: " + (Date.now() - Gk) + "ms")
+         const VV = await (0, yV.i)(!0);
+         return VV || (0, KV.i)("none"), await (0, dV.startShaderPackPresetV2)(VV), VV
+       } catch (VV) {
+         return console.error("Failed to read the stored shader pack", VV), (0, KV.i)(null), null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L791-L794` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L142) · [Before (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L791-L794)

```diff
-     function rk(kk, mk) {
-       return mk()
-     }
-     var sk = 0;
+     function eV(VV, GV) {}
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L796-L842` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L144-L145) · [Before (L796-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L796-L842)

```diff
-     function km(kk) {
-       return kk + "" + ++sk
-     }
- 
-     function mm(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == mk && (mk = kk, kk = 0);
-       let Qk = kk => kk < mk;
-       Gk < 0 && (Qk = kk => mk < kk);
-       let hk = [];
-       for (let ck = kk; Qk(ck); ck += Gk) hk.push(ck);
-       return hk
-     }
- 
-     function Gm(kk, mk) {
-       let Gk = {};
- ... (31 more removed lines; see GitHub link above)
+     function gV() {
+       return null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L844-L955` → after: `L147-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L147-L155) · [Before (L844-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L844-L955)

```diff
-     var xm = "3.1.1";
- 
-     function Hm(kk) {
-       kk._prev._next = kk._next, kk._next._prev = kk._prev, delete kk._next, delete kk._prev
-     }
- 
-     function Jm(kk, mk) {
-       if ("_next" !== kk && "_prev" !== kk) return mk
-     }
-     var dm = class {
-         constructor() {
-           hk(this, "_sentinel");
-           let kk = {};
-           kk._next = kk._prev = kk, this._sentinel = kk
-         }
-         dequeue() {
- ... (96 more removed lines; see GitHub link above)
+   },
+   10419: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV,
+       i: () => lV
+     });
+     var kV = FV(36);
+     const iV = "shaderPack";
+     async function lV() {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L957-L1018` → after: `L157-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L157-L168) · [Before (L957-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L957-L1018)

```diff
-       ("greedy" === kk.graph().acyclicer ? jm(kk, (Gk = kk, kk => Gk.edge(kk).weight)) : function(kk, mk) {
-         let Gk = [],
-           Qk = {},
-           hk = {};
- 
-         function ck(mk) {
-           Object.hasOwn(hk, mk) || (hk[mk] = !0, Qk[mk] = !0, kk.outEdges(mk).forEach((kk => {
-             Object.hasOwn(Qk, kk.w) ? Gk.push(kk) : ck(kk.w)
-           })), delete Qk[mk])
-         }
- 
-         function xk(ck) {
-           var Hk;
-           Object.hasOwn(hk, ck) || (hk[ck] = !0, Qk[ck] = !0, null == (Hk = kk.outEdges(ck)) || Hk.forEach((hk => {
-             var Hk, Jk;
-             Object.hasOwn(Qk, hk.w) || (null == (Hk = mk.node(ck)) ? void 0 : Hk.rank) > (null == (Jk = mk.node(hk.w)) ? void 0 : Jk.rank) && function(kk, mk, Gk) {
- ... (46 more removed lines; see GitHub link above)
+       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
+     }
+   },
+   10393: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       shaderPackTextures: () => KV
+     });
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1020-L1030` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L170-L178) · [Before (L1020-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1020-L1030)

```diff
-     function Um(kk) {
-       let mk = {};
-       kk.sources().forEach((function Gk(Qk) {
-         let hk = kk.node(Qk);
-         if (Object.hasOwn(mk, Qk)) return hk.rank;
-         mk[Qk] = !0;
-         let ck = kk.outEdges(Qk),
-           xk = ck ? ck.map((mk => null == mk ? Number.POSITIVE_INFINITY : Gk(mk.w) - kk.edge(mk).minlen)) : [],
-           Hk = yk(Math.min, xk);
-         return Hk === Number.POSITIVE_INFINITY && (Hk = 0), hk.rank = Hk
-       }))
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
+       })), lV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1033-L1044` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L181-L182) · [Before (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1033-L1044)

```diff
-     function gm(kk, mk) {
-       return kk.node(mk.w).rank - kk.node(mk.v).rank - kk.edge(mk).minlen
-     }
-     var lm = function(kk) {
-       let mk = new tk({
-           directed: !1
-         }),
-         Gk = kk.nodes();
-       if (0 === Gk.length) throw new Error("Graph must have at least one node");
-       let Qk, hk, ck = Gk[0],
-         xk = kk.nodeCount();
-       for (mk.setNode(ck, {}); pm(mk, kk) < xk && (Qk = qm(mk, kk), Qk);) hk = mk.hasNode(Qk.v) ? gm(kk, Qk) : -gm(kk, Qk), Cm(mk, kk, hk);
+     function KV() {
+       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1065-L1072` → after: `L185-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L185-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L185-L199) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1065-L1072)

```diff
- 
-     function Cm(kk, mk, Gk) {
-       kk.nodes().forEach((kk => mk.node(kk).rank += Gk))
-     }
-     var {
-       preorder: om,
-       postorder: Rm
-     } = gk, Pm = Lm;
+   },
+   8124: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => KV,
+       h: () => fV,
+       l: () => kV,
+       o: () => RV,
+       p: () => XV,
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
+       v: () => dV,
+       y: () => MV
+     });
+     const kV = 5;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1075-L1136` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L202) · [Before (L1075-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1075-L1136)

```diff
-       kk = function(kk) {
-         let mk = (new tk).setGraph(kk.graph());
-         return kk.nodes().forEach((Gk => mk.setNode(Gk, kk.node(Gk)))), kk.edges().forEach((Gk => {
-           let Qk = mk.edge(Gk.v, Gk.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             hk = kk.edge(Gk);
-           mk.setEdge(Gk.v, Gk.w, {
-             weight: Qk.weight + hk.weight,
-             minlen: Math.max(Qk.minlen, hk.minlen)
-           })
-         })), mk
-       }(kk), Um(kk);
-       let mk, Gk, Qk = lm(kk);
-       for (Tm(Qk), im(Qk, kk); mk = um(Qk);) Gk = Dm(Qk, kk, mk), am(Qk, kk, mk, Gk)
- ... (46 more removed lines; see GitHub link above)
+       return VV === kV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1140-L1168` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L206) · [Before (L1140-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1140-L1168)

```diff
-       return kk.edges().find((mk => kk.edge(mk).cutvalue < 0))
-     }
- 
-     function Dm(kk, mk, Gk) {
-       let Qk = Gk.v,
-         hk = Gk.w;
-       mk.hasEdge(Qk, hk) || (Qk = Gk.w, hk = Gk.v);
-       let ck = kk.node(Qk),
-         xk = kk.node(hk),
-         Hk = ck,
-         Jk = !1;
-       return ck.lim > xk.lim && (Hk = xk, Jk = !0), mk.edges().filter((mk => Jk === wm(kk, kk.node(mk.v), Hk) && Jk !== wm(kk, kk.node(mk.w), Hk))).reduce(((kk, Gk) => gm(mk, Gk) < gm(mk, kk) ? Gk : kk))
-     }
- 
-     function am(kk, mk, Gk, Qk) {
-       let hk = Gk.v,
- ... (13 more removed lines; see GitHub link above)
+       return [...VV.features]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1170-L1193` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L208-L210) · [Before (L1170-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1170-L1193)

```diff
- 
-     function wm(kk, mk, Gk) {
-       return Gk.low <= mk.lim && mk.lim <= Gk.lim
-     }
-     Lm.initLowLimValues = Tm, Lm.initCutValues = im, Lm.calcCutValue = Im, Lm.leaveEdge = um, Lm.enterEdge = Dm, Lm.exchangeEdges = am;
-     var Em = function(kk) {
-       let mk = kk.graph().ranker;
-       if ("function" == typeof mk) return mk(kk);
-       switch (mk) {
-         case "network-simplex":
-         default:
-           Om(kk);
-           break;
-         case "tight-tree":
-           ! function(kk) {
-             Um(kk), lm(kk)
- ... (8 more removed lines; see GitHub link above)
+     const fV = 262144,
+       KV = 256,
+       yV = 256;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1196-L1232` → after: `L213-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L213-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L213-L228) · [Before (L1196-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1196-L1232)

```diff
-       Pm(kk)
-     }
-     var Km = function(kk) {
-       let mk = function(kk) {
-           let mk = {},
-             Gk = 0;
- 
-           function Qk(hk) {
-             let ck = Gk;
-             kk.children(hk).forEach(Qk), mk[hk] = {
-               low: ck,
-               lim: Gk++
-             }
-           }
-           return kk.children(hm).forEach(Qk), mk
-         }(kk),
- ... (21 more removed lines; see GitHub link above)
+       if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
+       const GV = [];
+       for (const [FV, kV] of Object.entries(VV)) {
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         GV.push({
+           path: FV,
+           source: kV
+         })
+       }
+       return GV.sort(((VV, GV) => XV(VV.path, GV.path))),
+         function(VV) {
+           if (0 === VV.length) return "The pack has no .wgsl files.";
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           const GV = new Set;
+           for (const {
+               path: FV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1234-L1262` → after: `L230-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L230-L234) · [Before (L1234-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1234-L1262)

```diff
-           }(kk, mk, hk.v, hk.w),
-           xk = ck.path,
-           Hk = ck.lca,
-           Jk = 0,
-           dk = xk[Jk],
-           Zk = !0;
-         for (; Gk !== hk.w;) {
-           if (Qk = kk.node(Gk), Zk) {
-             for (;
-               (dk = xk[Jk]) !== Hk && kk.node(dk).maxRank < Qk.rank;) Jk++;
-             dk === Hk && (Zk = !1)
-           }
-           if (!Zk) {
-             for (; Jk < xk.length - 1 && kk.node(xk[Jk + 1]).minRank <= Qk.rank;) Jk++;
-             dk = xk[Jk]
-           }
- ... (13 more removed lines; see GitHub link above)
+             of VV) {
+             const VV = LV(FV);
+             if (null !== VV) return VV;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             GV.add(FV)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1264-L1363` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L236-L237) · [Before (L1264-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1264-L1363)

```diff
-           return kk.children(hm).forEach((kk => Gk(kk, 1))), mk
-         }(kk),
-         Qk = Object.values(Gk),
-         hk = yk(Math.max, Qk) - 1,
-         ck = 2 * hk + 1;
-       kk.graph().nestingRoot = mk, kk.edges().forEach((mk => kk.edge(mk).minlen *= ck));
-       let xk = function(kk) {
-         return kk.edges().reduce(((mk, Gk) => mk + kk.edge(Gk).weight), 0)
-       }(kk) + 1;
-       kk.children(hm).forEach((Qk => {
-         tm(kk, mk, ck, xk, hk, Gk, Qk)
-       })), kk.graph().nodeRankFactor = ck
-     }
- 
-     function tm(kk, mk, Gk, Qk, hk, ck, xk) {
-       var Hk;
- ... (84 more removed lines; see GitHub link above)
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+         }(GV) ?? GV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1367-L1393` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L241-L242) · [Before (L1367-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1367-L1393)

```diff
-       let mk = kk.x;
-       kk.x = kk.y, kk.y = mk
-     }
- 
-     function Fm(kk) {
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         Gk = {},
-         Qk = kk.nodes().filter((mk => !kk.children(mk).length)),
-         hk = Qk.map((mk => kk.node(mk).rank)),
-         ck = mm(yk(Math.max, hk) + 1).map((() => []));
-       return Qk.sort(((mk, Gk) => kk.node(mk).rank - kk.node(Gk).rank)).forEach((function Qk(hk) {
-         if (Gk[hk]) return;
-         Gk[hk] = !0;
-         let xk = kk.node(hk);
-         ck[xk.rank].push(hk);
-         let Hk = kk.successors(hk);
- ... (11 more removed lines; see GitHub link above)
+       const GV = {};
+       for (const FV of VV) GV[FV.path] = FV.source;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1424-L1462` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L247) · [Before (L1424-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1424-L1462)

```diff
-       let Gk = {};
-       return kk.forEach(((kk, mk) => {
-           let Qk = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [kk.v],
-             i: mk
-           };
-           void 0 !== kk.barycenter && (Qk.barycenter = kk.barycenter, Qk.weight = kk.weight), Gk[kk.v] = Qk
-         })), mk.edges().forEach((kk => {
-           let mk = Gk[kk.v],
-             Qk = Gk[kk.w];
-           void 0 !== mk && void 0 !== Qk && (Qk.indegree++, mk.out.push(Qk))
-         })),
-         function(kk) {
- ... (23 more removed lines; see GitHub link above)
+       return VV < GV ? -1 : VV > GV ? 1 : 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1465-L1496` → after: `L250-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L250-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L250-L254) · [Before (L1465-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1465-L1496)

```diff
-     function kG(kk, mk, Gk, Qk, hk) {
-       let ck = {},
-         xk = null,
-         Hk = null,
-         Jk = hk;
-       "boolean" == typeof mk ? (Jk = mk, ck = {}) : mk && (ck = mk, xk = null != Gk ? Gk : null, Hk = null != Qk ? Qk : null);
-       let dk = function(kk, mk) {
-           let Gk = {
-             lhs: [],
-             rhs: []
-           };
-           return kk.forEach((kk => {
-             mk(kk) ? Gk.lhs.push(kk) : Gk.rhs.push(kk)
-           })), Gk
-         }(kk, (kk => Object.hasOwn(kk, "barycenter"))),
-         Zk = dk.lhs,
- ... (16 more removed lines; see GitHub link above)
+     function MV(VV) {
+       const GV = new TextEncoder;
+       let FV = 0;
+       for (const {
+           source: kV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1498-L1514` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L256) · [Before (L1498-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1498-L1514)

```diff
-       }(Hk, xk, !!Jk));
-       for (let [gk, lk] of Object.entries(ck)) {
-         let kk = Zk.findIndex((kk => kk.vs[0] === gk));
-         Zk.splice(kk + 1, 0, lk)
-       }
-       Xk = mG(Mk, jk, Xk), Zk.forEach((kk => {
-         Xk += kk.vs.length, Mk.push(kk.vs), nk += kk.barycenter * kk.weight, ek += kk.weight, Xk = mG(Mk, jk, Xk)
-       }));
-       let Uk = {
-         vs: Mk.flat(1)
-       };
-       return ek && (Uk.barycenter = nk / ek, Uk.weight = ek), Uk
-     }
- 
-     function mG(kk, mk, Gk) {
-       let Qk;
- ... (1 more removed lines; see GitHub link above)
+         of VV) FV += GV.encode(kV).byteLength;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1645-L1699` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L261-L264) · [Before (L1645-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1645-L1699)

```diff
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof mk.customOrder) return void mk.customOrder(kk, hG);
-       let Qk = Fk(kk),
-         hk = cG(kk, mm(1, Qk + 1), "inEdges"),
-         ck = cG(kk, mm(Qk - 1, -1, -1), "outEdges"),
-         xk = Fm(kk, Gk);
-       if (HG(kk, xk), mk.disableOptimalOrderHeuristic) return;
-       let Hk, Jk = Number.POSITIVE_INFINITY,
-         dk = mk.constraints || [];
-       for (let Zk = 0, jk = 0; jk < 4; ++Zk, ++jk) {
-         xG(Zk % 2 ? hk : ck, Zk % 4 >= 2, dk, Gk), xk = Vk(kk);
-         let mk = fm(kk, xk);
-         mk < Jk ? (jk = 0, Hk = Object.assign({}, xk), Jk = mk) : mk === Jk && (Hk = structuredClone(xk))
-       }
-       HG(kk, Hk)
- ... (39 more removed lines; see GitHub link above)
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1703-L1920` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L269-L276) · [Before (L1703-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1703-L1920)

```diff
-       Object.values(mk).forEach((mk => mk.forEach(((mk, Gk) => kk.node(mk).order = Gk))))
-     }
- 
-     function JG(kk, mk, Gk) {
-       if (mk > Gk) {
-         let kk = mk;
-         mk = Gk, Gk = kk
-       }
-       let Qk = kk[mk];
-       Qk || (kk[mk] = Qk = {}), Qk[Gk] = !0
-     }
- 
-     function dG(kk, mk, Gk) {
-       if (mk > Gk) {
-         let kk = mk;
-         mk = Gk, Gk = kk
- ... (202 more removed lines; see GitHub link above)
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const kV = new Map;
+       GV.forEach(((VV, GV) => {
+         let {
+           numAnimStates: FV,
+           animStartIdx: iV
+         } = VV;
+         for (let lV = 1; lV < FV; lV++) kV.set(iV + lV - 1, GV)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1922-L2014` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L278-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L278-L282) · [Before (L1922-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L1922-L2014)

```diff
-       let xk = function(kk, mk) {
-         return Object.values(mk).reduce(((mk, Gk) => {
-           let Qk = Number.NEGATIVE_INFINITY,
-             hk = Number.POSITIVE_INFINITY;
-           Object.entries(Gk).forEach((mk => {
-             let [Gk, ck] = mk, xk = function(kk, mk) {
-               return kk.node(mk).width
-             }(kk, Gk) / 2;
-             Qk = Math.max(ck + xk, Qk), hk = Math.min(ck - xk, hk)
-           }));
-           let ck = Qk - hk;
-           return ck < mk[0] && (mk = [ck, Gk]), mk
-         }), [Number.POSITIVE_INFINITY, null])[1]
-       }(kk, ck);
-       return function(kk, mk) {
-           let Gk = Object.values(mk),
- ... (77 more removed lines; see GitHub link above)
+       const iV = Object.entries(VV),
+         lV = new Map;
+       for (const [RV, eV] of iV) {
+         const VV = jV.exec(RV);
+         "1" === VV?.[2] && lV.set(VV[1], eV + 1)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2016-L2077` → after: `L284-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L284-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L284-L298) · [Before (L2016-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L2016-L2077)

```diff
-     }
- 
-     function gG(kk, mk, Gk) {
-       var Qk;
-       let hk = kk.nodes().filter((mk => kk.children(mk).length)),
-         ck = {};
-       hk.forEach((Qk => {
-         let hk = kk.node(Qk);
-         if (hk && hk.rankdir) {
-           let xk = new tk({
-             multigraph: !0,
-             compound: !0
-           });
-           xk.setGraph({
-             rankdir: hk.rankdir
-           });
- ... (46 more removed lines; see GitHub link above)
+       const fV = VV => {
+           const GV = jV.exec(VV);
+           return GV && lV.has(GV[1]) ? {
+             root: GV[1],
+             rotation: Number(GV[2]) - 1
+           } : null
+         },
+         KV = new Set(iV.map((VV => {
+           let [GV] = VV;
+           return fV(GV)?.root ?? GV
+         }))),
+         yV = (VV, FV) => {
+           const kV = VV.replace(/_?0$/, "");
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+         },
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2079-L2083` → after: `L300-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L300-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L300-L311) · [Before (L2079-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L2079-L2083)

```diff
-       hk.forEach((mk => {
-         let Gk = kk.node(mk);
-         Gk && Gk.rankdir && ck[mk] && Hk.set(mk, (kk.children(mk) || []).filter((kk => kk !== mk)))
-       }));
-       let Jk = new Set([...Hk.values()].flat()),
+       for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
+       const dV = iV.reduce(((VV, GV) => {
+           let [, FV] = GV;
+           return Math.max(VV, FV + 1)
+         }), 0),
+         XV = Array.from({
+           length: dV
+         }, ((VV, GV) => ({
+           id: GV + 1,
+           rotation: 0
+         }))),
+         MV = new Map,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2085-L2177` → after: `L313-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L313-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L313-L337) · [Before (L2085-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L2085-L2177)

```diff
-       Hk.forEach(((mk, Gk) => {
-         Jk.has(Gk) || dk.set(Gk, (mk => {
-           let Gk = [],
-             Qk = (kk.children(mk) || []).filter((kk => kk !== mk));
-           for (; Qk.length > 0;) {
-             let mk = Qk.shift();
-             Gk.push(mk), (kk.children(mk) || []).filter((kk => kk !== mk)).forEach((kk => Qk.push(kk)))
-           }
-           return Gk
-         })(Gk))
-       }));
-       let Zk = new Set([...dk.values()].flat()),
-         jk = kk => {
-           for (let [mk, Gk] of dk)
-             if (Gk.includes(kk)) return mk;
-           return kk
- ... (77 more removed lines; see GitHub link above)
+       for (const [jV, RV] of iV) {
+         const VV = fV(jV),
+           GV = kV.get(RV);
+         if (void 0 !== GV) {
+           const FV = IV.get(GV);
+           LV.set(jV, {
+             name: jV,
+             texture: FV,
+             kind: "frame"
+           }), VV && !LV.has(VV.root) && LV.set(VV.root, {
+             name: VV.root,
+             texture: FV,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2179-L2488` → after: `L339-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L339-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L339-L360) · [Before (L2179-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L2179-L2488)

```diff
-             node: Qk,
-             parent: hk
-           } = mk;
-           kk.setNode(Gk, Qk), void 0 !== hk && kk.setParent(Gk, hk)
-         })), xk.forEach((mk => {
-           let {
-             edge: Gk,
-             label: Qk
-           } = mk;
-           kk.setEdge(Gk, Qk)
-         })), Qk.nodes().forEach((mk => {
-           if (mk === Gk) return;
-           let hk = Qk.node(mk),
-             ck = kk.node(mk);
-           ck && hk && "number" == typeof hk.x && "number" == typeof hk.y && (ck.x = Zk + (hk.x - Mk), ck.y = jk + (hk.y - nk))
-         })), delete dk._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: VV.rotation
+           }, MV.set(FV, GV), LV.set(jV, {
+             name: jV,
+             texture: FV,
+             kind: "rotation"
+           })
+         } else MV.set(FV, RV + 1)
+       }
+       for (const jV of MV.keys()) LV.delete(jV);
+       for (const [jV, RV] of FV) {
+         const VV = MV.get(RV);
+         void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
+       }
+       return {
+         named: [...MV].sort(((VV, GV) => {
+           let [FV] = VV, [kV] = GV;
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2490-L2493` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/164.js#L362-L364) · [Before (L2490-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/164.js#L2490-L2493)

```diff
-         }))
-       }(kk))), {
-         graph: kk,
-         rawNodes: dk
+         })),
+         aliases: [...LV.values()],
+         layers: XV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165];
+ export const ids = [165, 202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L124` → after: `L4-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L77) · [Before (L4-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L124)

```diff
-     9559: (kk, mk, Gk) => {
-       Gk.d(mk, {
-         B: () => uk,
-         c: () => Ek,
-         f: () => dk,
-         h: () => Mk,
-         j: () => Ik,
-         m: () => tk,
-         q: () => gk,
-         s: () => jk,
-         w: () => Jk,
-         z: () => Xk
-       });
-       var Qk = Gk(9522),
-         hk = Gk(9562);
-       const ck = {
- ... (105 more removed lines; see GitHub link above)
+   10393: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       shaderPackTextures: () => KV
+     });
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
+ 
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L126-L154` → after: `L79-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L79-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L79-L123) · [Before (L126-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L126-L154)

```diff
-         }
-         return null
-       }
-       const nk = /^\s*api\.\w+\s*\(/,
-         ek = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
- 
-       function Xk(kk, mk, Gk) {
-         if (null === kk || kk.length > Qk.s) return null;
-         const hk = kk.split("\n"),
-           ck = [],
-           xk = [];
-         let Hk = "";
-         for (const Qk of hk) {
-           const kk = Uk(Qk) && !lk(Hk) ? Mk(Qk, mk, Gk) : null;
-           null !== kk && pk(Qk, kk, Gk) ? ck.push({
-             line: Qk.trim(),
- ... (13 more removed lines; see GitHub link above)
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+         }(GV) ?? GV
+     }
+ 
+     function dV(VV) {
+       const GV = {};
+       for (const FV of VV) GV[FV.path] = FV.source;
+       return GV
+     }
+ 
+     function XV(VV, GV) {
+       return VV < GV ? -1 : VV > GV ? 1 : 0
+     }
+ 
+     function MV(VV) {
+       const GV = new TextEncoder;
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L156-L179` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L125) · [Before (L156-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L156-L179)

```diff
-         if (null === mk) return !1;
-         const Gk = gk(kk, mk[0].length);
-         return null !== Gk && /^\s*;?\s*(?:\/\/.*)?$/.test(kk.slice(Gk + 1))
-       }
- 
-       function gk(kk, mk) {
-         let Gk = 0,
-           Qk = null;
-         for (let hk = mk; hk < kk.length; hk++) {
-           const mk = kk[hk];
-           if (null !== Qk) "\\" === mk ? hk++ : mk === Qk && (Qk = null);
-           else if ('"' === mk || "'" === mk || "`" === mk) Qk = mk;
-           else if ("([{".includes(mk)) Gk++;
-           else if (")]}".includes(mk)) {
-             if (0 === Gk) return hk;
-             Gk--
- ... (8 more removed lines; see GitHub link above)
+         "1" === VV?.[2] && lV.set(VV[1], eV + 1)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L181-L214` → after: `L127-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L127-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L127-L132) · [Before (L181-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L181-L214)

```diff
- 
-       function pk(kk, mk, Gk) {
-         var Qk, hk;
-         if (!xk.has(null !== (Qk = Yk(kk)) && void 0 !== Qk ? Qk : "") || null === mk.line) return !0;
-         const ck = Zk(kk),
-           Hk = Bk(null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.constants) && void 0 !== hk ? hk : []);
-         return null !== ck && qk(ck, mk.line, Hk)
-       }
- 
-       function qk(kk, mk, Gk) {
-         var Qk, hk;
-         let ck = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const xk = Zk(mk);
-         if (null === xk) return !1;
-         const Hk = null !== (Qk = Ck[null !== (hk = Yk(mk)) && void 0 !== hk ? hk : ""]) && void 0 !== Qk ? Qk : [],
-           Jk = kk => {
- ... (18 more removed lines; see GitHub link above)
+       const fV = VV => {
+           const GV = jV.exec(VV);
+           return GV && lV.has(GV[1]) ? {
+             root: GV[1],
+             rotation: Number(GV[2]) - 1
+           } : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L216-L222` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L134) · [Before (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L216-L222)

```diff
-         Pk = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         Lk = /`([^`\n]+)`/g,
-         ik = 1e3;
- 
-       function Ik(kk, mk) {
-         if (null === mk || void 0 === mk || kk.length > ik || !kk.includes("api.")) return null;
-         const Gk = new Set([...kk.matchAll(hk.e)].map((kk => {
+         KV = new Set(iV.map((VV => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L224-L292` → after: `L136-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L136-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L136-L156) · [Before (L224-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L224-L292)

```diff
-           return mk
-         })));
-         if (Gk.size > 1 || 0 === Gk.size && !Pk.test(kk)) return null;
-         const Qk = 1 === Gk.size ? [...Gk][0] : "onPlayerJoin",
-           ck = Bk(mk.constants);
-         for (const [, Zk] of kk.matchAll(Lk))
-           for (const kk of Zk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-             var xk;
-             const Gk = kk[1],
-               jk = Object.hasOwn(Rk, Gk) ? Rk[Gk] : void 0,
-               Mk = void 0 === jk ? null : Jk(Zk, kk.index + kk[0].length),
-               nk = null === Mk || void 0 === jk ? null : dk(Mk[jk], ck);
-             if (null === nk) continue;
-             const ek = (null !== (xk = mk.calls) && void 0 !== xk ? xk : []).find((kk => {
-               var mk;
-               return kk.name === Gk && (0, hk.h)(kk.where) === Qk && (null === (mk = kk.strings[0]) || void 0 === mk ? void 0 : mk.trim().toLowerCase()) === nk.trim().toLowerCase()
- ... (53 more removed lines; see GitHub link above)
+           return fV(GV)?.root ?? GV
+         }))),
+         yV = (VV, FV) => {
+           const kV = VV.replace(/_?0$/, "");
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+         },
+         IV = new Map;
+       for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
+       const dV = iV.reduce(((VV, GV) => {
+           let [, FV] = GV;
+           return Math.max(VV, FV + 1)
+         }), 0),
+         XV = Array.from({
+           length: dV
+         }, ((VV, GV) => ({
+           id: GV + 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L294-L317` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L158-L161) · [Before (L294-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L294-L317)

```diff
-           hk = wk(mk);
-         return Qk.size >= 2 && Qk.size >= Gk * hk.size && [...Qk].every((kk => hk.has(kk)))
-       }
- 
-       function Yk(kk) {
-         var mk, Gk;
-         return void 0 === kk ? null : null !== (mk = null === (Gk = /\bapi\.(\w+)/.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : null
-       }
-       const Ok = .7,
-         Kk = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         bk = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function tk(kk, mk, Gk, xk, Zk) {
-         var jk, nk;
-         if (null === kk || null === mk || null === Zk || void 0 === Zk || kk.length > Qk.s) return null;
-         const ek = (null !== (jk = Zk.messages) && void 0 !== jk ? jk : []).filter((kk => !kk.text.includes("\u2026"))),
- ... (8 more removed lines; see GitHub link above)
+           GV = kV.get(RV);
+         if (void 0 !== GV) {
+           const FV = IV.get(GV);
+           LV.set(jV, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L319-L346` → after: `L163-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L163-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L163-L174) · [Before (L319-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L319-L346)

```diff
-             text: xk
-           })
-         }
-         if (/\breplace\b/i.test(mk)) {
-           var gk, lk, pk;
-           const kk = null === (gk = /`([^`\n]+)`/.exec(mk)) || void 0 === gk || null === (lk = gk[1]) || void 0 === lk ? void 0 : lk.replace(/\s+/g, " ").trim(),
-             Gk = void 0 === kk ? void 0 : ek.find((mk => void 0 !== mk.line && mk.line.replace(/\s+/g, " ").trim() === kk));
-           return void 0 !== Gk && 1 === Uk.length && Yk(Gk.line) === Uk[0].name && Ek(Uk[0].text, Gk.text, Ok) && Hk(Uk[0].text) !== Hk(Gk.text) ? {
-             kind: "sameWords",
-             where: Gk.where,
-             line: null !== (pk = Gk.line) && void 0 !== pk ? pk : null,
-             text: Gk.text
-           } : null
-         }
-         const qk = new Set(Zk.callbacks.map((kk => {
-             let {
- ... (12 more removed lines; see GitHub link above)
+             texture: FV,
+             kind: "frame"
+           }), VV && !LV.has(VV.root) && LV.set(VV.root, {
+             name: VV.root,
+             texture: FV,
+             kind: "frame"
+           });
+           continue
+         }
+         const FV = IV.get(RV),
+           iV = VV?.root ?? jV;
+         if (FV !== iV && LV.set(iV, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L348-L385` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L176-L183) · [Before (L348-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L348-L385)

```diff
-             text: hk
-           }
-           of Uk) {
-           const kk = Pk.find((kk => Yk(kk.line) === Qk && Ek(hk, kk.text) && Hk(hk) !== Hk(kk.text)));
-           var Lk;
-           if (void 0 !== kk) return {
-             kind: "sameWords",
-             where: kk.where,
-             line: null !== (Lk = kk.line) && void 0 !== Lk ? Lk : null,
-             text: kk.text
-           }
-         }
-         const ik = Pk.find((kk => void 0 !== kk.line && /\bapi\.sendMessage\b/.test(kk.line))),
-           Ik = Kk.test(`${null!==Gk&&void 0!==Gk?Gk:""}\n${xk}`);
-         var Tk;
-         if ("onPlayerJoin" === Rk && void 0 !== ik && Ik && Uk.some((kk => {
- ... (22 more removed lines; see GitHub link above)
+             texture: FV,
+             kind: "frame"
+           }), VV) {
+           const GV = lV.get(VV.root);
+           XV[RV] = {
+             id: GV,
+             rotation: VV.rotation
+           }, MV.set(FV, GV), LV.set(jV, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L387-L594` → after: `L185-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L185-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L185-L203) · [Before (L387-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L387-L594)

```diff
-             value: Qk
-           } = kk;
-           const hk = null === (mk = /^(["'`])(.*)\1$/.exec(Qk)) || void 0 === mk ? void 0 : mk[2];
-           return void 0 === hk ? [] : [
-             [Gk, hk]
-           ]
-         })))
-       }
-     },
-     9562: (kk, mk, Gk) => {
-       Gk.d(mk, {
-         d: () => hk,
-         e: () => Qk,
-         h: () => ck,
-         l: () => xk,
-         p: () => Hk
- ... (192 more removed lines; see GitHub link above)
+             texture: FV,
+             kind: "rotation"
+           })
+         } else MV.set(FV, RV + 1)
+       }
+       for (const jV of MV.keys()) LV.delete(jV);
+       for (const [jV, RV] of FV) {
+         const VV = MV.get(RV);
+         void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
+       }
+       return {
+         named: [...MV].sort(((VV, GV) => {
+           let [FV] = VV, [kV] = GV;
+           return FV < kV ? -1 : FV > kV ? 1 : 0
+         })).map((VV => {
+           let [GV, FV] = VV;
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L596-L1193` → after: `L205-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/165.js#L205-L213) · [Before (L596-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/165.js#L596-L1193)

```diff
-           return null
-         }(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== Gk ? Gk : Lk(kk, mk)
-       }
- 
-       function Ik(kk, mk) {
-         var Gk, Qk;
-         return null !== (Gk = null === (Qk = ik(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === Qk ? void 0 : Qk.hint) && void 0 !== Gk ? Gk : null
-       }
-     },
-     9546: (kk, mk, Gk) => {
-         Gk.d(mk, {
-           B: () => Ek,
-           F: () => Xk,
-           J: () => Uk,
-           K: () => Wk,
-           N: () => lk,
- ... (582 more removed lines; see GitHub link above)
+         })),
+         aliases: [...LV.values()],
+         layers: XV
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const VV in modules) Object.freeze(modules[VV]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/166.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   9539: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Qk
+   9560: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       Graph: () => WV,
+       debug: () => BF,
+       default: () => DF,
+       graphlib: () => lV,
+       layout: () => LF,
+       util: () => mF,
+       version: () => lG
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/166.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L47)

```diff
-     const Qk = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var kV = Object.defineProperty,
+       iV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? kV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" != typeof GV ? GV + "" : GV, FV),
+       lV = {};
+     ((VV, GV) => {
+       for (var FV in GV) kV(VV, FV, {
+         get: GV[FV],
+         enumerable: !0
+       })
+     })(lV, {
+       Graph: () => WV,
+       alg: () => gV
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L50-L152` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L460-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/166.js#L460-L2529) · [Before (L50-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/166.js#L50-L152)

```diff
-       lobbyTeamColumns: null,
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
- ... (87 more removed lines; see GitHub link above)
+       tV = () => 1;
+ 
+     function qV(VV, GV, FV, kV) {
+       return function(VV, GV, FV, kV) {
+         let iV, lV, fV = {},
+           KV = new OV,
+           yV = function(VV) {
+             let GV = VV.v !== iV ? VV.v : VV.w,
+               kV = fV[GV];
+             if (!kV) return;
+             let yV = FV(VV),
+               IV = lV.distance + yV;
+             if (yV < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + VV + " Weight: " + yV);
+             IV < kV.distance && (kV.distance = IV, kV.predecessor = iV, KV.decrease(GV, IV))
+           };
+         for (VV.nodes().forEach((function(VV) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L154-L181` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2531-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/166.js#L2531-L2549) · [Before (L154-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/166.js#L154-L181)

```diff
-       spectatingPlayer: null,
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
- ... (12 more removed lines; see GitHub link above)
+       TF = ["labelpos"];
+ 
+     function cF(VV) {
+       let GV = new WV({
+           multigraph: !0,
+           compound: !0
+         }),
+         FV = aF(VV.graph());
+       return GV.setGraph(Object.assign({}, wF, pF(FV, YF), GG(FV, oF))), VV.nodes().forEach((FV => {
+         let kV = pF(aF(VV.node(FV)), OF);
+         Object.keys(tF).forEach((VV => {
+           void 0 === kV[VV] && (kV[VV] = tF[VV])
+         })), GV.setNode(FV, kV);
+         let iV = VV.parent(FV);
+         void 0 !== iV && GV.setParent(FV, iV)
+       })), VV.edges().forEach((FV => {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L172` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L23) · [Before (L4-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L172)

```diff
-   10487: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk,
-       f: () => Hk
-     });
-     var Qk = Gk(110);
-     const hk = "AW-16469618203",
-       ck = !(0, Qk.isMobileApp)();
- 
-     function xk() {
-       ck && window.gtag("config", hk)
-     }
- 
-     function Hk() {
-       ck && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
- ... (153 more removed lines; see GitHub link above)
+     9620: (VV, GV, FV) => {
+       FV.d(GV, {
+         e: () => JV,
+         g: () => IV,
+         h: () => MV,
+         l: () => cV,
+         p: () => WV,
+         r: () => gV,
+         t: () => XV,
+         u: () => yV,
+         w: () => RV,
+         y: () => mV
+       });
+       var kV = FV(9577),
+         iV = FV(9626);
+       const lV = {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L174-L347` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L25-L28) · [Before (L174-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L174-L347)

```diff
-         place_gone: {
-           ok: "retry_ok:place_gone",
-           failed: "retry_failed:place_gone",
-           unreadable: "retry_skipped_flag_unreadable:place_gone"
-         }
-       },
-       rk = new Set([...Ok.b, "seat_timeout"]);
- 
-     function sk(kk, mk) {
-       if (!kk.isError() || mk.direct || mk.review) return null;
-       const {
-         code: Gk,
-         debugResult: Qk
-       } = kk.asError(), {
-         Nm: ck,
-         gameRefused: xk,
- ... (158 more removed lines; see GitHub link above)
+         fV = new Set(["giveItem", "applyEffect"]);
+ 
+       function KV(VV) {
+         return VV.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L349-L422` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L30-L44) · [Before (L349-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L349-L422)

```diff
-     }
- 
-     function im() {
-       return new Promise((kk => {
-         (0, gm.n)(kk)
-       }))
-     }
- 
-     function Im() {
-       (0, xk.c)() || (0, Rm.loadWasmPlayAhead)().catch((kk => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", kk)
-       }))
-     }
- 
-     function Tm(kk) {
-       (0, om.b)(), Pm || (0, qm.e)({
- ... (58 more removed lines; see GitHub link above)
+ 
+       function yV(VV, GV) {
+         const FV = [];
+         let kV = 0,
+           iV = null,
+           lV = GV;
+         for (let fV = GV; fV < VV.length; fV++) {
+           const GV = VV[fV];
+           if (null !== iV) "\\" === GV ? fV++ : GV === iV && (iV = null);
+           else if ('"' === GV || "'" === GV || "`" === GV) iV = GV;
+           else if ("([{".includes(GV)) kV++;
+           else if (")]}".includes(GV)) {
+             if (0 === kV) return FV.push(VV.slice(lV, fV).trim()), FV;
+             kV--
+           } else "," === GV && 0 === kV && (FV.push(VV.slice(lV, fV).trim()), lV = fV + 1)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L424-L450` → after: `L46-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L46-L61) · [Before (L424-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L424-L450)

```diff
-       }(), (0, Rm.loadWasmPreviews)()
-     }
-     Um || (Um = !0, document.addEventListener("keydown", (kk => {
-       ! function(kk, mk) {
-         if (!ck.b.get("isKeydownEnabled") || kk.repeat || (0, Mm.d)(kk)) return;
-         if ("Escape" !== kk.key && (0, Mm.f)(kk.target)) return;
-         const Gk = kk.code;
-         "Escape" === kk.key ? (0, nm.l)(kk) : em.A.OpenSettingsPage.includes(Gk) ? (0, nm.M)(kk, Zm.p.SETTINGS) : em.A.OpenSettings.includes(Gk) ? (0, nm.L)(kk) : em.A.OpenCharacterCustomization.includes(Gk) ? (0, jm.d)() || (0, nm.M)(kk, Zm.p.CUSTOMISATION, mk()) : em.A.ShowDebu … [truncated]
-           showDebugOverlay: !ck.b.get("showDebugOverlay")
-         })
-       }(kk, Xm)
-     }))), (0, Hk.e)() ? (0, Cm.f)((() => {
-       (0, dk.e)(Sm)
-     })) : Tm("save_data");
-     const tm = ck.b.get("router");
-     null === tm ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function kk(mk) {
- ... (11 more removed lines; see GitHub link above)
+         return null
+       }
+ 
+       function IV(VV, GV) {
+         var FV, kV, iV, lV;
+         const fV = null !== (FV = null !== (kV = null === (iV = /^\[\s*(.*?)\s*\]$/.exec(null !== VV && void 0 !== VV ? VV : "")) || void 0 === iV ? void 0 : iV[1]) && void 0 !== kV ? kV : VV) && void 0 !== FV ? FV : "",
+           KV = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(fV);
+         return null !== KV ? KV[2] : null !== (lV = GV.get(fV)) && void 0 !== lV ? lV : null
+       }
+ 
+       function dV(VV) {
+         const GV = /\bapi\.\w+\s*\(/.exec(VV);
+         return null === GV ? null : yV(VV, GV.index + GV[0].length)
+       }
+ 
+       function XV(VV, GV, FV, kV) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L452-L590` → after: `L63-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L63-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L63-L112) · [Before (L452-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L452-L590)

```diff
-         (0, jk.m)(kk) && !(0, jk.i)(kk) && (mk = Uk.j.getItem(lk), Qk = Date.now(), "number" !== typeof mk || Qk < mk || Qk - mk >= pk) && (0, dk.e)((() => {
-           (async function() {
-             if ("landingPage" !== ck.b.get("gameState")) return;
-             const kk = await (0, gk.g)();
-             if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.listing)) return;
-             Uk.j.setItem(lk, Date.now());
-             const {
-               followListingUpdates: mk
-             } = await Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(138)]).then((() => Gk(54542)));
-             await mk(kk, kk.listing) || Uk.j.removeItem(lk)
-           })().catch((kk => {
-             console.error("Failed to check the shader pack listing for an update", kk)
-           }))
-         }))
-       }(), Mk.shaderPackPage.prefetchHint() && (0, Hk.e)() && (0, dk.e)((() => {
-         (0, xk.c)() || (0, Zk.b)() || (0, nk.shaderPackPresetTestUndecided)() || (0, ek.shaderPackPresetV2Undecided)() || (0, nk.shaderPackPresetTestLeftHere)() || (0, Jk.b)() || ((0, jk.c)(!0), Mk.shaderPackPage.loadAhead().finally((() => {
- ... (123 more removed lines; see GitHub link above)
+         const fV = null === (iV = dV(GV)) || void 0 === iV ? void 0 : iV[0];
+         if (void 0 === VV || void 0 === fV) return !1;
+         if (VV.replace(/\s+/g, "") === fV.replace(/\s+/g, "")) return !0;
+         const KV = null === (lV = kV.callbacks.find((VV => {
+             let {
+               name: GV
+             } = VV;
+             return GV === FV
+           }))) || void 0 === lV ? void 0 : lV.params,
+           yV = (null !== KV && void 0 !== KV ? KV : []).filter((VV => null !== VV && /player|id$|^p$/i.test(VV)));
+         return void 0 !== KV && 1 === yV.length
+       }
+ 
+       function MV(VV, GV, FV) {
+         let dV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === VV || null === GV || null === FV || void 0 === FV || VV.length > kV.r || /\breplace\b/i.test(GV)) return null;
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L592-L604` → after: `L114-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L114-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L114-L124) · [Before (L592-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L592-L604)

```diff
-           if (Ek.isError() && "retry" === zk && !Jk.aborted && Ok.d.takeAutoRetry()) {
-             if (!await Ok.d.waitToRetry(Jk)) return Qm();
-             console.log("Joining through Cloudflare again"), jk.matchmadeAgain = !0;
-             const kk = await gk();
-             if (Jk.aborted) return Qm();
-             if (kk.isError()) return Ok.d.afterAutoRetryFailed(null), Ek.asError().forward();
-             if (Ek = await pk(Jk), Ek.isError() && !Jk.aborted) {
-               const kk = Ek.asError().debugResult;
-               await Ok.d.afterJoinFailed(nk.endpoint, kk, null), Ok.d.afterAutoRetryFailed(kk)
-             } else if (!Ek.isError()) {
-               var Ak;
-               Ok.d.afterAutoRetryJoined(null !== (Ak = Yk()) && void 0 !== Ak ? Ak : 0)
-             }
+           if (!fV.has(GV)) continue;
+           const OV = MV.flatMap((VV => {
+               const GV = IV(VV, RV);
+               return null === GV ? [] : [GV]
+             })),
+             tV = 0 === OV.length ? void 0 : (null !== (eV = FV.calls) && void 0 !== eV ? eV : []).find((VV => VV.name === GV && (0, iV.i)(VV.where) === jV && VV.strings.join("\n") === OV.join("\n") && (void 0 === VV.line || XV(MV[0], VV.line, jV, FV)) && (dV || void 0 === VV.line … [truncated]
+           var wV;
+           if (void 0 !== tV) return {
+             where: tV.where,
+             line: null !== (wV = tV.line) && void 0 !== wV ? wV : null,
+             text: tV.strings.join(", ")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L614-L633` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L127) · [Before (L614-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L614-L633)

```diff
-       }(kk);
-       return function() {
-         for (var kk = arguments.length, Gk = new Array(kk), Qk = 0; Qk < kk; Qk++) Gk[Qk] = arguments[Qk];
-         const [hk, , ck, , xk, Hk] = Gk, Jk = {
-           loadStartMarked: !1,
-           matchmadeAgain: !1,
-           serverWait: new Wk.e(xk, (kk => {
-             ik.l.Ij("waitingForServer", kk)
-           }))
-         };
-         return mm((kk => mk({
-           retrying: kk,
-           state: Jk
-         }, ...Gk)), {
-           direct: !(0, qk.F)(ck),
-           quickPlay: (0, qk.F)(hk),
- ... (4 more removed lines; see GitHub link above)
+         return null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L635-L654` → after: `L129-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L129-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L129-L151) · [Before (L635-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L635-L654)

```diff
-     }((async function(kk, mk) {
-       let {
-         place: Gk,
-         userContext: ck,
-         direct: xk,
-         matchedAt: Hk,
-         rematch: Jk
-       } = kk;
-       const dk = xk ? 1 / 0 : Hk;
-       let Zk;
-       try {
-         Zk = await (0, Rm.loadWasmPlay)()
-       } catch (jk) {
-         return console.error("The wasm client did not load:", jk), (0, ak.q)({
-           websocketUrl: null
-         }), Qk.d.errorWithCode(String(jk), hk.i.CONNECT_TO_GAME_SERVER, {
- ... (4 more removed lines; see GitHub link above)
+       const LV = /^\s*api\.\w+\s*\(/,
+         jV = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function RV(VV, GV, FV) {
+         if (null === VV || VV.length > kV.r) return null;
+         const iV = VV.split("\n"),
+           lV = [],
+           fV = [];
+         let KV = "";
+         for (const kV of iV) {
+           const VV = eV(kV) && !YV(KV) ? MV(kV, GV, FV) : null;
+           null !== VV && wV(kV, VV, FV) ? lV.push({
+             line: kV.trim(),
+             done: VV
+           }) : fV.push(kV), "" === kV.trim() || /^\s*\/\//.test(kV) || (KV = kV)
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L656-L685` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L153-L158) · [Before (L656-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L656-L685)

```diff
-       return Zk.playWasmGame({
-         userContext: ck,
-         place: Gk,
-         matchedAt: dk,
-         rematch: Jk
-       }, mk)
-     }));
- 
-     function Nm() {
-       return (0, Rm.loadWasmPlay)().catch((() => {})), Bm(...arguments)
-     }
-   },
-   9598: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Zk,
-       d: () => nk
- ... (14 more removed lines; see GitHub link above)
+ 
+       function eV(VV) {
+         const GV = LV.exec(VV);
+         if (null === GV) return !1;
+         const FV = gV(VV, GV[0].length);
+         return null !== FV && /^\s*;?\s*(?:\/\/.*)?$/.test(VV.slice(FV + 1))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L687-L692` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L160-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L160-L174) · [Before (L687-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L687-L692)

```diff
-       const mk = await kk.json().catch((() => null));
-       return "object" === typeof mk && null !== mk && Number.isFinite(mk.version) ? "ours" : "other"
-     }
-     const nk = new class {
-       constructor(kk) {
-         this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null
+ 
+       function gV(VV, GV) {
+         let FV = 0,
+           kV = null;
+         for (let iV = GV; iV < VV.length; iV++) {
+           const GV = VV[iV];
+           if (null !== kV) "\\" === GV ? iV++ : GV === kV && (kV = null);
+           else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
+           else if ("([{".includes(GV)) FV++;
+           else if (")]}".includes(GV)) {
+             if (0 === FV) return iV;
+             FV--
+           }
+         }
+         return null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L694-L695` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L176-L179) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L694-L695)

```diff
-       hostFor(kk) {
-         return (0, Qk.n)(kk) && this.holdsAlias() ? (0, Qk.g)(kk) : kk
+ 
+       function YV(VV) {
+         const GV = VV.replace(/\/\/.*$/, "").trim();
+         return jV.test(GV) && !/[{;]$/.test(GV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L697-L701` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L181-L187) · [Before (L697-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L697-L701)

```diff
-       async afterJoinFailed(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const hk = new URL(kk).hostname;
-         return (0, Qk.m)(hk) ? await this.afterAliasJoinFailed(hk, mk, Gk) : void 0 !== mk.gameServerUnreachable && this.checksJoinsTo(hk) && this.settle(await this.check(hk)) ? "reroute" : null
+ 
+       function wV(VV, GV, FV) {
+         var kV, iV;
+         if (!fV.has(null !== (kV = EV(VV)) && void 0 !== kV ? kV : "") || null === GV.line) return !0;
+         const lV = dV(VV),
+           KV = vV(null !== (iV = null === FV || void 0 === FV ? void 0 : FV.constants) && void 0 !== iV ? iV : []);
+         return null !== lV && oV(lV, GV.line, KV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L703-L704` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L189-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L189-L207) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L703-L704)

```diff
-       holdsAlias() {
-         return this.deps.enabled && "cloudflare" === this.heldRoute()
+ 
+       function oV(VV, GV, FV) {
+         var kV, iV;
+         let lV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const fV = dV(GV);
+         if (null === fV) return !1;
+         const KV = null !== (kV = OV[null !== (iV = EV(GV)) && void 0 !== iV ? iV : ""]) && void 0 !== kV ? kV : [],
+           yV = VV => {
+             var GV;
+             return null !== (GV = IV(VV, FV)) && void 0 !== GV ? GV : VV.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let dV = 1; dV < Math.max(VV.length, fV.length); dV++) {
+           var XV, MV;
+           const GV = null !== (XV = VV[dV]) && void 0 !== XV ? XV : KV[dV],
+             kV = null !== (MV = fV[dV]) && void 0 !== MV ? MV : KV[dV];
+           if (void 0 === GV || void 0 === kV) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L706-L707` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L209-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L209-L248) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L706-L707)

```diff
-       aliasFailurePending() {
-         return null !== this.aliasFailedAt
+       const OV = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         tV = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         qV = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         AV = /`([^`\n]+)`/g,
+         TV = 1e3;
+ 
+       function cV(VV, GV) {
+         if (null === GV || void 0 === GV || VV.length > TV || !VV.includes("api.")) return null;
+         const FV = new Set([...VV.matchAll(iV.h)].map((VV => {
+           let [GV] = VV;
+           return GV
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L709-L710` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L250-L278) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L709-L710)

```diff
-       hasAutoRetry() {
-         return this.autoRetriesLeft > 0
+       const pV = 4,
+         aV = 2,
+         BV = 50;
+ 
+       function mV(VV) {
+         var GV, FV;
+         if (null === VV || void 0 === VV) return null;
+         const kV = (null !== (GV = VV.calls) && void 0 !== GV ? GV : []).flatMap((VV => {
+             let {
+               name: GV,
+               strings: FV,
+               where: kV
+             } = VV;
+             return "onPlayerJoin" !== (0, iV.i)(kV) || void 0 === FV[0] ? [] : "giveItem" === GV ? [FV[0]] : "applyEffect" === GV ? [`the ${FV[0]} effect`] : []
+           })),
+           lV = (null !== (FV = VV.messages) && void 0 !== FV ? FV : []).filter((VV => {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L712-L713` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L280-L283) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L712-L713)

```diff
-       takeAutoRetry() {
-         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+ 
+       function DV(VV) {
+         var GV;
+         return VV.length <= 1 ? null !== (GV = VV[0]) && void 0 !== GV ? GV : "" : `${VV.slice(0,-1).join(", ")} and ${VV[VV.length-1]}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L715-L717` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L285-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L285-L288) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L715-L717)

```diff
-       async waitToRetry(kk) {
-         const mk = 1e3 + 2e3 * this.deps.random();
-         return await this.deps.sleep(mk, kk).then((() => !0), (() => !1))
+       const CV = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function UV(VV) {
+         return new Set(VV.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((VV => "" === VV || CV.has(VV) ? [] : /^(?:minutes?|mins?)$/.test(VV) ? ["min"] : /^(?:seconds?|secs?)$/.test(VV) ? ["sec"] : [VV.length > 3 && VV … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L719-L720` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L290-L295) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L719-L720)

```diff
-       afterAutoRetryJoined(kk) {
-         this.deps.enabled && this.deps.Ej("game_server_route", "cf_retry_joined", kk)
+ 
+       function JV(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kV = UV(VV),
+           iV = UV(GV);
+         return kV.size >= 2 && kV.size >= FV * iV.size && [...kV].every((VV => iV.has(VV)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L722-L728` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L297-L300) · [Before (L722-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L722-L728)

```diff
-       afterAutoRetryFailed(kk) {
-         if (!this.deps.enabled) return;
-         if (null === kk) return void this.deps.Ej("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: mk
-         } = kk;
-         void 0 === mk ? this.deps.Ej("game_server_route", "cf_retry_failed:other", 0) : "refused" === mk.at ? this.deps.Ej("game_server_route", "cf_retry_failed:refused", mk.code) : this.deps.Ej("game_server_route", `cf_retry_failed:${mk.at}`, mk.code)
+ 
+       function EV(VV) {
+         var GV, FV;
+         return void 0 === VV ? null : null !== (GV = null === (FV = /\bapi\.(\w+)/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L730-L733` → after: `L302-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L302-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L302-L379) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L730-L733)

```diff
-       afterMatchmade(kk) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const mk = (0, Qk.m)(new URL(kk).hostname);
-         this.deps.Ej("game_server_route", mk ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+       const uV = .7,
+         rV = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         ZV = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function WV(VV, GV, FV, fV, dV) {
+         var XV, LV;
+         if (null === VV || null === GV || null === dV || void 0 === dV || VV.length > kV.r) return null;
+         const jV = (null !== (XV = dV.messages) && void 0 !== XV ? XV : []).filter((VV => !VV.text.includes("\u2026"))),
+           RV = vV(dV.constants),
+           eV = [];
+         for (const kV of VV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const GV = kV[1],
+             FV = Object.hasOwn(lV, GV) ? lV[GV] : void 0,
+             iV = void 0 === FV ? null : yV(VV, kV.index + kV[0].length),
+             fV = null === iV || void 0 === FV ? null : IV(iV[FV], RV);
+           null !== fV && eV.push({
+ ... (62 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L735-L740` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L381-L393) · [Before (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L735-L740)

```diff
-       async checkStalledJoin(kk, mk, Gk) {
-         const Qk = new URL(kk).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(Qk) || !await this.deps.seatLegs.whenSlow(mk)) return null;
-         const hk = this.deps.seatLegs.answered,
-           ck = await this.check(Qk);
-         return Gk() ? this.settle(ck) ? "blocked" : "reported" : "blocked" !== ck.outcome || mk.aborted || this.deps.seatLegs.answered !== hk ? null : (this.settle(ck), "blocked")
+ 
+       function vV(VV) {
+         return new Map(VV.flatMap((VV => {
+           var GV;
+           let {
+             name: FV,
+             value: kV
+           } = VV;
+           const iV = null === (GV = /^(["'`])(.*)\1$/.exec(kV)) || void 0 === GV ? void 0 : GV[2];
+           return void 0 === iV ? [] : [
+             [FV, iV]
+           ]
+         })))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L742-L743` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L395-L408) · [Before (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L742-L743)

```diff
-       afterAliasJoinLeft(kk) {
-         this.deps.enabled && this.deps.Ej("game_server_route", "cf_join_left", kk)
+     },
+     9626: (VV, GV, FV) => {
+       FV.d(GV, {
+         d: () => iV,
+         h: () => kV,
+         i: () => lV,
+         k: () => fV,
+         n: () => KV
+       });
+       const kV = /\b(?:on[A-Z]\w*|tick)\b/g,
+         iV = /tick|loop|update/i;
+ 
+       function lV(VV) {
+         return VV.split(" > ")[0].trim()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L745-L755` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L410-L412) · [Before (L745-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L745-L755)

```diff
-       afterJoined(kk) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const mk = new URL(kk).hostname,
-           Gk = (0, Qk.m)(mk);
-         if (Gk) this.deps.Ej("game_server_route", "cf_join", 0);
-         else if (!(0, Qk.n)(mk) || this.deps.random() >= .01) return;
-         const hk = Gk ? (0, Qk.k)(mk) : mk;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(hk, "direct", "direct_failed"), await this.reportRtt((0, Qk.g)(hk), "cf", "cf_failed")
-         }))
+ 
+       function fV(VV) {
+         return VV.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((VV => VV.split(">").map((VV => VV.trim()))))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L757` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L414-L415) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L757)

```diff
-       async afterAliasJoinFailed(kk, mk, Gk) {
+ 
+       function KV(VV) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L759-L766` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L417-L423) · [Before (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L759-L766)

```diff
-         let {
-           gameServerUnreachable: hk,
-           joinFailure: ck
-         } = mk;
-         return void 0 === ck ? null : "refused" === ck.at ? (this.deps.Ej("game_server_route", "cf_join_refused", ck.code), null) : (this.deps.Ej("game_server_route", `cf_join_failed:${ck.at}`, ck.code), null !== Gk && this.deps.Ej("game_server_route", "cf_failed_since_route", Gk … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+         const FV = VV.trim(),
+           kV = null === (GV = /^\((.*)\)$/.exec(FV)) || void 0 === GV ? void 0 : GV[1];
+         if (void 0 === kV) return FV;
+         let iV = 0;
+         for (const lV of kV)
+           if (iV += "(" === lV ? 1 : ")" === lV ? -1 : 0, iV < 0) return FV;
+         return kV.trim()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L768-L769` → after: `L425-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L425-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L425-L442) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L768-L769)

```diff
-       checksJoinsTo(kk) {
-         return (0, Qk.n)(kk) && "direct" !== this.heldRoute()
+     },
+     9611: (VV, GV, FV) => {
+       FV.d(GV, {
+         c: () => TV,
+         e: () => cV
+       });
+       var kV = FV(9577),
+         iV = FV(7954);
+       const lV = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         fV = /(<=|>=|<|>)\s*$/,
+         KV = /^\s*(<=|>=|<|>)(?![<>=])/,
+         yV = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         IV = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         dV = 50,
+         XV = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L771-L779` → after: `L444-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L444-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L444-L463) · [Before (L771-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L771-L779)

```diff
-       settle(kk) {
-         let {
-           outcome: mk,
-           cfMs: Gk
-         } = kk;
-         return this.deps.Ej("game_server_route", mk, Gk), "blocked" === mk && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+ 
+       function LV(VV, GV, FV) {
+         let kV = 0,
+           iV = GV;
+         for (; iV >= 0 && iV < VV.length; iV += FV) {
+           const GV = VV[iV],
+             lV = 1 === FV ? ")]}" : "([{";
+           if ((1 === FV ? "([{" : ")]}").includes(GV)) kV++;
+           else if (lV.includes(GV)) {
+             if (0 === kV) break;
+             kV--
+           } else if (0 === kV) {
+             const kV = 1 === FV ? VV.slice(iV, iV + 2) : VV.slice(iV - 1, iV + 1),
+               lV = ">" === GV && "=" === VV[iV - 1];
+             if ("&&" === kV || "||" === kV || "?:,;".includes(GV) || "=" === GV && "<=" !== kV && ">=" !== kV || lV) break;
+             if ("!" === GV && -1 === FV && "=" !== VV[iV + 1]) return null
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L781-L785` → after: `L465-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L465-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L465-L505) · [Before (L781-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L781-L785)

```diff
-       async check(kk) {
-         const mk = this.probeHost((0, Qk.g)(kk));
-         if ("none" !== (await this.probeHost(kk)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
+       const jV = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         RV = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         eV = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         gV = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function YV(VV) {
+         return VV.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L787-L796` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L507-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L507-L530) · [Before (L787-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L787-L796)

```diff
-         const {
-           answer: Gk,
-           ms: hk
-         } = await mk;
-         return "ours" !== Gk && "ipv6Refused" !== Gk ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(kk)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: hk
+         const KV = `a bigger ${VV} makes \`${GV}\` true ${FV?"more":"less"} often`,
+           yV = function(VV, GV, FV, kV) {
+             var iV, lV;
+             if (null === GV || ! function(VV) {
+                 const GV = YV(VV);
+                 return GV.includes("void") || GV.includes("height") || "y" === GV.at(-1) && GV.some((VV => tV.test(VV)))
+               }(VV) || !OV.test(GV)) return null;
+             const [fV, KV] = kV ? ["sooner", "later"] : ["later", "sooner"], yV = null !== FV && /^-?\d+(?:\.\d+)?$/.test(FV.trim()) ? Number(FV) : null, IV = null !== (iV = null === FV || void 0 === FV || null === (lV = FV.trim().split(".")[1]) || void 0 === lV ? void 0 : lV.len … [truncated]
+             return {
+               bigger: `higher = players are caught ${fV}`,
+               smaller: `lower = players are caught ${KV}`,
+               example: XV
+             }
+           }(VV, iV, lV, FV !== fV);
+         var IV;
+         return null === yV ? FV && null !== iV && gV.test(iV) ? {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L798-L799` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L532-L534) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L798-L799)

```diff
-           outcome: "ipv6Refused" === Gk ? "blocked_ipv6" : "blocked",
-           cfMs: hk
+           hint: `${KV}: ${yV.bigger}${yV.example}`,
+           bigger: yV.bigger,
+           smaller: yV.smaller
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L802-L807` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L537-L569) · [Before (L802-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L802-L807)

```diff
-       async reportRtt(kk, mk, Gk) {
-         const Qk = "ours" === (await this.probeHost(kk)).answer ? await this.probeHost(kk) : null;
-         "ours" === (null === Qk || void 0 === Qk ? void 0 : Qk.answer) ? this.deps.Ej("game_server_rtt", mk, Qk.ms): this.deps.Ej("game_server_rtt", Gk, 0)
-       }
-       probeHost(kk) {
-         return this.deps.probe(`https://${kk}/version`, 8e3)
+ 
+       function AV(VV, GV) {
+         const FV = (0, kV.f)(VV);
+         if (function(VV, GV) {
+             const FV = new RegExp(`^\\s*${(0,kV.f)(VV)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...GV.matchAll(/\bsetTimeout\s*\(/g)].some((VV => {
+               const kV = function(VV, GV) {
+                 let FV = 0,
+                   kV = null,
+                   iV = -1;
+                 for (let lV = GV; lV < VV.length; lV++) {
+                   const GV = VV[lV];
+                   if (null !== kV) "\\" === GV ? lV++ : GV === kV && (kV = null);
+                   else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
+                   else if ("([{".includes(GV)) FV++;
+                   else if (")]}".includes(GV)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L809-L818` → after: `L571-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L571-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L571-L594) · [Before (L809-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L809-L818)

```diff
-       stored() {
-         return function(kk) {
-           if ("object" !== typeof kk || null === kk) return null;
-           const {
-             route: mk,
-             until: Gk
-           } = kk;
-           return "cloudflare" !== mk && "direct" !== mk || "number" !== typeof Gk ? null : {
-             route: mk,
-             until: Gk
+ 
+       function TV(VV, GV) {
+         var FV;
+         return null !== (FV = function(VV, GV, FV) {
+           const lV = `${(0,kV.f)(VV)}(?![\\w$])`,
+             dV = VV => (0, iV.d)(VV, new RegExp(lV), iV.k).length > 0;
+           for (const kV of (0, iV.d)(GV, new RegExp(lV, "g"), iV.k)) {
+             const lV = GV.slice(0, kV.index),
+               jV = GV.slice(kV.index + VV.length),
+               RV = (0, iV.d)(lV, fV, (0, iV.i)("<>=!"))[0];
+             if (void 0 !== RV && yV.test(jV)) {
+               const kV = RV[1],
+                 iV = LV(GV, lV.length - RV[0].length - 1, -1);
+               if (null !== iV && !dV(iV)) {
+                 const GV = kV.startsWith(">") && MV(VV) && XV.test(iV);
+                 return qV(VV, `${iV} ${kV} ${VV}`, kV.startsWith("<"), GV, iV, FV, oV.test(jV))
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L820` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L596-L597) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L820)

```diff
-         }(this.deps.storage.getItem(jk))
+           return null
+         }(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FV ? FV : AV(VV, GV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L822-L827` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L599-L602) · [Before (L822-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L822-L827)

```diff
-       heldRoute() {
-         const kk = this.stored();
-         return null !== kk && kk.until > this.deps.now() ? kk.route : null
-       }
-       store(kk) {
-         this.deps.storage.setItem(jk, kk)
+ 
+       function cV(VV, GV) {
+         var FV, kV;
+         return null !== (FV = null === (kV = TV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kV ? void 0 : kV.hint) && void 0 !== FV ? FV : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L829-L844` → after: `L604-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L604-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L604-L630) · [Before (L829-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L829-L844)

```diff
-     }({
-       storage: hk.j,
-       probe: async function(kk, mk) {
-         const Gk = performance.now(),
-           Qk = await (0, xk.s)(kk, {
-             cache: "no-store"
-           }, mk, (async kk => {
-             const mk = Math.round(performance.now() - Gk);
-             return {
-               answer: await Mk(kk),
-               ms: mk
-             }
-           }));
-         return null !== Qk && void 0 !== Qk ? Qk : {
-           answer: "none",
-           ms: 0
+     },
+     9607: (VV, GV, FV) => {
+         FV.d(GV, {
+           B: () => JV,
+           F: () => RV,
+           I: () => eV,
+           J: () => PV,
+           K: () => YV,
+           c: () => jV,
+           f: () => dV,
+           j: () => vV,
+           m: () => uV,
+           o: () => yV,
+           q: () => BV,
+           u: () => DV,
+           w: () => tV,
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L846-L991` → after: `L632-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L632-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L632-L677) · [Before (L846-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L846-L991)

```diff
-       },
-       Ej: dk.M,
-       enabled: !(0, ck.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: kk => new Promise((mk => {
-         setTimeout(mk, kk)
-       })),
-       sleep: Hk.e,
-       seatLegs: Jk.i
-     })
-   },
-   42077: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       h: () => Zk,
- ... (130 more removed lines; see GitHub link above)
+ 
+         function IV(VV, GV) {
+           const FV = VV.charCodeAt(GV - 1);
+           return VV.slice(0, FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
+         }
+ 
+         function dV(VV, GV) {
+           return VV.length <= GV ? VV : `${IV(VV,Math.max(0,GV-1))}\u2026`
+         }
+         const XV = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           MV = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           LV = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
+ 
+         function jV(VV) {
+           var GV, FV, kV, iV;
+           const lV = yV(VV, 1 / 0);
+ ... (30 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L993-L1068` → after: `L679-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L679-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/167.js#L679-L1193) · [Before (L993-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/167.js#L993-L1068)

```diff
-           ...null !== ak && {
-             review: ak
-           }
-         };
-       return null !== uk && (0, dk.rc)(uk) ? (wk.lobbyName = (0, Qk.i)(uk, (0, Qk.r)(mk), Gk), {
-         roomName: `classic_${Zk.f}`,
-         joinOptions: wk
-       }) : {
-         roomName: mk,
-         joinOptions: wk
-       }
-     }
-   },
-   42107: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => hk
- ... (60 more removed lines; see GitHub link above)
+           oV = .15,
+           OV = 100,
+           tV = "Messages my game sends";
+ 
+         function qV(VV) {
+           return VV.map((VV => {
+                 let {
+                   text: GV,
+                   where: FV,
+                   line: kV
+                 } = VV;
+                 return void 0 === kV ? `- ${FV}: ${JSON.stringify(dV(GV,OV))}` : `- ${FV}, current line ${iV=kV,iV.includes("`")?`\`\` ${iV} \`\``: `\`${iV}\``
+               }
+               `;var iV}))}const AV=/[<>*/%+]|-\s*[\w(]|[!=]==?/,TV=.2;function cV(VV){return VV>=1e3?Math.round(VV/100)/10+"k":String(VV)}function pV(VV,GV){return VV.length>GV?`
+               $ {
+                 IV(VV, GV - 2)
+ ... (499 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   9605: (kk, mk, Gk) => {
+   9598: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/168.js#L6-L8)

```diff
-       d: () => xk,
-       e: () => hk,
-       i: () => ck
+       c: () => kV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L173-L174` → after: `L9-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L9-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L48) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/168.js#L173-L174)

```diff
-         targetBytes: xk,
-         leastBytes: Jk
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L176-L416` → after: `L50-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L50-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/168.js#L50-L184) · [Before (L176-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/168.js#L176-L416)

```diff
-       Ck = {
-         targetBytes: Hk,
-         leastBytes: Jk
-       };
- 
-     function Rk(kk) {
-       return kk >= hk.d ? qk : Ck
-     }
-     const Pk = 2 * ck;
- 
-     function Lk(kk, mk, Gk) {
-       return kk + mk + Pk > Gk
-     }
-     const ik = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? kk => {
- ... (225 more removed lines; see GitHub link above)
+       lobbyTeamColumns: null,
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+ ... (119 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L104) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   43027: (kk, mk, Gk) => {
+   10505: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       e: () => KV
+     });
+     var kV = FV(116);
+     const iV = "AW-16469618203",
+       lV = !(0, kV.isMobileApp)();
+ 
+     function fV() {
+       lV && window.gtag("config", iV)
+     }
+ 
+     function KV() {
+       lV && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L106-L111) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L6)

```diff
-       getShaderKitDownloads: () => Zk
+       loadCharacterCustomisationUI: () => EG,
+       loadCharacterPreview: () => uG,
+       loadGameAheadOfCode: () => JG,
+       matchmakeAndPlay: () => vG,
+       matchmakeForAhead: () => fG,
+       setUpGame: () => rG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L9` → after: `L113-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L113-L180) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L9)

```diff
-     var Qk = Gk(9621);
-     const hk = "low high ultra".split(" ");
+     var kV = FV(1614),
+       iV = FV(453),
+       lV = FV(21),
+       fV = FV(7282),
+       KV = FV(42091),
+       yV = FV(1021),
+       IV = FV(2193),
+       dV = FV(5846),
+       XV = FV(5834),
+       MV = FV(42096),
+       LV = FV(5822),
+       jV = FV(5860);
+     var RV = FV(116),
+       eV = FV(36),
+       gV = FV(10419);
+     const YV = "shaderPackListingCheckedAt",
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L12-L13` → after: `L183-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L183-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L183-L344) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L12-L13)

```diff
-       var Gk, Qk;
-       const hk = null !== (Gk = null === (Qk = /^\/\/ ?(.*)$/m.exec(mk)) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Gk ? Gk : "";
+       if (!VV.isError() || GV.direct || GV.review) return null;
+       const {
+         code: FV,
+         debugResult: kV
+       } = VV.asError(), {
+         uG: lV,
+         gameRefused: fV,
+         rematch: KV,
+         gameServerUnreachable: yV,
+         joinFailure: IV,
+         error: dV
+       } = kV;
+       return !0 === lV || !0 === fV || !0 === KV ? null : FV === iV.o.REQUEST_TO_MATCHMAKING ? (0, NV.c)(dV) && !GV.updateRejoin && !0 !== kV.serverWaitEnded ? "matchmake" : null : FV !== iV.o.CONNECT_TO_GAME_SERVER || void 0 === IV ? null : "refused" === IV.at ? IV.code === HV.e … [truncated]
+     }
+     const QV = {
+       readFlag: () => (0, sV.o)(nV.h, {
+ ... (146 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L15-L20` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L346-L347) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L15-L20)

```diff
-         name: kk,
-         fileName: kk,
-         detail: /^[^.]*\.?/.exec(hk)[0],
-         blob: () => new Blob([mk], {
-           type: "text/plain"
-         })
+         joinStarted: fV.d,
+         language: gG.f.get().getCurrentLanguageCode()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L25-L26` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L364-L367) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L25-L26)

```diff
-       const mk = hk.indexOf(kk.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === mk ? hk.length : mk
+       (0, OG.e)(), qG || (0, wG.c)({
+         step: "skip",
+         reason: VV
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L30` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L394-L398) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L30)

```diff
-       return kk.name.localeCompare(mk.name)
+       (UG ??= (0, sV.o)(nV.G).then((VV => !0 === VV), (() => !1)), UG).then((async FV => {
+         if (!FV || !GV()) return;
+         const kV = await (0, tG.loadWasmPlay)();
+         GV() && kV.loadGameAheadOfCode(VV, GV)
+       })).catch((() => {}))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L33-L41` → after: `L401-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L401-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L401-L422) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L33-L41)

```diff
-     function Jk(kk) {
-       const mk = new Map,
-         Gk = [];
-       for (const [Qk, xk] of kk) {
-         var hk;
-         const kk = Qk.indexOf("/");
-         if (-1 === kk) {
-           Qk.endsWith(".wgsl") && Gk.push(ck(Qk, xk));
-           continue
+     function EG() {
+       return Promise.all([FV.e(269), FV.e(274)]).then((() => FV(54386)))
+     }
+ 
+     function uG() {
+       return FV.e(269).then((() => FV(54394)))
+     }
+     async function rG() {
+       return await async function() {
+         if ((0, eG.e)()) {
+           if ((0, KV.d)()) try {
+             await (0, eG.m)("wasm loads ahead");
+             const VV = await (0, tG.importClientLoad)();
+             qG = !0, (0, oG.n)("prefetch"), await Promise.race([VV.startLoadAheadOfJoin(AG()), TG()]), await (0, eG.m)("wasm previews");
+             const {
+               pagePreviews: GV
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L43-L65` → after: `L424-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L424-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L424-L542) · [Before (L43-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L43-L65)

```diff
-         const Hk = Qk.slice(0, kk),
-           Jk = null !== (hk = mk.get(Hk)) && void 0 !== hk ? hk : new Map;
-         Jk.set(Qk.slice(kk + 1), xk), mk.set(Hk, Jk)
-       }
-       const Jk = [...mk].map((kk => {
-           let [mk, Gk] = kk;
-           return function(kk, mk) {
-             var Gk;
-             const hk = mk.get("pack.json");
-             return {
-               name: hk && null !== (Gk = JSON.parse(hk).name) && void 0 !== Gk ? Gk : kk,
-               fileName: `${kk}.zip`,
-               detail: [...mk.keys()].join(", "),
-               blob: () => {
-                 const Gk = (0, Qk.b)([...mk].map((mk => {
-                   let [Gk, Qk] = mk;
- ... (7 more removed lines; see GitHub link above)
+       }(), (0, tG.loadWasmPreviews)()
+     }
+     RG || (RG = !0, document.addEventListener("keydown", (VV => {
+       ! function(VV, GV) {
+         if (!lV.e.get("isKeydownEnabled") || VV.repeat || (0, XG.d)(VV)) return;
+         if ("Escape" !== VV.key && (0, XG.e)(VV.target)) return;
+         const FV = VV.code;
+         "Escape" === VV.key ? (0, MG.j)(VV) : LG.y.OpenSettingsPage.includes(FV) ? (0, MG.N)(VV, IG.j.SETTINGS) : LG.y.OpenSettings.includes(FV) ? (0, MG.M)(VV) : LG.y.OpenCharacterCustomization.includes(FV) ? (0, dG.e)() || (0, MG.N)(VV, IG.j.CUSTOMISATION, GV()) : LG.y.ShowDebu … [truncated]
+           showDebugOverlay: !lV.e.get("showDebugOverlay")
+         })
+       }(VV, jG)
+     }))), (0, KV.d)() ? (0, oG.d)((() => {
+       (0, IV.g)(aG)
+     })) : pG("save_data");
+     const ZG = lV.e.get("router");
+     null === ZG ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function VV(GV) {
+ ... (103 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L69-L76` → after: `L577-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L577-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L577-L633) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L69-L76)

```diff
-           }(mk, Gk)
-         })),
-         dk = kk => /^preset_/.test(kk.fileName),
-         Zk = kk => Number(/^default\.zip$/.test(kk.fileName));
-       return {
-         packs: Jk.filter((kk => !dk(kk))).sort(((kk, mk) => Zk(mk) - Zk(kk) || Hk(kk, mk))),
-         presets: Jk.filter(dk).sort(((kk, mk) => xk(kk) - xk(mk) || Hk(kk, mk))),
-         apiFiles: Gk
+           }(LV.endpoint, wV, yV);
+           let UV = null !== AV && void 0 !== AV ? AV : aV.blockedAt,
+             JV = aV.result;
+           const EV = () => null === UV ? null : performance.now() - UV,
+             SV = JV.isError() && !0 === JV.asError().debugResult.rematch,
+             HV = SV && !dV;
+           let nV = null;
+           if (!JV.isError() || YV || yV.aborted || SV || null !== aV.blockedAt || aV.failureChecked || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV())), JV.isError() && !YV && ("reroute" === nV || !yV.aborted && (HV || null !== aV.blockedAt))) {
+             if (SV || (UV ??= performance.now(), TV.i.wX("gameServerRouteSwitched")), yV.aborted) return GG(UV), FG();
+             console.log("Matchmaking again"), XV.matchmadeAgain = !0;
+             const VV = await gV();
+             if (VV.isError()) return VV.asError().forward();
+             if (yV.aborted) return GG(UV), FG();
+             JV = await wV(yV), nV = null, !JV.isError() || yV.aborted || SV && !qV() || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV()))
+           }
+           if (JV.isError() && "retry" === nV && !yV.aborted && uV.d.takeAutoRetry()) {
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L78-L79` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L635-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L635-L662) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L78-L79)

```diff
-     }
-     const dk = Gk(43031);
+     }((async function(VV, GV) {
+       let {
+         place: FV,
+         userContext: lV,
+         direct: fV,
+         matchedAt: KV,
+         rematch: yV
+       } = VV;
+       const IV = fV ? 1 / 0 : KV;
+       let dV;
+       try {
+         dV = await (0, tG.loadWasmPlay)()
+       } catch (XV) {
+         return console.error("The wasm client did not load:", XV), (0, CV.o)({
+           websocketUrl: null
+         }), kV.c.errorWithCode(String(XV), iV.o.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L82` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L665) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L82)

```diff
-       return Jk(new Map(dk.keys().filter((kk => kk.startsWith("./"))).sort().map((kk => [kk.slice(2), dk(kk)]))))
+       return (0, tG.loadWasmPlay)().catch((() => {})), WG(...arguments)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L85` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L668) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L85)

```diff
-   9621: (kk, mk, Gk) => {
+   9659: (VV, GV, FV) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L87` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L670-L671) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L87)

```diff
-       b: () => ck
+       b: () => dV,
+       d: () => LV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L89-L95` → after: `L673-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L673-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L673-L875) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L89-L95)

```diff
-     const Qk = Array.from({
-       length: 256
-     }, ((kk, mk) => {
-       let Gk = mk;
-       for (let Qk = 0; Qk < 8; Qk++) Gk = 1 & Gk ? 3988292384 ^ Gk >>> 1 : Gk >>> 1;
-       return Gk >>> 0
-     }));
+     var kV = FV(9669),
+       iV = FV(36),
+       lV = FV(862),
+       fV = FV(1591),
+       KV = FV(2534),
+       yV = FV(9662),
+       IV = FV(2490);
+     const dV = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       XV = "gameServerRoute";
+     async function MV(VV) {
+       if (!VV.ok) {
+         const GV = await VV.text().catch((() => ""));
+         return 403 === VV.status && GV === kV.b ? "ipv6Refused" : "other"
+       }
+       const GV = await VV.json().catch((() => null));
+       return "object" === typeof GV && null !== GV && Number.isFinite(GV.version) ? "ours" : "other"
+ ... (187 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L97-L100` → after: `L877-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L877-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L877-L888) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L97-L100)

```diff
-     function hk(kk) {
-       let mk = 4294967295;
-       for (const Gk of kk) mk = Qk[255 & (mk ^ Gk)] ^ mk >>> 8;
-       return (4294967295 ^ mk) >>> 0
+     function dV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
+       (0, lV.j)(VV, KV)
+     }
+ 
+     function XV() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).setItem(IV, !0)
+     }
+ 
+     function MV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
+       return (0, lV.c)(VV, KV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L104-L105` → after: `L892-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L892-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L892-L954) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L104-L105)

```diff
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Gk = new TextEncoder,
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.m;
+       const FV = (0, lV.c)(GV, KV),
+         dV = function(VV) {
+           const GV = VV.getItem(yV);
+           return "string" !== typeof GV ? null : GV
+         }(GV),
+         XV = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).getItem(IV)
+         }(GV);
+       let MV;
+       return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
+           const iV = (0, kV.Ab)(VV),
+             lV = (0, kV.Ab)(GV),
+             fV = (0, kV.vb)(VV),
+             KV = (0, kV.vb)(GV);
+           return !(iV !== lV || !FV) || iV === lV && fV === KV
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L107-L108` → after: `L956-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L956-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L956-L995) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L107-L108)

```diff
-           time: (ck = mk).getHours() << 11 | ck.getMinutes() << 5 | Math.floor(ck.getSeconds() / 2),
-           date: Math.max(1980, ck.getFullYear()) - 1980 << 9 | ck.getMonth() + 1 << 5 | ck.getDate()
+           cookies: (0, eV.getAllCookiesForGameNameWithVariation)(GV),
+           isMobile: (0, jV.isMobile)(),
+           isUsingCustomGameTexturePack: null !== mV && BV(mV),
+           generalCookies: {
+             joinDiscord: !!wV.j.getItem("DiscordPressed"),
+             newGo: LV.c,
+             ...(0, OV.f)(VV.getMetricsCookies()),
+             trafficCode: aV,
+             compliance: jV.compliance,
+             [fV.d]: String(!(0, TV.d)())
+           },
+           browserInfo: {
+             ua: window.navigator.userAgent,
+             name: (0, jV.getBrowserName)(),
+             version: (0, jV.getBrowserVersion)(),
+             platform: navigator.platform,
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L110-L121` → after: `L997-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L997-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L997-L1002) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L110-L121)

```diff
-       var ck;
-       const xk = [],
-         Hk = [];
-       let Jk = 0;
-       for (const nk of kk) {
-         const kk = Gk.encode(nk.name),
-           mk = Gk.encode(nk.text),
-           ck = hk(mk),
-           dk = new DataView(new ArrayBuffer(30));
-         dk.setUint32(0, 67324752, !0), dk.setUint16(4, 20, !0), dk.setUint16(6, 2048, !0), dk.setUint16(8, 0, !0), dk.setUint16(10, Qk.time, !0), dk.setUint16(12, Qk.date, !0), dk.setUint32(14, ck, !0), dk.setUint32(18, mk.length, !0), dk.setUint32(22, mk.length, !0), dk.setUint1 … [truncated]
-         const Zk = new DataView(new ArrayBuffer(46));
-         Zk.setUint32(0, 33639248, !0), Zk.setUint16(4, 20, !0), Zk.setUint16(6, 20, !0), Zk.setUint16(8, 2048, !0), Zk.setUint16(10, 0, !0), Zk.setUint16(12, Qk.time, !0), Zk.setUint16(14, Qk.date, !0), Zk.setUint32(16, ck, !0), Zk.setUint32(20, mk.length, !0), Zk.setUint32(24, m … [truncated]
+       return null !== mV && (0, IV.mc)(mV) ? (UV.lobbyName = (0, kV.g)(mV, (0, kV.r)(GV), FV), {
+         roomName: `classic_${dV.f}`,
+         joinOptions: UV
+       }) : {
+         roomName: GV,
+         joinOptions: UV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L132-L181` → after: `L1006-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1006-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1006-L1010) · [Before (L132-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L132-L181)

```diff
-   43031: (kk, mk, Gk) => {
-     var Qk = {
-       "./bloxd-api.wgsl": 7728,
-       "./clouds/clouds.wgsl": 43040,
-       "./clouds/pack.json": 43043,
-       "./clouds/pack.wgsl": 43045,
-       "./crack/pack.json": 43054,
-       "./crack/pack.wgsl": 43063,
-       "./default/pack.json": 43072,
-       "./default/pack.wgsl": 7743,
-       "./dissolve/pack.json": 43080,
-       "./dissolve/pack.wgsl": 43084,
-       "./invert/pack.json": 43086,
-       "./invert/pack.wgsl": 43093,
-       "./preset_high/clouds.wgsl": 43099,
-       "./preset_high/common.wgsl": 43104,
- ... (34 more removed lines; see GitHub link above)
+   42140: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => iV
+     });
+     var kV = FV(1699);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L184-L185` → after: `L1013-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1013-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1013-L1025) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L184-L185)

```diff
-       var mk = ck(kk);
-       return Gk(mk)
+       const GV = Math.round(performance.now());
+       if ("finish" === VV.step) {
+         const {
+           tookMs: FV,
+           ...iV
+         } = VV;
+         (0, kV.logClientMeasurement)("wasm_load_ahead", {
+           ms: GV,
+           took: Math.round(FV)
+         }, iV)
+       } else(0, kV.logClientMeasurement)("wasm_load_ahead", {
+         ms: GV
+       }, VV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L189-L193` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1039) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L189-L193)

```diff
-       if (!Gk.o(Qk, kk)) {
-         var mk = new Error("Cannot find module '" + kk + "'");
-         throw mk.code = "MODULE_NOT_FOUND", mk
-       }
-       return Qk[kk]
+       return `${kV}${VV}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L195-L326` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1041-L1053) · [Before (L195-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L195-L326)

```diff
-     hk.keys = function() {
-       return Object.keys(Qk)
-     }, hk.resolve = ck, kk.exports = hk, hk.id = 43031
-   },
-   43040: kk => {
-     kk.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43043: kk => {
-     kk.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43045: kk => {
-     kk.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43054: kk => {
-     kk.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (116 more removed lines; see GitHub link above)
+ 
+     function lV(VV) {
+       return VV.slice(kV.length)
+     }
+ 
+     function fV(VV) {
+       return VV.startsWith(iV("game-server-"))
+     }
+ 
+     function KV(VV) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(VV)
+     }
+     const yV = "ipv6_unsupported"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L328-L329` → after: `L1055-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1055-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/169.js#L1055-L1064) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/169.js#L328-L329)

```diff
-   43285: kk => {
-     kk.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   42125: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => iV
+     });
+     var kV = FV(146);
+ 
+     function iV(VV) {
+       var GV, FV;
+       return null !== (GV = null === (FV = (0, kV.q)(VV)) || void 0 === FV ? void 0 : FV.defaultListedVariation) && void 0 !== GV ? GV : VV
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   13320: (kk, mk, Gk) => {
+   9662: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L295` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L8) · [Before (L6-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L295)

```diff
-       d: () => qk
-     });
-     var Qk = Gk(1500),
-       hk = Gk(1288),
-       ck = Gk(1291),
-       xk = Gk.n(ck),
-       Hk = Gk(68),
-       Jk = Gk(1958),
-       dk = Gk(4999),
-       Zk = Gk(1424),
-       jk = Gk(4002),
-       Mk = Gk(1922),
-       nk = Gk(4925),
-       ek = Gk(4639),
-       Xk = Gk(5066),
-       Uk = Gk(1355),
- ... (274 more removed lines; see GitHub link above)
+       b: () => fV,
+       f: () => iV,
+       g: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L297-L672` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L10-L13) · [Before (L297-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L297-L672)

```diff
-     var Qk = Gk(1500),
-       hk = Gk(439),
-       ck = Gk(5240),
-       xk = Gk(5189),
-       Hk = Gk(5259),
-       Jk = Gk(6507),
-       dk = Gk(1424),
-       Zk = Gk(39),
-       jk = Gk(2300),
-       Mk = Gk(1770),
-       nk = Gk(1913),
-       ek = Gk(1291),
-       Xk = Gk.n(ek),
-       Uk = Gk(2214),
-       gk = Gk(68),
-       lk = Gk(87),
- ... (360 more removed lines; see GitHub link above)
+     var kV = FV(1173);
+     class iV extends Error {
+       constructor(VV) {
+         super("The game server didn't answer in time"), this.leg = VV, this.name = "SeatRequestTimedOut"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L675-L863` → after: `L16-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L16-L36) · [Before (L675-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L675-L863)

```diff
- 
-     function Km(kk) {
-       var mk, Gk, Qk;
-       return null !== (mk = null !== (Gk = (0, am.k)() ? function(kk) {
-         for (const [mk, Gk] of Object.entries(wm)) {
-           const Qk = [mk, ...Gk.map((kk => (0, Gm.Ab)(mk, kk)))];
-           if (Qk.includes(kk)) return Qk
-         }
-         return null
-       }(kk) : null) && void 0 !== Gk ? Gk : null === (Qk = Zm.e[kk]) || void 0 === Qk ? void 0 : Qk.listedVariations) && void 0 !== mk ? mk : null
-     }
-     const bm = (0, jm.e)() ? (0, gk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(295)]).then((() => Gk(44382))))) : null;
- 
-     function tm() {
-       const {
-         gameNameWithVariation: kk
- ... (173 more removed lines; see GitHub link above)
+     const lV = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const VV of this.waiting) VV()
+       }
+       remove() {
+         this.count--
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L865-L915` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L38-L39) · [Before (L865-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L865-L915)

```diff
-         return document.addEventListener("pointerdown", kk, !0), document.addEventListener("keydown", mk, !0), () => {
-           document.removeEventListener("pointerdown", kk, !0), document.removeEventListener("keydown", mk, !0)
-         }
-       }), []), (0, Pk.e)("Enter", (kk => {
-         const mk = kk.target instanceof Element ? kk.target : null;
-         if (kk.defaultPrevented || null !== mk && void 0 !== mk && mk.closest("input, textarea, select")) return;
-         const Gk = null === mk || void 0 === mk ? void 0 : mk.closest("a, button");
-         Gk && Gk !== XG.current || (kk.preventDefault(), IG())
-       })), (0, Lk.c)(Ak.navigateToHomePage);
-       const UG = QG.length > 0 || hG.length > 0,
-         gG = QG[0],
-         lG = Cm.asksLeader || !kG.useRejoinLastLobbyButton || 0 === QG.length,
-         pG = Wm && null === kG.ownerSocialPreviewWithoutLocation,
-         qG = Vk.getPlayerName() === (null === tm || void 0 === tm || null === (mk = tm.owner) || void 0 === mk ? void 0 : mk.name),
-         CG = Vk.playerHasRank("developer") || Vk.playerHasRank("admin") && qG ? (0, Qm.f)(qm.gameNameWithVariation, !0) : null,
-         oG = null !== (Gk = null === (Hk = kG.badges.find((kk => "event" === kk.type))) || void 0 === Hk ? void 0 : Hk.event) && void 0 !== Gk ? Gk : null,
- ... (35 more removed lines; see GitHub link above)
+           this.waiting.add(FV), VV.addEventListener("abort", FV, {
+             once: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L917-L1430` → after: `L41-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L41-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L41-L64) · [Before (L917-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L917-L1430)

```diff
-         });
-       (0, gk.useEffect)((() => {
-         if (!Wm || Fk) return;
-         let kk = !0;
-         const mk = (0, mm.t)(qm.gameNameWithVariation);
-         return Bk.b.getGame(Vk, mk).then((mk => {
-           kk && (mk.takenDown ? fm({
-             ownGame: mk
-           }) : eG(mk))
-         })).catch((mk => {
-           const Gk = null !== (0, Bk.g)(mk);
-           Gk || console.error("Failed to get Custom Game information", mk), kk && (Gk ? fm({
-             ownGame: null
-           }) : (0, Ak.navigateToHomePage)())
-         })), Bk.b.getFavouriteGames(Vk).then((Gk => {
-           kk && sm((kk => ({
- ... (498 more removed lines; see GitHub link above)
+         }))
+       }
+     };
+     class fV {
+       constructor(VV) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kV.c(45e3, VV), this.slow = new kV.c(8e3, (() => {
+           this.countedSlow = !0, lV.add()
+         }))
+       }
+       restart() {
+         lV.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1433` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L67) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1433)

```diff
-   9634: (kk, mk, Gk) => {
+   41457: (VV, GV, FV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1437-L1448` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L73-L74) · [Before (L1437-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1437-L1448)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1913),
-       ck = Gk(1958),
-       xk = Gk(2983),
-       Hk = Gk(1355),
-       Jk = Gk(1922),
-       dk = Gk(1770),
-       Zk = Gk(1807),
-       jk = Gk(1291),
-       Mk = Gk.n(jk),
-       nk = Gk(9629),
-       ek = Gk(1322);
+     const kV = 1024,
+       iV = 1024 * kV;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1451-L1600` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L77) · [Before (L1451-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1451-L1600)

```diff
-       let {
-         info: mk,
-         className: Gk
-       } = kk;
-       const {
-         statusText: Qk,
-         rowText: hk
-       } = (0, nk.e)();
-       return (0, ek.jsxs)("div", {
-         className: Mk()("GameApprovalInfoDetails", Gk),
-         children: [(0, ek.jsxs)("div", {
-           className: Mk()("GameApprovalInfoSummary", mk.overallPassed ? "Passed" : "Failed"),
-           children: [(0, ek.jsx)(Zk.c, {
-             name: mk.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, ek.jsx)("span", {
-             children: Qk(mk.status)
- ... (134 more removed lines; see GitHub link above)
+       return (VV / iV).toFixed(1)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1603` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L80) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1603)

```diff
-   9629: (kk, mk, Gk) => {
+   41714: (VV, GV, FV) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1606` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L83-L87) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1606)

```diff
-       e: () => xk
+       e: () => yV,
+       g: () => KV,
+       h: () => fV,
+       k: () => IV,
+       n: () => dV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1608-L1617` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L89-L99) · [Before (L1608-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1608-L1617)

```diff
-     var Qk = Gk(450),
-       hk = Gk(1424);
-     const ck = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     var kV = FV(948);
+     const iV = 32 * FV(41457).c,
+       lV = 6144,
+       fV = 4608,
+       KV = 512,
+       yV = function() {
+         const VV = MV(kV.h.maxChunkHorizAddDistance + 1, kV.h.maxChunkVertAddDistance + 1);
+         let GV = VV;
+         for (; XV(GV) < VV;) GV++;
+         return GV
+       }();
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1619-L1678` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L101-L102) · [Before (L1619-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1619-L1678)

```diff
-     function xk() {
-       const {
-         t: kk,
-         selectedLanguage: mk
-       } = (0, hk.F)();
-       return {
-         statusText: mk => kk(ck[mk]),
-         rowText: Gk => {
-           const ck = (kk, Gk) => (0, Qk.V)((0, hk.o)(mk.code, kk), 0, Gk),
-             xk = (mk, Gk) => null === Gk ? mk : kk("studio:approvalWithMinDays", {
-               value: mk,
-               days: Gk
-             });
-           switch (Gk.kind) {
-             case "ownerAccountAge": {
-               const mk = Gk.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
- ... (44 more removed lines; see GitHub link above)
+     function IV(VV) {
+       return Math.floor(iV * VV / lV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1682` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L106-L114) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1682)

```diff
-       return null === kk.manualOverride && kk.rows.some((kk => "reportHold" === kk.kind && !kk.passed))
+       const GV = XV(VV);
+       let FV = kV.h.maxChunkHorizAddDistance,
+         iV = kV.h.maxChunkVertAddDistance;
+       if (MV(FV + 1, iV + 1) <= GV) return null;
+       for (; MV(FV + 1, iV + 1) > GV && (FV > 0 || iV > 0);) FV > iV ? FV-- : iV--;
+       return {
+         horizontal: FV,
+         vertical: iV
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1704-L1735` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L117-L118) · [Before (L1704-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1704-L1735)

```diff
-     function Uk(kk, mk) {
-       const Gk = !0 === mk.debugResult.gameRefused,
-         ck = Gk || mk.code === Qk.i.REQUEST_TO_MATCHMAKING ? (0, nk.p)(mk.message) : null;
-       if (null !== ck) return Ck(kk, kk((0, nk.t)(ck)), kk(nk.r[ck])), !0;
-       if (Gk) return async function(kk) {
-         const {
-           gameNameWithVariation: mk,
-           lobbyName: Gk,
-           shownLobbyName: Qk
-         } = Jk.gameBridge.latest("connectedGame"), hk = "classic" === mk && (0, Hk.r)(Gk) ? Qk : await (0, dk.j)(kk, mk, Gk);
-         return "" !== hk ? kk("general:cantJoinGame", {
-           game: hk
-         }) : kk("general:cantJoinThisGame")
-       }(kk).then((Gk => {
-         Ck(kk, Gk, mk.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function XV(VV) {
+       return VV - Math.floor(VV / 6)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1739-L1741` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L122-L128) · [Before (L1739-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1739-L1741)

```diff
-       !0 !== (null === mk || void 0 === mk ? void 0 : mk.takenDown) ? Ck(kk, kk("general:cantJoinThisGame"), hk.c.customGameTakenDown.text) : pk(kk, "lock", kk("studio:gameTakenDownTitle", {
-         game: mk.name
-       }), kk("studio:viewInStudio"), mk.schematicId)
+       const FV = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && GV >= 2 && VV >= 2.5,
+         kV = Math.max(VV, GV);
+       let iV = 0;
+       for (let lV = -kV; lV <= kV; lV++)
+         for (let fV = -kV; fV <= kV; fV++)
+           for (let KV = -kV; KV <= kV; KV++) LV(VV, GV, lV, FV && 1 === Math.abs(fV) ? 0 : fV, KV) && iV++;
+       return iV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1744-L1770` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L131-L133) · [Before (L1744-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1744-L1770)

```diff
-     function lk() {
-       return (0, ck.t)(Jk.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function pk(kk, mk, Gk, Qk, hk) {
-       !0 === await jk.NotificationProvider.showPromptPopup({
-         icon: mk,
-         title: Gk,
-         confirmText: Qk,
-         cancelText: kk("general:cancel")
-       }).getResult() && (0, ek.navigatePreserveSearch)((0, Xk.p)((0, xk.e)(hk), "manage"))
-     }
-     async function qk(kk) {
-       try {
-         return await Zk.b.getGame(await Mk.userContextManager.getCurrentUserContext(), kk, !0)
-       } catch (mk) {
-         return (0, Zk.f)(mk) || console.error(`Failed to get game ${kk}`, mk), null
- ... (11 more removed lines; see GitHub link above)
+     function LV(VV, GV, FV, kV, iV) {
+       const lV = FV * FV + iV * iV;
+       return VV === GV ? lV + kV * kV <= VV * VV : VV > GV ? Math.abs(kV) <= GV && lV + kV * kV <= VV * VV : lV <= VV * VV && lV + kV * kV <= GV * GV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1773` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L136) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1773)

```diff
-   13099: (kk, mk, Gk) => {
+   41724: (VV, GV, FV) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1775-L1777` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L138-L139) · [Before (L1775-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1775-L1777)

```diff
-       b: () => ck,
-       f: () => Jk,
-       h: () => xk,
+       e: () => cV,
+       j: () => tV,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1780-L1781` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L142) · [Before (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1780-L1781)

```diff
-       r: () => nk,
-       t: () => Mk
+       v: () => LV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1783-L1784` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L144-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L144-L152) · [Before (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1783-L1784)

```diff
-     var Qk = Gk(906),
-       hk = Gk(7066);
+     var kV = FV(41457),
+       iV = FV(41714);
+     const lV = 64 * kV.b,
+       fV = 40 * kV.c,
+       KV = 36 * kV.c,
+       yV = 20 * kV.c,
+       IV = 2 * kV.c,
+       dV = 5 * kV.c,
+       XV = 3 * kV.c;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1787` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L155) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1787)

```diff
-       return xk(kk) === Qk.c.gameOrPluginOnPlayerAuthRejected.code
+       return "footprint" !== VV && "gcPressure" !== VV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1791` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L159) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1791)

```diff
-       return "object" === typeof kk && null !== kk ? kk.code : void 0
+       return MV(VV) ? "wasm memory was refused" : "gcPressure" === VV ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1793` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L161-L165) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1793)

```diff
-     const Hk = new Set([Qk.c.failedConnectionArgs.code, Qk.c.failedConnectionArgs2.code, Qk.c.failedConnectionArgs4.code, Qk.c.failedConnectionArgs5.code]);
+     const jV = 2 * kV.c,
+       RV = 4 * kV.c,
+       eV = 35 * kV.c + jV + RV,
+       gV = 6.5 * kV.c,
+       YV = 132.5 * kV.b;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1796-L1801` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L168-L169) · [Before (L1796-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1796-L1801)

```diff
-       return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Hk.has(kk.code)
-     }
-     let dk = 0;
- 
-     function Zk() {
-       return dk++, 1 === dk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       const GV = gV + (0, iV.k)(VV) + VV * YV;
+       return Math.ceil((2 * eV + GV) / lV) * lV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1805-L1806` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L182) · [Before (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1805-L1806)

```diff
-       var mk;
-       return null !== (mk = Object.keys(hk.b).find((mk => hk.b[mk] === kk))) && void 0 !== mk ? mk : null
+       return VV >= iV.b ? oV : OV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1809-L1810` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L186-L187) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1809-L1810)

```diff
-     function Mk(kk) {
-       return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function AV(VV, GV, FV) {
+       return VV + GV + qV > FV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L1813-L1816` → after: `L190-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L190-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/170.js#L190-L416) · [Before (L1813-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/170.js#L1813-L1816)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? VV => {
+         requestIdleCallback(VV)
+       } : null
+     };
+     class cV {
+       constructor(VV, GV, FV) {
+         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TV;
+         this.memory = VV, this.readPeakStoredChunks = GV, this.onError = FV, this.clock = kV, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(VV, GV, FV) {
+         this.shedding = {
+           shed: VV,
+ ... (211 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L13)

```diff
-   42183: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Jk,
-       f: () => Xk,
-       g: () => Zk,
-       h: () => Hk,
-       i: () => jk,
-       m: () => ek,
-       o: () => xk,
-       p: () => nk
+   42996: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getShaderKitDownloads: () => dV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L15-L28` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L9) · [Before (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L15-L28)

```diff
-     var Qk = Gk(2300);
-     let hk = !1;
-     const ck = [];
- 
-     function xk(kk) {
-       if (kk !== hk) {
-         hk = kk;
-         for (const kk of ck) kk()
-       }
-     }
- 
-     function Hk(kk) {
-       ck.push(kk)
-     }
+     var kV = FV(9673);
+     const iV = "low high ultra".split(" ");
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L30-L128` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L11-L19) · [Before (L30-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L128)

```diff
-     function Jk() {
-       return hk
-     }
-     const dk = new Set;
- 
-     function Zk() {
-       for (const kk of dk) kk()
-     }
- 
-     function jk(kk) {
-       return dk.add(kk), () => {
-         dk.delete(kk)
-       }
-     }
-     let Mk = null;
- 
- ... (83 more removed lines; see GitHub link above)
+     function lV(VV, GV) {
+       var FV, kV;
+       const iV = null !== (FV = null === (kV = /^\/\/ ?(.*)$/m.exec(GV)) || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : "";
+       return {
+         name: VV,
+         fileName: VV,
+         detail: /^[^.]*\.?/.exec(iV)[0],
+         blob: () => new Blob([GV], {
+           type: "text/plain"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L140` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L25-L26) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L140)

```diff
-       return kk < 15 ? "<15" : kk < 30 ? "15-30" : kk < 50 ? "30-50" : "50+"
+       const GV = iV.indexOf(VV.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === GV ? iV.length : GV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L143-L144` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L29-L30) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L143-L144)

```diff
-     function ck(kk) {
-       return Math.round(10 * kk) / 10
+     function KV(VV, GV) {
+       return VV.name.localeCompare(GV.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L154-L162` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L34-L36) · [Before (L154-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L154-L162)

```diff
-       if ("error" === kk.type) {
-         const {
-           error: mk,
-           filename: Gk
-         } = kk;
-         return mk instanceof Error && (Gk.startsWith(window.location.origin) || Gk.startsWith("wasm://"))
-       }
-       const mk = kk.reason;
-       if (mk instanceof Error) {
+       const GV = new Map,
+         FV = [];
+       for (const [kV, fV] of VV) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L164-L288` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L38-L41) · [Before (L164-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L164-L288)

```diff
-         const kk = `${mk.name}: ${mk.message}`;
-         return !(0, Qk.o)(null !== (Gk = mk.stack) && void 0 !== Gk ? Gk : "") && !(0, Qk.k)(kk) && !(0, Qk.n)(kk)
-       }
-       return "string" === typeof mk && !(0, Qk.k)(mk)
-     }
-   },
-   42850: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => uk
-     });
-     var Qk = Gk(19),
-       hk = Gk(2600),
-       ck = Gk(42099),
-       xk = Gk(27),
-       Hk = Gk(2113),
-       Jk = Gk(42852),
- ... (109 more removed lines; see GitHub link above)
+         const VV = kV.indexOf("/");
+         if (-1 === VV) {
+           kV.endsWith(".wgsl") && FV.push(lV(kV, fV));
+           continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L290-L368` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L43-L67) · [Before (L290-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L290-L368)

```diff
-       }
-       keyUp(kk) {
-         const mk = this.source.now();
-         this.release(kk, mk) && this.updateActionBits(mk)
-       }
-       setMouseButtons(kk, mk, Gk) {
-         const Qk = kk ^ this.mouseButtons;
-         if (0 === Qk) return;
-         const hk = Qk & kk;
-         this.gameButtons = this.gameButtons & ~hk & kk | (Gk ? hk : 0), this.mouseButtons = kk, this.mouseShortcut = mk;
-         for (const [ck, xk] of Rk) 0 !== (Qk & ck) && (0 === (kk & ck) ? this.keyUp((0, gk.h)(xk)) : !this.typing && this.source.isInPlay() && this.keyDown(xk, mk))
-       }
-       reconcile() {
-         const kk = this.playStateChangedAtMs,
-           mk = this.typingTarget;
-         if (this.updateTyping(function(kk) {
- ... (63 more removed lines; see GitHub link above)
+         const KV = kV.slice(0, VV),
+           yV = null !== (iV = GV.get(KV)) && void 0 !== iV ? iV : new Map;
+         yV.set(kV.slice(VV + 1), fV), GV.set(KV, yV)
+       }
+       const yV = [...GV].map((VV => {
+           let [GV, FV] = VV;
+           return function(VV, GV) {
+             var FV;
+             const iV = GV.get("pack.json");
+             return {
+               name: iV && null !== (FV = JSON.parse(iV).name) && void 0 !== FV ? FV : VV,
+               fileName: `${VV}.zip`,
+               detail: [...GV.keys()].join(", "),
+               blob: () => {
+                 const FV = (0, kV.c)([...GV].map((GV => {
+                   let [FV, kV] = GV;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L370-L386` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L69-L76) · [Before (L370-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L370-L386)

```diff
-           }
-           return {
-             bound: Gk,
-             actionBits: Qk
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(kk) {
-         this.typingTarget = kk, this.setTyping(this.source.isTyping(kk))
-       }
-       setTyping(kk) {
-         kk && !this.typing ? (this.typing = !0, this.releaseAll()) : !kk && this.typing && this.playStateChanged(), this.typing = kk
-       }
-       emit(kk, mk, Gk, Qk, hk, ck) {
-         const xk = gk.e[kk];
-         this.lastRecordMs = Math.max(this.lastRecordMs, ck);
- ... (1 more removed lines; see GitHub link above)
+           }(GV, FV)
+         })),
+         IV = VV => /^preset_/.test(VV.fileName),
+         dV = VV => Number(/^default\.zip$/.test(VV.fileName));
+       return {
+         packs: yV.filter((VV => !IV(VV))).sort(((VV, GV) => dV(GV) - dV(VV) || KV(VV, GV))),
+         presets: yV.filter(IV).sort(((VV, GV) => fV(VV) - fV(GV) || KV(VV, GV))),
+         apiFiles: FV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L389-L402` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L79) · [Before (L389-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L389-L402)

```diff
- 
-     function Lk(kk) {
-       var mk;
-       return null !== (mk = kk.composedPath()[0]) && void 0 !== mk ? mk : kk.target
-     }
- 
-     function ik(kk, mk) {
-       return kk.push(mk), () => {
-         const Gk = kk.indexOf(mk); - 1 !== Gk && kk.splice(Gk, 1)
-       }
-     }
-     const Ik = "replayInput",
-       Tk = new Set([...ek.H, ...ek.n].filter((kk => "replayViewerOpen" !== kk && "toggleFreeCam" !== kk)));
-     let vk = null;
+     const IV = FV(43001);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L405-L427` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L82) · [Before (L405-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L405-L427)

```diff
-       var kk;
-       return (null !== (kk = hk.c.get("customButtons")) && void 0 !== kk ? kk : []).filter(Zk.h).map((kk => kk.keycode))
-     }
- 
-     function uk() {
-       return null === vk && "0" !== String(Xk.j.getItem(Ik)) && (vk = new Pk({
-         isInPlay: () => "inGame" === Qk.b.get("gameState") && !(0, Hk.p)() && !(0, ck.d)() && !(0, nk.b)(),
-         isTyping: dk.f,
-         getBindings: () => ({
-           ...ek.A,
-           customButtons: Sk(),
-           pageKeys: (0, Jk.g)()
-         }),
-         ignoredActions: Tk,
-         onBindingsChanged: kk => {
-           xk.l.subscribe("customBindingsChanged", kk), hk.c.subscribe("customButtons", kk), hk.c.subscribeReset(kk), (0, Jk.j)(kk)
- ... (7 more removed lines; see GitHub link above)
+       return yV(new Map(IV.keys().filter((VV => VV.startsWith("./"))).sort().map((VV => [VV.slice(2), IV(VV)]))))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L430` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L85) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L430)

```diff
-   42195: (kk, mk, Gk) => {
+   9673: (VV, GV, FV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L432-L437` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L87) · [Before (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L432-L437)

```diff
-       d: () => xk,
-       h: () => Xk,
-       j: () => hk,
-       l: () => Hk,
-       p: () => dk,
-       t: () => Mk
+       c: () => lV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L439-L479` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L89-L95) · [Before (L439-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L439-L479)

```diff
-     var Qk = Gk(42199);
-     const hk = "data-camera-fade",
-       ck = "data-catches-game-presses",
-       xk = "data-camera-fade-layer";
- 
-     function Hk(kk) {
-       return kk instanceof Element && kk.hasAttribute(ck)
-     }
-     let Jk = null;
- 
-     function dk(kk) {
-       Jk = kk
-     }
- 
-     function Zk() {
-       const kk = document.createElement("div"),
- ... (25 more removed lines; see GitHub link above)
+     const kV = Array.from({
+       length: 256
+     }, ((VV, GV) => {
+       let FV = GV;
+       for (let kV = 0; kV < 8; kV++) FV = 1 & FV ? 3988292384 ^ FV >>> 1 : FV >>> 1;
+       return FV >>> 0
+     }));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L482-L565` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L98-L100) · [Before (L482-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L482-L565)

```diff
-       nk(kk);
-       const mk = document.activeElement;
-       mk instanceof HTMLElement && mk !== document.body && mk.blur()
-     }
-     class Xk {
-       constructor(kk) {
-         this.getContainer = kk, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(kk, mk) {
-         var Gk;
-         if (!this.elements && mk <= 0) return;
-         const {
-           fade: Qk
-         } = this.getElements(), hk = null !== (Gk = Jk) && void 0 !== Gk ? Gk : this.getContainer();
-         Qk.parentElement !== hk && hk.appendChild(Qk);
-         const ck = this.markHost(mk > 0 ? Jk : null, mk >= 1);
- ... (68 more removed lines; see GitHub link above)
+       let GV = 4294967295;
+       for (const FV of VV) GV = kV[255 & (GV ^ FV)] ^ GV >>> 8;
+       return (4294967295 ^ GV) >>> 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L570-L581` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L111-L129) · [Before (L570-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L570-L581)

```diff
-       return Qk.set(kk, (null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : 0) + 1), ck(), () => {
-         const mk = Qk.get(kk) - 1;
-         0 === mk ? Qk.delete(kk) : Qk.set(kk, mk), ck()
-       }
-     }
- 
-     function Hk() {
-       return [...Qk.keys()]
-     }
- 
-     function Jk(kk) {
-       hk.push(kk)
+       const fV = [],
+         KV = [];
+       let yV = 0;
+       for (const LV of VV) {
+         const VV = FV.encode(LV.name),
+           GV = FV.encode(LV.text),
+           lV = iV(GV),
+           IV = new DataView(new ArrayBuffer(30));
+         IV.setUint32(0, 67324752, !0), IV.setUint16(4, 20, !0), IV.setUint16(6, 2048, !0), IV.setUint16(8, 0, !0), IV.setUint16(10, kV.time, !0), IV.setUint16(12, kV.date, !0), IV.setUint32(14, lV, !0), IV.setUint32(18, GV.length, !0), IV.setUint32(22, GV.length, !0), IV.setUint1 … [truncated]
+         const dV = new DataView(new ArrayBuffer(46));
+         dV.setUint32(0, 33639248, !0), dV.setUint16(4, 20, !0), dV.setUint16(6, 20, !0), dV.setUint16(8, 2048, !0), dV.setUint16(10, 0, !0), dV.setUint16(12, kV.time, !0), dV.setUint16(14, kV.date, !0), dV.setUint32(16, lV, !0), dV.setUint32(20, GV.length, !0), dV.setUint32(24, G … [truncated]
+       }
+       const IV = KV.reduce(((VV, GV) => VV + GV.length), 0),
+         dV = new DataView(new ArrayBuffer(22));
+       dV.setUint32(0, 101010256, !0), dV.setUint16(8, VV.length, !0), dV.setUint16(10, VV.length, !0), dV.setUint32(12, IV, !0), dV.setUint32(16, yV, !0);
+       const XV = new Uint8Array(yV + IV + 22);
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L584-L599` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L132-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L132-L180) · [Before (L584-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L584-L599)

```diff
-   42860: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Xk,
-       c: () => Uk,
-       f: () => gk,
-       g: () => Zk,
-       h: () => ek,
-       k: () => Mk,
-       m: () => dk,
-       o: () => nk,
-       s: () => jk
-     });
-     var Qk = Gk(41412);
-     const hk = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43001: (VV, GV, FV) => {
+     var kV = {
+       "./bloxd-api.wgsl": 7798,
+       "./clouds/clouds.wgsl": 43008,
+       "./clouds/pack.json": 43012,
+       "./clouds/pack.wgsl": 43021,
+       "./crack/pack.json": 43030,
+       "./crack/pack.wgsl": 43037,
+       "./default/pack.json": 43039,
+       "./default/pack.wgsl": 7807,
+       "./dissolve/pack.json": 43043,
+       "./dissolve/pack.wgsl": 43052,
+       "./invert/pack.json": 43054,
+       "./invert/pack.wgsl": 43061,
+       "./preset_high/clouds.wgsl": 43069,
+       "./preset_high/common.wgsl": 43075,
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L607-L611` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L184-L185) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L607-L611)

```diff
-       ck = kk
-     }
- 
-     function Zk() {
-       return ck
+       var GV = lV(VV);
+       return FV(GV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L615-L639` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L189-L191) · [Before (L615-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L615-L639)

```diff
-       xk = kk, Jk = null === kk ? hk : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk
-     }
- 
-     function Mk() {
-       return xk
-     }
- 
-     function nk(kk) {
-       Hk = kk
-     }
- 
-     function ek() {
-       return Hk
-     }
- 
-     function Xk() {
- ... (9 more removed lines; see GitHub link above)
+       if (!FV.o(kV, VV)) {
+         var GV = new Error("Cannot find module '" + VV + "'");
+         throw GV.code = "MODULE_NOT_FOUND", GV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L642-L646` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L195-L197) · [Before (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L642-L646)

```diff
- 
-     function gk() {
-       var kk, mk;
-       return Uk(null !== (kk = null === (mk = xk) || void 0 === mk ? void 0 : mk.recorder.current) && void 0 !== kk ? kk : null, Jk.busy(), Jk.memoryBytes())
-     }
+     iV.keys = function() {
+       return Object.keys(kV)
+     }, iV.resolve = lV, VV.exports = iV, iV.id = 43001
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L648-L659` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L199-L200) · [Before (L648-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L648-L659)

```diff
-   41412: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Qk,
-       f: () => hk,
-       h: () => ck
-     });
-     const Qk = 1024,
-       hk = 1024 * Qk;
- 
-     function ck(kk) {
-       return (kk / hk).toFixed(1)
-     }
+   43008: VV => {
+     VV.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L661-L681` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L202-L203) · [Before (L661-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L661-L681)

```diff
-   9648: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Qk,
-       c: () => ck,
-       d: () => hk,
-       g: () => xk,
-       j: () => Jk,
-       l: () => Hk
-     });
-     const Qk = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       hk = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       ck = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       xk = 3;
- 
-     function Hk(kk) {
-       return void 0 === kk ? -1 : hk.indexOf(kk)
- ... (5 more removed lines; see GitHub link above)
+   43012: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L683-L712` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L205-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/171.js#L205-L329) · [Before (L683-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/171.js#L683-L712)

```diff
-   9655: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Qk,
-       h: () => ck,
-       k: () => Hk,
-       n: () => dk
-     });
-     const Qk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
-         length: 10
-       }, ((kk, mk) => `Digit${mk}`)), ...Array.from({
-         length: 12
-       }, ((kk, mk) => `F${mk+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((kk, mk) => `Numpad${mk}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       hk = new Map(Qk.map(((kk, mk) => [kk, mk])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43021: VV => {
+     VV.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43030: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43037: VV => {
+     VV.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43039: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43043: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43052: VV => {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L6)

```diff
-   43895: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => gm
+   42215: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => RV,
+       l: () => dV,
+       m: () => KV,
+       q: () => XV,
+       t: () => jV,
+       x: () => fV,
+       z: () => LV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L60` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L15-L17) · [Before (L8-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L60)

```diff
-     Gk(7901), Gk(9701), Gk(9657);
-     var Qk = Gk(68),
-       hk = Gk(7888),
-       ck = Gk(1424),
-       xk = Gk(7810),
-       Hk = Gk(1807),
-       Jk = Gk(1922),
-       dk = Gk(1976),
-       Zk = Gk(1913),
-       jk = Gk(2005),
-       Mk = Gk(9685),
-       nk = Gk(9692),
-       ek = Gk(7884),
-       Xk = Gk(9720),
-       Uk = Gk(1500),
-       gk = Gk(1762),
- ... (37 more removed lines; see GitHub link above)
+     var kV = FV(2423);
+     let iV = !1;
+     const lV = [];
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L63-L78` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L20-L23) · [Before (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L63-L78)

```diff
-       let {
-         names: mk,
-         assets: Gk,
-         picked: Qk,
-         onPick: hk
-       } = kk;
-       const ck = (0, ik.b)();
-       return (0, vk.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (ck ? mk : mk.slice(0, Sk)).map((kk => (0, vk.jsx)(uk, {
-           name: kk,
-           assets: Gk,
-           picked: kk === Qk,
-           onPick: hk
-         }, kk)))
-       })
+       if (VV !== iV) {
+         iV = VV;
+         for (const VV of lV) VV()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L82-L129` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L27) · [Before (L82-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L82-L129)

```diff
-       let {
-         picked: mk,
-         assets: Gk,
-         onPick: hk
-       } = kk;
-       const {
-         t: xk
-       } = (0, ck.F)(), [Hk, Jk] = (0, Qk.useState)((() => (0, Rk.j)(mk) ? "symbols" : "items")), [dk, Zk] = (0, Qk.useState)(""), jk = (0, Tk.m)(dk), Mk = "" !== jk, {
-         shown: nk,
-         total: ek
-       } = (0, Qk.useMemo)((() => (0, Tk.c)(Hk, jk)), [Hk, jk]), Xk = (0, Qk.useMemo)((() => [{
-         value: "items",
-         label: xk("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: xk("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       lV.push(VV)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L138-L167` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L30-L31) · [Before (L138-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L138-L167)

```diff
-     function tk(kk) {
-       let {
-         code: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, ck.F)(), [hk, xk] = (0, bk.m)(), Jk = (0, Qk.useRef)(null), dk = Gk(hk ? "general:copied" : "general:copy");
-       return (0, vk.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, vk.jsx)("pre", {
-           ref: Jk,
-           className: "CodeSnippetText",
-           children: mk
-         }), (0, vk.jsx)("button", {
-           type: "button",
-           className: Ck()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function yV() {
+       return iV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L169-L181` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/172.js#L33) · [Before (L169-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/172.js#L169-L181)

```diff
-     var Bk = Gk(9920);
-     const Nk = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const IV = new Set;
```
