# Changed — Bundle Modifications Report (Part 035 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `35 / 99` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/332.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/332.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782)

#### 1. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L4-L7)

```diff
-   42884: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => gd,
-       g: () => yn
+   42984: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       playDocsSound: () => yV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L9-L895` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L8-L12) · [Before (L9-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L9-L895)

```diff
-     const Qk = "0.9.4",
-       hk = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: Qk
-       };
-     var ck = hk;
-     const xk = "$early_access_features",
-       Hk = "$active_feature_flags",
-       Jk = "$feature_flag_details",
-       dk = "$feature_flag_errors",
-       Zk = "$feature_flag_evaluated_at",
-       jk = "$feature_flag_request_id",
-       Mk = "$minimal_flag_called_events",
-       nk = "$enabled_feature_flags",
- ... (871 more removed lines; see GitHub link above)
+     var kV = FV(7941),
+       iV = FV(13507),
+       lV = FV(1572),
+       fV = FV(13505);
+     const KV = new Map;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L898-L1368` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L15-L19) · [Before (L898-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L898-L1368)

```diff
-       const ck = {
-         platform: kk,
-         filename: mk,
-         function: "<anonymous>" === Gk ? "?" : Gk,
-         in_app: Sh(mk)
-       };
-       return LG(Qk) || (ck.lineno = Qk), LG(hk) || (ck.colno = hk), ck
-     }
-     const Dh = (kk, mk) => {
-         const Gk = -1 !== kk.indexOf("safari-extension"),
-           Qk = -1 !== kk.indexOf("safari-web-extension");
-         return Gk || Qk ? [-1 !== kk.indexOf("@") ? kk.split("@")[0] : "?", Gk ? `safari-extension:${mk}` : `safari-web-extension:${mk}`] : [kk, mk]
-       },
-       ah = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       wh = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       Eh = /\((\S*)(?::(\d+))(?::(\d+))\)/,
- ... (455 more removed lines; see GitHub link above)
+       let dV, XV = 0;
+       if (GV) dV = new kV.Howl({
+         src: [`${lV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
+         html5: !0,
+         volume: FV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1370-L1517` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L21-L32) · [Before (L1370-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1370-L1517)

```diff
-     var Lc;
- 
-     function ic() {
-       return ic = VG((function*(kk) {
-         let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Gk = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const mk = (new TextEncoder).encode(kk),
-             Gk = new globalThis.CompressionStream("gzip"),
-             hk = Gk.writable.getWriter(),
-             ck = hk.write(mk).then((() => hk.close())).catch((Qk = VG((function*(kk) {
-               try {
-                 yield hk.abort(kk)
-               } catch (kk) {}
-               throw kk
-             })), function(kk) {
- ... (132 more removed lines; see GitHub link above)
+       else {
+         const GV = (0, iV.v)(VV);
+         XV = GV.ms / 1e3, dV = KV.get(VV), dV || (dV = new kV.Howl({
+           src: [...GV.src],
+           volume: 1
+         }), KV.set(VV, dV))
+       }
+       const MV = GV ? dV.play() : dV.play(fV.d);
+       (0, fV.f)(dV, FV, MV), yV > 0 && dV.seek(yV, MV);
+       const LV = () => {
+         const VV = dV.duration();
+         return GV || VV > 0 ? VV : XV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1540-L1686` → after: `L35-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L35-L48) · [Before (L1540-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1540-L1686)

```diff
-       (ck.username || ck.password) && (ck.username = Tc, ck.password = "", dk = !0);
-       const Zk = hx(xk, mk.allowNestedUrls);
-       Zk.changed && (ck.search = Zk.serialized, dk = !0);
-       const jk = cx(Jk.head, mk.allowNestedUrls),
-         Mk = null === Jk.tail ? null : (nk = Jk.tail, jk.lastFieldSensitive ? {
-           value: "" === nk ? "" : Tc,
-           lastFieldSensitive: !0
-         } : cx(nk, mk.allowNestedUrls));
-       var nk;
-       const ek = null === Mk ? jk.value : `${jk.value}?${Mk.value}`;
-       ek !== ck.hash.slice(1) && (ck.hash = ek, dk = !0);
-       const Xk = Hk ? null != Mk ? Mk : jk : Zk;
-       return (dk ? Zx(ck.toString()) : Qk) + (Xk.lastFieldSensitive ? "" : hk)
-     }
- 
-     function dx(kk, mk) {
- ... (131 more removed lines; see GitHub link above)
+       const RV = VV => {
+           jV || (jV = !0, dV.off("play", eV, MV), dV.off("end", gV, MV), dV.off("loaderror", wV), dV.off("playerror", YV, MV), GV && dV.unload(), IV.onEnd(VV))
+         },
+         eV = () => {
+           IV.onPlay(LV())
+         },
+         gV = () => {
+           RV(!1)
+         },
+         YV = (GV, FV) => {
+           console.error(`Could not play docs sound ${VV}`, FV), RV(!0)
+         },
+         wV = (FV, kV) => {
+           GV || KV.get(VV) !== dV || (KV.delete(VV), dV.unload()), YV(FV, kV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1688-L1804` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L50-L52) · [Before (L1688-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1688-L1804)

```diff
-         if (kk instanceof Date) {
-           const mk = kk.getTime(),
-             Gk = Number.isFinite(mk) ? kk.toISOString() : String(kk);
-           return {
-             stringValue: "string" == typeof Gk ? ch(Gk) : String(Gk)
-           }
-         }
-         Gk.ancestors.add(kk);
-         try {
-           try {
-             const hk = kk.toJSON;
-             if ("function" == typeof hk) return Xx(hk.call(kk), mk, Gk, Qk + 1)
-           } catch (kk) {}
-           return CG(kk) ? {
-             arrayValue: {
-               values: Ux(kk, mk, Gk, Qk + 1)
- ... (101 more removed lines; see GitHub link above)
+       return dV.on("play", eV, MV), dV.once("end", gV, MV), dV.once("loaderror", wV), dV.once("playerror", YV, MV), {
+         pause: () => {
+           dV.pause(MV)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1806-L1808` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L54-L55) · [Before (L1806-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1806-L1808)

```diff
-         debug: {
-           text: "DEBUG",
-           number: 5
+         resume: () => {
+           dV.play(MV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1810-L1812` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L57-L60) · [Before (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1810-L1812)

```diff
-         info: {
-           text: "INFO",
-           number: 9
+         seek: VV => {
+           const GV = LV(),
+             FV = Math.max(VV, 0);
+           dV.seek(GV > 0 ? Math.min(FV, GV) : FV, MV)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1814-L1816` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L62-L64) · [Before (L1814-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1814-L1816)

```diff
-         warn: {
-           text: "WARN",
-           number: 13
+         Yq: () => {
+           const VV = dV.seek(MV);
+           return "number" === typeof VV ? Math.max(0, VV) : 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1818-L1820` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L66-L68) · [Before (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1818-L1820)

```diff
-         error: {
-           text: "ERROR",
-           number: 17
+         getDuration: LV,
+         setVolume: VV => {
+           (0, fV.f)(dV, VV, MV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/332.js` (Changed code · before: `L1822-L1824` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f7e590a68af4f0e0865b2f4227d811e3ecac76dd2ff977090e9261891ba45782) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/332.js#L70-L71) · [Before (L1822-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/332.js#L1822-L1824)

```diff
-         fatal: {
-           text: "FATAL",
-           number: 21
+         stop: () => {
+           jV || (dV.stop(MV), RV(!1))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L12` → after: `L4-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L4-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L253) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/333.js#L4-L12)

```diff
-   43016: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       playDocsSound: () => Jk
-     });
-     var Qk = Gk(7847),
-       hk = Gk(13480),
-       ck = Gk(1439),
-       xk = Gk(13473);
-     const Hk = new Map;
+   43630: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV,
+       c: () => IV,
+       g: () => yV
+     });
+     var kV = FV(43419),
+       iV = FV(43335),
+       lV = FV(43573),
+       fV = FV(43453);
+     class KV {
+       get gFV() {
+         return this._isDisposed
+       }
+       constructor(VV, GV, FV) {
+         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (234 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L15-L71` → after: `L256-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L256-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/333.js#L256-L592) · [Before (L15-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/333.js#L15-L71)

```diff
-       let Zk, jk = 0;
-       if (mk) Zk = new Qk.Howl({
-         src: [`${ck.clientSideServerUrls.staticUrl}/sounds/music/${kk}.mp3`],
-         html5: !0,
-         volume: Gk
-       });
-       else {
-         const mk = (0, hk.q)(kk);
-         jk = mk.ms / 1e3, Zk = Hk.get(kk), Zk || (Zk = new Qk.Howl({
-           src: [...mk.src],
-           volume: 1
-         }), Hk.set(kk, Zk))
-       }
-       const Mk = mk ? Zk.play() : Zk.play(xk.c);
-       (0, xk.e)(Zk, Gk, Mk), Jk > 0 && Zk.seek(Jk, Mk);
-       const nk = () => {
- ... (41 more removed lines; see GitHub link above)
+       switch (GV) {
+         case 5120:
+           kV && (lV = Math.round(127 * lV)), VV.setInt8(FV, lV);
+           break;
+         case 5121:
+           kV && (lV = Math.round(255 * lV)), VV.setUint8(FV, lV);
+           break;
+         case 5122:
+           kV && (lV = Math.round(32767 * lV)), VV.setInt16(FV, lV, !0);
+           break;
+         case 5123:
+           kV && (lV = Math.round(65535 * lV)), VV.setUint16(FV, lV, !0);
+           break;
+         case 5131:
+           VV.setUint16(FV, (0, iV.j)(lV), !0);
+           break;
+ ... (321 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (137 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L8)

```diff
-   43660: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => Hk,
-       c: () => dk,
-       f: () => Jk
+   43845: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => rF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L10-L32` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L23) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L10-L32)

```diff
-     var Qk = Gk(43451),
-       hk = Gk(43376),
-       ck = Gk(43605),
-       xk = Gk(43486);
-     class Hk {
-       get gGk() {
-         return this._isDisposed
-       }
-       constructor(kk, mk, Gk) {
-         let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           ck = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Hk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Jk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           dk = arguments.length > 7 ? arguments[7] : void 0,
-           Zk = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, xk.b)(), kk && kk.xGk ? this._engine = kk.xGk().rU() : this._engine = kk, this._updatable = Gk, this._instanced = Hk, this._divisor = dk || 1, this._label = Zk, mk instanceof Qk.c ? (this._data = null, this._buffer = m … [truncated]
- ... (7 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV);
+     const fV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       KV = 3e3;
+ 
+     function yV(VV) {
+       return VV.down && VV.inPlay && !VV.bound
+     }
+ 
+     function IV(VV, GV) {
+       let FV = 0,
+         kV = VV.length;
+       for (; FV < kV;) {
+         const iV = FV + kV >> 1;
+         VV[iV].atMs <= GV ? FV = iV + 1 : kV = iV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L34-L35` → after: `L25-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L25-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L25-L105) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L34-L35)

```diff
-       isUpdatable() {
-         return this._updatable
+       return FV - 1
+     }
+ 
+     function dV(VV) {
+       let {
+         code: GV,
+         unbound: FV
+       } = VV;
+       return `${GV}:${FV}`
+     }
+ 
+     function XV(VV, GV) {
+       return GV[1] - VV[1] || (VV[0] < GV[0] ? -1 : 1)
+     }
+     const MV = {
+       Mouse1: "Left click",
+ ... (65 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L37-L38` → after: `L107-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L107-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L107-L371) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L37-L38)

```diff
-       getData() {
-         return this._data
+     }
+ 
+     function OV(VV) {
+       let {
+         draw: GV,
+         className: FV
+       } = VV;
+       const iV = (0, kV.useRef)(null);
+       return (0, kV.useEffect)((() => {
+         const VV = iV.current,
+           FV = VV.getContext("2d");
+         if (null === GV || null === FV) return;
+         const {
+           clientWidth: kV,
+           clientHeight: lV
+         } = VV, fV = window.devicePixelRatio;
+ ... (249 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L40-L41` → after: `L373-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L373-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L373-L380) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L40-L41)

```diff
-       getBuffer() {
-         return this._buffer
+       return FV
+     }
+     class EV {
+       constructor(VV) {
+         this.ranges = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.ranges = JV(VV), this.positionStarts = [];
+         let GV = 0;
+         for (const FV of this.ranges) this.positionStarts.push(GV), GV += FV.endMs - FV.startMs;
+         this.durationMs = GV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L43-L44` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L382-L384) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L43-L44)

```diff
-       getStrideSize() {
-         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       get startMs() {
+         var VV, GV;
+         return null !== (VV = null === (GV = this.ranges[0]) || void 0 === GV ? void 0 : GV.startMs) && void 0 !== VV ? VV : 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L46-L48` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L386-L388) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L46-L48)

```diff
-       create() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !kk && this._buffer || (kk = kk || this._data, kk && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, kk), this._data = kk) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(kk, this._label), this._data = kk … [truncated]
+       get endMs() {
+         var VV, GV;
+         return null !== (VV = null === (GV = this.ranges.at(-1)) || void 0 === GV ? void 0 : GV.endMs) && void 0 !== VV ? VV : 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L50-L55` → after: `L390-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L390-L393) · [Before (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L50-L55)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
-           hk.c.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+       toPosition(VV) {
+         for (let GV = 0; GV < this.ranges.length; GV++) {
+           const FV = this.ranges[GV];
+           if (VV < FV.endMs) return this.positionStarts[GV] + Math.max(0, VV - FV.startMs)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L58-L59` → after: `L397-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L397-L401) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L58-L59)

```diff
-       update(kk) {
-         this.create(kk)
+       toTime(VV) {
+         const GV = Math.max(0, Math.min(this.durationMs, VV));
+         for (let FV = this.ranges.length - 1; FV >= 0; FV--)
+           if (GV >= this.positionStarts[FV]) return this.ranges[FV].startMs + (GV - this.positionStarts[FV]);
+         return this.startMs
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L61-L63` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L403-L404) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L61-L63)

```diff
-       updateDirectly(kk, mk, Gk) {
-         let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, kk, Qk ? mk : mk * Float32Array.BYTES_PER_ELEMENT, Gk ? Gk * this.byteStride : void 0), this._data = 0 === mk && void 0 === Gk ? kk : null)
+       contains(VV) {
+         return this.ranges.some((GV => VV >= GV.startMs && VV < GV.endMs))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L65-L66` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L406-L411) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L65-L66)

```diff
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       nextPlayableTime(VV) {
+         for (const GV of this.ranges) {
+           if (VV < GV.startMs) return GV.startMs;
+           if (VV < GV.endMs) return VV
+         }
+         return null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L68-L69` → after: `L413-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L413-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L413-L432) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L68-L69)

```diff
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+     }
+ 
+     function uV(VV) {
+       return [...VV].sort(((VV, GV) => VV.startMs - GV.startMs))
+     }
+ 
+     function rV(VV, GV) {
+       let FV = 1 / 0,
+         kV = -1 / 0;
+       const iV = VV => {
+         FV = Math.min(FV, VV), kV = Math.max(kV, VV)
+       };
+       for (const lV of [...VV.videoSegments, ...VV.telemetryChunks]) iV(lV.startMs), iV(lV.endMs);
+       for (const lV of VV.domEvents) iV(GV.toEpoch(lV.timestamp));
+       return FV < kV ? {
+         startMs: FV,
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L73-L74` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L436-L437) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L73-L74)

```diff
-       get gGk() {
-         return this._isDisposed
+       constructor(VV, GV) {
+         this.wallNowMs = GV, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = VV, this.anchorWallMs = GV()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L76-L77` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L439-L440) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L76-L77)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
+       get playing() {
+         return this.playingState
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L79-L81` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L442-L443) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L79-L81)

```diff
-       set instanceDivisor(kk) {
-         const mk = 0 != kk;
-         this._instanceDivisor = kk, mk !== this._instanced && (this._instanced = mk, this._computeHashCode())
+       get speed() {
+         return this.speedState
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L83-L85` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L445-L446) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L83-L85)

```diff
-       get _maxVerticesCount() {
-         const kk = this.getData();
-         return kk ? Array.isArray(kk) ? kk.length / (this.byteStride / 4) - this.byteOffset / 4 : (kk.byteLength - this.byteOffset) / this.byteStride : 0
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L87-L97` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L448-L449) · [Before (L87-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L87-L97)

```diff
-       constructor(kk, mk, Gk, Qk, hk, xk, jk, Mk, nk, ek) {
-         let Xk, Uk = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           gk = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           lk = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           pk = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = kk, "object" === typeof Qk && null !== Qk ? (Xk = Qk.updatable ?? !1, hk = Qk.postponeInternalCreation, xk = Qk.stride, jk = Qk.instanced, Mk = Qk.offset, nk = Qk.size, ek = Qk.type, Uk = Qk.normalized ?? !1, gk = Qk.useBytes ?? !1 … [truncated]
-           const kk = this.getData();
-           this.type = kk ? Zk(kk) : Jk.FLOAT
-         } else this.type = ek;
-         const qk = (0, ck.n)(this.type);
-         gk ? (this._size = nk || (xk ? xk / qk : dk(Gk)), this.byteStride = xk || this._buffer.byteStride || this._size * qk, this.byteOffset = Mk || 0) : (this._size = nk || xk || dk(Gk), this.byteStride = xk ? xk * qk : this._buffer.byteStride || this._size * qk, this.byteOffse … [truncated]
+       timeAtWall(VV) {
+         return this.playingState ? this.anchorTimeMs + (VV - this.anchorWallMs) * this.speedState : this.anchorTimeMs
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L99-L119` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L451-L452) · [Before (L99-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L99-L119)

```diff
-       static _GetTypeHashIndex(kk) {
-         switch (kk) {
-           case Jk.BYTE:
-             return 0;
-           case Jk.UNSIGNED_BYTE:
-             return 1;
-           case Jk.SHORT:
-             return 2;
-           case Jk.UNSIGNED_SHORT:
-             return 3;
-           case Jk.INT:
-             return 4;
-           case Jk.UNSIGNED_INT:
-             return 5;
-           case Jk.FLOAT:
-             return 6;
- ... (5 more removed lines; see GitHub link above)
+       play() {
+         this.reanchor(), this.playingState = !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L121-L122` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L454-L455) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L121-L122)

```diff
-       _computeHashCode() {
-         this.hashCode = (Jk._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       pause() {
+         this.reanchor(), this.playingState = !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L124-L125` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L457-L458) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L124-L125)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+       seek(VV) {
+         this.anchorTimeMs = VV, this.anchorWallMs = this.wallNowMs()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L127-L128` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L460-L461) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L127-L128)

```diff
-       getKind() {
-         return this._kind
+       setSpeed(VV) {
+         this.reanchor(), this.speedState = VV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L130-L131` → after: `L463-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L463-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L463-L480) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L130-L131)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+       reanchor() {
+         const VV = this.wallNowMs();
+         this.anchorTimeMs = this.timeAtWall(VV), this.anchorWallMs = VV
+       }
+     }
+     const WV = "bloxd-clock";
+     class vV {
+       constructor(VV) {
+         this.samples = void 0, this.samples = [];
+         for (const FV of VV) {
+           var GV;
+           const VV = FV.data;
+           FV.type === UV.e.Custom && (null === VV || void 0 === VV ? void 0 : VV.tag) === WV && "number" === typeof(null === (GV = VV.payload) || void 0 === GV ? void 0 : GV.epochMs) && this.samples.push({
+             domMs: FV.timestamp,
+             offsetMs: VV.payload.epochMs - FV.timestamp
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L133-L134` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L482-L483) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L133-L134)

```diff
-       getData() {
-         return this._buffer.getData()
+       toEpoch(VV) {
+         return VV + this.offsetAtDom(VV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L136-L138` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L485-L486) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L136-L138)

```diff
-       getFloatData(kk, mk) {
-         const Gk = this.getData();
-         return Gk ? (0, ck.k)(Gk, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, kk, mk) : null
+       toDom(VV) {
+         return VV - this.offsetAtDom(VV)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L140-L141` → after: `L488-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L488-L496) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       offsetAtDom(VV) {
+         var GV, FV;
+         let kV = 0,
+           iV = this.samples.length - 1;
+         for (; kV < iV;) {
+           const GV = Math.ceil((kV + iV) / 2);
+           this.samples[GV].domMs <= VV ? kV = GV : iV = GV - 1
+         }
+         return null !== (GV = null === (FV = this.samples[kV]) || void 0 === FV ? void 0 : FV.offsetMs) && void 0 !== GV ? GV : 0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L143-L144` → after: `L498-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L498-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L498-L560) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+     }
+     const SV = new Set([UV.g.MouseMove, UV.g.MouseInteraction, UV.g.Scroll, UV.g.Input, UV.g.TouchMove, UV.g.Drag]),
+       PV = "bloxd-active",
+       HV = "player_death",
+       nV = "error",
+       xV = {
+         $exception: "error",
+         [nV]: "error",
+         death: "death",
+         [HV]: "death"
+       };
+ 
+     function sV(VV, GV, FV) {
+       return function(VV, GV) {
+         const FV = [];
+         for (const kV of VV) {
+ ... (47 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L146-L147` → after: `L562-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L562-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L562-L599) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, ck.n)(this.type)
+     }
+ 
+     function QV(VV) {
+       var GV;
+       return VV.type === UV.e.IncrementalSnapshot && (null === (GV = VV.data) || void 0 === GV ? void 0 : GV.source) === UV.g.Scroll
+     }
+ 
+     function VG(VV, GV, FV) {
+       const kV = [],
+         iV = {},
+         lV = (VV, GV) => {
+           const FV = iV[VV];
+           void 0 !== FV && (kV.push({
+             startMs: FV.sinceMs,
+             endMs: Math.min(GV, FV.sinceMs + 6e4)
+           }), delete iV[VV])
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L149-L150` → after: `L601-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L601-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L601-L621) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L149-L150)

```diff
-       DGk() {
-         return this.byteOffset / (0, ck.n)(this.type)
+       return KV(1 / 0), lV("mouse", 1 / 0), lV("touch", 1 / 0), kV.sort(((VV, GV) => VV.startMs - GV.startMs))
+     }
+ 
+     function GG(VV, GV) {
+       const FV = [];
+       for (const fV of VV)
+         if (fV.type === UV.e.Custom) {
+           var kV;
+           const VV = null === (kV = fV.data) || void 0 === kV ? void 0 : kV.tag,
+             iV = void 0 === VV ? void 0 : xV[VV];
+           void 0 !== iV && FV.push({
+             kind: iV,
+             atMs: GV.toEpoch(fV.timestamp)
+           })
+         } else if (fV.type === UV.e.Plugin) {
+         var iV, lV;
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L152-L153` → after: `L623-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L623-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L623-L657) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, ck.n)(this.type) : this._size
+       return FV
+     }
+     const FG = 3e6;
+     class kG {
+       constructor(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FG;
+         this.fetchUrls = VV, this.onUrls = GV, this.wallNowMs = FV, this.refreshableAfterMs = kV, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FV()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const VV = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L155-L156` → after: `L659-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L659-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L659-L672) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+     }
+     class iG {
+       constructor(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FG;
+         this.source = VV, this.description = GV, this.wallNowMs = FV, this.refreshableAfterMs = kV, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(VV) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const GV = this.wallNowMs();
+         for (const FV of VV) this.entries.set(FV.sequence, {
+           urls: FV,
+           fetchedAtWallMs: GV
+         })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L158-L159` → after: `L674-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L674-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L674-L709) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       get(VV) {
+         const GV = this.getFresh(VV);
+         return null !== GV ? GV : null === this.source || this.unavailable.has(VV) || this.failedFetches > 0 ? "failed" : "pending"
+       }
+       needs(VV) {
+         return null === this.getFresh(VV) && !this.unavailable.has(VV)
+       }
+       request(VV) {
+         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
+         const GV = VV.filter((VV => this.needs(VV)));
+         GV.length > 0 && this.fetch(this.source, GV.slice(0, this.source.maxSequences))
+       }
+       destroy() {
+         this.destroyed = !0
+       }
+       getFresh(VV) {
+ ... (20 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L161-L162` → after: `L711-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L711-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L711-L751) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L161-L162)

```diff
-       create(kk) {
-         this._buffer.create(kk), this._alignBuffer()
+     }
+     class lG {
+       constructor(VV, GV, FV, kV) {
+         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           fV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FG;
+         this.load = GV, this.onLoaded = FV, this.onFailed = kV, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = fG([]), this.hidden = [], this.destroyed = !1, this.chunks = [...VV].sort(((VV, GV) => VV.startMs - GV.startMs)).map((VV => ({
+           chunk: VV,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new iG(iV, "telemetry URLs", lV, fV), this.urls.reset(IG(VV))
+       }
+       get telemetry() {
+         return this.merged
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L164-L165` → after: `L753-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L753-L758) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L164-L165)

```diff
-       update(kk) {
-         this._buffer.update(kk), this._alignBuffer()
+       replaceUrls(VV) {
+         this.urls.reset(IG(VV));
+         for (const GV of this.chunks) {
+           const FV = VV.find((VV => VV.startMs === GV.chunk.startMs && VV.endMs === GV.chunk.endMs));
+           void 0 !== FV && (GV.chunk = FV, "failed" === GV.status && (GV.status = "idle"))
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L167-L169` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L760-L761) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L167-L169)

```diff
-       updateDirectly(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(kk, mk, void 0, Gk), this._alignBuffer()
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L171-L172` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L763-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L763-L767) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       getUrl(VV) {
+         var GV;
+         if (void 0 === VV.sequence) return null !== (GV = VV.url) && void 0 !== GV ? GV : null;
+         const FV = this.urls.get(VV.sequence);
+         return "string" === typeof FV ? null : FV.url
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L174-L176` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L769-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L769-L775) · [Before (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L174-L176)

```diff
-       forEach(kk, mk) {
-         (0, ck.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, kk, this.normalized, ((kk, Gk) => {
-           for (let Qk = 0; Qk < this._size; Qk++) mk(kk[Qk], Gk + Qk)
+       startLoad(VV, GV, FV) {
+         VV.status = "loading", VV.attempts++, this.loading++, FV(GV).then((GV => {
+           this.destroyed || (VV.status = "loaded", VV.telemetry = GV, this.merge(), this.onLoaded())
+         })).catch((GV => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${VV.chunk.startMs}-${VV.chunk.endMs}.`, GV), VV.status = VV.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+           this.loading--
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L179-L203` → after: `L778-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L778-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L778-L814) · [Before (L179-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L179-L203)

```diff
-       _alignBuffer() {}
-     }
- 
-     function dk(kk) {
-       switch (kk) {
-         case Jk.UVKind:
-         case Jk.UV2Kind:
-         case Jk.UV3Kind:
-         case Jk.UV4Kind:
-         case Jk.UV5Kind:
-         case Jk.UV6Kind:
-           return 2;
-         case Jk.NormalKind:
-         case Jk.PositionKind:
-           return 3;
-         case Jk.ColorKind:
- ... (9 more removed lines; see GitHub link above)
+       merge() {
+         const VV = function(VV) {
+           const GV = [];
+           let FV = !1;
+           for (const kV of VV) {
+             const VV = GV.at(-1);
+             if (null === kV.telemetry) {
+               FV = !1;
+               continue
+             }
+             const iV = KG(kV.telemetry, kV.chunk);
+             void 0 !== VV && FV && kV.chunk.startMs <= VV.endMs + 1e3 ? (VV.telemetry.push(iV), VV.endMs = kV.chunk.endMs) : (GV.push({
+               telemetry: [iV],
+               endMs: kV.chunk.endMs
+             }), FV = !0)
+           }
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L208` → after: `L819-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L819-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L819-L826) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L208)

```diff
-       return kk instanceof Int8Array ? Jk.BYTE : kk instanceof Uint8Array ? Jk.UNSIGNED_BYTE : kk instanceof Int16Array ? Jk.SHORT : kk instanceof Uint16Array ? Jk.UNSIGNED_SHORT : kk instanceof Int32Array ? Jk.INT : kk instanceof Uint32Array ? Jk.UNSIGNED_INT : Jk.FLOAT
+       return {
+         inputRecorded: VV.some((VV => VV.keys.length > 0)),
+         frames: VV.flatMap((VV => VV.frames)),
+         states: VV.flatMap((VV => VV.states)),
+         events: VV.flatMap((VV => VV.events)),
+         actions: VV.flatMap((VV => VV.actions)),
+         keys: VV.flatMap((VV => VV.keys))
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L224-L251` → after: `L829-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L829-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L829-L838) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L224-L251)

```diff
-     function ck(kk, mk, Gk, Qk) {
-       switch (mk) {
-         case 5120: {
-           let mk = kk.getInt8(Gk);
-           return Qk && (mk = Math.max(mk / 127, -1)), mk
-         }
-         case 5121: {
-           let mk = kk.getUint8(Gk);
-           return Qk && (mk /= 255), mk
-         }
-         case 5122: {
-           let mk = kk.getInt16(Gk, !0);
-           return Qk && (mk = Math.max(mk / 32767, -1)), mk
-         }
-         case 5123: {
-           let mk = kk.getUint16(Gk, !0);
- ... (12 more removed lines; see GitHub link above)
+     function KG(VV, GV) {
+       const {
+         actions: FV
+       } = VV;
+       return !VV.inputRecorded || FV.length > 0 && FV[0].atMs <= GV.startMs + 1 ? VV : {
+         ...VV,
+         actions: [{
+           atMs: GV.startMs,
+           bits: 0
+         }, ...FV]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L255-L282` → after: `L842-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L842-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L842-L849) · [Before (L255-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L255-L282)

```diff
-     function xk(kk, mk, Gk, Qk, ck) {
-       switch (mk) {
-         case 5120:
-           Qk && (ck = Math.round(127 * ck)), kk.setInt8(Gk, ck);
-           break;
-         case 5121:
-           Qk && (ck = Math.round(255 * ck)), kk.setUint8(Gk, ck);
-           break;
-         case 5122:
-           Qk && (ck = Math.round(32767 * ck)), kk.setInt16(Gk, ck, !0);
-           break;
-         case 5123:
-           Qk && (ck = Math.round(65535 * ck)), kk.setUint16(Gk, ck, !0);
-           break;
-         case 5131:
-           kk.setUint16(Gk, (0, hk.j)(ck), !0);
- ... (12 more removed lines; see GitHub link above)
+     function yG(VV, GV) {
+       const FV = VV.actions.at(-1);
+       return void 0 === FV || 0 === FV.bits ? VV : {
+         ...VV,
+         actions: [...VV.actions, {
+           atMs: GV,
+           bits: 0
+         }]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L287-L301` → after: `L854-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L854-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L854-L863) · [Before (L287-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L287-L301)

```diff
-       switch (kk) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${kk}'`)
-       }
+       return VV.flatMap((VV => {
+         let {
+           sequence: GV,
+           url: FV
+         } = VV;
+         return void 0 === GV || void 0 === FV ? [] : [{
+           sequence: GV,
+           url: FV
+         }]
+       }))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L304-L325` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L866-L867) · [Before (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L304-L325)

```diff
-     function Jk(kk, mk, Gk, Qk, hk, Jk, dk, Zk) {
-       const jk = new Array(Qk),
-         Mk = new Array(Qk);
-       if (kk instanceof Array) {
-         let hk = mk / 4;
-         const ck = Gk / 4;
-         for (let mk = 0; mk < Jk; mk += Qk) {
-           for (let mk = 0; mk < Qk; mk++) jk[mk] = Mk[mk] = kk[hk + mk];
-           Zk(Mk, mk);
-           for (let mk = 0; mk < Qk; mk++) jk[mk] !== Mk[mk] && (kk[hk + mk] = Mk[mk]);
-           hk += ck
-         }
-       } else {
-         const nk = ArrayBuffer.isView(kk) ? new DataView(kk.buffer, kk.byteOffset, kk.byteLength) : new DataView(kk),
-           ek = Hk(hk);
-         for (let kk = 0; kk < Jk; kk += Qk) {
- ... (6 more removed lines; see GitHub link above)
+     function dG(VV, GV) {
+       return VV < GV.startMs ? GV.startMs - VV : VV > GV.endMs ? 2 * (VV - GV.endMs) : 0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L327-L335` → after: `L869-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L869-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L869-L873) · [Before (L327-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L327-L335)

```diff
- 
-     function dk(kk, mk, Gk, hk, ck, xk, dk, Zk) {
-       const jk = mk * Hk(Gk),
-         Mk = dk * mk;
-       if (5126 !== Gk || ck !== jk) {
-         const Qk = new Float32Array(Mk);
-         return Jk(kk, hk, ck, mk, Gk, Mk, xk, ((kk, Gk) => {
-           for (let hk = 0; hk < mk; hk++) Qk[Gk + hk] = kk[hk]
-         })), Qk
+     class XG {
+       constructor(VV, GV, FV, kV) {
+         this.data = VV, this.domClock = GV, this.timeline = FV, this.options = kV, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new lG(VV.telemetryChunks, kV.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), kV.onTelemetryFailed, kV.telemetryUrls), this.rebuild()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L337-L346` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L875-L876) · [Before (L337-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L337-L346)

```diff
-       if (!(kk instanceof Array || kk instanceof Float32Array) || 0 !== hk || kk.length !== Mk) {
-         if (kk instanceof Array) {
-           const mk = hk / 4;
-           return kk.slice(mk, mk + Mk)
-         }
-         if (ArrayBuffer.isView(kk)) {
-           const mk = kk.byteOffset + hk;
-           return 0 !== (3 & mk) && (Qk.c.Warn("Float array must be aligned to 4-bytes border"), Zk = !0), Zk ? new Float32Array(kk.buffer.slice(mk, mk + Mk * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(kk.buffer, mk, Mk)
-         }
-         return new Float32Array(kk, hk, Mk)
+       get markers() {
+         return this.markerList
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L348-L387` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L878-L879) · [Before (L348-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L348-L387)

```diff
-       return Zk ? kk.slice() : kk
-     }
- 
-     function Zk(kk, mk, Gk, hk, ck, xk, dk) {
-       const Zk = Hk(Gk),
-         jk = function(kk) {
-           switch (kk) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
- ... (24 more removed lines; see GitHub link above)
+       get inactiveRanges() {
+         return this.inactiveRangeList
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L389-L400` → after: `L881-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L881-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L881-L960) · [Before (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L389-L400)

```diff
-       let nk, ek = hk;
-       ArrayBuffer.isView(kk) ? (nk = kk.buffer, ek += kk.byteOffset) : nk = kk;
-       if (ek + (xk - 1) * ck + mk * Zk > nk.byteLength) throw new Error("Last accessed byte is out of bounds.");
-       const Xk = mk * Zk;
-       if (ck < Xk) throw new Error("Byte stride cannot be smaller than the component's byte size.");
-       if (ck !== Xk) {
-         const kk = new jk(Mk),
-           Gk = new Uint8Array(nk, ek),
-           Qk = new Uint8Array(kk.buffer),
-           hk = mk * Zk;
-         for (let mk = 0, Hk = 0, Jk = 0; mk < xk; mk++, Hk += ck, Jk += hk) Qk.set(Gk.subarray(Hk, Hk + hk), Jk);
-         return kk
+       get videoGaps() {
+         return this.videoGapRanges
+       }
+       get frames() {
+         return this.telemetry.telemetry.frames
+       }
+       get input() {
+         return this.telemetry.telemetry
+       }
+       get telemetryChunksLoaded() {
+         return this.telemetry.loadedCount
+       }
+       update(VV, GV) {
+         this.telemetry.update(VV, this.timeline, GV)
+       }
+       replaceTelemetryUrls(VV) {
+ ... (64 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L427-L430` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L965) · [Before (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L427-L430)

```diff
-       const mk = kk.buffer;
-       if (mk instanceof ArrayBuffer) return kk;
-       const Gk = new ArrayBuffer(kk.byteLength);
-       return new Uint8Array(Gk).set(new Uint8Array(mk, kk.byteOffset, kk.byteLength)), Gk
+       return GV => VV >= GV.startMs && VV < GV.endMs
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L442` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L969-L978) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L442)

```diff
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Qk._Counter++
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (VV, GV, FV) => {
+             let {
+               replayer: kV
+             } = FV;
+             this.record(VV), GV && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(kV)
+             })))
+           }
+         }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L444-L31168` → after: `L980-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L980-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L980-L990) · [Before (L444-L31168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L444-L31168)

```diff
-     }
-     Qk._Counter = 0
-   },
-   43718: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Xk
-     });
-     var Qk = Gk(43536),
-       hk = Gk(43545),
-       ck = Gk(43642),
-       xk = Gk(43349),
-       Hk = Gk(43497),
-       Jk = Gk(43727),
-       dk = Gk(43376),
-       Zk = Gk(43401),
-       jk = Gk(43731),
- ... (30709 more removed lines; see GitHub link above)
+       settle(VV) {
+         const GV = VV.iframe.contentDocument;
+         if (null === GV || void 0 === GV || !GV.documentElement.classList.contains("rrweb-paused")) return;
+         const FV = VV.getMetaData().startTime + VV.getCurrentTime();
+         ! function(VV, GV, FV, kV) {
+           for (const iV of VV) {
+             const VV = iV.effect,
+               lV = FV.get(GV.getId(VV.target)),
+               fV = void 0 === lV ? 1 / 0 : kV - lV,
+               KV = Math.min(Math.max(fV, Number(iV.currentTime)), Number(VV.getComputedTiming().endTime));
+             Number.isFinite(KV) && (iV.currentTime = KV)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31170-L31179` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L992) · [Before (L31170-L31179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31170-L31179)

```diff
-         }
-       }
-       updateTransformMatrix(kk) {
-         const mk = this.activeCamera;
-         if (mk)
-           if (mk._renderingMultiview) {
-             const Gk = mk._rigCameras[0],
-               Qk = mk._rigCameras[1];
-             this.setTransformMatrix(Gk.getViewMatrix(), Gk.getProjectionMatrix(kk), Qk.getViewMatrix(), Qk.getProjectionMatrix(kk))
-           } else this.setTransformMatrix(mk.getViewMatrix(), mk.getProjectionMatrix(kk))
+         }(GV.getAnimations(), VV.getMirror(), this.addedAt, FV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31181-L31222` → after: `L994-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L994-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L994-L998) · [Before (L31181-L31222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31181-L31222)

```diff
-       _bindFrameBuffer(kk) {
-         let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (kk && kk._multiviewTexture ? kk._multiviewTexture._bindFrameBuffer() : kk && kk.outputRenderTarget ? kk.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(kk) {
-         if (kk && kk._multiviewTexture);
-         else if (kk && kk.outputRenderTarget && !kk._renderingMultiview) {
-           const mk = kk.outputRenderTarget;
-           mk.onClearObservable.hasObservers() ? mk.onClearObservable.notifyObservers(this._engine) : mk.skipInitialClear || kk.isRightCamera || (this.autoClear && this._engine.clear(mk.clearColor || this._clearColor, !mk._cleared, !0, !0), mk._cleared = !0)
-         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
-       }
-       _renderForCamera(kk, mk) {
-         let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (kk && kk._skipRendering) return;
-         const hk = this._engine;
-         if (this._activeCamera = kk, !this.activeCamera) throw new Error("Active camera not set");
- ... (26 more removed lines; see GitHub link above)
+       record(VV) {
+         if (VV.type === UV.e.FullSnapshot) this.addedAt.clear();
+         else if (VV.type === UV.e.IncrementalSnapshot && VV.data.source === UV.g.Mutation) {
+           for (const {
+               id: GV
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31224-L31230` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1000-L1002) · [Before (L31224-L31230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31224-L31230)

```diff
-             mk && kk && (mk.renderList.data = kk, mk.renderList.length = kk.length), Qk.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
-           }
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const mk = this.getBoundingBoxRenderer?.();
-             mk && !kk && (kk = mk.renderList.length > 0 ? mk.renderList.data.slice() : [], kk.length = mk.renderList.length);
-             for (let kk = 0, Gk = this._cameraDrawRenderTargetStage; kk < Gk.length; kk++) {
-               ck = Gk[kk].action(this.activeCamera) || ck
+             of VV.data.removes) this.addedAt.delete(GV);
+           for (const {
+               node: GV
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31232-L31248` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1004) · [Before (L31232-L31248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31232-L31248)

```diff
-             mk && kk && (mk.renderList.data = kk, mk.renderList.length = kk.length)
-           }
-           this._intermediateRendering = !1
-         }
-         ck && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || kk._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let Qk = 0, Hk = this._beforeCameraDrawStage; Qk < Hk.length; Qk++) {
-           Hk[Qk].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const xk = hk.snapshotRendering && 1 === hk.snapshotRenderingMode;
-         xk && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !xk), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let Qk = 0, Hk = this._afterCameraDrawStage; Qk < Hk.length; Qk++) {
-           Hk[Qk].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !kk._multiviewTexture) {
-           const mk = kk.outputRenderTarget ? kk.outputRenderTarget.renderTarget : void 0;
- ... (1 more removed lines; see GitHub link above)
+             of VV.data.adds) this.addedAt.set(GV.id, VV.timestamp)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31255-L31263` → after: `L1007-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1007-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1007-L1031) · [Before (L31255-L31263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31255-L31263)

```diff
-       _processSubCameras(kk) {
-         let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (0 === kk.cameraRigMode || kk._renderingMultiview) return kk._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(kk, void 0, mk), void this.onAfterRenderCameraObservable.notifyObservers(kk);
-         if (kk._useMultiviewToSingleView) this._renderMultiviewToSingleView(kk);
-         else {
-           this.onBeforeCameraRenderObservable.notifyObservers(kk);
-           for (let mk = 0; mk < kk._rigCameras.length; mk++) this._renderForCamera(kk._rigCameras[mk], kk)
-         }
-         this._activeCamera = kk, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(kk)
+     }
+     const jG = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
+       RG = new Set(["srcset", "imagesrcset"]),
+       eG = new Set(["to", "from", "by", "values"]),
+       gG = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
+       YG = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
+       wG = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
+       oG = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
+       OG = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
+       tG = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
+       qG = /^data:image\/(?!svg)/i,
+       AG = "about:invalid";
+ 
+     function TG(VV, GV) {
+       let {
+         hosts: FV
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31265-L31282` → after: `L1033-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1033-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1033-L1060) · [Before (L31265-L31282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31265-L31282)

```diff
-       _checkIntersections() {
-         for (let kk = 0; kk < this._meshesForIntersections.length; kk++) {
-           const mk = this._meshesForIntersections.data[kk];
-           if (mk.actionManager)
-             for (let kk = 0; mk.actionManager && kk < mk.actionManager.actions.length; kk++) {
-               const Gk = mk.actionManager.actions[kk];
-               if (12 === Gk.trigger || 13 === Gk.trigger) {
-                 const kk = Gk.getTriggerParameter(),
-                   Qk = kk.mesh ? kk.mesh : kk,
-                   hk = Qk.hQk(mk, kk.usePreciseIntersection),
-                   ck = mk._intersectionsInProgress.indexOf(Qk);
-                 hk && -1 === ck ? 12 === Gk.trigger ? (Gk._executeCurrent(ek.CreateNew(mk, void 0, Qk)), mk._intersectionsInProgress.push(Qk)) : 13 === Gk.trigger && mk._intersectionsInProgress.push(Qk) : !hk && ck > -1 && (13 === Gk.trigger && Gk._executeCurrent(ek.CreateNew(mk, … [truncated]
-                   const mk = kk.mesh ? kk.mesh : kk;
-                   return Qk === mk
-                 })) && 13 !== Gk.trigger || mk._intersectionsInProgress.splice(ck, 1))
-               }
- ... (2 more removed lines; see GitHub link above)
+       return "data:" === lV.protocol ? kV ? "text/css" !== iV.slice(5).split(/[,;]/)[0].trim().toLowerCase() : qG.test(iV) : "blob:" === lV.protocol || ("http:" === lV.protocol || "https:" === lV.protocol) && FV.some((VV => lV.hostname === VV || lV.hostname.endsWith(`.${VV}`)))
+     }
+ 
+     function cG(VV, GV) {
+       return VV.replace(YG, (function(VV) {
+         for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
+         if (TG(kV.slice(0, 7).find((VV => "string" === typeof VV)), GV, !0)) return VV;
+         const lV = VV.slice(0, 4).toLowerCase();
+         return "url(" === lV ? `url("${AG}")` : "@imp" === lV ? `@import "${AG}"` : `"${AG}"`
+       }))
+     }
+ 
+     function pG(VV) {
+       return OG.test(VV.replace(YG, '""'))
+     }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31284-L31298` → after: `L1062-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1062-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1062-L1091) · [Before (L31284-L31298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31284-L31298)

```diff
-       _advancePhysicsEngineStep(kk) {}
-       _animate(kk) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let kk = Math.max(HG.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HG.MaxDeltaTime)) + this._timeAccumulator;
-           const mk = this._engine.getTimeStep(),
-             Gk = 1e3 / mk / 1e3;
-           let Qk = 0;
-           const hk = this._engine.getLockstepMaxSteps();
-           let ck = Math.floor(kk / mk);
-           for (ck = Math.min(ck, hk); kk > 0 && Qk < ck;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = mk * Gk, this._animate(mk), this.onAfterAnimationsObservable.notifyObservers(this), this.nQk && this._advancePhysicsEngineStep(mk), this.onAfterStep … [truncated]
-           this._timeAccumulator = kk < 0 ? 0 : kk
-         } else {
-           const kk = this.useConstantAnimationDeltaTime ? 16 : Math.max(HG.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HG.MaxDeltaTime));
-           this._animationRatio = .06 * kk, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.nQk && this._advancePhysicsEngineStep(kk)
+       return GV
+     }
+ 
+     function BG(VV, GV) {
+       const FV = cG(VV, GV);
+       if (pG(FV) || "open" === aG(FV)) return "";
+       if (!FV.includes("\\")) return FV;
+       const kV = function(VV) {
+         return VV.replace(oG, ((VV, GV, FV) => void 0 !== GV ? String.fromCodePoint(Math.min(parseInt(GV, 16), 1114111)) : null !== FV && void 0 !== FV ? FV : ""))
+       }(FV);
+       return cG(kV, GV) !== kV || pG(kV) ? "" : FV
+     }
+ 
+     function mG(VV, GV) {
+       const FV = wG.test(VV) ? BG(VV, GV) : VV;
+       return FV.split("/* rr_split */").every((VV => "between" === aG(VV))) ? FV : ""
+ ... (14 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31301-L31308` → after: `L1095-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1095-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1095-L1106) · [Before (L31301-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31301-L31308)

```diff
-       _clear() {
-         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
-       }
-       _checkCameraRenderTarget(kk) {
-         if (kk?.outputRenderTarget && !kk?.isRigCamera && (kk.outputRenderTarget._cleared = !1), kk?.rigCameras?.length)
-           for (let mk = 0; mk < kk.rigCameras.length; ++mk) {
-             const Gk = kk.rigCameras[mk].outputRenderTarget;
-             Gk && (Gk._cleared = !1)
+       if (Array.isArray(GV)) return GV.map((VV => DG("", VV, FV)));
+       if (null !== GV && "object" === typeof GV) {
+         const kV = "style" === VV.toLowerCase(),
+           iV = {};
+         for (const [VV, fV] of Object.entries(GV)) iV[VV] = DG(kV ? "" : VV, fV, FV);
+         const {
+           id: lV
+         } = iV;
+         if ("number" === typeof lV && FV.styleTextIds.has(lV))
+           for (const VV of ["textContent", "value"]) {
+             const GV = iV[VV];
+             "string" === typeof GV && (iV[VV] = mG(GV, FV))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31311-L31327` → after: `L1110-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1110-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1110-L1124) · [Before (L31311-L31327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31311-L31327)

```diff
-       resetDrawCache(kk) {
-         if (this.meshes)
-           for (const mk of this.meshes) mk.resetDrawCache(kk)
-       }
-       _renderWithFrameGraph() {
-         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           mk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, kk)
-           for (const Gk of this.cameras)
-             if (Gk.update(), 0 !== Gk.cameraRigMode)
-               for (let kk = 0; kk < Gk._rigCameras.length; kk++) Gk._rigCameras[kk].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(mk)
-         } finally {
-           this._renderingMeshEvaluationDepth--
- ... (1 more removed lines; see GitHub link above)
+       return GV
+     }
+ 
+     function CG(VV, GV) {
+       const FV = (VV, kV) => {
+         if (null === VV || "object" !== typeof VV) return;
+         const iV = VV;
+         if (GV(iV, kV), Array.isArray(iV.childNodes))
+           for (const GV of iV.childNodes) FV(GV, iV.id)
+       };
+       for (const kV of VV) {
+         const VV = kV.data;
+         if (kV.type === UV.e.FullSnapshot) FV(null === VV || void 0 === VV ? void 0 : VV.node, null);
+         else if (kV.type === UV.e.IncrementalSnapshot && Array.isArray(null === VV || void 0 === VV ? void 0 : VV.adds))
+           for (const GV of VV.adds) FV(null === GV || void 0 === GV ? void 0 : GV.node, null === GV || void 0 === GV ? void 0 : GV.parentId)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31329-L31339` → after: `L1126-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1126-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1126-L1144) · [Before (L31329-L31339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31329-L31339)

```diff
-       _renderWithFrameGraphAfterBeforeRender(kk) {
-         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
-         const mk = this._frameGraph?.findMainCamera() ?? null;
-         if (this.renderTargetsEnabled) {
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Qk.f.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
-           for (let kk = 0; kk < this._renderTargets.length; kk++) {
-             const Gk = this._renderTargets.data[kk],
-               Qk = Gk.activeCamera || mk;
-             this._renderRenderTarget(Gk, Qk, !0, this.dumpNextRenderTargets)
-           }
-           Qk.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+     }
+ 
+     function UG(VV) {
+       const GV = new Set,
+         FV = [];
+       CG(VV, ((VV, kV) => {
+         let {
+           id: iV,
+           tagName: lV
+         } = VV;
+         "number" === typeof iV && ("string" === typeof lV && "style" === lV.toLowerCase() && GV.add(iV), FV.push({
+           id: iV,
+           parentId: kV
+         }))
+       }));
+       const kV = new Set;
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31341-L31343` → after: `L1146-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1146-L1160) · [Before (L31341-L31343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31341-L31343)

```diff
-         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
-         for (let Gk = 0, Qk = this._beforeClearStage; Gk < Qk.length; Gk++) {
-           Qk[Gk].action()
+         of FV) "number" === typeof lV && GV.has(lV) && kV.add(iV);
+       return kV
+     }
+     const JG = {
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31345-L31371` → after: `L1162-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1162-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1162-L1197) · [Before (L31345-L31371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31345-L31371)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const mk = this.getActiveMeshCandidates(),
-             Gk = mk.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let kk = 0; kk < Gk; kk++) {
-                 const Gk = mk.data[kk];
-                 Gk._internalAbstractMeshDataInfo._wasActiveLastFrame && Gk.computeWorldMatrix()
-               }
-             if (this.particlesEnabled) {
-               const kk = this._activeParticleSystems.length;
-               for (let mk = 0; mk < kk; mk++) this._activeParticleSystems.data[mk].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
- ... (11 more removed lines; see GitHub link above)
+       },
+       EG = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
+       },
+       uG = "(min-width: 0px)",
+       rG = "(not (min-width: 0px))",
+       ZG = /@media\b[^{;]*/gi,
+       WG = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       vG = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       SG = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function PG(VV) {
+       const GV = VV.attributes,
+ ... (20 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31376-L31383` → after: `L1200-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1200-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1200-L1218) · [Before (L31376-L31383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31376-L31383)

```diff
-       _renderRenderTarget(kk, mk) {
-         let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, kk._shouldRender()) {
-           if (this._renderId++, this.activeCamera = mk, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), kk.render(Gk, Qk)
-         }
-         this._intermediateRendering = !1
+       return FV
+     }
+ 
+     function nG(VV, GV, FV) {
+       var kV;
+       if ("string" === typeof VV) {
+         if (!GV) return VV;
+         const kV = function(VV) {
+           return VV.replace(vG, "$1-webkit-mask-clip: $3; $2")
+         }(VV);
+         return null === FV.pointer ? kV : function(VV, GV) {
+           return VV.replace(ZG, (VV => VV.replace(WG, ((VV, FV, kV) => {
+             const iV = FV.toLowerCase(),
+               lV = JG[GV][iV];
+             if (void 0 === kV) return "none" === lV ? rG : uG;
+             const fV = kV.toLowerCase();
+ ... (3 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31385-L31394` → after: `L1220-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1220-L1226) · [Before (L31385-L31394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31385-L31394)

```diff
-       render() {
-         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.gGk) return;
-         const Gk = this._renderingMeshEvaluationDepth;
-         try {
-           this._renderFrame(kk, mk)
-         } finally {
-           this._renderingMeshEvaluationDepth = Gk
-         }
+       if (Array.isArray(VV)) {
+         let GV = !1;
+         const kV = VV.map((VV => {
+           const kV = nG(VV, !1, FV);
+           return GV ||= kV !== VV, kV
+         }));
+         return GV ? kV : VV
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31396-L31420` → after: `L1228-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1228-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1228-L1237) · [Before (L31396-L31420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31396-L31420)

```diff
-       _renderFrame(kk, mk) {
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Uk.e.xGk = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCame … [truncated]
-           for (const Gk of this.activeCameras) this._checkCameraRenderTarget(Gk);
-         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
-         for (let Gk = 0, Qk = this._beforeCameraUpdateStage; Gk < Qk.length; Gk++) {
-           Qk[Gk].action()
-         }
-         if (kk)
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let Gk = 0; Gk < this.activeCameras.length; Gk++) {
-               const kk = this.activeCameras[Gk];
-               if (kk.update(), 0 !== kk.cameraRigMode)
-                 for (let mk = 0; mk < kk._rigCameras.length; mk++) kk._rigCameras[mk].update()
-             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
-               for (let Gk = 0; Gk < this.activeCamera._rigCameras.length; Gk++) this.activeCamera._rigCameras[Gk].update();
-         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(kk, mk);
- ... (9 more removed lines; see GitHub link above)
+       if (null === VV || "object" !== typeof VV) return VV;
+       const iV = function(VV, GV) {
+           const FV = VV.attributes,
+             kV = PG(VV),
+             iV = null !== kV && void 0 === (null === FV || void 0 === FV ? void 0 : FV._cssText) ? GV.sheets.get(kV) : void 0;
+           return void 0 === iV ? VV : {
+             ...VV,
+             attributes: {
+               ...FV,
+               _cssText: iV
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31424-L31450` → after: `L1240-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1240-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1240-L1250) · [Before (L31424-L31450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31424-L31450)

```diff
-           this._engine.currentRenderPassId = kk?.renderPassId ?? 0, this.activeCamera = kk, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let mk = 0, Gk = this._beforeClearStage; mk < Gk.length; mk++) {
-             Gk[mk].action()
-           }
-           this._clearFrameBuffer(this.activeCamera);
-           for (let mk = 0, Gk = this._gatherRenderTargetsStage; mk < Gk.length; mk++) {
-             Gk[mk].action(this._renderTargets)
-           }
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let mk = 0; mk < this.activeCameras.length; mk++) this._processSubCameras(this.activeCameras[mk], mk > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
-           }
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
- ... (11 more removed lines; see GitHub link above)
+         }(VV, FV),
+         {
+           id: lV
+         } = iV,
+         fV = "number" === typeof lV && FV.styleTextIds.has(lV);
+       let KV = null;
+       for (const [yV, IV] of Object.entries(iV)) {
+         const VV = nG(IV, SG.has(yV) || fV && ("textContent" === yV || "value" === yV), FV);
+         VV !== IV && (KV ??= {
+           ...iV
+         }, KV[yV] = VV)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31452-L31453` → after: `L1252-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1252-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1252-L1284) · [Before (L31452-L31453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31452-L31453)

```diff
-       freezeMaterials() {
-         for (let kk = 0; kk < this.materials.length; kk++) this.materials[kk].freeze()
+       return null !== (kV = KV) && void 0 !== kV ? kV : iV
+     }
+     const xG = "brv-styles",
+       sG = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       NG = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class zG {
+       static create(VV, GV, FV, kV, iV, lV, fV, KV) {
+         if (!GV.some((VV => VV.type === UV.e.FullSnapshot))) return null;
+         const yV = function(VV, GV) {
+           const FV = {
+             sheets: HG(VV),
+             styleTextIds: UG(VV),
+             pointer: GV
+           };
+           return VV.map((VV => {
+             if (VV.type !== UV.e.FullSnapshot && VV.type !== UV.e.IncrementalSnapshot) return VV;
+ ... (17 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31455-L31456` → after: `L1286-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1286-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1286-L1309) · [Before (L31455-L31456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31455-L31456)

```diff
-       unfreezeMaterials() {
-         for (let kk = 0; kk < this.materials.length; kk++) this.materials[kk].unfreeze()
+       constructor(VV, GV, FV, kV, iV, lV) {
+         var fV, KV, yV, IV;
+         this.domClock = FV, this.canvasSelectors = kV, this.videoLayer = iV, this.replayer = void 0, this.pausedAnimations = new LG, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (fV = n … [truncated]
+           root: VV,
+           speed: 1,
+           skipInactive: !1,
+           mouseTail: !1,
+           showWarning: !1,
+           triggerFocus: !1,
+           pauseAnimation: !0,
+           plugins: [this.pausedAnimations.plugin],
+           insertStyleRules: sG
+         }), this.replayer.on("resize", (VV => {
+           const {
+             width: GV,
+             height: FV
+ ... (8 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31458-L31493` → after: `L1311-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1311-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1311-L1313) · [Before (L31458-L31493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31458-L31493)

```diff
-       dispose() {
-         if (this.gGk) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const kk of this._activeAnimatables) kk.onAnimationEndObservable.clear(), kk.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const kk = this._activeRequests.slice();
-         for (const ck of kk) ck.abort();
-         this._activeRequests.length = 0;
-         try {
-           this.ZGk.notifyObservers(this)
-         } catch (hk) {
-           GG.c.Error("An error occurred while calling onDisposeObservable!", hk)
-         }
-         this.detachControl();
- ... (20 more removed lines; see GitHub link above)
+       sync(VV, GV) {
+         const FV = this.domOffsetAt(VV);
+         GV ? this.replayer.play(FV) : this.replayer.pause(FV), this.lastDomCheckMs = performance.now()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31495-L31499` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1315-L1316) · [Before (L31495-L31499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31495-L31499)

```diff
-       _disposeList(kk, mk) {
-         const Gk = kk.slice(0);
-         mk = mk ?? (kk => kk.dispose());
-         for (const Qk of Gk) mk(Qk);
-         kk.length = 0
+       update(VV, GV, FV) {
+         FV - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = FV, this.placeVideoOverCanvas()), GV && FV - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = FV, this.checkDrift(VV))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31501-L31502` → after: `L1318-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1318-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1318-L1321) · [Before (L31501-L31502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31501-L31502)

```diff
-       get gGk() {
-         return this._isDisposed
+       setSpeed(VV) {
+         this.replayer.setConfig({
+           speed: VV
+         })
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31504-L31508` → after: `L1323-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1323-L1324) · [Before (L31504-L31508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31504-L31508)

```diff
-       clearCachedVertexData() {
-         for (let kk = 0; kk < this.meshes.length; kk++) {
-           const mk = this.meshes[kk].geometry;
-           mk && mk.clearCachedData()
-         }
+       invalidateCanvasRect() {
+         this.lastCanvasRectMs = -1 / 0
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31510-L31513` → after: `L1326-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1326-L1327) · [Before (L31510-L31513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31510-L31513)

```diff
-       cleanCachedTextureBuffer() {
-         for (const kk of this.textures) {
-           kk._buffer && (kk._buffer = null)
-         }
+       destroy() {
+         this.replayer.destroy()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31515-L31533` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1329-L1330) · [Before (L31515-L31533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31515-L31533)

```diff
-       getWorldExtends(kk) {
-         const mk = new Zk.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           Gk = new Zk.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         kk = kk || (() => !0);
-         const Qk = this.meshes.filter(kk);
-         for (const hk of Qk) {
-           if (hk.computeWorldMatrix(!0), !hk.nGk || 0 === hk.nGk.length || hk.infiniteDistance) continue;
-           const kk = hk.getBoundingInfo(),
-             Qk = kk.boundingBox.minimumWorld,
-             ck = kk.boundingBox.maximumWorld;
-           Zk.m.CheckExtends(Qk, mk, Gk), Zk.m.CheckExtends(ck, mk, Gk)
-         }
-         return mk.x === Number.MAX_VALUE ? {
-           min: Zk.m.Zero(),
-           max: Zk.m.Zero()
-         } : {
- ... (3 more removed lines; see GitHub link above)
+       domOffsetAt(VV) {
+         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(VV)) - this.firstDomMs)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31535-L31536` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1332-L1334) · [Before (L31535-L31536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31535-L31536)

```diff
-       createPickingRay(kk, mk, Gk, Qk) {
-         throw (0, Ck.k)("Ray")
+       checkDrift(VV) {
+         const GV = this.domOffsetAt(VV);
+         GV >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - GV) > 400 && this.replayer.play(GV)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31538-L31539` → after: `L1336-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1336-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1336-L1346) · [Before (L31538-L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31538-L31539)

```diff
-       createPickingRayToRef(kk, mk, Gk, Qk, hk) {
-         throw (0, Ck.k)("Ray")
+       placeVideoOverCanvas() {
+         const VV = this.replayer.iframe.contentDocument,
+           GV = null === VV ? null : function(VV, GV) {
+             for (const FV of GV) {
+               const GV = VV.querySelector(FV);
+               if (null !== GV) return GV
+             }
+             return null
+           }(VV, this.canvasSelectors),
+           FV = this.videoLayer.element;
+         null !== GV ? (FV.previousSibling !== GV && GV.after(FV), FV.style.display = "", FV.style.left = `${GV.offsetLeft}px`, FV.style.top = `${GV.offsetTop}px`, FV.style.width = `${GV.offsetWidth}px`, FV.style.height = `${GV.offsetHeight}px`) : FV.style.display = "none"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31541-L31542` → after: `L1348-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1348-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1348-L1357) · [Before (L31541-L31542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31541-L31542)

```diff
-       createPickingRayInCameraSpace(kk, mk, Gk) {
-         throw (0, Ck.k)("Ray")
+     }
+     const bG = {
+       width: 1280,
+       height: 720
+     };
+     class hG {
+       constructor(VV, GV) {
+         this.root = VV, this.onViewportChanged = GV, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", VV.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(VV)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31544-L31545` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1359-L1361) · [Before (L31544-L31545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31544-L31545)

```diff
-       createPickingRayInCameraSpaceToRef(kk, mk, Gk, Qk) {
-         throw (0, Ck.k)("Ray")
+       setViewport(VV) {
+         var GV;
+         null === VV || VV.width <= 0 || VV.height <= 0 || VV.width === (null === (GV = this.viewport) || void 0 === GV ? void 0 : GV.width) && VV.height === this.viewport.height || (this.viewport = VV, this.element.style.width = `${VV.width}px`, this.element.style.height = `${VV. … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31547-L31549` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1363-L1364) · [Before (L31547-L31549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31547-L31549)

```diff
-       Ue(kk, mk, Gk, Qk, hk, ck) {
-         const xk = (0, Ck.k)("Ray", !0);
-         return xk && GG.c.Warn(xk), new nk.d
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31551-L31553` → after: `L1366-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1366-L1373) · [Before (L31551-L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31551-L31553)

```diff
-       pickWithBoundingInfo(kk, mk, Gk, Qk, hk) {
-         const ck = (0, Ck.k)("Ray", !0);
-         return ck && GG.c.Warn(ck), new nk.d
+       fit() {
+         var VV;
+         const GV = null !== (VV = this.viewport) && void 0 !== VV ? VV : bG,
+           FV = this.root.getBoundingClientRect(),
+           kV = Math.min(FV.width / GV.width, FV.height / GV.height),
+           iV = (FV.width - GV.width * kV) / 2,
+           lV = (FV.height - GV.height * kV) / 2;
+         this.element.style.transform = `translate(${iV}px, ${lV}px) scale(${kV})`
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31555-L31556` → after: `L1375-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1375-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1375-L1380) · [Before (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31555-L31556)

```diff
-       pickWithRay(kk, mk, Gk, Qk) {
-         throw (0, Ck.k)("Ray")
+     }
+     class QG {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FG;
+         this.urls = void 0, this.urls = new iG(VV, "video URLs", GV, FV)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31558-L31559` → after: `L1382-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1382-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1382-L1394) · [Before (L31558-L31559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31558-L31559)

```diff
-       multiPick(kk, mk, Gk, Qk, hk) {
-         throw (0, Ck.k)("Ray")
+       reset(VV) {
+         this.urls.reset(VV.flatMap((VV => {
+           var GV;
+           return null !== (GV = function(VV) {
+             return "url" in VV ? null === VV.url ? null : {
+               sequence: VV.sequence,
+               url: VV.url
+             } : void 0 === VV.partUrls ? null : {
+               sequence: VV.sequence,
+               partUrls: VV.partUrls
+             }
+           }(VV)) && void 0 !== GV ? GV : []
+         })))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31561-L31562` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1396-L1397) · [Before (L31561-L31562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31561-L31562)

```diff
-       multiPickWithRay(kk, mk, Gk) {
-         throw (0, Ck.k)("Ray")
+       get(VV) {
+         return this.urls.get(VV)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31564-L31565` → after: `L1399-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1399-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1399-L1402) · [Before (L31564-L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31564-L31565)

```diff
-       setPointerOverMesh(kk, mk, Gk) {
-         this._inputManager.setPointerOverMesh(kk, mk, Gk)
+       update(VV, GV, FV) {
+         this.urls.request(function(VV, GV, FV, kV) {
+           return VV.filter((VV => VV.endMs > GV && VV.startMs < GV + FV && kV(VV.sequence))).map((VV => VV.sequence))
+         }(VV, GV, 12e4 * Math.max(1, FV), (VV => this.urls.needs(VV))))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31567-L31568` → after: `L1404-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1404-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1404-L1405) · [Before (L31567-L31568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31567-L31568)

```diff
-       getPointerOverMesh() {
-         return this._inputManager.getPointerOverMesh()
+       destroy() {
+         this.urls.destroy()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31570-L31577` → after: `L1407-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1407-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1407-L1489) · [Before (L31570-L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31570-L31577)

```diff
-       _rebuildGeometries() {
-         for (const kk of this.geometries) kk._rebuild();
-         for (const kk of this.meshes) kk._rebuild();
-         this.postProcessManager && this.postProcessManager._rebuild();
-         for (const kk of this._components) kk.rebuild();
-         for (const kk of this.XGk) kk.rebuild();
-         if (this.spriteManagers)
-           for (const kk of this.spriteManagers) kk.rebuild()
+     }
+     async function VF(VV, GV, FV) {
+       const kV = [];
+       let iV = VV.length,
+         lV = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, VV.length)
+       }, (() => (async () => {
+         for (; lV < iV;) {
+           const KV = lV++;
+           try {
+             kV[KV] = await GV(VV[KV], FV)
+           } catch (fV) {
+             if (FV.aborted) throw fV;
+             console.warn(`Replay video part ${KV} failed to load; playing the parts before it.`, fV), iV = Math.min(iV, KV)
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31579-L31581` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1491-L1492) · [Before (L31579-L31581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31579-L31581)

```diff
-       _rebuildTextures() {
-         for (const kk of this.textures) kk._rebuild(!0);
-         this.markAllMaterialsAsDirty(1)
+       remember(VV, GV) {
+         this.blobs.delete(VV), this.blobs.set(VV, GV), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31583-L31588` → after: `L1494-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1494-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1494-L1522) · [Before (L31583-L31588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31583-L31588)

```diff
-       _getByTags(kk, mk, Gk) {
-         if (void 0 === mk) return kk;
-         const Qk = [];
-         for (const hk in kk) {
-           const ck = kk[hk];
-           dk.e && dk.e.MatchesQuery(ck, mk) && (!Gk || Gk(ck)) && Qk.push(ck)
+     }
+ 
+     function iF(VV, GV) {
+       return `${VV}/${GV}`
+     }
+ 
+     function lF(VV) {
+       const GV = function(VV) {
+         return VV.map(((GV, FV) => {
+           const kV = VV[FV + 1];
+           return void 0 === kV ? GV.endMs : Math.min(GV.endMs, kV.startMs)
+         }))
+       }(VV);
+       return VV.map(((VV, FV) => ({
+         ...VV,
+         endMs: GV[FV]
+ ... (13 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31592-L31593` → after: `L1525-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1525-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1525-L1560) · [Before (L31592-L31593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31592-L31593)

```diff
-       getMeshesByTags(kk, mk) {
-         return this._getByTags(this.meshes, kk, mk)
+       return null
+     }
+ 
+     function KF(VV, GV) {
+       return (GV - VV.startMs) / 1e3
+     }
+ 
+     function yF(VV) {
+       return Math.max(.4, .1 * VV)
+     }
+ 
+     function IF(VV) {
+       return Math.max(.0625, Math.min(16, VV))
+     }
+     class dF {
+       constructor(VV, GV, FV, kV, iV, lV, fV) {
+ ... (20 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31595-L31596` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1562-L1564) · [Before (L31595-L31596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31595-L31596)

```diff
-       getCamerasByTags(kk, mk) {
-         return this._getByTags(this.cameras, kk, mk)
+       failedAt(VV) {
+         const GV = fF(this.segments, VV);
+         return null !== GV && this.failed.has(GV.sequence)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31598-L31599` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1566-L1568) · [Before (L31598-L31599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31598-L31599)

```diff
-       getLightsByTags(kk, mk) {
-         return this._getByTags(this.lights, kk, mk)
+       replaceSegments(VV, GV) {
+         for (const FV of this.slots.values()) this.release(FV);
+         this.slots.clear(), this.failed.clear(), this.segments = lF(VV), this.segmentUrls.reset(this.segments), this.still = GV
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31601-L31602` → after: `L1570-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1570-L1590) · [Before (L31601-L31602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31601-L31602)

```diff
-       getMaterialByTags(kk, mk) {
-         return this._getByTags(this.materials, kk, mk).concat(this._getByTags(this.multiMaterials, kk, mk))
+       update(VV) {
+         var GV, FV;
+         this.segmentUrls.update(this.segments, VV, this.clock.speed);
+         const kV = fF(this.segments, VV),
+           iV = function(VV, GV) {
+             const FV = VV.find((VV => VV.startMs > GV));
+             return void 0 === FV ? null : FV.startMs - GV <= ("parts" in FV ? 15e3 : 8e3) ? FV : null
+           }(this.segments, VV);
+         this.evictExcept([kV, iV, null !== (GV = null === (FV = this.shown) || void 0 === FV ? void 0 : FV.segment) && void 0 !== GV ? GV : null]), null !== iV && this.getSlot(iV), this.showStill(null === kV ? function(VV, GV, FV) {
+           if (null === GV) return null;
+           const kV = VV.at(-1);
+           return void 0 === kV ? FV >= GV.atMs - 1e4 ? GV : null : FV >= kV.endMs && Math.abs(GV.atMs - kV.endMs) <= 1e4 ? GV : null
+         }(this.segments, this.still, VV) : null);
+         const lV = null === kV ? null : this.getSlot(kV);
+         if (null !== lV) {
+           this.sync(lV, KF(lV.segment, VV)), lV.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !lV.video.seeking && this.show(lV);
+ ... (5 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31604-L31605` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1592-L1606) · [Before (L31604-L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31604-L31605)

```diff
-       getTransformNodesByTags(kk, mk) {
-         return this._getByTags(this.transformNodes, kk, mk)
+       getSyncStats() {
+         const {
+           frames: VV,
+           sumAbsDriftMs: GV,
+           maxAbsDriftMs: FV,
+           withinOneFrame: kV,
+           seeks: iV
+         } = this.stats;
+         return {
+           frames: VV,
+           meanAbsDriftMs: 0 === VV ? 0 : GV / VV,
+           maxAbsDriftMs: FV,
+           withinOneFrame: 0 === VV ? 1 : kV / VV,
+           seeks: iV
+         }
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31607-L31611` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1608-L1615) · [Before (L31607-L31611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31607-L31611)

```diff
-       setRenderingOrder(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._renderingManager.setRenderingOrder(kk, mk, Gk, Qk)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31613-L31616` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1617-L1618) · [Before (L31613-L31616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31613-L31616)

```diff
-       setRenderingAutoClearDepthStencil(kk, mk) {
-         let Gk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._renderingManager.setRenderingAutoClearDepthStencil(kk, mk, Gk, Qk)
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31618-L31619` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1620-L1622) · [Before (L31618-L31619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31618-L31619)

```diff
-       getAutoClearDepthStencilSetup(kk) {
-         return this._renderingManager.getAutoClearDepthStencilSetup(kk)
+       destroy() {
+         for (const VV of this.slots.values()) this.release(VV);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31621-L31622` → after: `L1624-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1624-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1624-L1708) · [Before (L31621-L31622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31621-L31622)

```diff
-       _forceBlockMaterialDirtyMechanism(kk) {
-         this._blockMaterialDirtyMechanism = kk
+       sync(VV, GV) {
+         const {
+           video: FV
+         } = VV;
+         if (FV.seeking) return;
+         const {
+           playing: kV,
+           speed: iV
+         } = this.clock, lV = kV && iV < 16, fV = function(VV) {
+           let {
+             targetS: GV,
+             currentS: FV,
+             playing: kV,
+             speed: iV,
+             frameDurationS: lV
+           } = VV;
+ ... (69 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31624-L31625` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1710-L1711) · [Before (L31624-L31625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31624-L31625)

```diff
-       get blockMaterialDirtyMechanism() {
-         return this._blockMaterialDirtyMechanism
+       playBlob(VV, GV) {
+         VV.objectUrl = URL.createObjectURL(GV), VV.video.src = VV.objectUrl
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31627-L31628` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1713-L1714) · [Before (L31627-L31628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31627-L31628)

```diff
-       set blockMaterialDirtyMechanism(kk) {
-         this._blockMaterialDirtyMechanism !== kk && (this._blockMaterialDirtyMechanism = kk, kk || this.markAllMaterialsAsDirty(127))
+       markFailed(VV) {
+         this.failed.add(VV.sequence), this.onLoadFailed()
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31630-L31632` → after: `L1716-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1716-L1720) · [Before (L31630-L31632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31630-L31632)

```diff
-       markAllMaterialsAsDirty(kk, mk) {
-         if (!this._blockMaterialDirtyMechanism)
-           for (const Gk of this.materials) mk && !mk(Gk) || Gk.IGk(kk)
+       showStill(VV) {
+         const GV = null !== VV && VV.url !== this.failedStillUrl ? VV : null;
+         null !== GV && this.stillImage.getAttribute("src") !== GV.url && (this.stillImage.src = GV.url);
+         const FV = null !== GV && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         FV !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FV), this.stillShown = FV)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31634-L31638` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1722-L1724) · [Before (L31634-L31638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31634-L31638)

```diff
-       _loadFile(kk, mk, Gk, Qk, hk, ck, xk) {
-         const Hk = (0, Fk.k)(kk, mk, Gk, Qk ? this.offlineProvider : void 0, hk, ck, xk);
-         return this._activeRequests.push(Hk), Hk.onCompleteObservable.add((kk => {
-           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
-         })), Hk
+       show(VV) {
+         var GV;
+         this.shown !== VV && (null === (GV = this.shown) || void 0 === GV || GV.video.classList.remove("brv-video-shown"), null === VV || void 0 === VV || VV.video.classList.add("brv-video-shown"), this.shown = VV)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31640-L31647` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1726-L1727) · [Before (L31640-L31647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31640-L31647)

```diff
-       async _loadFileAsync(kk, mk, Gk, Qk, hk) {
-         return await new Promise(((ck, xk) => {
-           this._loadFile(kk, (kk => {
-             ck(kk)
-           }), mk, Gk, Qk, ((kk, mk) => {
-             xk(mk)
-           }), hk)
-         }))
+       evictExcept(VV) {
+         for (const [GV, FV] of this.slots) VV.includes(FV.segment) || (this.release(FV), this.slots.delete(GV))
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31649-L31663` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1729-L1730) · [Before (L31649-L31663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31649-L31663)

```diff
-       async _loadDelayedFileAsync(kk, mk, Gk) {
-         this._delayedFileRequests || (this._delayedFileRequests = new Map);
-         const Qk = `${kk}|${mk?"binary":"string"}`;
-         let hk = this._delayedFileRequests.get(Qk);
-         if (!hk) {
-           hk = mk ? this._loadFileAsync(kk, void 0, Gk, !0) : this._loadFileAsync(kk, void 0, Gk, !1);
-           const ck = hk;
-           (async () => {
-             try {
-               await ck
-             } catch {}
-             this._delayedFileRequests?.delete(Qk)
-           })(), this._delayedFileRequests.set(Qk, hk)
-         }
-         return await hk
+       release(VV) {
+         this.shown === VV && (this.shown = null), VV.abort.abort(), VV.video.pause(), VV.video.removeAttribute("src"), VV.video.load(), VV.video.remove(), null !== VV.objectUrl && URL.revokeObjectURL(VV.objectUrl)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31665-L31669` → after: `L1732-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1732-L1756) · [Before (L31665-L31669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31665-L31669)

```diff
-       _requestFile(kk, mk, Gk, Qk, hk, ck, xk) {
-         const Hk = (0, Fk.t)(kk, mk, Gk, Qk ? this.offlineProvider : void 0, hk, ck, xk);
-         return this._activeRequests.push(Hk), Hk.onCompleteObservable.add((kk => {
-           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
-         })), Hk
+       watchFrames(VV) {
+         const {
+           video: GV
+         } = VV;
+         if ("function" !== typeof GV.requestVideoFrameCallback) return;
+         const FV = (kV, iV) => {
+           if (!this.slots.has(VV.segment.sequence)) return;
+           const lV = GV.ownerDocument.defaultView,
+             fV = null === lV ? 0 : lV.performance.timeOrigin - performance.timeOrigin,
+             KV = KF(VV.segment, this.clock.timeAtWall(iV.expectedDisplayTime + fV)),
+             yV = this.lastPresented,
+             IV = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== yV && yV.slot === VV && IV && this.clock.playing && iV.mediaTime > yV.mediaTimeS) {
+             const VV = Math.abs(function(VV, GV, FV) {
+               return FV < VV ? 1e3 * (FV - VV) : 1e3 * Math.max(0, FV - GV)
+             }(yV.mediaTimeS, iV.mediaTime, yV.clockMediaTimeS));
+ ... (9 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31671-L31678` → after: `L1758-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1758-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1758-L1795) · [Before (L31671-L31678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31671-L31678)

```diff
-       async _requestFileAsync(kk, mk, Gk, Qk, hk) {
-         return await new Promise(((ck, xk) => {
-           this._requestFile(kk, (kk => {
-             ck(kk)
-           }), mk, Gk, Qk, (kk => {
-             xk(kk)
-           }), hk)
-         }))
+     }
+     const XF = 1 / 30,
+       MF = ["#noa-canvas", "#noa-container"];
+     class LF {
+       constructor(VV, GV) {
+         var FV, kV, iV, lV, fV, KV, yV, IV;
+         let dV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.PX);
+           const VV = performance.now();
+           this.applySkips();
+           const GV = this.clock.timeMs();
+           this.annotations.update(GV, this.clock.speed), this.videoLayer.update(GV), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(GV)) : this.domLayer.update(GV, this.clock.playing, VV);
+           const FV = this.getState();
+           (null === this.lastState || function(VV, GV) {
+             return Object.keys(VV).some((FV => "positionMs" === FV ? Math.floor(VV.positionMs / 1e3) !== Math.floor(GV.positionMs / 1e3) : VV[FV] !== GV[FV]))
+ ... (22 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31680-L31684` → after: `L1797-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1797-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1797-L1798) · [Before (L31680-L31684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31680-L31684)

```diff
-       _readFile(kk, mk, Gk, Qk, hk) {
-         const ck = (0, Fk.o)(kk, mk, Gk, Qk, hk);
-         return this._activeRequests.push(ck), ck.onCompleteObservable.add((kk => {
-           this._activeRequests.splice(this._activeRequests.indexOf(kk), 1)
-         })), ck
+       get markers() {
+         return this.annotations.markers
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31686-L31693` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1800-L1801) · [Before (L31686-L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31686-L31693)

```diff
-       async _readFileAsync(kk, mk, Gk) {
-         return await new Promise(((Qk, hk) => {
-           this._readFile(kk, (kk => {
-             Qk(kk)
-           }), mk, Gk, (kk => {
-             hk(kk)
-           }))
-         }))
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31695-L31696` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1803-L1804) · [Before (L31695-L31696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31695-L31696)

```diff
-       getPerfCollector() {
-         throw (0, Ck.k)("performanceViewerSceneExtension")
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31698-L31699` → after: `L1806-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1806-L1807) · [Before (L31698-L31699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31698-L31699)

```diff
-       setActiveCameraByID(kk) {
-         return this.setActiveCameraById(kk)
+       get frames() {
+         return this.annotations.frames
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31701-L31702` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1809-L1810) · [Before (L31701-L31702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31701-L31702)

```diff
-       getMaterialByID(kk) {
-         return this.getMaterialById(kk)
+       get input() {
+         return this.annotations.input
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31704-L31705` → after: `L1812-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1812-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1812-L1815) · [Before (L31704-L31705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31704-L31705)

```diff
-       getLastMaterialByID(kk) {
-         return this.getLastMaterialById(kk)
+       subscribe(VV) {
+         return this.listeners.add(VV), VV(this.getState()), () => {
+           this.listeners.delete(VV)
+         }
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31707-L31708` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1817-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1817-L1828) · [Before (L31707-L31708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31707-L31708)

```diff
-       getTextureByUniqueID(kk) {
-         return this.getTextureByUniqueId(kk)
+       getState() {
+         const VV = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(VV),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(VV),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31710-L31711` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1830-L1831) · [Before (L31710-L31711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31710-L31711)

```diff
-       getCameraByID(kk) {
-         return this.getCameraById(kk)
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31713-L31714` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1833-L1834) · [Before (L31713-L31714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31713-L31714)

```diff
-       getCameraByUniqueID(kk) {
-         return this.getCameraByUniqueId(kk)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31716-L31717` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1836-L1837) · [Before (L31716-L31717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31716-L31717)

```diff
-       getBoneByID(kk) {
-         return this.getBoneById(kk)
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31719-L31720` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1839-L1840) · [Before (L31719-L31720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31719-L31720)

```diff
-       getLightByID(kk) {
-         return this.getLightById(kk)
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31722-L31723` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1842-L1843) · [Before (L31722-L31723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31722-L31723)

```diff
-       getLightByUniqueID(kk) {
-         return this.getLightByUniqueId(kk)
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31725-L31726` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1845-L1846) · [Before (L31725-L31726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31725-L31726)

```diff
-       getParticleSystemByID(kk) {
-         return this.getParticleSystemById(kk)
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31728-L31729` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1848-L1849) · [Before (L31728-L31729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31728-L31729)

```diff
-       getGeometryByID(kk) {
-         return this.getGeometryById(kk)
+       seekToPosition(VV) {
+         this.seekToTime(this.timeline.toTime(VV))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31731-L31732` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1851-L1852) · [Before (L31731-L31732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31731-L31732)

```diff
-       getMeshByID(kk) {
-         return this.getMeshById(kk)
+       seekBy(VV) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + VV)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31734-L31735` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1854-L1855) · [Before (L31734-L31735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31734-L31735)

```diff
-       getMeshByUniqueID(kk) {
-         return this.getMeshByUniqueId(kk)
+       stepFrame(VV) {
+         this.clock.pause(), this.seekBy(VV * XF * 1e3)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31737-L31738` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1857-L1859) · [Before (L31737-L31738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31737-L31738)

```diff
-       getLastMeshByID(kk) {
-         return this.getLastMeshById(kk)
+       setSpeed(VV) {
+         var GV;
+         this.clock.setSpeed(VV), null === (GV = this.domLayer) || void 0 === GV || GV.setSpeed(VV), this.emit()
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31740-L31741` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1861-L1862) · [Before (L31740-L31741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31740-L31741)

```diff
-       getMeshesByID(kk) {
-         return this.getMeshesById(kk)
+       setSkipInactive(VV) {
+         this.skipInactive = VV, this.emit()
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31743-L31744` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1864-L1867) · [Before (L31743-L31744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31743-L31744)

```diff
-       getTransformNodeByID(kk) {
-         return this.getTransformNodeById(kk)
+       goToChapter(VV) {
+         const GV = this.clock.timeMs(),
+           FV = 1 === VV ? this.chapters.find((VV => VV.startMs > GV + 500)) : this.chapters.findLast((VV => VV.startMs < GV - 2e3));
+         void 0 !== FV && this.seekToTime(FV.startMs)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31746-L31747` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1869-L1871) · [Before (L31746-L31747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31746-L31747)

```diff
-       getTransformNodeByUniqueID(kk) {
-         return this.getTransformNodeByUniqueId(kk)
+       destroy() {
+         var VV;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (VV = this.domLayer) || void 0 === VV || VV.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31749-L31750` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1873-L1874) · [Before (L31749-L31750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31749-L31750)

```diff
-       getTransformNodesByID(kk) {
-         return this.getTransformNodesById(kk)
+       getNotice(VV) {
+         return this.annotations.isHiddenAt(VV) ? "tabHidden" : this.videoLayer.failedAt(VV) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(VV) ? "videoGap" : null : "nothingToShow"
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31752-L31753` → after: `L1876-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1876-L1891) · [Before (L31752-L31753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31752-L31753)

```diff
-       getNodeByID(kk) {
-         return this.getNodeById(kk)
+       applySkips() {
+         var VV;
+         if (!this.clock.playing) return;
+         const GV = this.clock.timeMs(),
+           FV = this.timeline.nextPlayableTime(GV);
+         if (null === FV) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const kV = this.skipInactive ? this.annotations.inactiveRanges.find((VV => FV >= VV.startMs && FV < VV.endMs - 500)) : void 0,
+           iV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.endMs) && void 0 !== VV ? VV : FV;
+         iV !== GV && this.seekToTime(iV)
+       }
+       seekToTime(VV) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, VV))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+       syncDom() {
+         var VV;
+         null === (VV = this.domLayer) || void 0 === VV || VV.sync(this.clock.timeMs(), this.clock.playing)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31755-L31756` → after: `L1893-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1893-L1894) · [Before (L31755-L31756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31755-L31756)

```diff
-       getLastEntryByID(kk) {
-         return this.getLastEntryById(kk)
+       emit() {
+         this.emitState(this.getState())
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31758-L31759` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1896-L1898) · [Before (L31758-L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31758-L31759)

```diff
-       getLastSkeletonByID(kk) {
-         return this.getLastSkeletonById(kk)
+       emitState(VV) {
+         this.lastState = VV;
+         for (const GV of this.listeners) GV(VV)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31762-L31763` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1901-L1902) · [Before (L31762-L31763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31762-L31763)

```diff
-     HG.FOGMODE_NONE = 0, HG.FOGMODE_EXP = 1, HG.FOGMODE_EXP2 = 2, HG.FOGMODE_LINEAR = 3, HG.MinDeltaTime = 1, HG.MaxDeltaTime = 1e3, HG._OriginalDefaultMaterialFactory = HG.DefaultMaterialFactory;
-     let JG = !1;
+     const jF = 2500,
+       RF = 5;
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31765-L31786` → after: `L1904-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1904-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1904-L1976) · [Before (L31765-L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31765-L31786)

```diff
-     function dG() {
-       JG || (JG = !0, (0, QG.g)("BABYLON.Scene", HG))
-     }(km = HG.prototype).sortActiveAnimatables ?? (km.sortActiveAnimatables = (0, Ck.h)("Scene", "sortActiveAnimatables")), (mm = HG.prototype).beginWeightedAnimation ?? (mm.beginWeightedAnimation = (0, Ck.h)("Scene", "beginWeightedAnimation")), (Gm = HG.prototype).beginAnimation … [truncated]
-   },
-   43681: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Qk,
-       f: () => hk
-     });
-     class Qk {}
-     Qk.NAME_EFFECTLAYER = "EffectLayer", Qk.NAME_LAYER = "Layer", Qk.NAME_LENSFLARESYSTEM = "LensFlareSystem", Qk.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Qk.NAME_PARTICLESYSTEM = "ParticleSystem", Qk.NAME_GAMEPAD = "Gamepad", Qk.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class hk extends Array {
-       constructor(kk) {
-         super(...kk)
-       }
-       static Create() {
- ... (6 more removed lines; see GitHub link above)
+     function eF(VV) {
+       let {
+         label: GV,
+         held: FV,
+         wide: kV = !1
+       } = VV;
+       return (0, eV.jsx)("span", {
+         className: `brv-key${FV?" brv-key-held":""}${kV?" brv-key-wide":""}`,
+         children: GV
+       })
+     }
+     const gF = [{
+       action: "primary",
+       className: "brv-mouse-left"
+     }, {
+       action: "middle",
+ ... (57 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31788-L31791` → after: `L1978-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1978-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L1978-L2082) · [Before (L31788-L31791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31788-L31791)

```diff
-         this.splice(hk, 0, {
-           index: kk,
-           component: mk,
-           action: Gk.bind(mk)
+       }), [VV]), GV
+     }
+ 
+     function wF(VV) {
+       let {
+         controller: GV,
+         labels: FV
+       } = VV;
+       const {
+         bits: kV,
+         presses: iV
+       } = YF(GV), lV = VV => function(VV, GV) {
+         return 0 !== (VV & 1 << fV.indexOf(GV))
+       }(kV, VV);
+       return (0, eV.jsxs)("div", {
+         className: "brv-input",
+ ... (89 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31793-L31796` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2084) · [Before (L31793-L31796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31793-L31796)

```diff
-       }
-       clear() {
-         this.length = 0
-       }
+       })
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31798-L31805` → after: `L2086-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2086-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2086-L2090) · [Before (L31798-L31805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31798-L31805)

```diff
-   },
-   43536: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck,
-       f: () => xk,
-       h: () => Qk,
-       l: () => hk
-     });
+     const tF = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31807-L31830` → after: `L2092-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2092-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2092-L2105) · [Before (L31807-L31830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31807-L31830)

```diff
-     function Qk(kk, mk, Gk, Qk, hk, ck) {
-       function xk(kk) {
-         if (void 0 !== kk && "function" !== typeof kk) throw new TypeError("Function expected");
-         return kk
-       }
-       for (var Hk, Jk = Qk.kind, dk = "getter" === Jk ? "get" : "setter" === Jk ? "set" : "value", Zk = !mk && kk ? Qk.static ? kk : kk.prototype : null, jk = mk || (Zk ? Object.getOwnPropertyDescriptor(Zk, Qk.name) : {}), Mk = !1, nk = Gk.length - 1; nk >= 0; nk--) {
-         var ek = {};
-         for (var Xk in Qk) ek[Xk] = "access" === Xk ? {} : Qk[Xk];
-         for (var Xk in Qk.access) ek.access[Xk] = Qk.access[Xk];
-         ek.addInitializer = function(kk) {
-           if (Mk) throw new TypeError("Cannot add initializers after decoration has completed");
-           ck.push(xk(kk || null))
-         };
-         var Uk = (0, Gk[nk])("accessor" === Jk ? {
-           get: jk.get,
-           set: jk.set
- ... (8 more removed lines; see GitHub link above)
+     function qF(VV) {
+       let {
+         label: GV,
+         onClick: FV,
+         children: kV
+       } = VV;
+       return (0, eV.jsx)("button", {
+         type: "button",
+         className: "brv-button",
+         title: GV,
+         "aria-label": GV,
+         onClick: FV,
+         children: kV
+       })
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31833-L31835` → after: `L2108-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2108-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2108-L2536) · [Before (L31833-L31835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31833-L31835)

```diff
-     function hk(kk, mk, Gk) {
-       for (var Qk = arguments.length > 2, hk = 0; hk < mk.length; hk++) Gk = Qk ? mk[hk].call(kk, Gk) : mk[hk].call(kk);
-       return Qk ? Gk : void 0
+     function AF(VV) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === VV ? document.exitFullscreen() : VV.requestFullscreen()).catch((VV => {
+         console.warn("Couldn't toggle fullscreen.", VV)
+       }))
+     }
+ 
+     function TF(VV) {
+       let {
+         data: GV,
+         className: FV,
+         autoPlay: iV = !1,
+         options: lV,
+         labels: fV = oF,
+         onController: KV
+       } = VV;
+ ... (413 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31840-L31843` → after: `L2539-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2539-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2539-L2564) · [Before (L31840-L31843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31840-L31843)

```diff
-     function ck(kk, mk, Gk, Qk) {
-       if ("a" === Gk && !Qk) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof mk ? kk !== mk || !Qk : !mk.has(kk)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === Gk ? Qk : "a" === Gk ? Qk.call(kk) : Qk ? Qk.value : mk.get(kk)
+     function rF(VV) {
+       let {
+         gameAnalyticsId: GV,
+         userContext: FV,
+         availability: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, AV.D)();
+       return "on" === kV ? (0, eV.jsx)(ZF, {
+         gameAnalyticsId: GV,
+         userContext: FV
+       }) : "failed" === kV ? (0, eV.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, eV.jsx)(aV.e, {
+           name: "face-dizzy"
+ ... (10 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L31846-L31850` → after: `L2567-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2567-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/334.js#L2567-L2710) · [Before (L31846-L31850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/334.js#L31846-L31850)

```diff
-     function xk(kk, mk, Gk, Qk, hk) {
-       if ("m" === Qk) throw new TypeError("Private method is not writable");
-       if ("a" === Qk && !hk) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof mk ? kk !== mk || !hk : !mk.has(kk)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === Qk ? hk.call(kk, Gk) : hk ? hk.value = Gk : mk.set(kk, Gk), Gk
+     function ZF(VV) {
+       var GV, FV;
+       let {
+         gameAnalyticsId: iV,
+         userContext: fV
+       } = VV;
+       const {
+         t: KV
+       } = (0, AV.D)(), yV = function(VV, GV) {
+         const {
+           t: FV
+         } = (0, AV.D)(), [iV, lV] = (0, kV.useState)({
+           status: "loading"
+         });
+         return (0, kV.useEffect)((() => {
+           let kV = !1;
+ ... (128 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L6` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L5-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6)

```diff
-   43882: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       default: () => bG
+   43854: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => Cf,
+       g: () => Uf,
+       i: () => Jf,
+       m: () => My
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L12` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L12-L40) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L8-L12)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk);
-     const xk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Hk = 3e3;
+     var kV, iV = Object.defineProperty,
+       lV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? iV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
+       fV = Object.defineProperty,
+       KV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? fV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
+       yV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(yV || {});
+     const IV = {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L15-L23` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L43-L67) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L15-L23)

```diff
-       return kk.down && kk.inPlay && !kk.bound
-     }
- 
-     function dk(kk, mk) {
-       let Gk = 0,
-         Qk = kk.length;
-       for (; Gk < Qk;) {
-         const hk = Gk + Qk >> 1;
-         kk[hk].atMs <= mk ? Gk = hk + 1 : Qk = hk
+       if (XV[VV]) return XV[VV];
+       const GV = globalThis[VV],
+         FV = GV.prototype,
+         kV = VV in IV ? IV[VV] : void 0,
+         iV = Boolean(kV && kV.every((VV => {
+           var GV, kV;
+           return Boolean(null == (kV = null == (GV = Object.getOwnPropertyDescriptor(FV, VV)) ? void 0 : GV.get) ? void 0 : kV.toString().includes("[native code]"))
+         }))),
+         lV = VV in dV ? dV[VV] : void 0,
+         fV = Boolean(lV && lV.every((VV => {
+           var GV;
+           return "function" === typeof FV[VV] && (null == (GV = FV[VV]) ? void 0 : GV.toString().includes("[native code]"))
+         })));
+       if (iV && fV && !globalThis.Zone) return XV[VV] = GV.prototype, GV.prototype;
+       try {
+         const kV = document.createElement("iframe");
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L28-L33` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L72-L78) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L28-L33)

```diff
-     function Zk(kk) {
-       let {
-         code: mk,
-         unbound: Gk
-       } = kk;
-       return `${mk}:${Gk}`
+     function RV(VV, GV, FV) {
+       var kV, iV;
+       const lV = null == (kV = jV[VV]) ? void 0 : kV[FV];
+       if (lV) return lV.call(GV);
+       const fV = LV(VV),
+         KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
+       return KV ? ((jV[VV] || (jV[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L36-L37` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L82-L86) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L36-L37)

```diff
-     function jk(kk, mk) {
-       return mk[1] - kk[1] || (kk[0] < mk[0] ? -1 : 1)
+     function gV(VV, GV, FV) {
+       const kV = `${VV}.${String(FV)}`;
+       if (eV[kV]) return eV[kV].bind(GV);
+       const iV = LV(VV)[FV];
+       return "function" !== typeof iV ? GV[FV] : (eV[kV] = iV, iV.bind(GV))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L40-L71` → after: `L91-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L91-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L91-L159) · [Before (L40-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L40-L71)

```diff
-       Mouse1: "Left click",
-       Mouse2: "Middle click",
-       Mouse3: "Right click",
-       Mouse4: "Back button",
-       Mouse5: "Forward button",
-       Space: "Space",
-       Escape: "Esc",
-       ShiftLeft: "Shift",
-       ShiftRight: "Right Shift",
-       ControlLeft: "Ctrl",
-       ControlRight: "Right Ctrl",
-       AltLeft: "Alt",
-       AltRight: "Right Alt",
-       MetaLeft: "Meta",
-       MetaRight: "Right Meta",
-       ArrowUp: "\u2191",
- ... (16 more removed lines; see GitHub link above)
+       ownerDocument: function(VV) {
+         return RV("Node", VV, "ownerDocument")
+       },
+       childNodes: function(VV) {
+         return RV("Node", VV, "childNodes")
+       },
+       parentNode: function(VV) {
+         return RV("Node", VV, "parentNode")
+       },
+       parentElement: function(VV) {
+         return RV("Node", VV, "parentElement")
+       },
+       textContent: function(VV) {
+         return RV("Node", VV, "textContent")
+       },
+       firstChild: function(VV) {
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L106` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L163) · [Before (L75-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L75-L106)

```diff
-       var mk;
-       const Gk = Mk[kk];
-       if (void 0 !== Gk) return Gk;
-       const Qk = null !== (mk = /^(?:Key|Digit)(.)$/.exec(kk)) && void 0 !== mk ? mk : /^Numpad(.+)$/.exec(kk);
-       return null !== Qk ? kk.startsWith("Numpad") ? `Num ${Qk[1]}` : Qk[1] : kk
-     }
-     const ek = 250,
-       Xk = 60;
-     var Uk = Gk(1322);
-     const gk = 6;
- 
-     function lk(kk) {
-       const mk = Math.max(0, Math.floor(kk / 1e3)),
-         Gk = Math.floor(mk / 3600),
-         Qk = Math.floor(mk % 3600 / 60),
-         hk = String(mk % 60).padStart(2, "0");
- ... (16 more removed lines; see GitHub link above)
+       return VV.nodeType === VV.ELEMENT_NODE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L110-L127` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L167-L168) · [Before (L110-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L110-L127)

```diff
-       let {
-         draw: mk,
-         className: Gk
-       } = kk;
-       const hk = (0, Qk.useRef)(null);
-       return (0, Qk.useEffect)((() => {
-         const kk = hk.current,
-           Gk = kk.getContext("2d");
-         if (null === mk || null === Gk) return;
-         const {
-           clientWidth: Qk,
-           clientHeight: ck
-         } = kk, xk = window.devicePixelRatio;
-         kk.width = Math.round(Qk * xk), kk.height = Math.round(ck * xk), Gk.setTransform(xk, 0, 0, xk, 0, 0), mk(Gk, Qk, ck, kk)
-       }), [mk]), (0, Uk.jsx)("canvas", {
-         ref: hk,
- ... (2 more removed lines; see GitHub link above)
+       const GV = VV && "host" in VV && "mode" in VV && wV.host(VV) || null;
+       return Boolean(GV && "shadowRoot" in GV && wV.shadowRoot(GV) === VV)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L131-L350` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L172) · [Before (L131-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L131-L350)

```diff
-       let {
-         controller: mk,
-         frames: Gk,
-         input: hk,
-         markers: ck,
-         inactiveRanges: xk,
-         videoGaps: dk,
-         labels: Zk
-       } = kk;
-       const {
-         timeline: Mk
-       } = mk, Rk = (0, Qk.useRef)(null), [Pk, Lk] = (0, Qk.useState)(0), [ik, Ik] = (0, Qk.useState)(null), Tk = (0, Qk.useRef)(null), vk = Math.max(1, Mk.durationMs);
-       ! function(kk, mk, Gk) {
-         (0, Qk.useEffect)((() => {
-           let Qk = 0,
-             hk = NaN;
- ... (204 more removed lines; see GitHub link above)
+       return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L365-L410` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L176-L183) · [Before (L365-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L365-L410)

```diff
-       const mk = kk.filter((kk => kk.endMs > kk.startMs)).sort(((kk, mk) => kk.startMs - mk.startMs)),
-         Gk = [];
-       for (const Qk of mk) {
-         const kk = Gk.at(-1);
-         void 0 !== kk && Qk.startMs <= kk.endMs ? kk.endMs = Math.max(kk.endMs, Qk.endMs) : Gk.push({
-           ...Qk
-         })
-       }
-       return Gk
-     }
-     class Yk {
-       constructor(kk) {
-         this.RM = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.RM = Ek(kk), this.positionStarts = [];
-         let mk = 0;
-         for (const Gk of this.RM) this.positionStarts.push(mk), mk += Gk.endMs - Gk.startMs;
-         this.durationMs = mk
- ... (30 more removed lines; see GitHub link above)
+       try {
+         const FV = VV.rules || VV.cssRules;
+         if (!FV) return null;
+         let kV = VV.href;
+         !kV && VV.ownerNode && (kV = VV.ownerNode.baseURI);
+         const iV = Array.from(FV, (VV => AV(VV, kV))).join("");
+         return (GV = iV).includes(" background-clip: text;") && !GV.includes(" -webkit-background-clip: text;") && (GV = GV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), GV
+       } catch (FV) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L413-L416` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L186) · [Before (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L413-L416)

```diff
-     }
- 
-     function Ok(kk) {
-       return [...kk].sort(((kk, mk) => kk.startMs - mk.startMs))
+       var GV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L420-L432` → after: `L190-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L190-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L190-L214) · [Before (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L420-L432)

```diff
-       let Gk = 1 / 0,
-         Qk = -1 / 0;
-       const hk = kk => {
-         Gk = Math.min(Gk, kk), Qk = Math.max(Qk, kk)
-       };
-       for (const ck of [...kk.videoSegments, ...kk.telemetryChunks]) hk(ck.startMs), hk(ck.endMs);
-       for (const ck of kk.domEvents) hk(mk.toEpoch(ck.timestamp));
-       return Gk < Qk ? {
-         startMs: Gk,
-         endMs: Qk
-       } : {
-         startMs: 0,
-         endMs: 0
+       if (function(VV) {
+           return "styleSheet" in VV
+         }(VV)) {
+         let GV;
+         try {
+           GV = qV(VV.styleSheet) || function(VV) {
+             const {
+               cssText: GV
+             } = VV;
+             if (GV.split('"').length < 3) return GV;
+             const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
+             return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
+           }(VV)
+         } catch (FV) {
+           GV = VV.cssText
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L436-L440` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L218-L219) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L436-L440)

```diff
-       constructor(kk, mk) {
-         this.wallNowMs = mk, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = kk, this.anchorWallMs = mk()
-       }
-       get playing() {
-         return this.playingState
+       constructor() {
+         KV(this, "idNodeMap", new Map), KV(this, "nodeMetaMap", new WeakMap)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L442-L443` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L221-L224) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L442-L443)

```diff
-       get speed() {
-         return this.speedState
+       getId(VV) {
+         var GV;
+         if (!VV) return -1;
+         return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L445-L446` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L226-L227) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       QJ(VV) {
+         return this.idNodeMap.get(VV) || null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L448-L449` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L229-L230) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L448-L449)

```diff
-       timeAtWall(kk) {
-         return this.playingState ? this.anchorTimeMs + (kk - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L451-L452` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L232-L233) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       getMeta(VV) {
+         return this.nodeMetaMap.get(VV) || null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L454-L455` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L235-L237) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       removeNodeFromMap(VV) {
+         const GV = this.getId(VV);
+         this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L457-L458` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L239-L240) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L457-L458)

```diff
-       seek(kk) {
-         this.anchorTimeMs = kk, this.anchorWallMs = this.wallNowMs()
+       has(VV) {
+         return this.idNodeMap.has(VV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L460-L461` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L242-L243) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L460-L461)

```diff
-       setSpeed(kk) {
-         this.reanchor(), this.speedState = kk
+       hasNode(VV) {
+         return this.nodeMetaMap.has(VV)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L463-L465` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L245-L247) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L463-L465)

```diff
-       reanchor() {
-         const kk = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(kk), this.anchorWallMs = kk
+       add(VV, GV) {
+         const FV = GV.id;
+         this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L467-L478` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L249-L253) · [Before (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L467-L478)

```diff
-     }
-     const tk = "bloxd-clock";
-     class Bk {
-       constructor(kk) {
-         this.samples = void 0, this.samples = [];
-         for (const Gk of kk) {
-           var mk;
-           const kk = Gk.data;
-           Gk.type === wk.d.Custom && (null === kk || void 0 === kk ? void 0 : kk.tag) === tk && "number" === typeof(null === (mk = kk.payload) || void 0 === mk ? void 0 : mk.epochMs) && this.samples.push({
-             domMs: Gk.timestamp,
-             offsetMs: kk.payload.epochMs - Gk.timestamp
-           })
+       replace(VV, GV) {
+         const FV = this.QJ(VV);
+         if (FV) {
+           const VV = this.nodeMetaMap.get(FV);
+           VV && this.nodeMetaMap.set(GV, VV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L480-L483` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L255) · [Before (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L480-L483)

```diff
-         this.samples.sort(((kk, mk) => kk.domMs - mk.domMs))
-       }
-       toEpoch(kk) {
-         return kk + this.offsetAtDom(kk)
+         this.idNodeMap.set(VV, GV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L485-L496` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L257-L258) · [Before (L485-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L485-L496)

```diff
-       toDom(kk) {
-         return kk - this.offsetAtDom(kk)
-       }
-       offsetAtDom(kk) {
-         var mk, Gk;
-         let Qk = 0,
-           hk = this.samples.length - 1;
-         for (; Qk < hk;) {
-           const mk = Math.ceil((Qk + hk) / 2);
-           this.samples[mk].domMs <= kk ? Qk = mk : hk = mk - 1
-         }
-         return null !== (mk = null === (Gk = this.samples[Qk]) || void 0 === Gk ? void 0 : Gk.offsetMs) && void 0 !== mk ? mk : 0
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L510-L535` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L262-L263) · [Before (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L510-L535)

```diff
-     function yk(kk, mk, Gk) {
-       return function(kk, mk) {
-         const Gk = [];
-         for (const Qk of kk) {
-           let kk = Qk.startMs;
-           for (const hk of mk) hk.endMs <= kk || hk.startMs >= Qk.endMs || (hk.startMs > kk && Gk.push({
-             startMs: kk,
-             endMs: hk.startMs
-           }), kk = Math.max(kk, hk.endMs));
-           kk < Qk.endMs && Gk.push({
-             startMs: kk,
-             endMs: Qk.endMs
-           })
-         }
-         return Gk
-       }(function(kk) {
- ... (10 more removed lines; see GitHub link above)
+     function cV() {
+       return new TV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L539-L540` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L267-L276) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L539-L540)

```diff
-       var mk, Gk, Qk;
-       return kk.type === wk.d.IncrementalSnapshot ? Nk.has(null !== (Gk = null === (Qk = kk.data) || void 0 === Qk ? void 0 : Qk.source) && void 0 !== Gk ? Gk : -1) : kk.type === wk.d.Custom && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.tag) === Wk
+       let {
+         element: GV,
+         maskInputOptions: FV,
+         tagName: kV,
+         type: iV,
+         value: lV,
+         maskInputFn: fV
+       } = VV, KV = lV || "";
+       const yV = iV && aV(iV);
+       return (FV[kV.toLowerCase()] || yV && FV[yV]) && (KV = fV ? fV(KV, GV) : "*".repeat(KV.length)), KV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L553-L561` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L280) · [Before (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L553-L561)

```diff
-       var mk, Gk;
-       const Qk = kk.data;
-       if (kk.type !== wk.d.IncrementalSnapshot || (null === Qk || void 0 === Qk ? void 0 : Qk.source) !== wk.h.MouseInteraction) return null;
-       const hk = fk[null !== (mk = Qk.type) && void 0 !== mk ? mk : -1],
-         ck = null !== hk && void 0 !== hk ? hk : rk[null !== (Gk = Qk.type) && void 0 !== Gk ? Gk : -1];
-       return void 0 === ck ? null : {
-         kind: 1 === Qk.pointerType ? "touch" : ck,
-         change: void 0 === hk ? -1 : 1
-       }
+       return VV.toLowerCase()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L565-L566` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L285-L286) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L565-L566)

```diff
-       var mk;
-       return kk.type === wk.d.IncrementalSnapshot && (null === (mk = kk.data) || void 0 === mk ? void 0 : mk.source) === wk.h.Scroll
+       const GV = VV.type;
+       return VV.hasAttribute("data-rr-is-password") ? "password" : GV ? aV(GV) : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L569-L599` → after: `L289-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L289-L294) · [Before (L569-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L569-L599)

```diff
-     function mm(kk, mk, Gk) {
-       const Qk = [],
-         hk = {},
-         ck = (kk, mk) => {
-           const Gk = hk[kk];
-           void 0 !== Gk && (Qk.push({
-             startMs: Gk.sinceMs,
-             endMs: Math.min(mk, Gk.sinceMs + 6e4)
-           }), delete hk[kk])
-         };
-       let xk = 0;
-       const Hk = kk => {
-         for (; xk < Gk.length && Gk[xk].startMs <= kk; xk++) ck("mouse", Gk[xk].startMs), ck("touch", Gk[xk].startMs)
-       };
-       for (const Jk of kk) {
-         const kk = mk.toEpoch(Jk.timestamp);
- ... (15 more removed lines; see GitHub link above)
+     function DV(VV, GV) {
+       let FV;
+       try {
+         FV = new URL(VV, GV ?? window.location.href)
+       } catch (iV) {
+         return null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L601` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L296-L297) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L601)

```diff
-       return Hk(1 / 0), ck("mouse", 1 / 0), ck("touch", 1 / 0), Qk.sort(((kk, mk) => kk.startMs - mk.startMs))
+       const kV = FV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == kV ? void 0 : kV[1]) ?? null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L605-L815` → after: `L305-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L305-L319) · [Before (L605-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L605-L815)

```diff
-       const Gk = [];
-       for (const xk of kk)
-         if (xk.type === wk.d.Custom) {
-           var Qk;
-           const kk = null === (Qk = xk.data) || void 0 === Qk ? void 0 : Qk.tag,
-             hk = void 0 === kk ? void 0 : Ak[kk];
-           void 0 !== hk && Gk.push({
-             kind: hk,
-             atMs: mk.toEpoch(xk.timestamp)
-           })
-         } else if (xk.type === wk.d.Plugin) {
-         var hk, ck;
-         const kk = xk.data;
-         "rrweb/console@1" !== (null === kk || void 0 === kk ? void 0 : kk.plugin) || "error" !== (null === (hk = kk.payload) || void 0 === hk ? void 0 : hk.level) && "assert" !== (null === (ck = kk.payload) || void 0 === ck ? void 0 : ck.level) || Gk.push({
-           kind: "error",
-           atMs: mk.toEpoch(xk.timestamp)
- ... (195 more removed lines; see GitHub link above)
+       return (VV || "").replace(CV, ((VV, FV, kV, iV, lV, fV) => {
+         const KV = kV || lV || fV,
+           yV = FV || iV || "";
+         if (!KV) return VV;
+         if (UV.test(KV) || JV.test(KV)) return `url(${yV}${KV}${yV})`;
+         if (EV.test(KV)) return `url(${yV}${KV}${yV})`;
+         if ("/" === KV[0]) return `url(${yV}${function(VV){let GV="";return GV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],GV=GV.split("?")[0],GV}(GV)+KV}${yV})`;
+         const IV = KV.split("#")[0],
+           dV = KV.substring(IV.length),
+           XV = GV.split("#")[0].split("/"),
+           MV = IV.split("/");
+         XV.pop();
+         for (const GV of MV) "." !== GV && (".." === GV ? XV.pop() : XV.push(GV));
+         return `url(${yV}${XV.join("/")}${dV}${yV})`
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L819-L826` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L326) · [Before (L819-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L819-L826)

```diff
-       return {
-         inputRecorded: kk.some((kk => kk.keys.length > 0)),
-         frames: kk.flatMap((kk => kk.frames)),
-         states: kk.flatMap((kk => kk.states)),
-         events: kk.flatMap((kk => kk.events)),
-         actions: kk.flatMap((kk => kk.actions)),
-         keys: kk.flatMap((kk => kk.keys))
-       }
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.replace(WV, "") : VV.replace(ZV, "$1")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L830-L839` → after: `L330-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L330-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L330-L378) · [Before (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L830-L839)

```diff
-       const {
-         actions: Gk
-       } = kk;
-       return !kk.inputRecorded || Gk.length > 0 && Gk[0].atMs <= mk.startMs + 1 ? kk : {
-         ...kk,
-         actions: [{
-           atMs: mk.startMs,
-           bits: 0
-         }, ...Gk]
-       }
+       return function(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const kV = Array.from(GV.childNodes),
+           iV = [];
+         let lV = 0;
+         if (kV.length > 1 && VV && "string" === typeof VV) {
+           let GV = vV(VV, FV);
+           const fV = GV.length / VV.length;
+           for (let KV = 1; KV < kV.length; KV++)
+             if (kV[KV].textContent && "string" === typeof kV[KV].textContent) {
+               const yV = vV(kV[KV].textContent, FV),
+                 IV = 100;
+               let dV = 3;
+               for (; dV < yV.length && (yV[dV].match(/[a-zA-Z0-9]/) || -1 !== yV.indexOf(yV.substring(0, dV), 1)); dV++);
+               for (; dV < yV.length; dV++) {
+                 let XV = yV.substring(0, dV),
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L843-L850` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L392) · [Before (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L843-L850)

```diff
-       const Gk = kk.actions.at(-1);
-       return void 0 === Gk || 0 === Gk.bits ? kk : {
-         ...kk,
-         actions: [...kk.actions, {
-           atMs: mk,
-           bits: 0
-         }]
-       }
+       return GV && "" !== GV.trim() ? VG(VV, GV) : GV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L854-L863` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L396) · [Before (L854-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L854-L863)

```diff
-       return kk.flatMap((kk => {
-         let {
-           sequence: mk,
-           url: Gk
-         } = kk;
-         return void 0 === mk || void 0 === Gk ? [] : [{
-           sequence: mk,
-           url: Gk
-         }]
-       }))
+       return Boolean("svg" === VV.tagName || VV.ownerSVGElement)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L867-L961` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L400-L404) · [Before (L867-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L867-L961)

```diff
-       return kk < mk.startMs ? mk.startMs - kk : kk > mk.endMs ? 2 * (kk - mk.endMs) : 0
-     }
-     class Mm {
-       constructor(kk, mk, Gk, Qk) {
-         this.data = kk, this.domClock = mk, this.timeline = Gk, this.options = Qk, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new xm(kk.telemetryChunks, Qk.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), Qk.onTelemetryFailed, Qk.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
- ... (79 more removed lines; see GitHub link above)
+       let FV = bV.get(VV);
+       if (FV || (FV = VV.createElement("a"), bV.set(VV, FV)), GV) {
+         if (GV.startsWith("blob:") || GV.startsWith("data:")) return GV
+       } else GV = "";
+       return FV.setAttribute("href", GV), FV.href
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L964-L977` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L407-L415) · [Before (L964-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L964-L977)

```diff
-     function nm(kk) {
-       return mk => kk >= mk.startMs && kk < mk.endMs
-     }
-     class em {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (kk, mk, Gk) => {
-             let {
-               replayer: Qk
-             } = Gk;
-             this.record(kk), mk && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(Qk)
-             })))
-           }
+     function GG(VV, GV, FV, kV) {
+       return kV ? "src" === FV || "href" === FV && ("use" !== GV || "#" !== kV[0]) || "xlink:href" === FV && "#" !== kV[0] || "background" === FV && ["table", "td", "th"].includes(GV) ? hV(VV, kV) : "srcset" === FV ? function(VV, GV) {
+         if ("" === GV.trim()) return GV;
+         let FV = 0;
+ 
+         function kV(VV) {
+           let kV;
+           const iV = VV.exec(GV.substring(FV));
+           return iV ? (kV = iV[0], FV += kV.length, kV) : ""
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L979-L1002` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L417-L439) · [Before (L979-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L979-L1002)

```diff
-       }
-       settle(kk) {
-         const mk = kk.iframe.contentDocument;
-         if (null === mk || void 0 === mk || !mk.documentElement.classList.contains("rrweb-paused")) return;
-         const Gk = kk.getMetaData().startTime + kk.getCurrentTime();
-         ! function(kk, mk, Gk, Qk) {
-           for (const hk of kk) {
-             const kk = hk.effect,
-               ck = Gk.get(mk.getId(kk.target)),
-               xk = void 0 === ck ? 1 / 0 : Qk - ck,
-               Hk = Math.min(Math.max(xk, Number(hk.currentTime)), Number(kk.getComputedTiming().endTime));
-             Number.isFinite(Hk) && (hk.currentTime = Hk)
-           }
-         }(mk.getAnimations(), kk.getMirror(), this.addedAt, Gk)
-       }
-       record(kk) {
- ... (8 more removed lines; see GitHub link above)
+         const iV = [];
+         for (; kV(zV), !(FV >= GV.length);) {
+           let lV = kV(NV);
+           if ("," === lV.slice(-1)) lV = hV(VV, lV.substring(0, lV.length - 1)), iV.push(lV);
+           else {
+             let kV = "";
+             lV = hV(VV, lV);
+             let fV = !1;
+             for (;;) {
+               const VV = GV.charAt(FV);
+               if ("" === VV) {
+                 iV.push((lV + kV).trim());
+                 break
+               }
+               if (fV) ")" === VV && (fV = !1);
+               else {
+ ... (7 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1004` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L441) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1004)

```diff
-             of kk.data.adds) this.addedAt.set(mk.id, kk.timestamp)
+           }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1020-L1026` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L461) · [Before (L1020-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1020-L1026)

```diff
-     function im(kk, mk) {
-       let {
-         hosts: Gk
-       } = mk, Qk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const hk = kk.trim();
-       if (/[\\\u0000-\u001f]/.test(hk)) return !1;
-       if (!Rm.test(hk)) return !0;
+     function iG(VV, GV, FV, kV) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1028-L1031` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L463-L467) · [Before (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1028-L1031)

```diff
-       try {
-         ck = new URL(hk.startsWith("//") ? `https:${hk}` : hk)
-       } catch {
-         return !1
+       if (oV(VV)) {
+         if (iV = VV, !wV.childNodes(iV).length) return !1
+       } else {
+         if (null === wV.parentElement(VV)) return !1;
+         iV = wV.parentElement(VV)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1033` → after: `L469-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L469-L480) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1033)

```diff
-       return "data:" === ck.protocol ? Qk ? "text/css" !== hk.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Pm.test(hk) : "blob:" === ck.protocol || ("http:" === ck.protocol || "https:" === ck.protocol) && Gk.some((kk => ck.hostname === kk || ck.hostname.endsWith(`.${kk}`)))
+       try {
+         if ("string" === typeof GV) {
+           if (kV) {
+             if (iV.closest(`.${GV}`)) return !0
+           } else if (iV.classList.contains(GV)) return !0
+         } else if (kG(iV, GV, kV)) return !0;
+         if (FV)
+           if (kV) {
+             if (iV.closest(FV)) return !0
+           } else if (iV.matches(FV)) return !0
+       } catch (lV) {}
+       return !1
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1037-L1042` → after: `L484-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L484-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L484-L695) · [Before (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1037-L1042)

```diff
-       return kk.replace(pm, (function(kk) {
-         for (var Gk = arguments.length, Qk = new Array(Gk > 1 ? Gk - 1 : 0), hk = 1; hk < Gk; hk++) Qk[hk - 1] = arguments[hk];
-         if (im(Qk.slice(0, 7).find((kk => "string" === typeof kk)), mk, !0)) return kk;
-         const ck = kk.slice(0, 4).toLowerCase();
-         return "url(" === ck ? `url("${Lm}")` : "@imp" === ck ? `@import "${Lm}"` : `"${Lm}"`
-       }))
+       const {
+         doc: FV,
+         mirror: kV,
+         blockClass: iV,
+         blockSelector: lV,
+         needsMask: fV,
+         inlineStylesheet: KV,
+         maskInputOptions: IV = {},
+         maskTextFn: dV,
+         maskInputFn: XV,
+         dataURLOptions: MV = {},
+         inlineImages: LV,
+         recordCanvas: jV,
+         keepIframeSrcFn: RV,
+         newlyAddedElement: eV = !1,
+         cssCaptured: gV = !1
+ ... (196 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1046` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L699) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1046)

```diff
-       return om.test(kk.replace(pm, '""'))
+       return void 0 === VV || null === VV ? "" : VV.toLowerCase()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1050-L1072` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L703-L715) · [Before (L1050-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1050-L1072)

```diff
-       let mk = "between";
-       for (let Gk = 0; Gk < kk.length; Gk++) {
-         const Qk = kk[Gk];
-         if ("/" === Qk && "*" === kk[Gk + 1]) {
-           if (Gk = kk.indexOf("*/", Gk + 2), -1 === Gk) return "open";
-           Gk++, mk = "between"
-         } else if ('"' === Qk || "'" === Qk) {
-           for (Gk++; Gk < kk.length && kk[Gk] !== Qk && !/[\n\r\f]/.test(kk[Gk]); Gk++) "\\" === kk[Gk] && Gk++;
-           if (Gk >= kk.length) return "open";
-           mk = "token"
-         } else "\\" === Qk ? (Gk++, mk = "token") : ";" === Qk || "{" === Qk || "}" === Qk ? mk = "between" : /\s/.test(Qk) || (mk = "token")
-       }
-       return mk
-     }
- 
-     function um(kk, mk) {
- ... (7 more removed lines; see GitHub link above)
+       return !0 === VV || "all" === VV ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === VV,
+         headMetaDescKeywords: "all" === VV,
+         headTitleMutations: "all" === VV
+       } : VV || {}
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1076-L1091` → after: `L719-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L719-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L719-L783) · [Before (L1076-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1076-L1091)

```diff
-       const Gk = qm.test(kk) ? um(kk, mk) : kk;
-       return Gk.split("/* rr_split */").every((kk => "between" === Sm(kk))) ? Gk : ""
-     }
- 
-     function am(kk, mk, Gk) {
-       if ("string" === typeof mk) {
-         const Qk = kk.toLowerCase();
-         if (lm.has(Qk)) return null;
-         if (Um.has(Qk)) return function(kk, mk) {
-           return kk.split(",").every((kk => {
-             const Gk = kk.trim().split(/\s+/)[0];
-             return void 0 === Gk || "" === Gk || im(Gk, mk)
-           }))
-         }(mk, Gk) ? mk : null;
-         if (gm.has(Qk)) {
-           return mk.split(";").every((kk => im(kk, Gk))) ? am("", mk, Gk) : null
+       const {
+         doc: FV,
+         mirror: kV,
+         blockClass: iV,
+         blockSelector: lV,
+         maskTextClass: fV,
+         maskTextSelector: KV,
+         skipChild: IV = !1,
+         inlineStylesheet: dV = !0,
+         maskInputOptions: XV = {},
+         maskTextFn: MV,
+         maskInputFn: LV,
+         slimDOMOptions: jV,
+         dataURLOptions: RV = {},
+         inlineImages: eV = !1,
+         recordCanvas: gV = !1,
+ ... (49 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1093-L1106` → after: `L785-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L785-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L785-L838) · [Before (L1093-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1093-L1106)

```diff
-         return Xm.has(Qk) ? im(mk, Gk) ? mk : null : "_csstext" === Qk ? Dm(mk, Gk) : qm.test(mk) ? um(mk, Gk) : mk
-       }
-       if (Array.isArray(mk)) return mk.map((kk => am("", kk, Gk)));
-       if (null !== mk && "object" === typeof mk) {
-         const Qk = "style" === kk.toLowerCase(),
-           hk = {};
-         for (const [kk, xk] of Object.entries(mk)) hk[kk] = am(Qk ? "" : kk, xk, Gk);
-         const {
-           id: ck
-         } = hk;
-         if ("number" === typeof ck && Gk.styleTextIds.has(ck))
-           for (const kk of ["textContent", "value"]) {
-             const mk = hk[kk];
-             "string" === typeof mk && (hk[kk] = Dm(mk, Gk))
+         return !1
+       }(UV, jV) || !CV && UV.type === yV.Text && !UV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : nV();
+       const EV = Object.assign(UV, {
+         id: JV
+       });
+       if (kV.add(VV, EV), -2 === JV) return null;
+       YV && YV(VV);
+       let uV = !IV;
+       if (EV.type === yV.Element) {
+         uV = uV && !EV.needBlock, delete EV.needBlock;
+         const GV = wV.shadowRoot(VV);
+         GV && tV(GV) && (EV.isShadowHost = !0)
+       }
+       if ((EV.type === yV.Document || EV.type === yV.Element) && uV) {
+         jV.headWhitespace && EV.type === yV.Element && "head" === EV.tagName && (CV = !1);
+         const GV = {
+ ... (38 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1126-L1138` → after: `L841-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L841-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L841-L904) · [Before (L1126-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1126-L1138)

```diff
-     }
- 
-     function Em(kk) {
-       const mk = new Set,
-         Gk = [];
-       wm(kk, ((kk, Qk) => {
-         let {
-           id: hk,
-           tagName: ck
-         } = kk;
-         "number" === typeof hk && ("string" === typeof ck && "style" === ck.toLowerCase() && mk.add(hk), Gk.push({
-           id: hk,
-           parentId: Qk
+       const rV = wV.parentNode(VV);
+       return rV && OV(rV) && tV(rV) && (EV.isShadow = !0), EV.type === yV.Element && "iframe" === EV.tagName && function(VV, GV, FV) {
+         const kV = VV.contentWindow;
+         if (!kV) return;
+         let iV, lV = !1;
+         try {
+           iV = kV.document.readyState
+         } catch (KV) {
+           return
+         }
+         if ("complete" !== iV) {
+           const kV = setTimeout((() => {
+             lV || (GV(), lV = !0)
+           }), FV);
+           return void VV.addEventListener("load", (() => {
+             clearTimeout(kV), lV = !0, GV()
+ ... (48 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1140-L1144` → after: `L906-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L906-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L906-L933) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1140-L1144)

```diff
-       }));
-       const Qk = new Set;
-       for (const {
-           id: hk,
-           parentId: ck
+       }(VV, (() => {
+         if (TV) {
+           const GV = yG(VV, {
+             doc: FV,
+             mirror: kV,
+             blockClass: iV,
+             blockSelector: lV,
+             needsMask: mV,
+             maskTextClass: fV,
+             maskTextSelector: KV,
+             skipChild: !1,
+             inlineStylesheet: dV,
+             maskInputOptions: XV,
+             maskTextFn: MV,
+             maskInputFn: LV,
+             slimDOMOptions: jV,
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1146-L1147` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L935) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1146-L1147)

```diff
-         of Gk) "number" === typeof ck && mk.has(ck) && Qk.add(hk);
-       return Qk
+       }), cV), EV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1149-L1162` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L937) · [Before (L1149-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1149-L1162)

```diff
-     const Ym = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
+     const IG = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1164-L1167` → after: `L939-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L939-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L939-L945) · [Before (L1164-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1164-L1167)

```diff
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
+         postcssPlugin: "postcss-custom-selectors",
+         prepare: () => ({
+           postcssPlugin: "postcss-custom-selectors",
+           AtRule: function(VV) {
+             VV.params.match(IG) && (VV.params = VV.params.replace(IG, "$1-$2"))
+           }
+         })
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1169-L1174` → after: `L947-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L947-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L947-L959) · [Before (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1169-L1174)

```diff
-       Km = "(min-width: 0px)",
-       bm = "(not (min-width: 0px))",
-       tm = /@media\b[^{;]*/gi,
-       Bm = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       Nm = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       Wm = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+       XG = {
+         postcssPlugin: "postcss-hover-classes",
+         prepare: function() {
+           const VV = [];
+           return {
+             Rule: function(GV) {
+               -1 === VV.indexOf(GV) && (VV.push(GV), GV.selectors.forEach((function(VV) {
+                 VV.includes(":hover") && (GV.selector += ",\n" + VV.replace(/:hover/g, ".\\:hover"))
+               })))
+             }
+           }
+         }
+       };
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1177-L1180` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L962) · [Before (L1177-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1177-L1180)

```diff
-       const mk = kk.attributes,
-         Gk = null === mk || void 0 === mk ? void 0 : mk.rel,
-         Qk = null === mk || void 0 === mk ? void 0 : mk.href;
-       return "link" === kk.tagName && "string" === typeof Gk && Gk.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Qk ? Qk : null
+       return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1184-L1197` → after: `L966-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L966-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L966-L981) · [Before (L1184-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1184-L1197)

```diff
-       const mk = new Map;
-       wm(kk, (kk => {
-         const Gk = Vm(kk);
-         null !== Gk && mk.set(kk.id, Gk)
-       }));
-       const Gk = new Map;
-       for (const hk of kk) {
-         const kk = hk.data;
-         if (hk.type === wk.d.IncrementalSnapshot && (null === kk || void 0 === kk ? void 0 : kk.source) === wk.h.Mutation)
-           for (const hk of null !== (Qk = kk.attributes) && void 0 !== Qk ? Qk : []) {
-             var Qk;
-             const kk = hk.attributes._cssText,
-               ck = mk.get(hk.id);
-             "string" !== typeof kk || void 0 === ck || Gk.has(ck) || Gk.set(ck, kk)
+       if (VV.__esModule) return VV;
+       var GV = VV.default;
+       if ("function" == typeof GV) {
+         var FV = function VV() {
+           return this instanceof VV ? Reflect.construct(GV, arguments, this.constructor) : GV.apply(this, arguments)
+         };
+         FV.prototype = GV.prototype
+       } else FV = {};
+       return Object.defineProperty(FV, "__esModule", {
+         value: !0
+       }), Object.keys(VV).forEach((function(GV) {
+         var kV = Object.getOwnPropertyDescriptor(VV, GV);
+         Object.defineProperty(FV, GV, kV.get ? kV : {
+           enumerable: !0,
+           get: function() {
+             return VV[GV]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1199-L1200` → after: `L983-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L983-L984) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1199-L1200)

```diff
-       }
-       return Gk
+         })
+       })), FV
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1203-L1238` → after: `L990-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L990-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L990-L1021) · [Before (L1203-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1203-L1238)

```diff
-     function Am(kk, mk, Gk) {
-       var Qk;
-       if ("string" === typeof kk) {
-         if (!mk) return kk;
-         const Qk = function(kk) {
-           return kk.replace(Nm, "$1-webkit-mask-clip: $3; $2")
-         }(kk);
-         return null === Gk.pointer ? Qk : function(kk, mk) {
-           return kk.replace(tm, (kk => kk.replace(Bm, ((kk, Gk, Qk) => {
-             const hk = Gk.toLowerCase(),
-               ck = Ym[mk][hk];
-             if (void 0 === Qk) return "none" === ck ? bm : Km;
-             const xk = Qk.toLowerCase();
-             return Om[hk].includes(xk) ? xk === ck ? Km : bm : kk
-           }))))
-         }(Qk, Gk.pointer)
- ... (20 more removed lines; see GitHub link above)
+     function eG() {
+       if (jG) return RG.exports;
+       jG = 1;
+       var VV = String,
+         GV = function() {
+           return {
+             isColorSupported: !1,
+             reset: VV,
+             bold: VV,
+             dim: VV,
+             italic: VV,
+             underline: VV,
+             inverse: VV,
+             hidden: VV,
+             strikethrough: VV,
+             black: VV,
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1240-L1252` → after: `L1023-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1023-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1023-L1024) · [Before (L1240-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1240-L1252)

```diff
-         }(kk, Gk),
-         {
-           id: ck
-         } = hk,
-         xk = "number" === typeof ck && Gk.styleTextIds.has(ck);
-       let Hk = null;
-       for (const [Jk, dk] of Object.entries(hk)) {
-         const kk = Am(dk, Wm.has(Jk) || xk && ("textContent" === Jk || "value" === Jk), Gk);
-         kk !== dk && (Hk ??= {
-           ...hk
-         }, Hk[Jk] = kk)
-       }
-       return null !== (Qk = Hk) && void 0 !== Qk ? Qk : hk
+         };
+       return RG.exports = GV(), RG.exports.createColors = GV, RG.exports
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1254-L1341` → after: `L1026-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1026-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1026-L1067) · [Before (L1254-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1254-L1341)

```diff
-     const ym = "brv-styles",
-       Fm = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
-       fm = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
-     class rm {
-       static create(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
-         if (!mk.some((kk => kk.type === wk.d.FullSnapshot))) return null;
-         const Jk = function(kk, mk) {
-           const Gk = {
-             sheets: zm(kk),
-             styleTextIds: Em(kk),
-             pointer: mk
-           };
-           return kk.map((kk => {
-             if (kk.type !== wk.d.FullSnapshot && kk.type !== wk.d.IncrementalSnapshot) return kk;
-             const mk = Am(kk.data, !1, Gk);
-             return mk === kk.data ? kk : {
- ... (72 more removed lines; see GitHub link above)
+     const gG = LG(Object.freeze(Object.defineProperty({
+       __proto__: null,
+       default: {}
+     }, Symbol.toStringTag, {
+       value: "Module"
+     })));
+     var YG, wG;
+ 
+     function oG() {
+       if (wG) return YG;
+       wG = 1;
+       let VV = eG(),
+         GV = gG;
+       class FV extends Error {
+         constructor(VV, GV, kV, iV, lV, fV) {
+           super(VV), this.name = "CssSyntaxError", this.reason = VV, lV && (this.file = lV), iV && (this.source = iV), fV && (this.plugin = fV), "undefined" !== typeof GV && "undefined" !== typeof kV && ("number" === typeof GV ? (this.line = GV, this.column = kV) : (this.line = G … [truncated]
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1343-L1346` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1069-L1075) · [Before (L1343-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1343-L1346)

```diff
-             return null
-           }(kk, this.canvasSelectors),
-           Gk = this.videoLayer.element;
-         null !== mk ? (Gk.previousSibling !== mk && mk.after(Gk), Gk.style.display = "", Gk.style.left = `${mk.offsetLeft}px`, Gk.style.top = `${mk.offsetTop}px`, Gk.style.width = `${mk.offsetWidth}px`, Gk.style.height = `${mk.offsetHeight}px`) : Gk.style.display = "none"
+             return " " + lV(kV) + VV
+           })).join("\n")
+         }
+         toString() {
+           let VV = this.showSourceCode();
+           return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
+         }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1349-L1374` → after: `L1079-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1079-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1079-L1082) · [Before (L1349-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1349-L1374)

```diff
-     const sm = {
-       width: 1280,
-       height: 720
-     };
-     class kG {
-       constructor(kk, mk) {
-         this.root = kk, this.onViewportChanged = mk, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", kk.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(kk)
-       }
-       setViewport(kk) {
-         var mk;
-         null === kk || kk.width <= 0 || kk.height <= 0 || kk.width === (null === (mk = this.viewport) || void 0 === mk ? void 0 : mk.width) && kk.height === this.viewport.height || (this.viewport = kk, this.element.style.width = `${kk.width}px`, this.element.style.height = `${kk. … [truncated]
-       }
-       destroy() {
-         this.resizeObserver.disconnect(), this.element.remove()
- ... (10 more removed lines; see GitHub link above)
+     var OG, tG, qG, AG, TG, cG, pG, aG, BG, mG, DG, CG, UG, JG, EG, uG, rG, ZG, WG, vG, SG, PG, HG, nG, xG, sG, NG, zG, bG, hG, QG, VF, GF, FF, kF, iF, lF, fF, KF, yF, IF, dF, XF, MF, LF, jF, RF, eF, gF, YF, wF, oF, OF, tF = {};
+ 
+     function qF() {
+       return OG || (OG = 1, tF.isClean = Symbol("isClean"), tF.my = Symbol("my")), tF
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1376-L1421` → after: `L1084-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1084-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1084-L1112) · [Before (L1376-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1376-L1421)

```diff
-     class mG {
-       constructor(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qm;
-         this.urls = void 0, this.urls = new cm(kk, "video URLs", mk, Gk)
-       }
-       reset(kk) {
-         this.urls.reset(kk.flatMap((kk => {
-           var mk;
-           return null !== (mk = function(kk) {
-             return "url" in kk ? null === kk.url ? null : {
-               sequence: kk.sequence,
-               url: kk.url
-             } : void 0 === kk.partUrls ? null : {
-               sequence: kk.sequence,
-               partUrls: kk.partUrls
- ... (30 more removed lines; see GitHub link above)
+ 
+     function AF() {
+       if (qG) return tG;
+       qG = 1;
+       const VV = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+ ... (13 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1424-L1492` → after: `L1115-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1115-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1115-L1249) · [Before (L1424-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1424-L1492)

```diff
-       })()))), Qk.slice(0, hk)
-     }
- 
-     function QG(kk) {
-       const mk = [];
-       let Gk = 0;
-       for (const Zk of kk) mk.push(Gk), Gk += Zk.byteLength;
-       let Qk = 0;
-       const hk = Gk => {
-           for (; mk[Qk] > Gk;) Qk--;
-           for (; Qk + 1 < mk.length && mk[Qk + 1] <= Gk;) Qk++;
-           return kk[Qk][Gk - mk[Qk]]
-         },
-         ck = kk => hk(kk) * 2 ** 24 + 65536 * hk(kk + 1) + 256 * hk(kk + 2) + hk(kk + 3);
-       let xk = 0,
-         Hk = !1,
- ... (53 more removed lines; see GitHub link above)
+         beforeAfter(VV, GV) {
+           let FV;
+           FV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === GV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
+           let kV = VV.parent,
+             iV = 0;
+           for (; kV && "root" !== kV.type;) iV += 1, kV = kV.parent;
+           if (FV.includes("\n")) {
+             let GV = this.raw(VV, null, "indent");
+             if (GV.length)
+               for (let VV = 0; VV < iV; VV++) FV += GV
+           }
+           return FV
+         }
+         block(VV, GV) {
+           let FV, kV = this.raw(VV, "between", "beforeOpen");
+           this.builder(GV + kV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), FV = this.raw(VV, "after")) : FV = this.raw(VV, "after", "emptyBody"), FV && this.builder(FV), this.builder("}", VV, "end")
+ ... (119 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1496-L1511` → after: `L1254-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1254-L1257) · [Before (L1496-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1496-L1511)

```diff
-     function xG(kk, mk) {
-       return `${kk}/${mk}`
-     }
- 
-     function HG(kk) {
-       const mk = function(kk) {
-         return kk.map(((mk, Gk) => {
-           const Qk = kk[Gk + 1];
-           return void 0 === Qk ? mk.endMs : Math.min(mk.endMs, Qk.startMs)
-         }))
-       }(kk);
-       return kk.map(((kk, Gk) => ({
-         ...kk,
-         endMs: mk[Gk]
-       }))).filter((kk => kk.endMs > kk.startMs))
-     }
+     function TF() {
+       if (TG) return AG;
+       TG = 1;
+       let VV = AF();
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1513-L1523` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1259-L1260) · [Before (L1513-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1513-L1523)

```diff
-     function JG(kk, mk) {
-       let Gk = 0,
-         Qk = kk.length - 1;
-       for (; Gk <= Qk;) {
-         const hk = Gk + Qk >> 1,
-           ck = kk[hk];
-         if (mk < ck.startMs) Qk = hk - 1;
-         else {
-           if (!(mk >= ck.endMs)) return ck;
-           Gk = hk + 1
-         }
+       function GV(GV, FV) {
+         new VV(FV).stringify(GV)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1525-L1529` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1262) · [Before (L1525-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1525-L1529)

```diff
-       return null
-     }
- 
-     function dG(kk, mk) {
-       return (mk - kk.startMs) / 1e3
+       return AG = GV, GV.default = GV, AG
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1532-L1534` → after: `L1265-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1265-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1265-L1271) · [Before (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1532-L1534)

```diff
-     function ZG(kk) {
-       return Math.max(.4, .1 * kk)
-     }
+     function cF() {
+       if (pG) return cG;
+       pG = 1;
+       let {
+         isClean: VV,
+         my: GV
+       } = qF(), FV = oG(), kV = AF(), iV = TF();
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1536-L1559` → after: `L1273-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1273-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1273-L1280) · [Before (L1536-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1536-L1559)

```diff
-     function jG(kk) {
-       return Math.max(.0625, Math.min(16, kk))
-     }
-     class MG {
-       constructor(kk, mk, Gk, Qk, hk, ck, xk) {
-         this.still = mk, this.clock = Gk, this.frameDurationS = Qk, this.wallNowMs = hk, this.onLoadFailed = xk, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new cG, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HG(kk), this.segmentUrls = new mG(ck), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
-       get visible() {
- ... (8 more removed lines; see GitHub link above)
+       function lV(VV, GV) {
+         let FV = new VV.constructor;
+         for (let kV in VV) {
+           if (!Object.prototype.hasOwnProperty.call(VV, kV)) continue;
+           if ("proxyCache" === kV) continue;
+           let iV = VV[kV],
+             fV = typeof iV;
+           "parent" === kV && "object" === fV ? GV && (FV[kV] = GV) : "source" === kV ? FV[kV] = iV : Array.isArray(iV) ? FV[kV] = iV.map((VV => lV(VV, FV))) : ("object" === fV && null !== iV && (iV = lV(iV)), FV[kV] = iV)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1562-L1589` → after: `L1284-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1284-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1284-L1292) · [Before (L1562-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1562-L1589)

```diff
-       failedAt(kk) {
-         const mk = JG(this.segments, kk);
-         return null !== mk && this.failed.has(mk.sequence)
-       }
-       replaceSegments(kk, mk) {
-         for (const Gk of this.slots.values()) this.release(Gk);
-         this.slots.clear(), this.failed.clear(), this.segments = HG(kk), this.segmentUrls.reset(this.segments), this.still = mk
-       }
-       update(kk) {
-         var mk, Gk;
-         this.segmentUrls.update(this.segments, kk, this.clock.speed);
-         const Qk = JG(this.segments, kk),
-           hk = function(kk, mk) {
-             const Gk = kk.find((kk => kk.startMs > mk));
-             return void 0 === Gk ? null : Gk.startMs - mk <= ("parts" in Gk ? 15e3 : 8e3) ? Gk : null
-           }(this.segments, kk);
- ... (12 more removed lines; see GitHub link above)
+       class fV {
+         constructor() {
+           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[VV] = !1, this[GV] = !0;
+           for (let VV in FV)
+             if ("nodes" === VV) {
+               this.nodes = [];
+               for (let GV of FV[VV]) "function" === typeof GV.clone ? this.append(GV.clone()) : this.append(GV)
+             } else this[VV] = FV[VV]
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1591-L1605` → after: `L1294-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1294-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1294-L1299) · [Before (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: kk,
-           sumAbsDriftMs: mk,
-           maxAbsDriftMs: Gk,
-           withinOneFrame: Qk,
-           seeks: hk
-         } = this.stats;
-         return {
-           frames: kk,
-           meanAbsDriftMs: 0 === kk ? 0 : mk / kk,
-           maxAbsDriftMs: Gk,
-           withinOneFrame: 0 === kk ? 1 : Qk / kk,
-           seeks: hk
+         addToError(VV) {
+           if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
+             let GV = this.source;
+             VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${GV.input.from}:${GV.start.line}:${GV.start.column}$&`)
+           }
+           return VV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1607-L1614` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1301-L1302) · [Before (L1607-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1607-L1614)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         after(VV) {
+           return this.parent.insertAfter(this, VV), this
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1616-L1655` → after: `L1304-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1304-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1304-L1348) · [Before (L1616-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1616-L1655)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const kk of this.slots.values()) this.release(kk);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(kk, mk) {
-         const {
-           video: Gk
-         } = kk;
-         if (Gk.seeking) return;
-         const {
-           playing: Qk,
-           speed: hk
- ... (24 more removed lines; see GitHub link above)
+         assign() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           for (let GV in VV) this[GV] = VV[GV];
+           return this
+         }
+         before(VV) {
+           return this.parent.insertBefore(this, VV), this
+         }
+         cleanRaws(VV) {
+           delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
+         }
+         clone() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+             GV = lV(this);
+           for (let FV in VV) GV[FV] = VV[FV];
+           return GV
+ ... (29 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1657-L1658` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1350-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1350-L1351) · [Before (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1657-L1658)

```diff
-             kind: "rate",
-             playbackRate: jG(Math.max(.5 * hk, Math.min(1.5 * hk, Hk)))
+             get: (VV, GV) => "proxyOf" === GV ? VV : "root" === GV ? () => VV.root().toProxy() : VV[GV],
+             set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "prop" !== GV && "value" !== GV && "name" !== GV && "params" !== GV && "important" !== GV && "text" !== GV || VV.markDirty()), !0)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1660-L1756` → after: `L1353-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1353-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1353-L1482) · [Before (L1660-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1660-L1756)

```diff
-         }({
-           targetS: mk,
-           currentS: Gk.currentTime,
-           playing: ck,
-           speed: hk,
-           frameDurationS: this.frameDurationS
-         });
-         if ("seek" === xk.kind) {
-           const mk = this.seekLatencyS * hk,
-             Hk = Qk ? ck ? Math.min(mk, ZG(hk) / 2) : mk : 0;
-           kk.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, ck && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Gk.currentTime = Math.max(0, xk.mediaTimeS + Hk)
-         } else "rate" === xk.kind && Math.abs(Gk.playbackRate - xk.playbackRate) > .001 && (Gk.playbackRate = xk.playbackRate);
-         ck && Gk.paused && Gk.currentTime < Gk.duration ? (Gk.playbackRate = jG(hk), Gk.play().catch((kk => {
-           console.warn("Replay video refused to play.", kk)
-         }))) : ck || Gk.paused || Gk.pause()
-       }
- ... (81 more removed lines; see GitHub link above)
+         }
+         markDirty() {
+           if (this[VV]) {
+             this[VV] = !1;
+             let GV = this;
+             for (; GV = GV.parent;) GV[VV] = !1
+           }
+         }
+         next() {
+           if (!this.parent) return;
+           let VV = this.parent.index(this);
+           return this.parent.nodes[VV + 1]
+         }
+         positionBy(VV, GV) {
+           let FV = this.source.start;
+           if (VV.index) FV = this.positionInside(VV.index, GV);
+ ... (114 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1759-L1814` → after: `L1486-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1486-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1486-L1496) · [Before (L1759-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1759-L1814)

```diff
-     const nG = 1 / 30,
-       eG = ["#noa-canvas", "#noa-container"];
-     class XG {
-       constructor(kk, mk) {
-         var Gk, Qk, hk, ck, xk, Hk, Jk, dk;
-         let Zk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.kM);
-           const kk = performance.now();
-           this.applySkips();
-           const mk = this.clock.timeMs();
-           this.annotations.update(mk, this.clock.speed), this.videoLayer.update(mk), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(mk)) : this.domLayer.update(mk, this.clock.playing, kk);
-           const Gk = this.getState();
-           (null === this.lastState || function(kk, mk) {
-             return Object.keys(kk).some((Gk => "positionMs" === Gk ? Math.floor(kk.positionMs / 1e3) !== Math.floor(mk.positionMs / 1e3) : kk[Gk] !== mk[Gk]))
-           }(Gk, this.lastState)) && this.emitState(Gk)
- ... (40 more removed lines; see GitHub link above)
+ 
+     function pF() {
+       if (BG) return aG;
+       BG = 1;
+       let VV = cF();
+       class GV extends VV {
+         constructor(VV) {
+           VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
+             ...VV,
+             value: String(VV.value)
+           }), super(VV), this.type = "decl"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1816-L1827` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1498-L1499) · [Before (L1816-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1816-L1827)

```diff
-       }
-       getState() {
-         const kk = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(kk),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(kk),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1830-L1899` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1502) · [Before (L1830-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1830-L1899)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
-       togglePlay() {
- ... (54 more removed lines; see GitHub link above)
+       return aG = GV, GV.default = GV, aG
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1904-L1913` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1505-L1524) · [Before (L1904-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1904-L1913)

```diff
-     function lG(kk) {
-       let {
-         label: mk,
-         held: Gk,
-         wide: Qk = !1
-       } = kk;
-       return (0, Uk.jsx)("span", {
-         className: `brv-key${Gk?" brv-key-held":""}${Qk?" brv-key-wide":""}`,
-         children: mk
-       })
+     function aF() {
+       if (DG) return mG;
+       DG = 1;
+       return mG = {
+         nanoid: function() {
+           let VV = "",
+             GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; GV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return VV
+         },
+         customAlphabet: function(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let FV = "",
+               kV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GV;
+             for (; kV--;) FV += VV[Math.random() * VV.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1926-L1965` → after: `L1527-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1527-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1527-L1587) · [Before (L1926-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1926-L1965)

```diff
-     function qG(kk) {
-       const [mk, Gk] = (0, Qk.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, Qk.useEffect)((() => {
-         let mk = 0,
-           Qk = "";
-         const hk = () => {
-           mk = requestAnimationFrame(hk);
-           const ck = kk.timeline.toTime(kk.getPositionMs()),
-             {
-               actions: xk,
-               keys: Hk
-             } = kk.input,
-             Mk = function(kk, mk) {
- ... (24 more removed lines; see GitHub link above)
+     function BF() {
+       if (UG) return CG;
+       UG = 1;
+       let {
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         existsSync: FV,
+         readFileSync: kV
+       } = gG, {
+         dirname: iV,
+         join: lV
+       } = gG;
+       class fV {
+         constructor(VV, GV) {
+           if (!1 === GV.map) return;
+ ... (45 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1967-L1976` → after: `L1589-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1589-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1589-L1603) · [Before (L1967-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1967-L1976)

```diff
-               }))
-             }(Hk, ck, UG, gG),
-             ek = `${Mk};${nk.map((kk=>Zk(kk))).join(",")}`;
-           ek !== Qk && (Qk = ek, Gk({
-             bits: Mk,
-             presses: nk
-           }))
-         };
-         return hk(), () => {
-           cancelAnimationFrame(mk)
+               }
+             }
+           } else {
+             if (this.inline) return this.decodeInline(this.annotation);
+             if (this.annotation) {
+               let VV = this.annotation;
+               return FV && (VV = lV(iV(FV), VV)), this.loadFile(VV)
+             }
+           }
+         }
+         startWith(VV, GV) {
+           return !!VV && VV.substr(0, GV.length) === GV
+         }
+         withContent() {
+           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1978` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1605-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1605-L1606) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1978)

```diff
-       }), [kk]), mk
+       }
+       return CG = fV, fV.default = fV, CG
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1981` → after: `L1609-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1609-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1609-L1611) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1981)

```diff
-     function CG(kk) {
+     function mF() {
+       if (EG) return JG;
+       EG = 1;
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1983-L2053` → after: `L1613-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1613-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1613-L1746) · [Before (L1983-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L1983-L2053)

```diff
-         controller: mk,
-         labels: Gk
-       } = kk;
-       const {
-         bits: Qk,
-         presses: hk
-       } = qG(mk), ck = kk => function(kk, mk) {
-         return 0 !== (kk & 1 << xk.indexOf(mk))
-       }(Qk, kk);
-       return (0, Uk.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, Uk.jsx)("div", {
-           className: "brv-input-slot",
-           children: hk.map((kk => {
-             const mk = nk(kk.code);
- ... (55 more removed lines; see GitHub link above)
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         fileURLToPath: FV,
+         pathToFileURL: kV
+       } = gG, {
+         isAbsolute: iV,
+         resolve: lV
+       } = gG, {
+         nanoid: fV
+       } = aF(), KV = gG, yV = oG(), IV = BF(), dV = Symbol("fromOffsetCache"), XV = Boolean(VV && GV), MV = Boolean(lV && iV);
+       class LV {
+         constructor(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (null === VV || "undefined" === typeof VV || "object" === typeof VV && !VV.toString) throw new Error(`PostCSS received ${VV} instead of CSS string`);
+           if (this.css = VV.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, GV.from && (!MV || /^\w+:\/\//.test(GV.from) || iV(GV.from) ? this.file = GV.from : this.file = lV(GV.from)), MV &&  … [truncated]
+ ... (118 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2074` → after: `L1749-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1749-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1749-L1751) · [Before (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2074)

```diff
-     function RG(kk) {
+     function DF() {
+       if (rG) return uG;
+       rG = 1;
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2076-L2084` → after: `L1753-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1753-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1753-L1927) · [Before (L2076-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2076-L2084)

```diff
-         path: mk
-       } = kk;
-       return (0, Uk.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Uk.jsx)("path", {
-           d: mk
-         })
-       })
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         dirname: FV,
+         relative: kV,
+         resolve: iV,
+         sep: lV
+       } = gG, {
+         pathToFileURL: fV
+       } = gG, KV = mF(), yV = Boolean(VV && GV), IV = Boolean(FV && iV && kV && lV);
+       return uG = class {
+         constructor(VV, GV, FV, kV) {
+           this.stringify = VV, this.mapOpts = FV.map || {}, this.root = GV, this.opts = FV, this.css = kV, this.originalCSS = kV, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = ne … [truncated]
+         }
+         addAnnotation() {
+           let VV;
+ ... (159 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2092-L2105` → after: `L1930-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1930-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1930-L1939) · [Before (L2092-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2092-L2105)

```diff
-     function LG(kk) {
-       let {
-         label: mk,
-         onClick: Gk,
-         children: Qk
-       } = kk;
-       return (0, Uk.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: mk,
-         "aria-label": mk,
-         onClick: Gk,
-         children: Qk
-       })
+     function CF() {
+       if (WG) return ZG;
+       WG = 1;
+       let VV = cF();
+       class GV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "comment"
+         }
+       }
+       return ZG = GV, GV.default = GV, ZG
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2108-L2113` → after: `L1942-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1942-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1942-L1951) · [Before (L2108-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2108-L2113)

```diff
-     function iG(kk) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === kk ? document.exitFullscreen() : kk.requestFullscreen()).catch((kk => {
-         console.warn("Couldn't toggle fullscreen.", kk)
-       }))
-     }
+     function UF() {
+       if (SG) return vG;
+       SG = 1;
+       let VV, GV, FV, kV, {
+           isClean: iV,
+           my: lV
+         } = qF(),
+         fV = pF(),
+         KV = CF(),
+         yV = cF();
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2115-L2248` → after: `L1953-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1953-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L1953-L2078) · [Before (L2115-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2115-L2248)

```diff
-     function IG(kk) {
-       let {
-         data: mk,
-         className: Gk,
-         autoPlay: hk = !1,
-         options: ck,
-         labels: xk = oG,
-         onController: Hk
-       } = kk;
-       const Jk = (0, Qk.useRef)(null),
-         dk = (0, Qk.useRef)(null),
-         Zk = (0, Qk.useRef)(ck);
-       Zk.current = ck;
-       const jk = (0, Qk.useRef)(hk);
-       jk.current = hk;
-       const Mk = (0, Qk.useRef)(Hk);
- ... (118 more removed lines; see GitHub link above)
+       function IV(VV) {
+         return VV.map((VV => (VV.nodes && (VV.nodes = IV(VV.nodes)), delete VV.source, VV)))
+       }
+ 
+       function dV(VV) {
+         if (VV[iV] = !1, VV.proxyOf.nodes)
+           for (let GV of VV.proxyOf.nodes) dV(GV)
+       }
+       class XV extends yV {
+         append() {
+           for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+           for (let kV of GV) {
+             let VV = this.normalize(kV, this.last);
+             for (let GV of VV) this.proxyOf.nodes.push(GV)
+           }
+           return this.markDirty(), this
+ ... (110 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2250-L2252` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2080) · [Before (L2250-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2250-L2252)

```diff
-           }(nk, mk, Xk, {
-             root: kk.currentTarget,
-             toggleKeys: Ck
+             return !1 !== kV && GV.walk && (kV = GV.walk(VV)), kV
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2254-L2347` → after: `L2082-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2082-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2082-L2134) · [Before (L2254-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2254-L2347)

```diff
-         },
-         children: [(0, Uk.jsxs)("div", {
-           ref: Jk,
-           className: "brv-viewport",
-           onClick: () => {
-             null === nk || void 0 === nk || nk.togglePlay()
-           },
-           children: [null !== Xk && null !== Xk.notice && (0, Uk.jsx)("div", {
-             className: "brv-overlay",
-             children: xk[Xk.notice]
-           }), null !== nk && pk && Pk && (0, Uk.jsx)(CG, {
-             controller: nk,
-             labels: xk
-           })]
-         }), null !== nk && null !== Xk && (0, Uk.jsxs)(Uk.Fragment, {
-           children: [(0, Uk.jsx)(Rk, {
- ... (78 more removed lines; see GitHub link above)
+         }
+         walkAtRules(VV, GV) {
+           return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
+             if ("atrule" === FV.type && VV.test(FV.name)) return GV(FV, kV)
+           })) : this.walk(((FV, kV) => {
+             if ("atrule" === FV.type && FV.name === VV) return GV(FV, kV)
+           })) : (GV = VV, this.walk(((VV, FV) => {
+             if ("atrule" === VV.type) return GV(VV, FV)
+           })))
+         }
+         walkComments(VV) {
+           return this.walk(((GV, FV) => {
+             if ("comment" === GV.type) return VV(GV, FV)
+           }))
+         }
+         walkDecls(VV, GV) {
+ ... (37 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2352-L2386` → after: `L2137-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2137-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2137-L2146) · [Before (L2352-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2352-L2386)

```diff
-     function SG(kk) {
-       let {
-         gameAnalyticsId: mk,
-         recordingId: Gk,
-         userContext: hk,
-         autoPlay: ck
-       } = kk;
-       const {
-         t: xk
-       } = (0, Lk.F)(), [Hk, Jk] = (0, Qk.useState)({
-         status: "loading"
-       }), [dk, Zk] = (0, Qk.useState)(0), jk = (0, Qk.useMemo)((() => function(kk) {
-         return {
-           play: kk("studio:replayPlay"),
-           pause: kk("studio:replayPause"),
-           speed: kk("studio:replaySpeed"),
- ... (19 more removed lines; see GitHub link above)
+     function JF() {
+       if (HG) return PG;
+       HG = 1;
+       let VV, GV, FV = UF();
+       class kV extends FV {
+         constructor(VV) {
+           super({
+             type: "document",
+             ...VV
+           }), this.nodes || (this.nodes = [])
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2388-L2398` → after: `L2148-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2148-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2148-L2150) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2388-L2398)

```diff
-       }(xk)), [xk]), Mk = (0, Qk.useMemo)((() => ({
-         resourceHosts: vG,
-         loadTelemetryChunk: Sk.z,
-         refreshUrls: async () => (0, Sk.s)(await TG.d.getReplay(hk, mk, Gk)),
-         segmentUrls: {
-           load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, kk, [])).videoSegments,
-           maxSequences: Dk.e
-         },
-         telemetryUrls: {
-           load: async kk => (await TG.d.getReplaySegmentUrls(hk, mk, Gk, [], kk)).telemetrySegments,
-           maxSequences: Dk.k
+         toResult() {
+           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new VV(new GV, this, FV).stringify()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2400-L2455` → after: `L2152-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2152-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2152-L2157) · [Before (L2400-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2400-L2455)

```diff
-       })), [mk, Gk]);
-       return (0, Qk.useEffect)((() => {
-         let kk = !1;
-         return Jk({
-           status: "loading"
-         }), (0, Sk.A)({
-           getReplay: () => TG.d.getReplay(hk, mk, Gk),
-           loadDomEvents: Sk.w,
-           onPreparing: () => {
-             Jk({
-               status: "preparing"
-             })
-           },
-           wait: kk => new Promise((mk => {
-             setTimeout(mk, kk)
-           })),
- ... (40 more removed lines; see GitHub link above)
+       }
+       return kV.registerLazyResult = GV => {
+         VV = GV
+       }, kV.registerProcessor = VV => {
+         GV = VV
+       }, PG = kV, kV.default = kV, PG
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2458-L2476` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2160-L2166) · [Before (L2458-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2458-L2476)

```diff
-     function uG(kk) {
-       let {
-         onPlay: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, Lk.F)();
-       return (0, Uk.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": Gk("general:play"),
-         onClick: mk,
-         children: (0, Uk.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, Uk.jsx)(vk.c, {
-             name: "play"
- ... (3 more removed lines; see GitHub link above)
+     function EF() {
+       if (xG) return nG;
+       xG = 1;
+       let VV = {};
+       return nG = function(GV) {
+         VV[GV] || (VV[GV] = !0, "undefined" !== typeof console && console.warn && console.warn(GV))
+       }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2506-L2536` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2169-L2189) · [Before (L2506-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2506-L2536)

```diff
-     function KG(kk) {
-       let {
-         item: mk,
-         selected: Gk,
-         onSelect: Qk
-       } = kk;
-       const {
-         t: hk
-       } = (0, Lk.F)(), xk = (0, Sk.p)(mk);
-       return (0, Uk.jsxs)("button", {
-         type: "button",
-         className: ck()("StudioReplayListItem", {
-           StudioReplayListItemSelected: Gk
-         }),
-         onClick: Qk,
-         children: [(0, Uk.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+     function uF() {
+       if (NG) return sG;
+       NG = 1;
+       class VV {
+         constructor(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = VV, GV.node && GV.node.source) {
+             let VV = GV.node.rangeBy(GV);
+             this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
+           }
+           for (let FV in GV) this[FV] = GV[FV]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2539-L2564` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2192-L2216) · [Before (L2539-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2539-L2564)

```diff
-     function bG(kk) {
-       let {
-         gameAnalyticsId: mk,
-         userContext: Gk,
-         availability: Qk
-       } = kk;
-       const {
-         t: hk
-       } = (0, Lk.F)();
-       return "on" === Qk ? (0, Uk.jsx)(tG, {
-         gameAnalyticsId: mk,
-         userContext: Gk
-       }) : "failed" === Qk ? (0, Uk.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, Uk.jsx)(vk.c, {
-           name: "face-dizzy"
- ... (10 more removed lines; see GitHub link above)
+     function rF() {
+       if (bG) return zG;
+       bG = 1;
+       let VV = uF();
+       class GV {
+         constructor(VV, GV, FV) {
+           this.processor = VV, this.messages = [], this.root = GV, this.opts = FV, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(GV) {
+           let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           FV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FV.plugin = this.lastPlugin.postcssPlugin);
+           let kV = new VV(GV, FV);
+           return this.messages.push(kV), kV
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2567-L2599` → after: `L2219-L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2219-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2219-L2235) · [Before (L2567-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2567-L2599)

```diff
-     function tG(kk) {
-       var mk, Gk;
-       let {
-         gameAnalyticsId: hk,
-         userContext: xk
-       } = kk;
-       const {
-         t: Hk
-       } = (0, Lk.F)(), Jk = function(kk, mk) {
-         const {
-           t: Gk
-         } = (0, Lk.F)(), [hk, ck] = (0, Qk.useState)({
-           status: "loading"
-         });
-         return (0, Qk.useEffect)((() => {
-           let Qk = !1;
- ... (17 more removed lines; see GitHub link above)
+     function ZF() {
+       if (GF) return VF;
+       GF = 1;
+       let VV = UF();
+       class GV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return VF = GV, GV.default = GV, VV.registerAtRule(GV), VF
+ ... (1 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2601-L2606` → after: `L2237-L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2237-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2237-L2260) · [Before (L2601-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2601-L2606)

```diff
-       function ak(kk) {
-         kk === lk && kk === gk || (Dk.current = null, Pk.current = !0, Ck(!0), pk(kk), Zk((mk => {
-           (0, ik.f)(mk, aG, kk)
-         }), {
-           push: !0
-         }))
+     function WF() {
+       if (kF) return FF;
+       kF = 1;
+       let VV, GV, FV = UF();
+       class kV extends FV {
+         constructor(VV) {
+           super(VV), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(VV, GV, FV) {
+           let kV = super.normalize(VV);
+           if (GV)
+             if ("prepend" === FV) this.nodes.length > 1 ? GV.raws.before = this.nodes[1].raws.before : delete GV.raws.before;
+             else if (this.first !== GV)
+             for (let iV of kV) iV.raws.before = GV.raws.before;
+           return kV
+         }
+ ... (8 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L2609-L2613` → after: `L2269-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L2269-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/335.js#L2269-L11240) · [Before (L2609-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/335.js#L2609-L2613)

```diff
-       function wk(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         gk !== lk && (Dk.current = gk), Zk((Gk => {
-           (0, ik.f)(Gk, aG, gk), (0, ik.f)(Gk, wG, (0, Sk.h)(kk)), mk && (0, ik.f)(Gk, EG, null)
-         }))
+     function vF() {
+       if (lF) return iF;
+       lF = 1;
+       let VV = {
+         comma: GV => VV.split(GV, [","], !0),
+         space: GV => VV.split(GV, [" ", "\n", "\t"]),
+         split(VV, GV, FV) {
+           let kV = [],
+             iV = "",
+             lV = !1,
+             fV = 0,
+             KV = !1,
+             yV = "",
+             IV = !1;
+           for (let dV of VV) IV ? IV = !1 : "\\" === dV ? IV = !0 : KV ? dV === yV && (KV = !1) : '"' === dV || "'" === dV ? (KV = !0, yV = dV) : "(" === dV ? fV += 1 : ")" === dV ? fV > 0 && (fV -= 1) : 0 === fV && GV.includes(dV) && (lV = !0), lV ? ("" !== iV && kV.push(iV.trim … [truncated]
+           return (FV || "" !== iV) && kV.push(iV.trim()), kV
+ ... (8956 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/336.js#L5-L10)

```diff
-   43890: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => vx,
-       h: () => Sx,
-       k: () => ux,
-       m: () => dJ
+   43870: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       PRESET_SOURCES: () => kV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L28-L11240` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/336.js#L9-L37) · [Before (L28-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/336.js#L28-L11240)

```diff
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       Zk = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       jk = {},
-       Mk = {};
- 
-     function nk(kk) {
-       if (jk[kk]) return jk[kk];
- ... (11197 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/337.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/337.js#L4)

```diff
-   43911: (kk, mk, Gk) => {
+   43882: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/337.js#L7-L24) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/337.js#L6)

```diff
-       PRESET_SOURCES: () => Qk
+       FirebaseError: () => kV.b,
+       SDK_VERSION: () => kV.f,
+       _DEFAULT_ENTRY_NAME: () => kV.h,
+       _addComponent: () => kV.k,
+       _addOrOverwriteComponent: () => kV.m,
+       _apps: () => kV.q,
+       _clearComponents: () => kV.t,
+       _components: () => kV.v,
+       _getProvider: () => kV.x,
+       _registerComponent: () => kV.B,
+       _removeServiceInstance: () => kV.E,
+       deleteApp: () => kV.F,
+       getApp: () => kV.M,
+       getApps: () => kV.I,
+       initializeApp: () => kV.Q,
+       onLog: () => kV.S,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L39` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/337.js#L26-L27) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L39)

```diff
-     const Qk = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
- ... (16 more removed lines; see GitHub link above)
+     var kV = FV(43889);
+     (0, kV.W)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/338.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/338.js#L1)

```diff
- /*! For license information please see n07lhx.338.a90d3697.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.338.aa4994e0.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5-L24` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/338.js#L5-L30) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/338.js#L5-L24)

```diff
-   43927: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       FirebaseError: () => Qk.b,
-       SDK_VERSION: () => Qk.e,
-       _DEFAULT_ENTRY_NAME: () => Qk.g,
-       _addComponent: () => Qk.i,
-       _addOrOverwriteComponent: () => Qk.k,
-       _apps: () => Qk.l,
-       _clearComponents: () => Qk.o,
-       _components: () => Qk.p,
-       _getProvider: () => Qk.q,
-       _registerComponent: () => Qk.s,
-       _removeServiceInstance: () => Qk.u,
-       deleteApp: () => Qk.y,
-       getApp: () => Qk.D,
-       getApps: () => Qk.B,
- ... (4 more removed lines; see GitHub link above)
+   43900: (VV, GV, FV) => {
+     FV.d(GV, {
+       $: () => gV,
+       A: () => XV,
+       B: () => dV,
+       D: () => MV,
+       H: () => WV,
+       L: () => jV,
+       P: () => eV,
+       T: () => TV,
+       U: () => YV,
+       Y: () => wV,
+       Z: () => RV,
+       cb: () => BV,
+       e: () => LV,
+       f: () => qV,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L27` → after: `L32-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L32-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/338.js#L32-L1233) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L27)

```diff
-     var Qk = Gk(43929);
-     (0, Qk.M)("firebase", "9.23.0", "app")
+     const kV = function(VV) {
+         const GV = [];
+         let FV = 0;
+         for (let kV = 0; kV < VV.length; kV++) {
+           let iV = VV.charCodeAt(kV);
+           iV < 128 ? GV[FV++] = iV : iV < 2048 ? (GV[FV++] = iV >> 6 | 192, GV[FV++] = 63 & iV | 128) : 55296 === (64512 & iV) && kV + 1 < VV.length && 56320 === (64512 & VV.charCodeAt(kV + 1)) ? (iV = 65536 + ((1023 & iV) << 10) + (1023 & VV.charCodeAt(++kV)), GV[FV++] = iV >> 1 … [truncated]
+         }
+         return GV
+       },
+       iV = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (1186 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see n07lhx.339.4b2ee899.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.339.cb394a16.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L30` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L18) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L30)

```diff
-   43939: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => uk,
-       E: () => jk,
-       F: () => Zk,
-       H: () => Mk,
-       I: () => tk,
-       K: () => ek,
-       O: () => Uk,
-       S: () => ik,
-       T: () => lk,
-       X: () => pk,
-       Y: () => Xk,
-       _: () => gk,
-       ab: () => Sk,
-       b: () => nk,
- ... (10 more removed lines; see GitHub link above)
+   43918: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getAnalytics: () => xG,
+       getGoogleAnalyticsClientId: () => bG,
+       initializeAnalytics: () => sG,
+       isSupported: () => NG,
+       logEvent: () => FF,
+       setAnalyticsCollectionEnabled: () => VF,
+       setConsent: () => kF,
+       setCurrentScreen: () => zG,
+       setDefaultEventParameters: () => GF,
+       setUserId: () => hG,
+       setUserProperties: () => QG,
+       settings: () => HG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L32-L438` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L20-L23) · [Before (L32-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L32-L438)

```diff
-     const Qk = function(kk) {
-         const mk = [];
-         let Gk = 0;
-         for (let Qk = 0; Qk < kk.length; Qk++) {
-           let hk = kk.charCodeAt(Qk);
-           hk < 128 ? mk[Gk++] = hk : hk < 2048 ? (mk[Gk++] = hk >> 6 | 192, mk[Gk++] = 63 & hk | 128) : 55296 === (64512 & hk) && Qk + 1 < kk.length && 56320 === (64512 & kk.charCodeAt(Qk + 1)) ? (hk = 65536 + ((1023 & hk) << 10) + (1023 & kk.charCodeAt(++Qk)), mk[Gk++] = hk >> 1 … [truncated]
-         }
-         return mk
-       },
-       hk = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (391 more removed lines; see GitHub link above)
+     var kV = FV(43889),
+       iV = FV(43909),
+       lV = FV(43900),
+       fV = FV(43897);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L539-L583` → after: `L124-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L124-L129) · [Before (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L539-L583)

```diff
-     class Rk {
-       constructor(kk) {
-         this.container = kk
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((kk => {
-           if (function(kk) {
-               const mk = kk.getComponent();
-               return "VERSION" === (null === mk || void 0 === mk ? void 0 : mk.type)
-             }(kk)) {
-             const mk = kk.getImmediate();
-             return `${mk.library}/${mk.version}`
-           }
-           return null
-         })).filter((kk => kk)).join(" ")
-       }
- ... (29 more removed lines; see GitHub link above)
+     const qV = "@firebase/installations",
+       AV = "0.6.4",
+       TV = 1e4,
+       cV = `w:${AV}`,
+       pV = "FIS_v2",
+       aV = 36e5,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L585-L610` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L131-L136) · [Before (L585-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L585-L610)

```diff
-         [Pk]: "fire-core",
-         [Ik]: "fire-core-compat",
-         [vk]: "fire-analytics",
-         [Tk]: "fire-analytics-compat",
-         [uk]: "fire-app-check",
-         [Sk]: "fire-app-check-compat",
-         [Dk]: "fire-auth",
-         [ak]: "fire-auth-compat",
-         [wk]: "fire-rtdb",
-         [Ek]: "fire-rtdb-compat",
-         [Yk]: "fire-fn",
-         [Ok]: "fire-fn-compat",
-         [Kk]: "fire-iid",
-         [bk]: "fire-iid-compat",
-         [tk]: "fire-fcm",
-         [Bk]: "fire-fcm-compat",
- ... (10 more removed lines; see GitHub link above)
+         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
+         "not-registered": "Firebase Installation is not registered.",
+         "installation-not-found": "Firebase Installation not found.",
+         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
+         "app-offline": "Could not process request. Application offline.",
+         "delete-pending-registration": "Can't delete installation while there is a pending registration request."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L612-L613` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L138) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L612-L613)

```diff
-       mm = new Map,
-       Gm = new Map;
+       mV = new lV.f("installations", "Installations", BV);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L615-L620` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L140-L141) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L615-L620)

```diff
-     function Qm(kk, mk) {
-       try {
-         kk.container.vGk(mk)
-       } catch (Gk) {
-         ik.debug(`Component ${mk.name} failed to register with FirebaseApp ${kk.name}`, Gk)
-       }
+     function DV(VV) {
+       return VV instanceof lV.h && VV.code.includes("request-failed")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L623-L624` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L144-L148) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L623-L624)

```diff
-     function hm(kk, mk) {
-       kk.container.addOrOverwriteComponent(mk)
+     function CV(VV) {
+       let {
+         projectId: GV
+       } = VV;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${GV}/installations`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L628-L632` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L152-L158) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L628-L632)

```diff
-       const mk = kk.name;
-       if (Gm.has(mk)) return ik.debug(`There were multiple attempts to register component ${mk}.`), !1;
-       Gm.set(mk, kk);
-       for (const Gk of mm.values()) Qm(Gk, kk);
-       return !0
+       return {
+         token: VV.token,
+         requestStatus: 2,
+         expiresIn: (GV = VV.expiresIn, Number(GV.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var GV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L634-L639` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L160-L167) · [Before (L634-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L634-L639)

```diff
- 
-     function xm(kk, mk) {
-       const Gk = kk.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return Gk && Gk.triggerHeartbeat(), kk.container.getProvider(mk)
+     async function JV(VV, GV) {
+       const FV = (await GV.json()).error;
+       return mV.create("request-failed", {
+         requestName: VV,
+         serverCode: FV.code,
+         serverMessage: FV.message,
+         serverStatus: FV.status
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L642-L644` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L170-L178) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L642-L644)

```diff
-     function Hm(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sk;
-       xm(kk, mk).clearInstance(Gk)
+     function EV(VV) {
+       let {
+         apiKey: GV
+       } = VV;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": GV
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L647-L648` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L181-L188) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L647-L648)

```diff
-     function Jm() {
-       Gm.clear()
+     function uV(VV, GV) {
+       let {
+         refreshToken: FV
+       } = GV;
+       const kV = EV(VV);
+       return kV.append("Authorization", function(VV) {
+         return `${pV} ${VV}`
+       }(FV)), kV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L650-L696` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L190-L192) · [Before (L650-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L650-L696)

```diff
-     const dm = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       Zm = new ck.c("app", "Firebase", dm);
-     class jm {
-       constructor(kk, mk, Gk) {
- ... (31 more removed lines; see GitHub link above)
+     async function rV(VV) {
+       const GV = await VV();
+       return GV.status >= 500 && GV.status < 600 ? VV() : GV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L701-L727` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L196-L198) · [Before (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L701-L727)

```diff
-       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Gk = kk;
-       if ("object" !== typeof mk) {
-         mk = {
-           name: mk
-         }
-       }
-       const hk = Object.assign({
-           name: sk,
-           automaticDataCollectionEnabled: !1
-         }, mk),
-         xk = hk.name;
-       if ("string" !== typeof xk || !xk) throw Zm.create("bad-app-name", {
-         appName: String(xk)
-       });
-       if (Gk || (Gk = (0, ck.E)()), !Gk) throw Zm.create("no-options");
- ... (11 more removed lines; see GitHub link above)
+       return new Promise((GV => {
+         setTimeout(GV, VV)
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L731-L737` → after: `L203-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L203-L214) · [Before (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L731-L737)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sk;
-       const mk = mm.get(kk);
-       if (!mk && kk === sk && (0, ck.E)()) return nm();
-       if (!mk) throw Zm.create("no-app", {
-         appName: kk
-       });
-       return mk
+       try {
+         const VV = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(VV), VV[0] = 112 + VV[0] % 16;
+         const GV = function(VV) {
+           const GV = (FV = VV, btoa(String.fromCharCode(...FV)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var FV;
+           return GV.substr(0, 22)
+         }(VV);
+         return WV.test(GV) ? GV : ""
+       } catch (VV) {
+         return ""
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L740-L745` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L217-L218) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L740-L745)

```diff
-     function Xm() {
-       return Array.from(mm.values())
-     }
-     async function Um(kk) {
-       const mk = kk.name;
-       mm.has(mk) && (mm.delete(mk), await Promise.all(kk.container.getProviders().map((kk => kk.delete()))), kk.isDeleted = !0)
+     function SV(VV) {
+       return `${VV.appName}!${VV.appId}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L748-L761` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L222-L232) · [Before (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L748-L761)

```diff
-     function gm(kk, mk, Gk) {
-       var hk;
-       let ck = null !== (hk = km[kk]) && void 0 !== hk ? hk : kk;
-       Gk && (ck += `-${Gk}`);
-       const xk = ck.match(/\s|\//),
-         Hk = mk.match(/\s|\//);
-       if (xk || Hk) {
-         const kk = [`Unable to register library "${ck}" with version "${mk}":`];
-         return xk && kk.push(`library name "${ck}" contains illegal characters (whitespace or "/")`), xk && Hk && kk.push("and"), Hk && kk.push(`version name "${mk}" contains illegal characters (whitespace or "/")`), void ik.warn(kk.join(" "))
-       }
-       cm(new Qk.i(`${ck}-version`, (() => ({
-         library: ck,
-         version: mk
-       })), "VERSION"))
+     function HV(VV, GV) {
+       const FV = SV(VV);
+       nV(FV, GV),
+         function(VV, GV) {
+           const FV = sV();
+           FV && FV.postMessage({
+             key: VV,
+             fid: GV
+           });
+           NV()
+         }(FV, GV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L765-L766` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L236-L238) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L765-L766)

```diff
-       if (null !== kk && "function" !== typeof kk) throw Zm.create("invalid-log-argument");
-       (0, hk.i)(kk, mk)
+       const FV = PV.get(VV);
+       if (FV)
+         for (const kV of FV) kV(GV)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L769-L770` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L242-L245) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L769-L770)

```diff
-     function pm(kk) {
-       (0, hk.h)(kk)
+     function sV() {
+       return !xV && "BroadcastChannel" in self && (xV = new BroadcastChannel("[Firebase] FID Change"), xV.onmessage = VV => {
+         nV(VV.data.key, VV.data.fid)
+       }), xV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L772` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L247-L251) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L772)

```diff
-     const qm = "firebase-heartbeat-store";
+ 
+     function NV() {
+       0 === PV.size && xV && (xV.close(), xV = null)
+     }
+     const zV = "firebase-installations-store";
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L786-L788` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L265-L267) · [Before (L786-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L786-L788)

```diff
-           Qk(Uk(xk.result), kk.oldVersion, kk.newVersion, Uk(xk.transaction), kk)
-         })), Gk && xk.addEventListener("blocked", (kk => Gk(kk.oldVersion, kk.newVersion, kk))), Hk.then((kk => {
-           ck && kk.addEventListener("close", (() => ck())), hk && kk.addEventListener("versionchange", (kk => hk(kk.oldVersion, kk.newVersion, kk)))
+           kV(gV(fV.result), VV.oldVersion, VV.newVersion, gV(fV.transaction))
+         })), FV && fV.addEventListener("blocked", (() => FV())), KV.then((VV => {
+           lV && VV.addEventListener("close", (() => lV())), iV && VV.addEventListener("versionchange", (() => iV()))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L790` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L269) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L790)

```diff
-       }("firebase-heartbeat-database", 1, {
+       }("firebase-installations-database", 1, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L794-L798` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L273) · [Before (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L794-L798)

```diff
-       }).catch((kk => {
-         throw Zm.create("idb-open", {
-           originalErrorMessage: kk.message
-         })
-       }))), Cm
+       })), bV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L801-L813` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L276-L280) · [Before (L801-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L801-L813)

```diff
-       try {
-         const Gk = (await om()).transaction(qm, "readwrite"),
-           Qk = Gk.objectStore(qm);
-         await Qk.put(mk, Pm(kk)), await Gk.done
-       } catch (Gk) {
-         if (Gk instanceof ck.d) ik.warn(Gk.message);
-         else {
-           const kk = Zm.create("idb-set", {
-             originalErrorMessage: null === Gk || void 0 === Gk ? void 0 : Gk.message
-           });
-           ik.warn(kk.message)
-         }
-       }
+       const FV = SV(VV),
+         kV = (await hV()).transaction(zV, "readwrite"),
+         iV = kV.objectStore(zV),
+         lV = await iV.get(FV);
+       return await iV.put(GV, FV), await kV.done, lV && lV.fid === GV.fid || HV(VV, GV.fid), GV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L815-L817` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L282-L285) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L815-L817)

```diff
- 
-     function Pm(kk) {
-       return `${kk.name}!${kk.options.appId}`
+     async function VG(VV) {
+       const GV = SV(VV),
+         FV = (await hV()).transaction(zV, "readwrite");
+       await FV.objectStore(zV).delete(GV), await FV.done
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L819-L851` → after: `L287-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L287-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L287-L310) · [Before (L819-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L819-L851)

```diff
-     class Lm {
-       constructor(kk) {
-         this.container = kk, this._heartbeatsCache = null;
-         const mk = this.container.getProvider("app").getImmediate();
-         this.SGk = new Im(mk), this._heartbeatsCachePromise = this.SGk.read().then((kk => (this._heartbeatsCache = kk, kk)))
-       }
-       async triggerHeartbeat() {
-         const kk = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           mk = im();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== mk && !this._heartbeatsCache.heartbeats.some((kk => kk.date === mk))) return this._heartbeatsCache.heartbeats.push({
-           date: mk,
-           agent: kk
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((kk => {
-           const mk = new Date(kk.date).valueOf();
-           return Date.now() - mk <= 2592e6
-         })), this.SGk.overwrite(this._heartbeatsCache)
- ... (17 more removed lines; see GitHub link above)
+     async function GG(VV, GV) {
+       const FV = SV(VV),
+         kV = (await hV()).transaction(zV, "readwrite"),
+         iV = kV.objectStore(zV),
+         lV = await iV.get(FV),
+         fV = GV(lV);
+       return void 0 === fV ? await iV.delete(FV) : await iV.put(fV, FV), await kV.done, !fV || lV && lV.fid === fV.fid || HV(VV, fV.fid), fV
+     }
+     async function FG(VV) {
+       let GV;
+       const FV = await GG(VV.appConfig, (FV => {
+         const kV = function(VV) {
+             const GV = VV || {
+               fid: vV(),
+               registrationStatus: 0
+             };
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L860` → after: `L313-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L313-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/339.js#L313-L370) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/339.js#L860)

```diff
-               Qk = Qk.slice(1)
+               const FV = {
+                   fid: GV.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 kV = async function(VV, GV) {
+                   try {
+                     const FV = await async function(VV, GV) {
+                       let {
+                         appConfig: FV,
+                         heartbeatServiceProvider: kV
+                       } = VV, {
+                         fid: iV
+                       } = GV;
+                       const lV = CV(FV),
+                         fV = EV(FV),
+ ... (42 more added lines; see GitHub link above)
```
