# Changed — Bundle Modifications Report (Part 215 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `215 / 235` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 214](part-214.md) · [Part 216 →](part-216.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (553 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 304. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4951` → after: `L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4951) · [Before (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4951)

```diff
-             ~IF ? KF.splice(IF + 1) : KF.push(this), ~IF ? sF.splice(IF, 1 / 0, FF) : sF.push(FF), ~KF.indexOf(cF) && (cF = KF[0] === cF ? "[Circular ~]" : "[Circular ~." + sF.slice(0, KF.indexOf(cF)).join(".") + "]")
+             ~qs ? Ps.splice(qs + 1) : Ps.push(this), ~qs ? as.splice(qs, 1 / 0, ss) : as.push(ss), ~Ps.indexOf(Ms) && (Ms = Ps[0] === Ms ? "[Circular ~]" : "[Circular ~." + as.slice(0, Ps.indexOf(Ms)).join(".") + "]")
```

#### 305. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return IF.stringLengthLimit && cF.length > IF.stringLengthLimit && (cF = `${cF.slice(0,IF.stringLengthLimit)}...`), cF
+             return qs.stringLengthLimit && Ms.length > qs.stringLengthLimit && (Ms = `${Ms.slice(0,qs.stringLengthLimit)}...`), Ms
```

#### 306. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4980-L4981` → after: `L4980-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4980-L4981) · [Before (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4980-L4981)

```diff
-           sF = KF.logger;
-         if (!sF) return () => {};
+           as = Ps.logger;
+         if (!as) return () => {};
```

#### 307. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4983` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4983) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4983)

```diff
-         AF = "string" == typeof sF ? cF[sF] : sF;
+         Ys = "string" == typeof as ? Ms[as] : as;
```

#### 308. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5000-L5002` → after: `L5000-L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5000-L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5000-L5002) · [Before (L5000-L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5000-L5002)

```diff
-           const sF = cF => {
-             let IF, sF;
-             cF.reason instanceof Error ? (IF = cF.reason, sF = [EK(`Uncaught (in promise) ${IF.name}: ${IF.message}`, KF.stringifyOptions)]) : (IF = new Error, sF = [EK("Uncaught (in promise)", KF.stringifyOptions), EK(cF.reason, KF.stringifyOptions)]), FF({
+           const as = Ms => {
+             let qs, as;
+             Ms.reason instanceof Error ? (qs = Ms.reason, as = [jP(`Uncaught (in promise) ${qs.name}: ${qs.message}`, Ps.stringifyOptions)]) : (qs = new Error, as = [jP("Uncaught (in promise)", Ps.stringifyOptions), jP(Ms.reason, Ps.stringifyOptions)]), ss({
```

#### 309. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5005` → after: `L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5005) · [Before (L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5005)

```diff
-               payload: sF
+               payload: as
```

#### 310. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5008-L5009` → after: `L5008-L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5008-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5008-L5009) · [Before (L5008-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5008-L5009)

```diff
-           cF.addEventListener("unhandledrejection", sF), oF.push((() => {
-             cF.removeEventListener("unhandledrejection", sF)
+           Ms.addEventListener("unhandledrejection", as), Fs.push((() => {
+             Ms.removeEventListener("unhandledrejection", as)
```

#### 311. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5018` → after: `L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5018) · [Before (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5018)

```diff
-           return cF[IF] ? function(sF, AF) {
+           return Ms[qs] ? function(as, Ys) {
```

#### 312. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5020-L5021` → after: `L5020-L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5020-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5020-L5021) · [Before (L5020-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5020-L5021)

```diff
-               if (!(AF in sF)) return () => {};
-               const oF = sF[AF],
+               if (!(Ys in as)) return () => {};
+               const Fs = as[Ys],
```

#### 313. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5025` → after: `L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5025) · [Before (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5025)

```diff
-                 GF = (sF => function() {
+                 Xs = (as => function() {
```

#### 314. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5027` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5027) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5027)

```diff
-                   if (sF.apply(cF, oF), bF && !("assert" === IF && oF[0] || iF)) {
+                   if (as.apply(Ms, Fs), vs && !("assert" === qs && Fs[0] || gs)) {
```

#### 315. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5031` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5031) · [Before (L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5031)

```diff
-                         sF = ("assert" === IF ? oF.slice(1) : oF).map((FF => EK(FF, KF.stringifyOptions)));
+                         as = ("assert" === qs ? Fs.slice(1) : Fs).map((ss => jP(ss, Ps.stringifyOptions)));
```

#### 316. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5035` → after: `L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5035) · [Before (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5035)

```diff
-                         payload: sF
+                         payload: as
```

#### 317. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5042` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5042) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5042)

```diff
-                       sF.apply(cF, ["rrweb logger error:", FF, ...oF])
+                       as.apply(Ms, ["rrweb logger error:", ss, ...Fs])
```

#### 318. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5060-L5061` → after: `L5060-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5060-L5061) · [Before (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5060-L5061)

```diff
-               })), sF[AF] = GF, () => {
-                 if (sF[AF] === GF) return void(sF[AF] = rF.next);
+               })), as[Ys] = Xs, () => {
+                 if (as[Ys] === Xs) return void(as[Ys] = zs.next);
```

#### 319. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof FF ? null !== (cF = FF.__rrweb_layer__) && void 0 !== cF ? cF : FF.__posthog_layer__ : void 0
+                   return "function" == typeof ss ? null !== (Ms = ss.__rrweb_layer__) && void 0 !== Ms ? Ms : ss.__posthog_layer__ : void 0
```

#### 320. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5066` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5066) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5066)

```diff
-                 let cF = sF[AF],
+                 let Ms = as[Ys],
```

#### 321. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const ss = null != vK ? vK : {},
+       const ba = null != Ma ? Ma : {},
```

#### 322. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5103-L5104` → after: `L5103-L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5103-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5103-L5104) · [Before (L5103-L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5103-L5104)

```diff
-       function Vs(FF, cF, IF, KF, sF) {
-         return cF > IF && (KF.warn("min cannot be greater than max."), cF = IF), zs(FF) ? FF > IF ? (KF.warn(" cannot be  greater than max: " + IF + ". Using max value instead."), IF) : cF > FF ? (KF.warn(" cannot be less than min: " + cF + ". Using min value instead."), cF) : FF … [truncated]
+       function Ga(ss, Ms, qs, Ps, as) {
+         return Ms > qs && (Ps.warn("min cannot be greater than max."), Ms = qs), ia(ss) ? ss > qs ? (Ps.warn(" cannot be  greater than max: " + qs + ". Using max value instead."), qs) : Ms > ss ? (Ps.warn(" cannot be less than min: " + Ms + ". Using min value instead."), Ms) : ss … [truncated]
```

#### 323. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5118-L5119` → after: `L5118-L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5118-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5118-L5119) · [Before (L5118-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5118-L5119)

```diff
-           let sF = this.C[KF];
-           return sF ? this.F(sF, IF) : (sF = {
+           let as = this.C[Ps];
+           return as ? this.F(as, qs) : (as = {
```

#### 324. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5122` → after: `L5122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5122) · [Before (L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5122)

```diff
-           }, this.C[KF] = sF), 0 === sF.tokens || (sF.tokens--, 0 === sF.tokens && (null === (cF = this.I) || void 0 === cF || cF.call(this, FF)), 0 === sF.tokens)
+           }, this.C[Ps] = as), 0 === as.tokens || (as.tokens--, 0 === as.tokens && (null === (Ms = this.I) || void 0 === Ms || Ms.call(this, ss)), 0 === as.tokens)
```

#### 325. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(ps, `Native gzip produced invalid output: ${FF}`)
+           }(Qa, `Native gzip produced invalid output: ${ss}`)
```

#### 326. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5153-L5154` → after: `L5153-L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5153-L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5153-L5154) · [Before (L5153-L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5153-L5154)

```diff
-           const sF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
-           sF.getUint32(0, !0) !== (FF => {
+           const as = new DataView(yield ss.slice(ss.size - 8).arrayBuffer());
+           as.getUint32(0, !0) !== (ss => {
```

#### 327. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5170` → after: `L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5170) · [Before (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5170)

```diff
-           sF.getUint32(4, !0) !== AF && Ms("invalid-size")
+           as.getUint32(4, !0) !== Ys && Ea("invalid-size")
```

#### 328. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5183-L5184` → after: `L5183-L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5183-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5183-L5184) · [Before (L5183-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5183-L5184)

```diff
-               sF = IF.writable.getWriter(),
-               uF = sF.write(cF).then((() => sF.close())).catch((KF = AF((function*(FF) {
+               as = qs.writable.getWriter(),
+               bs = as.write(Ms).then((() => as.close())).catch((Ps = Ys((function*(ss) {
```

#### 329. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5186` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5186) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5186)

```diff
-                   yield sF.abort(FF)
+                   yield as.abort(ss)
```

#### 330. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5209` → after: `L5209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5209) · [Before (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5209)

```diff
-         as = function(FF) {
+         na = function(ss) {
```

#### 331. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5221` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5221) · [Before (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5221)

```diff
-               for (var sF = arguments.length, AF = new Array(sF > 1 ? sF - 1 : 0), uF = 1; uF < sF; uF++) AF[uF - 1] = arguments[uF];
+               for (var as = arguments.length, Ys = new Array(as > 1 ? as - 1 : 0), bs = 1; bs < as; bs++) Ys[bs - 1] = arguments[bs];
```

#### 332. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               IF.error(`You must initialize PostHog before calling ${FF}`)
+               qs.error(`You must initialize PostHog before calling ${ss}`)
```

#### 333. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (cF, IF) => as(`${FF} ${cF}`, IF)
+             createLogger: (Ms, qs) => na(`${ss} ${Ms}`, qs)
```

#### 334. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5251` → after: `L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5251) · [Before (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5251)

```diff
-         qs = as("[PostHog.js]"),
+         Ia = na("[PostHog.js]"),
```

#### 335. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5264` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5264) · [Before (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5264)

```diff
-           capture: sF = !1,
+           capture: as = !1,
```

#### 336. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != KF ? KF : {};
+         } = null != Ps ? Ps : {};
```

#### 337. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5268)

```diff
-           capture: sF,
+           capture: as,
```

#### 338. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (os(FF)) return null !== (cF = FF.__posthog_layer__) && void 0 !== cF ? cF : FF.__rrweb_layer__
+           if (Xa(ss)) return null !== (Ms = ss.__posthog_layer__) && void 0 !== Ms ? Ms : ss.__rrweb_layer__
```

#### 339. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5289)

```diff
-             sF = IF((function() {
+             as = qs((function() {
```

#### 340. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5293` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5293) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5293)

```diff
-           return os(sF) && (sF.prototype = sF.prototype || {}, Object.defineProperties(sF, {
+           return Xa(as) && (as.prototype = as.prototype || {}, Object.defineProperties(as, {
```

#### 341. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5302-L5303` → after: `L5302-L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5302-L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5302-L5303) · [Before (L5302-L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5302-L5303)

```diff
-           })), FF[cF] = sF, () => {
-             if (FF[cF] === sF) return void(FF[cF] = KF.next);
+           })), ss[Ms] = as, () => {
+             if (ss[Ms] === as) return void(ss[Ms] = Ps.next);
```

#### 342. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5307)

```diff
-               if (AF.next === sF) return void(AF.next = KF.next);
+               if (Ys.next === as) return void(Ys.next = Ps.next);
```

#### 343. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5325` → after: `L5325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5325) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5325)

```diff
-           sF = {
+           as = {
```

#### 344. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5329` → after: `L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5329) · [Before (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5329)

```diff
-         if (!(null === (IF = cF.payloadHostDenyList) || void 0 === IF ? void 0 : IF.length) || !(null == KF ? void 0 : KF.trim().length)) return sF;
+         if (!(null === (qs = Ms.payloadHostDenyList) || void 0 === qs ? void 0 : qs.length) || !(null == Ps ? void 0 : Ps.trim().length)) return as;
```

#### 345. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5335` → after: `L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5335) · [Before (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5335)

```diff
-         return sF
+         return as
```

#### 346. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return ks(FF) && FF ? FF : cF
+             return Ba(ss) && ss ? ss : Ms
```

#### 347. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5365-L5366` → after: `L5365-L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5365-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5365-L5366) · [Before (L5365-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5365-L5366)

```diff
-           let sF = FF.charCodeAt(KF) - 48;
-           IF && (sF *= 2, sF > 9 && (sF -= 9)), cF += sF, IF = !IF
+           let as = ss.charCodeAt(Ps) - 48;
+           qs && (as *= 2, as > 9 && (as -= 9)), Ms += as, qs = !qs
```

#### 348. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(vs, null !== (cF = FF.payloadSizeLimitBytes) && void 0 !== cF ? cF : vs)
+         return Math.min(ma, null !== (Ms = ss.payloadSizeLimitBytes) && void 0 !== Ms ? Ms : ma)
```

#### 349. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5403)

```diff
-         let sF = (null == cF ? void 0 : cF["content-length"]) || function(FF) {
+         let as = (null == Ms ? void 0 : Ms["content-length"]) || function(ss) {
```

#### 350. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return ks(sF) && (sF = parseInt(sF)), sF > IF ? `[SessionRecording] ${KF} body too large to record (${sF} bytes)` : FF
+         return Ba(as) && (as = parseInt(as)), as > qs ? `[SessionRecording] ${Ps} body too large to record (${as} bytes)` : ss
```

#### 351. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5486` → after: `L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5486) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5486)

```diff
-           url: sF
+           url: as
```

#### 352. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5501` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5501) · [Before (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5501)

```diff
-           }(sF)) return !1;
+           }(as)) return !1;
```

#### 353. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return Bs(uF) ? uF : AF(uF)
+         return Da(bs) ? bs : Ys(bs)
```

#### 354. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5509` → after: `L5509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5509) · [Before (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5509)

```diff
-       function tA(FF, cF, IF, KF, sF) {
+       function GY(ss, Ms, qs, Ps, as) {
```

#### 355. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5514` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5514) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5514)

```diff
-         return RA = AF((function*(FF, cF, IF, KF, sF) {
+         return ZY = Ys((function*(ss, Ms, qs, Ps, as) {
```

#### 356. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5523-L5524` → after: `L5523-L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5523-L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5523-L5524) · [Before (L5523-L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5523-L5524)

```diff
-           }(FF.performance.getEntriesByName(IF), (FF => kA(FF) && FF.initiatorType === cF && (Gs(KF) || FF.startTime >= KF) && (Gs(sF) || sF >= FF.startTime)));
-           return uF || (yield new Promise((FF => setTimeout(FF, 50 * AF))), tA(FF, cF, IF, KF, sF, AF + 1))
+           }(ss.performance.getEntriesByName(qs), (ss => dY(ss) && ss.initiatorType === Ms && (oa(Ps) || ss.startTime >= Ps) && (oa(as) || as >= ss.startTime)));
+           return bs || (yield new Promise((ss => setTimeout(ss, 50 * Ys))), GY(ss, Ms, qs, Ps, as, Ys + 1))
```

#### 357. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5536` → after: `L5536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5536) · [Before (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5536)

```diff
-           hostname: sF,
+           hostname: as,
```

#### 358. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5539` → after: `L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5539) · [Before (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5539)

```diff
-         if (AF) return sF + " is in deny list";
+         if (Ys) return as + " is in deny list";
```

#### 359. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5544) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5544)

```diff
-           const sF = [];
+           const as = [];
```

#### 360. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5546-L5547` → after: `L5546-L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5546-L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5546-L5547) · [Before (L5546-L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5546-L5547)

```diff
-             Gs(FF) || Gs(KF) || "undefined" === KF || (cF = encodeURIComponent((FF => FF instanceof File)(FF) ? FF.name : FF.toString()), IF = encodeURIComponent(KF), sF[sF.length] = IF + "=" + cF)
-           })), sF.join(KF)
+             oa(ss) || oa(Ps) || "undefined" === Ps || (Ms = encodeURIComponent((ss => ss instanceof File)(ss) ? ss.name : ss.toString()), qs = encodeURIComponent(Ps), as[as.length] = qs + "=" + Ms)
+           })), as.join(Ps)
```

#### 361. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5560` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5560) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5560)

```diff
-           method: sF,
+           method: as,
```

#### 362. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5579` → after: `L5579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5579) · [Before (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5579)

```diff
-             method: sF,
+             method: as,
```

#### 363. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${LA}: ${FF}`
+         return `${SY}: ${ss}`
```

#### 364. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${FF} bytes)`
+         return `[SessionReplay] Body too large to record (> ${ss} bytes)`
```

#### 365. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5630-L5632` → after: `L5630-L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5630-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5630-L5632) · [Before (L5630-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5630-L5632)

```diff
-             const sF = null === (IF = FF.headers) || void 0 === IF || null === (KF = IF.get) || void 0 === KF ? void 0 : KF.call(IF, "content-length");
-             if (!sF) return !1;
-             const AF = parseInt(sF, 10);
+             const as = null === (qs = ss.headers) || void 0 === qs || null === (Ps = qs.get) || void 0 === Ps ? void 0 : Ps.call(qs, "content-length");
+             if (!as) return !1;
+             const Ys = parseInt(as, 10);
```

#### 366. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5639` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5639) · [Before (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5639)

```diff
-             let KF, sF = !1;
+             let Ps, as = !1;
```

#### 367. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5648) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5648)

```diff
-               sF || (sF = !0, clearTimeout(iF), AF(), IF(FF))
+               as || (as = !0, clearTimeout(gs), Ys(), qs(ss))
```

#### 368. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5679` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5679) · [Before (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5679)

```diff
-                 if (sF) AF();
+                 if (as) Ys();
```

#### 369. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5683` → after: `L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5683) · [Before (L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5683)

```diff
-                   for (const sF of FF) IF.set(sF, KF), KF += sF.byteLength;
+                   for (const as of ss) qs.set(as, Ps), Ps += as.byteLength;
```

#### 370. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5711` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5711) · [Before (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5711)

```diff
-             hostname: sF,
+             hostname: as,
```

#### 371. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5714` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5714) · [Before (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5714)

```diff
-           return AF ? Promise.resolve(sF + " is in deny list") : aA(cF, IF)
+           return Ys ? Promise.resolve(as + " is in deny list") : KY(Ms, qs)
```

#### 372. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5729` → after: `L5729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5729) · [Before (L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5729)

```diff
-           const sF = function(FF) {
+           const as = function(ss) {
```

#### 373. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5735` → after: `L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5735) · [Before (L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5735)

```diff
-             var sF;
+             var as;
```

#### 374. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5737` → after: `L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5737) · [Before (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5737)

```diff
-             const AF = null === (sF = cF.headers.get("Content-Type")) || void 0 === sF ? void 0 : sF.toLowerCase(),
+             const Ys = null === (as = Ms.headers.get("Content-Type")) || void 0 === as ? void 0 : as.toLowerCase(),
```

#### 375. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (AF && uF) return `Content-Type ${AF} is not supported`;
+             if (Ys && bs) return `Content-Type ${Ys} is not supported`;
```

#### 376. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5750` → after: `L5750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5750) · [Before (L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5750)

```diff
-           return Qs(sF) ? aA(cF, IF) : Promise.resolve(sF)
+           return Oa(as) ? KY(Ms, qs) : Promise.resolve(as)
```

#### 377. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5758` → after: `L5758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5758) · [Before (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5758)

```diff
-         const sF = IF ? Object.assign({}, cA, IF) : cA;
+         const as = qs ? Object.assign({}, MY, qs) : MY;
```

#### 378. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5770` → after: `L5770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5770) · [Before (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5770)

```diff
-                 KF = sF.maskRequestFn(FF)
+                 Ps = as.maskRequestFn(ss)
```

#### 379. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5795-L5797` → after: `L5795-L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5795-L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5795-L5797) · [Before (L5795-L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5795-L5797)

```diff
-               sF = null == KF ? void 0 : KF.supportedEntryTypes;
-             if (!KF || !bs(sF)) return;
-             const AF = sF.filter((FF => IF.performanceEntryTypeToObserve.includes(FF)));
+               as = null == Ps ? void 0 : Ps.supportedEntryTypes;
+             if (!Ps || !za(as)) return;
+             const Ys = as.filter((ss => qs.performanceEntryTypeToObserve.includes(ss)));
```

#### 380. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5814-L5815` → after: `L5814-L5815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5814-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5814-L5815) · [Before (L5814-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5814-L5815)

```diff
-           }(bF, cF, sF),
-           rF = sF.recordHeaders || sF.recordBody;
+           }(vs, Ms, as),
+           zs = as.recordHeaders || as.recordBody;
```

#### 381. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5822` → after: `L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5822) · [Before (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5822)

```diff
-             sF = BA("response", IF.recordHeaders),
+             as = JY("response", qs.recordHeaders),
```

#### 382. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5856-L5858` → after: `L5856-L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5856-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5856-L5858) · [Before (L5856-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5856-L5858)

```diff
-                         sF = cF.join(": ");
-                       IF && (KF[IF] = sF)
-                     })), sF && (bF.responseHeaders = KF), VA({
+                         as = Ms.join(": ");
+                       qs && (Ps[qs] = as)
+                     })), as && (vs.responseHeaders = Ps), tY({
```

#### 383. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5891` → after: `L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5891) · [Before (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5891)

```diff
-         }(bF, cF, sF), kF = !0 === sF.captureFetchSynchronously ? function(FF, cF, IF) {
+         }(vs, Ms, as), ds = !0 === as.captureFetchSynchronously ? function(ss, Ms, qs) {
```

#### 384. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5894` → after: `L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5894) · [Before (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5894)

```diff
-             sF = BA("response", IF.recordHeaders),
+             as = JY("response", qs.recordHeaders),
```

#### 385. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5933` → after: `L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5933) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5933)

```diff
-                     })), sF && (rF.responseHeaders = cF), VA({
+                     })), as && (zs.responseHeaders = Ms), tY({
```

#### 386. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6000` → after: `L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6000) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6000)

```diff
-         }(bF, cF, sF) : function(FF, cF, IF) {
+         }(vs, Ms, as) : function(ss, Ms, qs) {
```

#### 387. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6003` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6003) · [Before (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6003)

```diff
-             sF = BA("response", IF.recordHeaders),
+             as = JY("response", qs.recordHeaders),
```

#### 388. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6037) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6037)

```diff
-                     })), sF && (rF.responseHeaders = FF), VA({
+                     })), as && (zs.responseHeaders = ss), tY({
```

#### 389. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6075` → after: `L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6075) · [Before (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6075)

```diff
-         }(bF, cF, sF)), XA = () => {
+         }(vs, Ms, as)), LY = () => {
```

#### 390. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6109-L6110` → after: `L6109-L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6109-L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6109-L6110) · [Before (L6109-L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6109-L6110)

```diff
-       function Yu(FF, cF, IF, KF, sF, AF) {
-         return 0 === cF ? Qu : (null == FF ? void 0 : FF.get_property(IF ? KF + IF : sF)) === AF ? Gu : ku
+       function Bb(ss, Ms, qs, Ps, as, Ys) {
+         return 0 === Ms ? ob : (null == ss ? void 0 : ss.get_property(qs ? Ps + qs : as)) === Ys ? Xb : db
```

#### 391. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === cF.matching && (null !== (KF = null == IF ? void 0 : IF.get(cF.url)) && void 0 !== KF ? KF : new RegExp(cF.url)).test(FF)
+           return "regex" === Ms.matching && (null !== (Ps = null == qs ? void 0 : qs.get(Ms.url)) && void 0 !== Ps ? Ps : new RegExp(Ms.url)).test(ss)
```

#### 392. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return FF.includes("trigger_activated") ? Gu : FF.includes("trigger_pending") ? ku : Qu
+         return ss.includes("trigger_activated") ? Xb : ss.includes("trigger_pending") ? db : ob
```

#### 393. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6226-L6227` → after: `L6226-L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6226-L6227) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6226-L6227)

```diff
-               sF = zu(IF, this.B, this.U);
-             KF && sF || (sF && !KF ? FF() : !sF && KF && cF())
+               as = Ob(qs, this.B, this.U);
+             Ps && as || (as && !Ps ? ss() : !as && Ps && Ms())
```

#### 394. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6230-L6233` → after: `L6230-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6230-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6230-L6233) · [Before (L6230-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6230-L6233)

```diff
-             const sF = hs(this._instance);
-             if (!sF) return;
-             if (sF === this.W) return;
-             this.W = sF;
+             const as = Ca(this._instance);
+             if (!as) return;
+             if (as === this.W) return;
+             this.W = as;
```

#### 395. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6235` → after: `L6235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6235) · [Before (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6235)

```diff
-               uF = zu(sF, this.B, this.U);
+               bs = Ob(as, this.B, this.U);
```

#### 396. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6238-L6239` → after: `L6238-L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6238-L6239) · [Before (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6238-L6239)

```diff
-               bF = zu(sF, this.j, this.H);
-             !iF && bF && IF("url", sF)
+               vs = Ob(as, this.j, this.H);
+             !gs && vs && qs("url", as)
```

#### 397. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6264` → after: `L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6264) · [Before (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6264)

```diff
-               this.J = this._instance.onFeatureFlags(((KF, sF) => {
+               this.J = this._instance.onFeatureFlags(((Ps, as) => {
```

#### 398. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6266-L6268` → after: `L6266-L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6266-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6266-L6268) · [Before (L6266-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6266-L6268)

```diff
-                 if (rs(sF) && FF in sF) {
-                   const cF = sF[FF];
-                   AF = Bs(cF) ? !0 === cF : IF ? cF === IF : !!cF
+                 if (da(as) && ss in as) {
+                   const Ms = as[ss];
+                   Ys = Da(Ms) ? !0 === Ms : qs ? Ms === qs : !!Ms
```

#### 399. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6308-L6309` → after: `L6308-L6309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6308-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6308-L6309) · [Before (L6308-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6308-L6309)

```diff
-               sF = this.K.includes(FF);
-             !KF && sF && cF("event", FF)
+               as = this.K.includes(ss);
+             !Ps && as && Ms("event", ss)
```

#### 400. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6324-L6325` → after: `L6324-L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6324-L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6324-L6325) · [Before (L6324-L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6324-L6325)

```diff
-               const sF = [this.tt, this.Y, this.et];
-               this.nt = "any" === cF.conditions.matchType ? new Su(sF) : new Vu(sF)
+               const as = [this.tt, this.Y, this.et];
+               this.nt = "any" === Ms.conditions.matchType ? new Db(as) : new tb(as)
```

#### 401. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return cF ? uu : "trigger_activated" === IF ? iu : "trigger_pending" === IF ? bu : !1 === FF.isSampled ? Au : iu
+         return Ms ? bb : "trigger_activated" === qs ? gb : "trigger_pending" === qs ? vb : !1 === ss.isSampled ? Yb : gb
```

#### 402. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return IF && "trigger_pending" === cF ? bu : IF && "trigger_disabled" === cF || KF && !FF.isSampled ? Au : !0 === FF.isSampled ? uu : iu
+         return qs && "trigger_pending" === Ms ? vb : qs && "trigger_disabled" === Ms || Ps && !ss.isSampled ? Yb : !0 === ss.isSampled ? bb : gb
```

#### 403. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6440-L6441` → after: `L6440-L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6440-L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6440-L6441) · [Before (L6440-L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6440-L6441)

```diff
-               const sF = cF[FF];
-               Gs(sF) || (KF || (IF += 1), KF = !1, IF += FF.length + 3 + au(sF))
+               const as = Ms[ss];
+               oa(as) || (Ps || (qs += 1), Ps = !1, qs += ss.length + 3 + Kb(as))
```

#### 404. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6480` → after: `L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6480) · [Before (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6480)

```diff
-           var sF = new du(IF[30]);
+           var as = new xb(qs[30]);
```

#### 405. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6482-L6483` → after: `L6482-L6483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6482-L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6482-L6483) · [Before (L6482-L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6482-L6483)

```diff
-             for (var AF = IF[KF]; IF[KF + 1] > AF; ++AF) sF[AF] = AF - IF[KF] << 5 | KF;
-           return [IF, sF]
+             for (var Ys = qs[Ps]; qs[Ps + 1] > Ys; ++Ys) as[Ys] = Ys - qs[Ps] << 5 | Ps;
+           return [qs, as]
```

#### 406. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6493` → after: `L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6493) · [Before (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6493)

```diff
-           for (var KF = FF.length, sF = 0, AF = new Tu(cF); KF > sF; ++sF) ++AF[FF[sF] - 1];
+           for (var Ps = ss.length, as = 0, Ys = new kb(Ms); Ps > as; ++as) ++Ys[ss[as] - 1];
```

#### 407. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6495` → after: `L6495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6495) · [Before (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6495)

```diff
-           for (sF = 0; cF > sF; ++sF) iF[sF] = iF[sF - 1] + AF[sF - 1] << 1;
+           for (as = 0; Ms > as; ++as) gs[as] = gs[as - 1] + Ys[as - 1] << 1;
```

#### 408. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6499-L6501` → after: `L6499-L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6499-L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6499-L6501) · [Before (L6499-L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6499-L6501)

```diff
-             for (sF = 0; KF > sF; ++sF)
-               if (FF[sF])
-                 for (var oF = sF << 4 | FF[sF], rF = cF - FF[sF], GF = iF[FF[sF] - 1]++ << rF, kF = GF | (1 << rF) - 1; kF >= GF; ++GF) uF[mu[GF] >>> bF] = oF
+             for (as = 0; Ps > as; ++as)
+               if (ss[as])
+                 for (var Fs = as << 4 | ss[as], zs = Ms - ss[as], Xs = gs[ss[as] - 1]++ << zs, ds = Xs | (1 << zs) - 1; ds >= Xs; ++Xs) bs[Cb[Xs] >>> vs] = Fs
```

#### 409. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6503` → after: `L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6503) · [Before (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6503)

```diff
-             for (uF = new Tu(KF), sF = 0; KF > sF; ++sF) uF[sF] = mu[iF[FF[sF] - 1]++] >>> 15 - FF[sF];
+             for (bs = new kb(Ps), as = 0; Ps > as; ++as) bs[as] = Cb[gs[ss[as] - 1]++] >>> 15 - ss[as];
```

#### 410. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var KF = new(FF instanceof Tu ? Tu : FF instanceof du ? du : Pu)(IF - cF);
+           var Ps = new(ss instanceof kb ? kb : ss instanceof xb ? xb : Ib)(qs - Ms);
```

#### 411. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6536` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6536) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6536)

```diff
-           var sF = IF.length,
+           var as = qs.length,
```

#### 412. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6538-L6539` → after: `L6538-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6538-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6538-L6539) · [Before (L6538-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6538-L6539)

```diff
-           if (!sF) return [new Pu(0), 0];
-           if (1 == sF) {
+           if (!as) return [new Ib(0), 0];
+           if (1 == as) {
```

#### 413. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6559` → after: `L6559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6559) · [Before (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6559)

```diff
-             }; rF != sF - 1;) iF = IF[IF[GF].f > IF[oF].f ? oF++ : GF++], bF = IF[oF != rF && IF[GF].f > IF[oF].f ? oF++ : GF++], IF[rF++] = {
+             }; zs != as - 1;) gs = qs[qs[Xs].f > qs[Fs].f ? Fs++ : Xs++], vs = qs[Fs != zs && qs[Xs].f > qs[Fs].f ? Fs++ : Xs++], qs[zs++] = {
```

#### 414. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6566` → after: `L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6566) · [Before (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6566)

```diff
-           for (KF = 1; sF > KF; ++KF) AF[KF].s > kF && (kF = AF[KF].s);
+           for (Ps = 1; as > Ps; ++Ps) Ys[Ps].s > ds && (ds = Ys[Ps].s);
```

#### 415. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6576` → after: `L6576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6576) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6576)

```diff
-               })); sF > KF; ++KF) {
+               })); as > Ps; ++Ps) {
```

#### 416. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6598` → after: `L6598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6598) · [Before (L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6598)

```diff
-           for (var IF = new Tu(++cF), KF = 0, sF = FF[0], AF = 1, uF = function(FF) {
+           for (var qs = new kb(++Ms), Ps = 0, as = ss[0], Ys = 1, bs = function(ss) {
```

#### 417. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6601` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6601) · [Before (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6601)

```diff
-             if (FF[iF] == sF && iF != cF) ++AF;
+             if (ss[gs] == as && gs != Ms) ++Ys;
```

#### 418. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6603` → after: `L6603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6603) · [Before (L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6603)

```diff
-               if (!sF && AF > 2) {
+               if (!as && Ys > 2) {
```

#### 419. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6607` → after: `L6607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6607) · [Before (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6607)

```diff
-                 for (uF(sF), --AF; AF > 6; AF -= 6) uF(8304);
+                 for (bs(as), --Ys; Ys > 6; Ys -= 6) bs(8304);
```

#### 420. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6610-L6611` → after: `L6610-L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6610-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6610-L6611) · [Before (L6610-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6610-L6611)

```diff
-               for (; AF--;) uF(sF);
-               AF = 1, sF = FF[iF]
+               for (; Ys--;) bs(as);
+               Ys = 1, as = ss[gs]
```

#### 421. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6620-L6623` → after: `L6620-L6623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6620-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6620-L6623) · [Before (L6620-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6620-L6623)

```diff
-             sF = Wu(cF + 2);
-           FF[sF] = 255 & KF, FF[sF + 1] = KF >>> 8, FF[sF + 2] = 255 ^ FF[sF], FF[sF + 3] = 255 ^ FF[sF + 1];
-           for (var AF = 0; KF > AF; ++AF) FF[sF + AF + 4] = IF[AF];
-           return 8 * (sF + 4 + KF)
+             as = jb(Ms + 2);
+           ss[as] = 255 & Ps, ss[as + 1] = Ps >>> 8, ss[as + 2] = 255 ^ ss[as], ss[as + 3] = 255 ^ ss[as + 1];
+           for (var Ys = 0; Ps > Ys; ++Ys) ss[as + Ys + 4] = qs[Ys];
+           return 8 * (as + 4 + Ps)
```

#### 422. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6625-L6627` → after: `L6625-L6627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6625-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6625-L6627) · [Before (L6625-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6625-L6627)

```diff
-         ii = function(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
-           Fi(cF, rF++, IF), ++sF[256];
-           for (var GF = Ii(sF, 15), kF = GF[0], QF = GF[1], YF = Ii(AF, 15), zF = YF[0], BF = YF[1], JF = si(kF), SF = JF[0], VF = JF[1], tF = si(zF), RF = tF[0], pF = tF[1], fF = new Tu(19), MF = 0; SF.length > MF; ++MF) fF[31 & SF[MF]]++;
+         gg = function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
+           sg(Ms, zs++, qs), ++as[256];
+           for (var Xs = qg(as, 15), ds = Xs[0], os = Xs[1], Bs = qg(Ys, 15), Os = Bs[0], is = Bs[1], Ds = ag(ds), ts = Ds[0], Gs = Ds[1], Zs = ag(Os), Us = Zs[0], Qs = Zs[1], Ws = new kb(19), Es = 0; ts.length > Es; ++Es) Ws[31 & ts[Es]]++;
```

#### 423. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6631-L6632` → after: `L6631-L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6631-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6631-L6632) · [Before (L6631-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6631-L6632)

```diff
-             dF = Ai(sF, Nu) + Ai(AF, wu) + uF,
-             XF = Ai(sF, kF) + Ai(AF, zF) + uF + 14 + 3 * CF + Ai(fF, DF) + (2 * fF[16] + 3 * fF[17] + 7 * fF[18]);
+             Ls = Yg(as, ub) + Yg(Ys, Vb) + bs,
+             Ts = Yg(as, ds) + Yg(Ys, Os) + bs + 14 + 3 * Hs + Yg(Ws, Ss) + (2 * Ws[16] + 3 * Ws[17] + 7 * Ws[18]);
```

#### 424. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6669-L6670` → after: `L6669-L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6669-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6669-L6670) · [Before (L6669-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6669-L6670)

```diff
-           var sF = FF[KF++];
-           128 > sF || cF ? IF += String.fromCharCode(sF) : 224 > sF ? IF += String.fromCharCode((31 & sF) << 6 | 63 & FF[KF++]) : 240 > sF ? IF += String.fromCharCode((15 & sF) << 12 | (63 & FF[KF++]) << 6 | 63 & FF[KF++]) : (sF = ((15 & sF) << 18 | (63 & FF[KF++]) << 12 | (63 &  … [truncated]
+           var as = ss[Ps++];
+           128 > as || Ms ? qs += String.fromCharCode(as) : 224 > as ? qs += String.fromCharCode((31 & as) << 6 | 63 & ss[Ps++]) : 240 > as ? qs += String.fromCharCode((15 & as) << 12 | (63 & ss[Ps++]) << 6 | 63 & ss[Ps++]) : (as = ((15 & as) << 18 | (63 & ss[Ps++]) << 12 | (63 &  … [truncated]
```

#### 425. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6677` → after: `L6677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6677) · [Before (L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6677)

```diff
-           var IF, KF, sF, AF;
+           var qs, Ps, as, Ys;
```

#### 426. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6696-L6698` → after: `L6696-L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6696-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696-L6698) · [Before (L6696-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696-L6698)

```diff
-           }, this.vt = FF => this._rrweb.mirror.NAF(FF), this.bt = FF => {
-             var cF, IF, KF, sF, AF, uF, iF, bF;
-             return (null !== (cF = null === (IF = FF.removes) || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : 0) + (null !== (KF = null === (sF = FF.attributes) || void 0 === sF ? void 0 : sF.length) && void 0 !== KF ? KF : 0) + (null !== (AF = null === (uF = FF.te … [truncated]
+           }, this.vt = ss => this._rrweb.mirror.Gbs(ss), this.bt = ss => {
+             var Ms, qs, Ps, as, Ys, bs, gs, vs;
+             return (null !== (Ms = null === (qs = ss.removes) || void 0 === qs ? void 0 : qs.length) && void 0 !== Ms ? Ms : 0) + (null !== (Ps = null === (as = ss.attributes) || void 0 === as ? void 0 : as.length) && void 0 !== Ps ? Ps : 0) + (null !== (Ys = null === (bs = ss.te … [truncated]
```

#### 427. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6710-L6711` → after: `L6710-L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6710-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6710-L6711) · [Before (L6710-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6710-L6711)

```diff
-               var KF, sF;
-               IF > 0 && (null === (KF = (sF = this.it).onDroppedAttributeMutations) || void 0 === KF || KF.call(sF, IF))
+               var Ps, as;
+               qs > 0 && (null === (Ps = (as = this.it).onDroppedAttributeMutations) || void 0 === Ps || Ps.call(as, qs))
```

#### 428. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (IF = this.it.bucketSize) && void 0 !== IF ? IF : 100,
-             refillRate: null !== (KF = this.it.refillRate) && void 0 !== KF ? KF : 10,
+             bucketSize: null !== (qs = this.it.bucketSize) && void 0 !== qs ? qs : 100,
+             refillRate: null !== (Ps = this.it.refillRate) && void 0 !== Ps ? Ps : 10,
```

#### 429. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (sF = this.it.bytesBucketSize) && void 0 !== sF ? sF : 0, this.ht = null !== (AF = this.it.bytesRefillRate) && void 0 !== AF ? AF : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (as = this.it.bytesBucketSize) && void 0 !== as ? as : 0, this.ht = null !== (Ys = this.it.bytesRefillRate) && void 0 !== Ys ? Ys : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 430. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = zs(uF) && Number.isFinite(uF) && uF > 0 ? uF : 3e5
+           this.xt = ia(bs) && Number.isFinite(bs) && bs > 0 ? bs : 3e5
```

#### 431. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858-L6859` → after: `L6858-L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858-L6859) · [Before (L6858-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858-L6859)

```diff
-           const KF = "person" === FF.type ? IF : cF,
-             sF = null == KF ? void 0 : KF[FF.key],
+           const Ps = "person" === ss.type ? qs : Ms,
+             as = null == Ps ? void 0 : Ps[ss.key],
```

#### 432. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6861` → after: `L6861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6861) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6861)

```diff
-           if (Gs(sF) || Qs(sF)) return Ri.has(AF);
+           if (oa(as) || Oa(as)) return Zg.has(Ys);
```

#### 433. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6863` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6863) · [Before (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6863)

```diff
-           return !!uF && !Gs(FF.value) && !Qs(FF.value) && uF(bs(FF.value) ? FF.value.map(String) : [String(FF.value)], bs(sF) ? sF.map(String) : [String(sF)])
+           return !!bs && !oa(ss.value) && !Oa(ss.value) && bs(za(ss.value) ? ss.value.map(String) : [String(ss.value)], za(as) ? as.map(String) : [String(as)])
```

#### 434. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return cF ? FF : "!" + FF
+         return Ms ? ss : "!" + ss
```

#### 435. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6876-L6877` → after: `L6876-L6877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6876-L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6876-L6877) · [Before (L6876-L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6876-L6877)

```diff
-           constructor(FF, cF, IF, KF, sF, AF, uF) {
-             this._instance = FF, this.Y = cF, this.tt = IF, this.et = KF, this.qt = sF, this.jt = AF, this.Bt = uF, this.zt = null, this.Ht = Lu
+           constructor(ss, Ms, qs, Ps, as, Ys, bs) {
+             this._instance = ss, this.Y = Ms, this.tt = qs, this.et = Ps, this.qt = as, this.jt = Ys, this.Bt = bs, this.zt = null, this.Ht = Sb
```

#### 436. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return zs(IF) ? IF : null
+             return ia(qs) ? qs : null
```

#### 437. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6921-L6922` → after: `L6921-L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6921-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6921-L6922) · [Before (L6921-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6921-L6922)

```diff
-             var KF, sF;
-             if (!zs(IF)) return null === (KF = this._instance.persistence) || void 0 === KF || KF.unregister("$session_is_sampled"), void(null === (sF = this._instance.persistence) || void 0 === sF || sF.unregister("$replay_sample_rate"));
+             var Ps, as;
+             if (!ia(qs)) return null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.unregister("$session_is_sampled"), void(null === (as = this._instance.persistence) || void 0 === as || as.unregister("$replay_sample_rate"));
```

#### 438. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             rF && (GF ? this.qt("sampled") : Mi.warn(`Sample rate (${IF}) has determined that this sessionId (${FF}) will not be sent to the server.`)), null === (cF = this._instance.persistence) || void 0 === cF || cF.register({
+             zs && (Xs ? this.qt("sampled") : Qg.warn(`Sample rate (${qs}) has determined that this sessionId (${ss}) will not be sent to the server.`)), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.register({
```

#### 439. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6942-L6943` → after: `L6942-L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6942-L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6942-L6943) · [Before (L6942-L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6942-L6943)

```diff
-             var FF, cF, IF, KF, sF;
-             null === (FF = this._instance.persistence) || void 0 === FF || FF.unregister("$session_recording_event_trigger_activated_session"), null === (cF = this._instance.persistence) || void 0 === cF || cF.unregister("$session_recording_url_trigger_activated_session"), null = … [truncated]
+             var ss, Ms, qs, Ps, as;
+             null === (ss = this._instance.persistence) || void 0 === ss || ss.unregister("$session_recording_event_trigger_activated_session"), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.unregister("$session_recording_url_trigger_activated_session"), null = … [truncated]
```

#### 440. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6978-L6979` → after: `L6978-L6979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6978-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6978-L6979) · [Before (L6978-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6978-L6979)

```diff
-           constructor(FF, cF, IF, KF, sF) {
-             this._instance = FF, this.Y = cF, this.qt = IF, this.Vt = KF, this.Bt = sF, this.Gt = [], this.Qt = new Map, this.Zt = !1
+           constructor(ss, Ms, qs, Ps, as) {
+             this._instance = ss, this.Y = Ms, this.qt = qs, this.Vt = Ps, this.Bt = as, this.Gt = [], this.Qt = new Map, this.Zt = !1
```

#### 441. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6997` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6997) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6997)

```diff
-                 sF = !1;
+                 as = !1;
```

#### 442. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7005) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7005)

```diff
-                   }) : !0 === cF && (sF = !0)
+                   }) : !0 === Ms && (as = !0)
```

#### 443. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return sF ? uu : KF ? bu : Au
+               return as ? bb : Ps ? vb : Yb
```

#### 444. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7033-L7034` → after: `L7033-L7034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7033-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7033-L7034) · [Before (L7033-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7033-L7034)

```diff
-             for (const sF of this.Gt) sF.checkUrlTriggerConditions(cF, IF, (cF => {
-               this.Kt(sF, void 0) && (sF.activateTrigger(cF, FF), this.updateActiveTriggers(FF), this.Bt(cF))
+             for (const as of this.Gt) as.checkUrlTriggerConditions(Ms, qs, (Ms => {
+               this.Kt(as, void 0) && (as.activateTrigger(Ms, ss), this.updateActiveTriggers(ss), this.Bt(Ms))
```

#### 445. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7044` → after: `L7044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7044) · [Before (L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7044)

```diff
-                   const sF = (IF.group.conditions.events || []).filter((cF => cF.name === FF.event)),
+                   const as = (qs.group.conditions.events || []).filter((Ms => Ms.name === ss.event)),
```

#### 446. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7046` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7046) · [Before (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7046)

```diff
-                   sF.some((cF => !cF.properties || 0 === cF.properties.length || fi(cF.properties, FF.properties, AF))) && (IF.activateTrigger(KF, cF), this.updateActiveTriggers(cF), this.Bt(KF))
+                   as.some((Ms => !Ms.properties || 0 === Ms.properties.length || Ug(Ms.properties, ss.properties, Ys))) && (qs.activateTrigger(Ps, Ms), this.updateActiveTriggers(Ms), this.Bt(Ps))
```

#### 447. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7057` → after: `L7057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7057) · [Before (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7057)

```diff
-                 sF = KF.id,
+                 as = Ps.id,
```

#### 448. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7059` → after: `L7059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7059) · [Before (L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7059)

```diff
-                 uF = "$posthog_sr_group_sampling_" + sF,
+                 bs = "$posthog_sr_group_sampling_" + as,
```

#### 449. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 oF = "string" == typeof cF && cF !== FF, rF = zs(IF) && IF !== AF, bF = cF === FF && zs(IF) && IF === AF && Bs(KF) ? KF : null
+                 Fs = "string" == typeof Ms && Ms !== ss, zs = ia(qs) && qs !== Ys, vs = Ms === ss && ia(qs) && qs === Ys && Da(Ps) ? Ps : null
```

#### 450. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7072` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7072) · [Before (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7072)

```diff
-                 QF = kF ? Ji(FF + sF, AF) : bF;
+                 os = ds ? ig(ss + as, Ys) : vs;
```

#### 451. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7074` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7074) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7074)

```diff
-                 group_id: sF,
+                 group_id: as,
```

#### 452. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7078` → after: `L7078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7078) · [Before (L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7078)

```diff
-               }), this.Qt.set(sF, QF), null === (cF = this._instance.persistence) || void 0 === cF || cF.register({
+               }), this.Qt.set(as, os), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.register({
```

#### 453. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7096` → after: `L7096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7096) · [Before (L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7096)

```diff
-               var KF, sF, AF;
+               var Ps, as, Ys;
```

#### 454. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7098` → after: `L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7098) · [Before (L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7098)

```diff
-               null === (KF = this._instance.persistence) || void 0 === KF || KF.unregister("$posthog_sr_group_event_trigger_" + FF), null === (sF = this._instance.persistence) || void 0 === sF || sF.unregister("$posthog_sr_group_url_trigger_" + FF), null === (AF = this._instance. … [truncated]
+               null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.unregister("$posthog_sr_group_event_trigger_" + ss), null === (as = this._instance.persistence) || void 0 === as || as.unregister("$posthog_sr_group_url_trigger_" + ss), null === (Ys = this._instance. … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7105` → after: `L7105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7105) · [Before (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7105)

```diff
-                 sF = KF.id,
+                 as = Ps.id,
```

#### 456. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7107` → after: `L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7107) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7107)

```diff
-                 uF = !0 === this.Qt.get(sF);
+                 bs = !0 === this.Qt.get(as);
```

#### 457. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7109` → after: `L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7109) · [Before (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7109)

```diff
-                 id: sF,
+                 id: as,
```

#### 458. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((cF => "trigger_pending" !== cF.triggerStatusNoSideEffects(FF) ? [] : cF.getPendingTriggerConditions(FF).map((FF => `trigger group "${cF.group.name}": ${FF}`))))
+             return this.Gt.flatMap((Ms => "trigger_pending" !== Ms.triggerStatusNoSideEffects(ss) ? [] : Ms.getPendingTriggerConditions(ss).map((ss => `trigger group "${Ms.group.name}": ${ss}`))))
```

#### 459. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280-L7282` → after: `L7280-L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280-L7282) · [Before (L7280-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280-L7282)

```diff
-           sF = 0 > KF ? IF : IF.slice(KF + 1);
-         if (sF && !(0 > KF && (/^[a-z][a-z\d+.-]*:/i.test(IF) || IF.includes("/") || IF.includes("?")))) try {
-           return cF(sF) ? sF : void 0
+           as = 0 > Ps ? qs : qs.slice(Ps + 1);
+         if (as && !(0 > Ps && (/^[a-z][a-z\d+.-]*:/i.test(qs) || qs.includes("/") || qs.includes("?")))) try {
+           return Ms(as) ? as : void 0
```

#### 460. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7305-L7306` → after: `L7305-L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7305-L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7305-L7306) · [Before (L7305-L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7305-L7306)

```diff
-           const sF = FF.map((FF => Ei(FF, cF, IF, KF))).filter((FF => !Gs(FF)));
-           return sF.length ? sF : void 0
+           const as = ss.map((ss => ug(ss, Ms, qs, Ps))).filter((ss => !oa(ss)));
+           return as.length ? as : void 0
```

#### 461. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7315` → after: `L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7315) · [Before (L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7315)

```diff
-         const sF = Ui(FF, "@type"),
+         const as = fg(ss, "@type"),
```

#### 462. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               IF = "string" == typeof FF ? [FF] : bs(FF) ? FF : [],
+               qs = "string" == typeof ss ? [ss] : za(ss) ? ss : [],
```

#### 463. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7320-L7322` → after: `L7320-L7322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7320-L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7320-L7322) · [Before (L7320-L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7320-L7322)

```diff
-             for (const sF of IF) {
-               if ("string" != typeof sF) continue;
-               const FF = sF.replace(/^https?:\/\/schema\.org\//, "");
+             for (const as of qs) {
+               if ("string" != typeof as) continue;
+               const ss = as.replace(/^https?:\/\/schema\.org\//, "");
```

#### 464. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7326` → after: `L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7326) · [Before (L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7326)

```diff
-           }(sF),
+           }(as),
```

#### 465. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const KF = "@type" === oF ? AF.length ? "string" == typeof sF ? AF[0] : AF : void 0 : "@id" === oF ? ji(Ui(FF, oF), cF) : Zi(Ui(FF, oF), IF.maskUrl);
+           const Ps = "@type" === Fs ? Ys.length ? "string" == typeof as ? Ys[0] : Ys : void 0 : "@id" === Fs ? eg(fg(ss, Fs), Ms) : Cg(fg(ss, Fs), qs.maskUrl);
```

#### 466. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7335-L7337` → after: `L7335-L7337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7335-L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7335-L7337) · [Before (L7335-L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7335-L7337)

```diff
-           for (const sF of Object.keys(KF)) {
-             const AF = Ui(FF, sF),
-               uF = KF[sF];
+           for (const as of Object.keys(Ps)) {
+             const Ys = fg(ss, as),
+               bs = Ps[as];
```

#### 467. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7340` → after: `L7340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7340) · [Before (L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7340)

```diff
-               Gs(FF) || wi(iF, sF, FF)
+               oa(ss) || Ng(gs, as, ss)
```

#### 468. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7343` → after: `L7343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7343) · [Before (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7343)

```diff
-               Gs(FF) || wi(iF, sF, FF)
+               oa(ss) || Ng(gs, as, ss)
```

#### 469. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return Gs(bF) || wi(iF, "@graph", bF), Object.keys(iF).length ? iF : null
+         return oa(vs) || Ng(gs, "@graph", vs), Object.keys(gs).length ? gs : null
```

#### 470. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7353-L7354` → after: `L7353-L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7353-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7353-L7354) · [Before (L7353-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7353-L7354)

```diff
-         const sF = Ui(FF, "@context");
-         if ("string" != typeof sF || !/^https?:\/\/schema\.org\/?$/.test(sF)) return null;
+         const as = fg(ss, "@context");
+         if ("string" != typeof as || !/^https?:\/\/schema\.org\/?$/.test(as)) return null;
```

#### 471. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7433` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7433) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7433)

```diff
-           var sF, AF, uF, iF, bF = (iF = 10 + ((sF = cF).filename && sF.filename.length + 1 || 0), function(FF, cF, IF, KF, sF, AF) {
+           var as, Ys, bs, gs, vs = (gs = 10 + ((as = Ms).filename && as.filename.length + 1 || 0), function(ss, Ms, qs, Ps, as, Ys) {
```

#### 472. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7500` → after: `L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7500) · [Before (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7500)

```diff
-           for (var IF = new Pu(FF.length + (FF.length >>> 1)), KF = 0, sF = function(FF) {
+           for (var qs = new Ib(ss.length + (ss.length >>> 1)), Ps = 0, as = function(ss) {
```

#### 473. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7508` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7508) · [Before (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7508)

```diff
-             128 > iF ? sF(iF) : 2048 > iF ? (sF(192 | iF >>> 6), sF(128 | 63 & iF)) : iF > 55295 && 57344 > iF ? (sF(240 | (iF = 65536 + (1047552 & iF) | 1023 & FF.charCodeAt(++AF)) >>> 18), sF(128 | iF >>> 12 & 63), sF(128 | iF >>> 6 & 63), sF(128 | 63 & iF)) : (sF(224 | iF >>>  … [truncated]
+             128 > gs ? as(gs) : 2048 > gs ? (as(192 | gs >>> 6), as(128 | 63 & gs)) : gs > 55295 && 57344 > gs ? (as(240 | (gs = 65536 + (1047552 & gs) | 1023 & ss.charCodeAt(++Ys)) >>> 18), as(128 | gs >>> 12 & 63), as(128 | gs >>> 6 & 63), as(128 | 63 & gs)) : (as(224 | gs >>>  … [truncated]
```

#### 474. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return bs(FF) && 0 === FF.length ? (Qb = null !== (cF = Qb) && void 0 !== cF ? cF : rb([]), Qb) : rb(FF)
+         return za(ss) && 0 === ss.length ? (Xv = null !== (Ms = Xv) && void 0 !== Ms ? Ms : vv([]), Xv) : vv(ss)
```

#### 475. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return bs(FF) && 0 === FF.length ? Qb || (Yb = null !== (cF = Yb) && void 0 !== cF ? cF : Gb([]).then((FF => (Qb = FF, FF))).catch((FF => {
+           return za(ss) && 0 === ss.length ? Xv || (dv = null !== (Ms = dv) && void 0 !== Ms ? Ms : Fv([]).then((ss => (Xv = ss, ss))).catch((ss => {
```

#### 476. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7604` → after: `L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7604) · [Before (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7604)

```diff
-               const [cF, IF, KF, sF] = yield Promise.all([Sb(FF.data.texts), Sb(FF.data.attributes), Sb(FF.data.removes), Sb(FF.data.adds)]);
+               const [Ms, qs, Ps, as] = yield Promise.all([Jv(ss.data.texts), Jv(ss.data.attributes), Jv(ss.data.removes), Jv(ss.data.adds)]);
```

#### 477. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7609` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7609) · [Before (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7609)

```diff
-                 adds: sF
+                 adds: as
```

#### 478. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return zs(cF) ? cF : null
+           return ia(Ms) ? Ms : null
```

#### 479. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (FF = null === (cF = this.re) || void 0 === cF ? void 0 : cF.getMinimumDuration(this.sessionId)) && void 0 !== FF ? FF : null
+           return null !== (ss = null === (Ms = this.re) || void 0 === Ms ? void 0 : Ms.getMinimumDuration(this.sessionId)) && void 0 !== ss ? ss : null
```

#### 480. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7673` → after: `L7673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7673) · [Before (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7673)

```diff
-             var KF, sF, AF, uF;
+             var Ps, as, Ys, bs;
```

#### 481. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7688` → after: `L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7688) · [Before (L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7688)

```diff
-               }), null === (KF = this._instance.persistence) || void 0 === KF || KF.unregister("$debug_first_full_snapshot_timestamp"), null === (sF = ib()) || void 0 === sF || null === (AF = sF.resetMaxDepthState) || void 0 === AF || AF.call(sF), this.Vt("$session_id_change", {
+               }), null === (Ps = this._instance.persistence) || void 0 === Ps || Ps.unregister("$debug_first_full_snapshot_timestamp"), null === (as = Yv()) || void 0 === as || null === (Ys = as.resetMaxDepthState) || void 0 === Ys || Ys.call(as), this.Vt("$session_id_change", {
```

#### 482. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return zs(IF) && zs(KF) ? KF - IF : null
+             return ia(qs) && ia(Ps) ? Ps - qs : null
```

#### 483. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7723` → after: `L7723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7723) · [Before (L7723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7723)

```diff
-             return !!Qs(KF) || IF > KF || (null === (sF = this._instance.persistence) || void 0 === sF || sF.register({
+             return !!Oa(Ps) || qs > Ps || (null === (as = this._instance.persistence) || void 0 === as || as.register({
```

#### 484. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7726` → after: `L7726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7726) · [Before (L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7726)

```diff
-             var sF
+             var as
```

#### 485. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7741` → after: `L7741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7741) · [Before (L7741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7741)

```diff
-             sessionStartTimestamp: sF
+             sessionStartTimestamp: as
```

#### 486. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7743` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7743) · [Before (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7743)

```diff
-           this.Xt = IF, this.je = KF, this._sessionStartTimestamp = sF, this.et = new fu(this._instance), this.Y = new pu(this._instance), this.tt = new Mu(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persiste … [truncated]
+           this.Xt = qs, this.je = Ps, this._sessionStartTimestamp = as, this.et = new Qb(this._instance), this.Y = new Ub(this._instance), this.tt = new Wb(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persiste … [truncated]
```

#### 487. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7749` → after: `L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7749) · [Before (L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7749)

```diff
-           var FF, cF, IF, KF, sF, AF, uF, iF, bF;
+           var ss, Ms, qs, Ps, as, Ys, bs, gs, vs;
```

#### 488. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7755` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7755) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7755)

```diff
-               maskAllElementAttributes: null === (sF = this._instance.config.session_recording) || void 0 === sF ? void 0 : sF.maskAllElementAttributes
+               maskAllElementAttributes: null === (as = this._instance.config.session_recording) || void 0 === as ? void 0 : as.maskAllElementAttributes
```

#### 489. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             GF = null !== (AF = null == rF ? void 0 : rF.maskAllInputs) && void 0 !== AF ? AF : null == oF ? void 0 : oF.maskAllInputs,
-             kF = null !== (uF = null == rF ? void 0 : rF.maskTextSelector) && void 0 !== uF ? uF : null == oF ? void 0 : oF.maskTextSelector,
-             QF = null !== (iF = null == rF ? void 0 : rF.blockSelector) && void 0 !== iF ? iF : null == oF ? void 0 : oF.blockSelector,
-             YF = null !== (bF = null == rF ? void 0 : rF.maskAllElementAttributes) && void 0 !== bF ? bF : null == oF ? void 0 : oF.maskAllElementAttributes;
+             Xs = null !== (Ys = null == zs ? void 0 : zs.maskAllInputs) && void 0 !== Ys ? Ys : null == Fs ? void 0 : Fs.maskAllInputs,
+             ds = null !== (bs = null == zs ? void 0 : zs.maskTextSelector) && void 0 !== bs ? bs : null == Fs ? void 0 : Fs.maskTextSelector,
+             os = null !== (gs = null == zs ? void 0 : zs.blockSelector) && void 0 !== gs ? gs : null == Fs ? void 0 : Fs.blockSelector,
+             Bs = null !== (vs = null == zs ? void 0 : zs.maskAllElementAttributes) && void 0 !== vs ? vs : null == Fs ? void 0 : Fs.maskAllElementAttributes;
```

#### 490. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7776-L7777` → after: `L7776-L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7776-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7776-L7777) · [Before (L7776-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7776-L7777)

```diff
-                 sF = cF[FF];
-               return !Gs(KF) && KF !== sF
+                 as = Ms[ss];
+               return !oa(Ps) && Ps !== as
```

#### 491. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7794` → after: `L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7794) · [Before (L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7794)

```diff
-           var FF, cF, IF, KF, sF, AF, uF;
+           var ss, Ms, qs, Ps, as, Ys, bs;
```

#### 492. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             oF = null !== (cF = null !== (IF = null == iF ? void 0 : iF.recordCanvas) && void 0 !== IF ? IF : null == bF ? void 0 : bF.enabled) && void 0 !== cF && cF,
-             rF = null !== (KF = null !== (sF = null == iF ? void 0 : iF.canvasFps) && void 0 !== sF ? sF : null == bF ? void 0 : bF.fps) && void 0 !== KF ? KF : 4;
-           let GF = null !== (AF = null !== (uF = null == iF ? void 0 : iF.canvasQuality) && void 0 !== uF ? uF : null == bF ? void 0 : bF.quality) && void 0 !== AF ? AF : .4;
+             Fs = null !== (Ms = null !== (qs = null == gs ? void 0 : gs.recordCanvas) && void 0 !== qs ? qs : null == vs ? void 0 : vs.enabled) && void 0 !== Ms && Ms,
+             zs = null !== (Ps = null !== (as = null == gs ? void 0 : gs.canvasFps) && void 0 !== as ? as : null == vs ? void 0 : vs.fps) && void 0 !== Ps ? Ps : 4;
+           let Xs = null !== (Ys = null !== (bs = null == gs ? void 0 : gs.canvasQuality) && void 0 !== bs ? bs : null == vs ? void 0 : vs.quality) && void 0 !== Ys ? Ys : .4;
```

#### 493. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != IF ? IF : cF
+           return null != qs ? qs : Ms
```

#### 494. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7819` → after: `L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7819) · [Before (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7819)

```diff
-             sF = {
+             as = {
```

#### 495. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7823-L7824` → after: `L7823-L7824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7823-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7823-L7824) · [Before (L7823-L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7823-L7824)

```diff
-             AF = (null == sF ? void 0 : sF.recordHeaders) || (null == KF ? void 0 : KF.recordHeaders),
-             uF = (null == sF ? void 0 : sF.recordBody) || (null == KF ? void 0 : KF.recordBody),
+             Ys = (null == as ? void 0 : as.recordHeaders) || (null == Ps ? void 0 : Ps.recordHeaders),
+             bs = (null == as ? void 0 : as.recordBody) || (null == Ps ? void 0 : Ps.recordBody),
```

#### 496. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             oF = !!(Bs(iF) ? iF : bF);
+             Fs = !!(Da(gs) ? gs : vs);
```

#### 497. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7837-L7838` → after: `L7837-L7838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7837-L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7837-L7838) · [Before (L7837-L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7837-L7838)

```diff
-             sF = null === (FF = ss.__PosthogExtensions__) || void 0 === FF || null === (FF = FF.rrwebPlugins) || void 0 === FF ? void 0 : FF.getRecordConsolePlugin;
-           sF && this.hn && IF.push(sF());
+             as = null === (ss = ba.__PosthogExtensions__) || void 0 === ss || null === (ss = ss.rrwebPlugins) || void 0 === ss ? void 0 : ss.getRecordConsolePlugin;
+           as && this.hn && qs.push(as());
```

#### 498. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7840` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840) · [Before (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840)

```diff
-           if (this.fG && os(AF))
+           if (this.jz && Xa(Ys))
```

#### 499. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7844` → after: `L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7844) · [Before (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7844)

```diff
-                 const sF = {
+                 const as = {
```

#### 500. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7855` → after: `L7855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7855) · [Before (L7855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7855)

```diff
-                   })(sF),
+                   })(as),
```

#### 501. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7860` → after: `L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7860) · [Before (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7860)

```diff
-                       const sF = ys(FF.name);
+                       const as = la(ss.name);
```

#### 502. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7863-L7864` → after: `L7863-L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7863-L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7863-L7864) · [Before (L7863-L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7863-L7864)

```diff
-                       const uF = null == sF ? void 0 : sF.pathname.replace(AF || "", "");
-                       return sF && uF && uA.some((FF => 0 === uF.indexOf(FF))) ? void 0 : FF
+                       const bs = null == as ? void 0 : as.pathname.replace(Ys || "", "");
+                       return as && bs && bY.some((ss => 0 === bs.indexOf(ss))) ? void 0 : ss
```

#### 503. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !IF && cF.isInitial ? IF : KF(KF({}, cF), {}, {
+                   return !qs && Ms.isInitial ? qs : Ps(Ps({}, Ms), {}, {
```

#### 504. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7876` → after: `L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7876) · [Before (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7876)

```diff
-                 }), sF.maskRequestFn = os(FF.session_recording.maskCapturedNetworkRequestFn) ? cF => {
+                 }), as.maskRequestFn = Xa(ss.session_recording.maskCapturedNetworkRequestFn) ? Ms => {
```

#### 505. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7878-L7880` → after: `L7878-L7880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7878-L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7878-L7880) · [Before (L7878-L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7878-L7880)

```diff
-                   const sF = oF(cF);
-                   if (!sF) return;
-                   const AF = sF.isInitial ? {
+                   const as = Fs(Ms);
+                   if (!as) return;
+                   const Ys = as.isInitial ? {
```

#### 506. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7882-L7887` → after: `L7882-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7882-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7882-L7887) · [Before (L7882-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7882-L7887)

```diff
-                       entryType: sF.entryType,
-                       startTime: sF.startTime,
-                       duration: sF.duration,
-                       endTime: sF.endTime,
-                       timeOrigin: sF.timeOrigin,
-                       timestamp: sF.timestamp,
+                       entryType: as.entryType,
+                       startTime: as.startTime,
+                       duration: as.duration,
+                       endTime: as.endTime,
+                       timeOrigin: as.timeOrigin,
+                       timestamp: as.timestamp,
```

#### 507. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7890-L7891` → after: `L7890-L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7890-L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7890-L7891) · [Before (L7890-L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7890-L7891)

```diff
-                     uF = null === (IF = (KF = FF.session_recording).maskCapturedNetworkRequestFn) || void 0 === IF ? void 0 : IF.call(KF, sF);
-                   return Ys(uF) && AF ? (oA.add(AF), AF) : null != uF ? uF : void 0
+                     bs = null === (qs = (Ps = ss.session_recording).maskCapturedNetworkRequestFn) || void 0 === qs ? void 0 : qs.call(Ps, as);
+                   return Ja(bs) && Ys ? (FY.add(Ys), Ys) : null != bs ? bs : void 0
```

#### 508. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7894` → after: `L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7894) · [Before (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7894)

```diff
-                 }(oF(FF)), KF(KF(KF({}, cA), sF), {}, {
+                 }(Fs(ss)), Ps(Ps(Ps({}, MY), as), {}, {
```

#### 509. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7901` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901) · [Before (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901)

```diff
-               })(this._instance.config, this.fG, FF)), {}, {
+               })(this._instance.config, this.jz, ss)), {}, {
```

#### 510. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7917-L7919` → after: `L7917-L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7917-L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7917-L7919) · [Before (L7917-L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7917-L7919)

```diff
-               sF = (IF[0] || "").split("?"),
-               AF = sF[1],
-               uF = sF[0],
+               as = (qs[0] || "").split("?"),
+               Ys = as[1],
+               bs = as[0],
```

#### 511. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (IF = null == KF ? void 0 : KF.name) && void 0 !== IF ? IF : null == KF ? void 0 : KF.url
+             return null !== (qs = null == Ps ? void 0 : Ps.name) && void 0 !== qs ? qs : null == Ps ? void 0 : Ps.url
```

#### 512. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return zs(FF) && Number.isFinite(FF) && FF >= 1e3 && 36e5 >= FF ? FF : 6e4
+             return ia(ss) && Number.isFinite(ss) && ss >= 1e3 && 36e5 >= ss ? ss : 6e4
```

#### 513. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (cF = null === (IF = this._instance.config.session_recording) || void 0 === IF ? void 0 : IF.full_snapshot_interval_millis) && void 0 !== cF ? cF : 3e5
+           return null !== (Ms = null === (qs = this._instance.config.session_recording) || void 0 === qs ? void 0 : qs.full_snapshot_interval_millis) && void 0 !== Ms ? Ms : 3e5
```

#### 514. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8038-L8039` → after: `L8038-L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8038-L8039) · [Before (L8038-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8038-L8039)

```diff
-               var KF, sF;
-               const IF = "url" === FF ? mA : nA;
+               var Ps, as;
+               const qs = "url" === ss ? CY : eY;
```

#### 515. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8042` → after: `L8042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8042) · [Before (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8042)

```diff
-               }), null === (sF = this.re) || void 0 === sF || sF.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(FF + "_trigger_matched", {
+               }), null === (as = this.re) || void 0 === as || as.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ss + "_trigger_matched", {
```

#### 516. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             cF = rs(FF) ? FF : JSON.parse(FF)
+             Ms = da(ss) ? ss : JSON.parse(ss)
```

#### 517. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const KF = null !== (IF = cF.cache_timestamp) && void 0 !== IF ? IF : Date.now();
+             const Ps = null !== (qs = Ms.cache_timestamp) && void 0 !== qs ? qs : Date.now();
```

#### 518. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8085` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8085) · [Before (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8085)

```diff
-             sessionId: sF,
+             sessionId: as,
```

#### 519. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8089` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8089) · [Before (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8089)

```diff
-           this.Xt = sF, this.je = AF, this._sessionStartTimestamp = uF, this.Ln(), null === (cF = this._instance.persistence) || void 0 === cF || cF.unregister("$debug_first_full_snapshot_timestamp"), (null == KF ? void 0 : KF.endpoint) && (this.oe = null == KF ? void 0 : KF.endp … [truncated]
+           this.Xt = as, this.je = Ys, this._sessionStartTimestamp = bs, this.Ln(), null === (Ms = this._instance.persistence) || void 0 === Ms || Ms.unregister("$debug_first_full_snapshot_timestamp"), (null == Ps ? void 0 : Ps.endpoint) && (this.oe = null == Ps ? void 0 : Ps.endp … [truncated]
```

#### 520. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8129-L8130` → after: `L8129-L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8129-L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8129-L8130) · [Before (L8129-L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8129-L8130)

```diff
-           var FF, cF, IF, KF, sF, AF;
-           null == vK || vK.removeEventListener("beforeunload", this.Ze), null == vK || vK.removeEventListener("pagehide", this.en), null == vK || vK.removeEventListener("offline", this.nn), null == vK || vK.removeEventListener("online", this.rn), null == cs || cs.removeEventListe … [truncated]
+           var ss, Ms, qs, Ps, as, Ys;
+           null == Ma || Ma.removeEventListener("beforeunload", this.Ze), null == Ma || Ma.removeEventListener("pagehide", this.en), null == Ma || Ma.removeEventListener("offline", this.nn), null == Ma || Ma.removeEventListener("online", this.rn), null == Pa || Pa.removeEventListe … [truncated]
```

#### 521. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const IF = `${this.sessionId}:${FF}`;
-           IF !== this.Vn && (this.Vn = IF, sb.info(`holding buffer: ${FF}. nothing is uploaded until the user interacts with the page`))
+           const qs = `${this.sessionId}:${ss}`;
+           qs !== this.Vn && (this.Vn = qs, qv.info(`holding buffer: ${ss}. nothing is uploaded until the user interacts with the page`))
```

#### 522. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8198` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8198) · [Before (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8198)

```diff
-         Qn(FF, cF, IF, KF, sF) {
+         Qn(ss, Ms, qs, Ps, as) {
```

#### 523. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8204` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8204) · [Before (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8204)

```diff
-             $window_id: sF
+             $window_id: as
```

#### 524. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8269` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8269) · [Before (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8269)

```diff
-           var sF = this;
+           var as = this;
```

#### 525. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8285` → after: `L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8285) · [Before (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8285)

```diff
-                 const sF = cF ? tb(FF) ? yield function(FF) {
+                 const as = Ms ? Dv(ss) ? yield function(ss) {
```

#### 526. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8291` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8291) · [Before (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8291)

```diff
-                 IF = sF.event, KF = sF.size
+                 qs = as.event, Ps = as.size
```

#### 527. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8295` → after: `L8295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8295) · [Before (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8295)

```diff
-               sF.ti(uF, IF, KF)
+               as.ti(bs, qs, Ps)
```

#### 528. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8297` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8297) · [Before (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8297)

```diff
-               sF.Yn(uF)
+               as.Yn(bs)
```

#### 529. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8306` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8306) · [Before (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8306)

```diff
-           var cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF;
+           var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds;
```

#### 530. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const VF = null !== (KF = null !== (sF = null !== (AF = null == BF ? void 0 : BF.currentSessionId) && void 0 !== AF ? AF : null == JF ? void 0 : JF.nextSessionId) && void 0 !== sF ? sF : null == SF ? void 0 : SF.sessionId) && void 0 !== KF ? KF : this.Xt,
-             tF = null !== (uF = null !== (iF = null !== (bF = null == BF ? void 0 : BF.currentWindowId) && void 0 !== bF ? bF : null == JF ? void 0 : JF.nextWindowId) && void 0 !== iF ? iF : null == SF ? void 0 : SF.windowId) && void 0 !== uF ? uF : this.je;
+           const Gs = null !== (Ps = null !== (as = null !== (Ys = null == is ? void 0 : is.currentSessionId) && void 0 !== Ys ? Ys : null == Ds ? void 0 : Ds.nextSessionId) && void 0 !== as ? as : null == ts ? void 0 : ts.sessionId) && void 0 !== Ps ? Ps : this.Xt,
+             Zs = null !== (bs = null !== (gs = null !== (vs = null == is ? void 0 : is.currentWindowId) && void 0 !== vs ? vs : null == Ds ? void 0 : Ds.nextWindowId) && void 0 !== gs ? gs : null == ts ? void 0 : ts.windowId) && void 0 !== bs ? bs : this.je;
```

#### 531. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (FF = null === (cF = this.re) || void 0 === cF ? void 0 : cF.getPendingTriggerConditions(this.sessionId)) && void 0 !== FF ? FF : []
+           return null !== (ss = null === (Ms = this.re) || void 0 === Ms ? void 0 : Ms.getPendingTriggerConditions(this.sessionId)) && void 0 !== ss ? ss : []
```

#### 532. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             KF = `${this.sessionId}:${IF}`;
+             Ps = `${this.sessionId}:${qs}`;
```

#### 533. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), sb.info(`buffering: ${IF}`))
+           }), qv.info(`buffering: ${qs}`))
```

#### 534. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8472` → after: `L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8472) · [Before (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8472)

```diff
-           const sF = this.Ge(),
+           const as = this.Ge(),
```

#### 535. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8474` → after: `L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8474) · [Before (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8474)

```diff
-           if (this.ui(AF), "buffering" === AF || "paused" === AF || "disabled" === AF || sF) return !FF || "active" !== AF && "sampled" !== AF || this.fi(), this.Gn(), this.Rt;
+           if (this.ui(Ys), "buffering" === Ys || "paused" === Ys || "disabled" === Ys || as) return !ss || "active" !== Ys && "sampled" !== Ys || this.fi(), this.Gn(), this.Rt;
```

#### 536. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8510-L8511` → after: `L8510-L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8510-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8510-L8511) · [Before (L8510-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8510-L8511)

```diff
-             sF = this.Rt.sessionId !== KF;
-           if (sF || !0 !== this.de && !this.ge && this.Rt.size + FF.$snapshot_bytes + IF > 943718.4) {
+             as = this.Rt.sessionId !== Ps;
+           if (as || !0 !== this.de && !this.ge && this.Rt.size + ss.$snapshot_bytes + qs > 943718.4) {
```

#### 537. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8514` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8514) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8514)

```diff
-             sF && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = KF, this.Rt.windowId = FF.$window_id
+             as && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = Ps, this.Rt.windowId = ss.$window_id
```

#### 538. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8575` → after: `L8575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8575) · [Before (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8575)

```diff
-           let sF = !1;
+           let as = !1;
```

#### 539. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8581` → after: `L8581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8581) · [Before (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8581)

```diff
-             }), sF = !0)
+             }), as = !0)
```

#### 540. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8588` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8588) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8588)

```diff
-           } else if (cF && this.Rn(), sF) {
+           } else if (Ms && this.Rn(), as) {
```

#### 541. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const FF = null != GF ? GF : {},
+             const ss = null != Xs ? Xs : {},
```

#### 542. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8653` → after: `L8653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8653) · [Before (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8653)

```diff
-           var sF, AF, uF, iF;
+           var as, Ys, bs, gs;
```

#### 543. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (KF = IF(FF)) && void 0 !== KF ? KF : null
+                 return null !== (Ps = qs(ss)) && void 0 !== Ps ? Ps : null
```

#### 544. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (cF.maskAllInputs = null === (sF = this.ln.maskAllInputs) || void 0 === sF || sF, cF.maskTextSelector = null !== (AF = this.ln.maskTextSelector) && void 0 !== AF ? AF : void 0, cF.blockSelector = null !== (uF = this.ln.blockSelector) && void 0 !== uF ? uF … [truncated]
+           }), this.ln && (Ms.maskAllInputs = null === (as = this.ln.maskAllInputs) || void 0 === as || as, Ms.maskTextSelector = null !== (Ys = this.ln.maskTextSelector) && void 0 !== Ys ? Ys : void 0, Ms.blockSelector = null !== (bs = this.ln.blockSelector) && void 0 !== bs ? bs … [truncated]
```

#### 545. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (FF = this.Bn) && void 0 !== FF ? FF : new ki(bF, {
+           this.Bn = null !== (ss = this.Bn) && void 0 !== ss ? ss : new dg(vs, {
```

#### 546. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const IF = `Too many mutations on node '${FF}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const qs = `Too many mutations on node '${ss}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 547. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8709` → after: `L8709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8709) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8709)

```diff
-               sF = IF.getCaptureState || (() => !0);
+               as = qs.getCaptureState || (() => !0);
```

#### 548. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return cF.maskAllElementAttributes || cF.maskAttributeFn || (null == IF ? void 0 : IF.length) && !IF.includes("id") ? Ti : IF => {
+                 return Ms.maskAllElementAttributes || Ms.maskAttributeFn || (null == qs ? void 0 : qs.length) && !qs.includes("id") ? Ig : qs => {
```

#### 549. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8720` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8720) · [Before (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8720)

```diff
-                   const iF = sF();
+                   const gs = as();
```

#### 550. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8730` → after: `L8730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8730) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8730)

```diff
-                         sF = {
+                         as = {
```

#### 551. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8735-L8736` → after: `L8735-L8736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8735-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8735-L8736) · [Before (L8735-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8735-L8736)

```diff
-                         AF = bs(KF) ? KF.map((FF => Wi(FF, cF, sF))) : Wi(KF, cF, sF);
-                       if (sF.exceeded || Qs(AF) || bs(AF) && (!AF.length || AF.some(Qs))) return null;
+                         Ys = za(Ps) ? Ps.map((ss => wg(ss, Ms, as))) : wg(Ps, Ms, as);
+                       if (as.exceeded || Oa(Ys) || za(Ys) && (!Ys.length || Ys.some(Oa))) return null;
```

#### 552. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8757` → after: `L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8757) · [Before (L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8757)

```diff
-                   if (!AF || !1 === sF()) return;
+                   if (!Ys || !1 === as()) return;
```

#### 553. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8780` → after: `L8780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8780) · [Before (L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8780)

```diff
-                   AF && !1 !== sF() && Ib(FF.documentElement).forEach((FF => {
+                   Ys && !1 !== as() && sv(ss.documentElement).forEach((ss => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (tjvbl.ddc90569 → 03psyh.04fd175c)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (267 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   42886: (FF, cF, IF) => {
+   42964: (ss, Ms, qs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L9)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21)

```diff
-     var iF = IF(42892).e,
-       bF = IF(42896).e,
+     var gs = qs(42966).b,
+       vs = qs(42971).d,
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23-L24)

```diff
-     cF.c = function(FF) {
-       if (!sF(FF) && !AF(FF) && !uF(FF)) throw new TypeError(oF);
+     Ms.e = function(ss) {
+       if (!as(ss) && !Ys(ss) && !bs(ss)) throw new TypeError(Fs);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L27)

```diff
-       sF(FF) ? cF = !0 : AF(FF) && (IF = !0, FF = new Uint8Array(FF));
+       as(ss) ? Ms = !0 : Ys(ss) && (qs = !0, ss = new Uint8Array(ss));
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39)

```diff
-   42896: (FF, cF) => {
+   42971: (ss, Ms) => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L46)

```diff
-     function sF(FF, cF) {
+     function as(ss, Ms) {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L54-L56` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L54-L56) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L54-L56)

```diff
-     function uF(FF, cF, IF, KF, sF) {
-       return IF <= 60 ? (KF[sF] = IF - 1 << 2, sF += 1) : IF < 256 ? (KF[sF] = 240, KF[sF + 1] = IF - 1, sF += 2) : (KF[sF] = 244, KF[sF + 1] = IF - 1 & 255, KF[sF + 2] = IF - 1 >>> 8, sF += 3),
-         function(FF, cF, IF, KF, sF) {
+     function bs(ss, Ms, qs, Ps, as) {
+       return qs <= 60 ? (Ps[as] = qs - 1 << 2, as += 1) : qs < 256 ? (Ps[as] = 240, Ps[as + 1] = qs - 1, as += 2) : (Ps[as] = 244, Ps[as + 1] = qs - 1 & 255, Ps[as + 2] = qs - 1 >>> 8, as += 3),
+         function(ss, Ms, qs, Ps, as) {
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L58-L59` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L58-L59) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L58-L59)

```diff
-           for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
-         }(FF, cF, KF, sF, IF), sF + IF
+           for (Ys = 0; Ys < as; Ys++) qs[Ps + Ys] = ss[Ms + Ys]
+         }(ss, Ms, Ps, as, qs), as + qs
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82)

```diff
-         for (zF = eF - 15, JF = KF(sF(FF, cF += 1), kF); CF;) {
+         for (Os = cs - 15, Ds = Ps(as(ss, Ms += 1), ds); Hs;) {
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L89)

```diff
-             JF = KF(sF(FF, SF), kF), VF = DF + YF[BF], YF[BF] = cF - DF
+             Ds = Ps(as(ss, ts), ds), Gs = Ss + Bs[is], Bs[is] = Ms - Ss
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L99)

```diff
-             YF[KF(sF(FF, cF - 1), kF)] = cF - 1 - DF, VF = DF + YF[MF = KF(sF(FF, cF), kF)], YF[MF] = cF - DF
+             Bs[Ps(as(ss, Ms - 1), ds)] = Ms - 1 - Ss, Gs = Ss + Bs[Es = Ps(as(ss, Ms), ds)], Bs[Es] = Ms - Ss
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L102)

```diff
-           JF = KF(sF(FF, cF += 1), kF)
+           Ds = Ps(as(ss, Ms += 1), ds)
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L116)

```diff
-         sF = 0,
+         as = 0,
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L123)

```diff
-         }(KF, FF, AF); sF < KF;) AF = oF(IF, sF, cF = Math.min(KF - sF, 65536), FF, AF), sF += cF;
+         }(Ps, ss, Ys); as < Ps;) Ys = Fs(qs, as, Ms = Math.min(Ps - as, 65536), ss, Ys), as += Ms;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125)

```diff
-     }, cF.e = rF
+     }, Ms.d = zs
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127)

```diff
-   42892: (FF, cF) => {
+   42966: (ss, Ms) => {
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L130)

```diff
-     function KF(FF, cF, IF, KF, sF) {
+     function Ps(ss, Ms, qs, Ps, as) {
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L132)

```diff
-       for (AF = 0; AF < sF; AF++) IF[KF + AF] = FF[cF + AF]
+       for (Ys = 0; Ys < as; Ys++) qs[Ps + Ys] = ss[Ms + Ys]
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L135-L137` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L135-L137) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L135-L137)

```diff
-     function sF(FF, cF, IF, KF) {
-       var sF;
-       for (sF = 0; sF < KF; sF++) FF[cF + sF] = FF[cF - IF + sF]
+     function as(ss, Ms, qs, Ps) {
+       var as;
+       for (as = 0; as < Ps; as++) ss[Ms + as] = ss[Ms - qs + as]
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L173)

```diff
-           sF(FF, GF, iF, AF), GF += AF
+           as(ss, Xs, gs, Ys), Xs += Ys
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175)

```diff
-     }, cF.e = AF
+     }, Ms.b = Ys
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177)

```diff
-   42873: (FF, cF, IF) => {
+   42951: (ss, Ms, qs) => {
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L197)

```diff
-       sF = {
+       as = {
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L212-L213` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L212-L213) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L212-L213)

```diff
-         mobile: sF,
-         tablet: sF
+         mobile: as,
+         tablet: as
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L215-L218` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L215-L218) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L215-L218)

```diff
-     var uF = IF(4374),
-       iF = IF(4401),
-       bF = IF(34),
-       oF = IF(36437);
+     var bs = qs(4394),
+       gs = qs(4417),
+       vs = qs(28),
+       Fs = qs(36415);
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L220)

```diff
-       GF = uF.h,
+       Xs = bs.d,
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L238)

```diff
-       return FF.type === uF.e.IncrementalSnapshot ? null === (cF = FF.data) || void 0 === cF ? void 0 : cF.source : void 0
+       return ss.type === bs.b.IncrementalSnapshot ? null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.source : void 0
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L252)

```diff
-           return QF.includes(BF(FF)) || FF.type === uF.e.Custom && (null === (cF = FF.data) || void 0 === cF ? void 0 : cF.tag) === uF.q.active
+           return os.includes(is(ss)) || ss.type === bs.b.Custom && (null === (Ms = ss.data) || void 0 === Ms ? void 0 : Ms.tag) === bs.m.active
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L257)

```diff
-           if (FF.type === uF.e.Custom && "$json_ld" === (null === IF || void 0 === IF ? void 0 : IF.tag)) return;
+           if (ss.type === bs.b.Custom && "$json_ld" === (null === qs || void 0 === qs ? void 0 : qs.tag)) return;
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L259-L260)

```diff
-             sF = "string" === typeof(null === IF || void 0 === IF || null === (cF = IF.payload) || void 0 === cF ? void 0 : cF.href) ? IF.payload.href.trim() : void 0;
-           return KF || sF || void 0
+             as = "string" === typeof(null === qs || void 0 === qs || null === (Ms = qs.payload) || void 0 === Ms ? void 0 : Ms.href) ? qs.payload.href.trim() : void 0;
+           return Ps || as || void 0
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L264-L266` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L264-L266) · [Before (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L264-L266)

```diff
-         if (FF.type === uF.e.Plugin && "rrweb/console@1" === (null === KF || void 0 === KF ? void 0 : KF.plugin)) {
-           var sF;
-           const FF = YF.get(null === (sF = KF.payload) || void 0 === sF ? void 0 : sF.level);
+         if (ss.type === bs.b.Plugin && "rrweb/console@1" === (null === Ps || void 0 === Ps ? void 0 : Ps.plugin)) {
+           var as;
+           const ss = Bs.get(null === (as = Ps.payload) || void 0 === as ? void 0 : as.level);
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L288-L289` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L288-L289) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L288-L289)

```diff
-         const cF = FF.slice(0, oF.g);
-         this.firstUrl ??= cF, this.urls.size < oF.f && !this.urls.has(cF) && this.urlsLength + cF.length <= oF.e && (this.urls.add(cF), this.urlsLength += cF.length)
+         const Ms = ss.slice(0, Fs.k);
+         this.firstUrl ??= Ms, this.urls.size < Fs.i && !this.urls.has(Ms) && this.urlsLength + Ms.length <= Fs.e && (this.urls.add(Ms), this.urlsLength += Ms.length)
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L296)

```diff
-           sF = 0;
+           as = 0;
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L300)

```diff
-             iF = !KF || cF && !KF.isActive || KF.isActive && sF + 5e3 < FF;
+             gs = !Ps || Ms && !Ps.isActive || Ps.isActive && as + 5e3 < ss;
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L302)

```diff
-           if (sF = cF ? FF : sF, iF) null !== (AF = KF) && void 0 !== AF && AF.isActive && (IF += Math.max(1, KF.end - KF.start)), KF = {
+           if (as = Ms ? ss : as, gs) null !== (Ys = Ps) && void 0 !== Ys && Ys.isActive && (qs += Math.max(1, Ps.end - Ps.start)), Ps = {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L312)

```diff
-     const SF = oF.c / 3;
+     const ts = Fs.d / 3;
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L329-L330` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L329-L330) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L329-L330)

```diff
-           sF = IF.reduce(((FF, cF) => FF + cF.length), 0);
-         !this.dG && this.chars + sF > this.chunkChars && KF.push(this.finish());
+           as = qs.reduce(((ss, Ms) => ss + Ms.length), 0);
+         !this.FX && this.chars + as > this.chunkChars && Ps.push(this.finish());
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L333-L334` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L333-L334) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L333-L334)

```diff
-           const sF = IF[cF];
-           !this.dG && this.chars + sF.length > this.chunkChars && (KF.push(this.finish()), AF = !1), AF || (this.counter.addMessage(), AF = !0), this.counter.addEvent(FF), this.lines.push(sF), this.chars += sF.length, this.startMs = Math.min(this.startMs, FF.timestamp), this.endM … [truncated]
+           const as = qs[Ms];
+           !this.FX && this.chars + as.length > this.chunkChars && (Ps.push(this.finish()), Ys = !1), Ys || (this.counter.addMessage(), Ys = !0), this.counter.addEvent(ss), this.lines.push(as), this.chars += as.length, this.startMs = Math.min(this.startMs, ss.timestamp), this.endM … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L338)

```diff
-         if (this.dG) return null;
+         if (this.FX) return null;
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L344)

```diff
-           chunkIndex: sF,
+           chunkIndex: as,
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L352)

```diff
-           chunkIndex: sF,
+           chunkIndex: as,
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L386)

```diff
-         counter: sF,
+         counter: as,
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L396)

```diff
-         summary: sF.finish(0)
+         summary: as.finish(0)
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L404)

```diff
-         counter: sF,
+         counter: as,
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L410)

```diff
-       return uF.byteLength > oF.b || iF > oF.c ? (console.warn(`Session replay: dropped a ${iF}-byte page recording chunk, over the size limits`), null) : {
+       return bs.byteLength > Fs.c || gs > Fs.d ? (console.warn(`Session replay: dropped a ${gs}-byte page recording chunk, over the size limits`), null) : {
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L414)

```diff
-         summary: sF.finish(iF),
+         summary: as.finish(gs),
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L418)

```diff
-     var fF = IF(42880);
+     var Ws = qs(42955);
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L420-L421` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L420-L421) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L420-L421)

```diff
-       constructor(FF, cF, IF, KF, sF) {
-         this.uploader = FF, this.timing = cF, this.journal = IF, this.packer = KF, this.exit = sF, this.writer = new VF, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
+       constructor(ss, Ms, qs, Ps, as) {
+         this.uploader = ss, this.timing = Ms, this.journal = qs, this.packer = Ps, this.exit = as, this.writer = new Gs, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L426)

```diff
-         null === cF || null !== this.tailTimer || this.writer.dG || (this.tailTimer = setTimeout((() => {
+         null === Ms || null !== this.tailTimer || this.writer.FX || (this.tailTimer = setTimeout((() => {
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L443)

```diff
-         if (!this.tickedSinceVideoCut || this.writer.dG) return;
+         if (!this.tickedSinceVideoCut || this.writer.FX) return;
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L462)

```diff
-               return cF.length <= oF.c || (console.warn(`Session replay: dropped a page recording chunk of ${cF.length} characters, over the size limits`), !1)
+               return Ms.length <= Fs.d || (console.warn(`Session replay: dropped a page recording chunk of ${Ms.length} characters, over the size limits`), !1)
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L496-L497` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L496-L497) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L496-L497)

```diff
-           FF.packed ??= (0, fF.d)(FF.text.text)
-         } catch (sF) {
+           ss.packed ??= (0, Ws.c)(ss.text.text)
+         } catch (as) {
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499)

```diff
-           console.warn("Session replay couldn't pack a page chunk, so dropped it.", sF), this.packing.splice(cF, 1), null === (IF = this.journal) || void 0 === IF || IF.domTailDropped(FF.text.chunkIndex), null === (KF = FF.onQueued) || void 0 === KF || KF.call(FF)
+           console.warn("Session replay couldn't pack a page chunk, so dropped it.", as), this.packing.splice(Ms, 1), null === (qs = this.journal) || void 0 === qs || qs.domTailDropped(ss.text.chunkIndex), null === (Ps = ss.onQueued) || void 0 === Ps || Ps.call(ss)
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L522)

```diff
-           startMs: sF,
+           startMs: as,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L527)

```diff
-           startMs: sF,
+           startMs: as,
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L547-L555` → after: `L547-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L547-L555) · [Before (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L547-L555)

```diff
-     var eF = IF(42903),
-       DF = IF(42919),
-       LF = IF(5021),
-       CF = IF(42909),
-       xF = IF(8326),
-       aF = IF(42915),
-       qF = IF(42927),
-       PF = IF(42932),
-       TF = IF(42935);
+     var cs = qs(42977),
+       Ss = qs(42994),
+       ps = qs(5046),
+       Hs = qs(42985),
+       Ks = qs(8214),
+       ns = qs(42990),
+       Is = qs(42998),
+       ks = qs(43005),
+       xs = qs(43009);
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L573)

```diff
-         const sF = Math.round((0, CF.d)());
+         const as = Math.round((0, Hs.c)());
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576-L577)

```diff
-           startedAtMs: sF,
-           endedAtMs: sF,
+           startedAtMs: as,
+           endedAtMs: as,
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L596)

```diff
-           sF = this.manifest.videoSegments.findIndex((cF => cF.sequence === FF)); - 1 === sF ? this.manifest.videoSegments.push(KF) : this.manifest.videoSegments[sF] = KF, this.sendSoon()
+           as = this.manifest.videoSegments.findIndex((Ms => Ms.sequence === ss)); - 1 === as ? this.manifest.videoSegments.push(Ps) : this.manifest.videoSegments[as] = Ps, this.sendSoon()
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L600)

```diff
-         FF > (null !== (IF = null === (KF = this.manifest.still) || void 0 === KF ? void 0 : KF.atMs) && void 0 !== IF ? IF : -1 / 0) && (this.manifest.still = {
+         ss > (null !== (qs = null === (Ps = this.manifest.still) || void 0 === Ps ? void 0 : Ps.atMs) && void 0 !== qs ? qs : -1 / 0) && (this.manifest.still = {
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L621)

```diff
-           joinedAtMs: Math.round((0, CF.d)()),
+           joinedAtMs: Math.round((0, Hs.c)()),
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L637-L641` → after: `L637-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L637-L641) · [Before (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L637-L641)

```diff
-         const sF = this.manifest.games.at(-1);
-         if (!sF || null !== sF.leftAtMs) return !1;
-         const AF = (0, xF.o)(sF.furthestStep, FF.furthestStep),
-           uF = Math.max(null !== (cF = sF.unboundKeyPresses) && void 0 !== cF ? cF : 0, null !== (IF = FF.unboundKeyPresses) && void 0 !== IF ? IF : 0);
-         return (AF !== sF.furthestStep || uF !== (null !== (KF = sF.unboundKeyPresses) && void 0 !== KF ? KF : 0)) && (void 0 !== AF && (sF.furthestStep = AF), uF > 0 && (sF.unboundKeyPresses = uF), !0)
+         const as = this.manifest.games.at(-1);
+         if (!as || null !== as.leftAtMs) return !1;
+         const Ys = (0, Ks.l)(as.furthestStep, ss.furthestStep),
+           bs = Math.max(null !== (Ms = as.unboundKeyPresses) && void 0 !== Ms ? Ms : 0, null !== (qs = ss.unboundKeyPresses) && void 0 !== qs ? qs : 0);
+         return (Ys !== as.furthestStep || bs !== (null !== (Ps = as.unboundKeyPresses) && void 0 !== Ps ? Ps : 0)) && (void 0 !== Ys && (as.furthestStep = Ys), bs > 0 && (as.unboundKeyPresses = bs), !0)
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L645)

```diff
-         FF && null === FF.leftAtMs && (FF.leftAtMs = Math.round((0, CF.d)()))
+         ss && null === ss.leftAtMs && (ss.leftAtMs = Math.round((0, Hs.c)()))
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L657)

```diff
-         if (this.sending) return void(this.queuedSend = lF(null !== (cF = this.queuedSend) && void 0 !== cF ? cF : [], FF));
+         if (this.sending) return void(this.queuedSend = As(null !== (Ms = this.queuedSend) && void 0 !== Ms ? Ms : [], ss));
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L670)

```diff
-           of null !== (cF = this.prepareSend(FF)) && void 0 !== cF ? cF : []) {
+           of null !== (Ms = this.prepareSend(ss)) && void 0 !== Ms ? Ms : []) {
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L672)

```diff
-           qF.g.sendBeacon(dF(), JSON.stringify(IF)) || (0, PF.d)(dF(), IF)
+           Is.h.sendBeacon(Ls(), JSON.stringify(qs)) || (0, ks.c)(Ls(), qs)
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L681)

```diff
-           const FF = await (0, PF.d)(dF(), cF);
+           const ss = await (0, ks.c)(Ls(), Ms);
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702)

```diff
-         this.manifest.endedAtMs = Math.round((0, CF.d)());
+         this.manifest.endedAtMs = Math.round((0, Hs.c)());
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L707)

```diff
-         }), (0, TF.e)(this.requestBase(this.manifest.endedAtMs), cF)
+         }), (0, xs.d)(this.requestBase(this.manifest.endedAtMs), Ms)
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L809)

```diff
-         return this.leaving() && FF <= DF.e
+         return this.leaving() && ss <= Ss.c
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L815)

```diff
-             chunk: sF
+             chunk: as
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L817-L818` → after: `L817-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L817-L818) · [Before (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L817-L818)

```diff
-         null === (IF = this.journal) || void 0 === IF || IF.domQueued(KF, FF.bytes, sF, cF);
-         const AF = this.manifest.requestBase(Math.max(Math.round((0, CF.d)()), sF.endMs)),
+         null === (qs = this.journal) || void 0 === qs || qs.domQueued(Ps, ss.bytes, as, Ms);
+         const Ys = this.manifest.requestBase(Math.max(Math.round((0, Hs.c)()), as.endMs)),
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L825) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L825)

```diff
-                 ...sF
+                 ...as
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L828)

```diff
-             domChunks: [(0, LF.h)(new Uint8Array(FF.bytes))]
+             domChunks: [(0, ps.g)(new Uint8Array(ss.bytes))]
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L830)

```diff
-         (0, PF.d)(dF(), uF).then((cF => {
+         (0, ks.c)(Ls(), bs).then((Ms => {
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L839-L843` → after: `L839-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L839-L843) · [Before (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L839-L843)

```diff
-     var OF = IF(4695),
-       UF = IF(120),
-       hF = IF(128),
-       mF = IF(49),
-       nF = IF(6055);
+     var Rs = qs(4700),
+       ys = qs(90),
+       Cs = qs(103),
+       es = qs(36),
+       hs = qs(6062);
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L849-L850` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L849-L850) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L849-L850)

```diff
-       const cF = mF.g.getItem(FF);
-       return "number" === typeof cF && Number.isFinite(cF) ? cF : null
+       const Ms = es.h.getItem(ss);
+       return "number" === typeof Ms && Number.isFinite(Ms) ? Ms : null
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L854-L855` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L854-L855) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L854-L855)

```diff
-       const sF = mF.g.getItem(FF);
-       return sF === cF ? [(0, UF.getOperatingSystem)()] : sF === IF ? [] : KF
+       const as = es.h.getItem(ss);
+       return as === Ms ? [(0, ys.getOperatingSystem)()] : as === qs ? [] : Ps
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L859` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L859) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L859)

```diff
-       const cF = mF.g.getItem("replayGrab");
+       const Ms = es.h.getItem("replayGrab");
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L862-L865` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L865) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L865)

```diff
-     var EF = IF(36433),
-       gF = IF(1413),
-       WF = IF(42943),
-       vF = IF(42950);
+     var rs = qs(36409),
+       ms = qs(1492),
+       sM = qs(43015),
+       MM = qs(43023);
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L868)

```diff
-       return `replayJoiner/${FF}`
+       return `replayJoiner/${ss}`
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L872)

```diff
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qF.g;
+         let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Is.h;
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L876-L878` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L876-L878) · [Before (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L876-L878)

```diff
-         const IF = (0, WF.f)(FF, cF),
-           KF = EF.p + (0, EF.v)(IF.size);
-         return this.post(EF.j, IF, IF.size, KF, FF.sequence)
+         const qs = (0, sM.e)(ss, Ms),
+           Ps = rs.s + (0, rs.v)(qs.size);
+         return this.post(rs.k, qs, qs.size, Ps, ss.sequence)
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L882)

```diff
-         return this.post(EF.d, cF, (0, qF.h)(cF), 2 * EF.p, FF.sequence)
+         return this.post(rs.e, Ms, (0, Is.l)(Ms), 2 * rs.s, ss.sequence)
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885)

```diff
-         return !this.keepalive.isInFlight(Fc(FF.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${EF.o}`, JSON.stringify(FF))
+         return !this.keepalive.isInFlight(qM(ss.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${rs.r}`, JSON.stringify(ss))
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L887-L888` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L887-L888) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L887-L888)

```diff
-       async post(FF, cF, IF, KF, sF) {
-         const AF = `${this.baseUrl}${FF}`,
+       async post(ss, Ms, qs, Ps, as) {
+         const Ys = `${this.baseUrl}${ss}`,
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L895)

```diff
-             signal: (0, gF.A)(KF)
+             signal: (0, ms.u)(Ps)
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L897-L898` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L897-L898) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L897-L898)

```diff
-           iF = IF <= qF.e ? await this.keepalive.fetch(AF, uF, IF, Fc(sF)) : await fetch(AF, uF);
-         if (!iF.ok) throw new vF.d(`Part joiner ${FF} failed with ${iF.status}`, iF.status);
+           gs = qs <= Is.d ? await this.keepalive.fetch(Ys, bs, qs, qM(as)) : await fetch(Ys, bs);
+         if (!gs.ok) throw new MM.b(`Part joiner ${ss} failed with ${gs.status}`, gs.status);
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L905)

```diff
-         releaseUrl: `${FF.url}${EF.o}`,
+         releaseUrl: `${ss.url}${rs.r}`,
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L908-L909` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908-L909) · [Before (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908-L909)

```diff
-           url: `${FF.url}${EF.k}`,
-           maxBytes: EF.h
+           url: `${ss.url}${rs.n}`,
+           maxBytes: rs.i
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L913)

```diff
-     var Kc = IF(6069);
+     var YM = qs(6070);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L927` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L927) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L927)

```diff
-         var sF;
+         var as;
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L935)

```diff
-           lateUploadUntilMs: cF.expiresAtMs + DF.i,
+           lateUploadUntilMs: Ms.expiresAtMs + Ss.e,
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L939) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L939)

```diff
-         }, null === (sF = navigator.locks) || void 0 === sF || sF.request((0, Kc.x)(cF.recordingId), (() => new Promise((() => {})))), this.putRecording()
+         }, null === (as = navigator.locks) || void 0 === as || as.request((0, YM.s)(Ms.recordingId), (() => new Promise((() => {})))), this.putRecording()
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L992-L993` → after: `L992-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L992-L993) · [Before (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L992-L993)

```diff
-         var sF;
-         this.record.nextDomSequence = Math.max(null !== (sF = this.record.nextDomSequence) && void 0 !== sF ? sF : 0, FF + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         var as;
+         this.record.nextDomSequence = Math.max(null !== (as = this.record.nextDomSequence) && void 0 !== as ? as : 0, ss + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1021)

```diff
-         mF.g.setItem(Kc.q, !0)
+         es.h.setItem(YM.k, !0)
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1085` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1085) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1085)

```diff
-     var ic = IF(38730),
+     var FM = qs(38639),
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1089)

```diff
-       return bc()('/*! For license information please see sessionReplayVideo.worker.82ba0ad4.worker.js.LICENSE.txt */\n(()=>{var FF={10:()=>{}},cF={};function IF(KF){var sF=cF[KF];if(void 0!==sF)return sF.exports;var AF=cF[KF]={exports:{}};return FF[KF](AF,AF.exports,IF),AF.expor … [truncated]
+       return zM()('/*! For license information please see sessionReplayVideo.worker.aa66185f.worker.js.LICENSE.txt */\n(()=>{var ss={7:()=>{}},Ms={};function qs(Ps){var as=Ms[Ps];if(void 0!==as)return as.exports;var Ys=Ms[Ps]={exports:{}};return ss[Ps](Ys,Ys.exports,qs),Ys.export … [truncated]
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1142` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1142) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1142)

```diff
-         this.requester = "requestFrame" in KF ? KF : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(IF), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in Ps ? Ps : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(qs), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1154-L1155` → after: `L1154-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1154-L1155) · [Before (L1154-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1154-L1155)

```diff
-       constructor(FF, cF, IF, KF, sF) {
-         this.worker = FF, this.grab = KF, this.events = sF, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = nu … [truncated]
+       constructor(ss, Ms, qs, Ps, as) {
+         this.worker = ss, this.grab = Ps, this.events = as, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = nu … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1169)

```diff
-             this.stream === cF && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${FF instanceof Error?FF.message:String(FF)}`))
+             this.stream === Ms && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ss instanceof Error?ss.message:String(ss)}`))
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1194` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1194) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1194)

```diff
-           ck: {
+           nX: {
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1226-L1227` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1226-L1227) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1226-L1227)

```diff
-             const KF = cF.width * cF.height < FF.width * FF.height ? cF : FF;
-             let sF = rc(Math.max(KF.width, 64)),
+             const Ps = Ms.width * Ms.height < ss.width * ss.height ? Ms : ss;
+             let as = dM(Math.max(Ps.width, 64)),
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1230` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1230) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1230)

```diff
-                 width: sF,
+                 width: as,
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1233)

```diff
-               const FF = sF,
+               const ss = as,
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1235-L1236` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1235-L1236) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1235-L1236)

```diff
-               for (sF = rc(sF * Math.sqrt(16 * IF * 16 / (sF * AF))), AF = rc(sF * cF / FF); Gc({
-                   width: sF,
+               for (as = dM(as * Math.sqrt(16 * qs * 16 / (as * Ys))), Ys = dM(as * Ms / ss); oM({
+                   width: as,
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1238) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1238)

```diff
-                 }) > IF;) sF -= 2, AF = rc(sF * cF / FF)
+                 }) > qs;) as -= 2, Ys = dM(as * Ms / ss)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1241)

```diff
-               width: sF,
+               width: as,
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1244)

```diff
-           }(0 === IF.width ? cF.ck : IF, cF.ck, this.grab.maxMacroblocks);
+           }(0 === qs.width ? Ms.nX : qs, Ms.nX, this.grab.maxMacroblocks);
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1265-L1266` → after: `L1265-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1265-L1266) · [Before (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1265-L1266)

```diff
-         } catch (sF) {
-           return void this.grabFailed(sF)
+         } catch (as) {
+           return void this.grabFailed(as)
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1279)

```diff
-           ck: cF.ck,
+           nX: Ms.nX,
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1294` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1294) · [Before (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1294)

```diff
-         !(FF instanceof DOMException && "InvalidStateError" === FF.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${FF instanceof Error?FF.message:String(FF)}`))
+         !(ss instanceof DOMException && "InvalidStateError" === ss.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ss instanceof Error?ss.message:String(ss)}`))
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1307` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307)

```diff
-     var Bc = IF(1509);
+     var DM = qs(1576);
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320)

```diff
-         const cF = (0, Bc.U)().gameRender();
+         const Ms = (0, DM.Z)().gameRender();
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1323)

```diff
-         return this.canvas = cF.canvas, this.observe(cF.canvas, null !== (FF = cF.contextEvents) && void 0 !== FF ? FF : cF.canvas), IF ? this.events.onCanvasSwapped(cF) : this.events.onFirstCanvas(cF), cF
+         return this.canvas = Ms.canvas, this.observe(Ms.canvas, null !== (ss = Ms.contextEvents) && void 0 !== ss ? ss : Ms.canvas), qs ? this.events.onCanvasSwapped(Ms) : this.events.onFirstCanvas(Ms), Ms
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1369-L1370` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1369-L1370) · [Before (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1369-L1370)

```diff
-       constructor(FF, cF, IF, KF, sF) {
-         this.access = FF, this.uploadToken = cF, this.transport = IF, this.callbacks = KF, this.options = sF, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
+       constructor(ss, Ms, qs, Ps, as) {
+         this.access = ss, this.uploadToken = Ms, this.transport = qs, this.callbacks = Ps, this.options = as, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1436-L1437` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1436-L1437) · [Before (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1436-L1437)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${cF.sequence}; uploading ${KF?"every held segment":"it"} straight to storage.`, FF), "unreachable" === IF && (this.downUntilMs = this.options.nowMs() + Vc);
-             for (const sF of KF ? [...this.segments.values()] : [cF]) this.handBack(sF, IF)
+             console.warn(`Session replay part joiner failed on video segment ${Ms.sequence}; uploading ${Ps?"every held segment":"it"} straight to storage.`, ss), "unreachable" === qs && (this.downUntilMs = this.options.nowMs() + ZM);
+             for (const as of Ps ? [...this.segments.values()] : [Ms]) this.handBack(as, qs)
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1462` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1462) · [Before (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1462)

```diff
-             if (void 0 === IF) throw new tc("missing", `the joiner asked for part ${cF} of ${FF.parts.length}`);
+             if (void 0 === qs) throw new UM("missing", `the joiner asked for part ${Ms} of ${ss.parts.length}`);
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1485) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1485)

```diff
-         if ("refused" === FF.outcome) return this.refused = !0, new tc("refused", `refused: ${FF.reason}`);
+         if ("refused" === ss.outcome) return this.refused = !0, new UM("refused", `refused: ${ss.reason}`);
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1487` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1487) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1487)

```diff
-         return new tc(cF, `answered ${FF.outcome}`)
+         return new UM(Ms, `answered ${ss.outcome}`)
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1503` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1503) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1503)

```diff
-     const pc = qF.e;
+     const WM = Is.d;
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1506-L1507` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1506-L1507) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1506-L1507)

```diff
-         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
-         this.transport = FF, this.uploadToken = cF, this.nextTelemetrySequence = IF, this.queuedDomAfter = KF, this.nowMs = sF, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
+         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
+         this.transport = ss, this.uploadToken = Ms, this.nextTelemetrySequence = qs, this.queuedDomAfter = Ps, this.nowMs = as, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1509)

```diff
-       prefetch(FF, cF, IF, KF, sF) {
+       prefetch(ss, Ms, qs, Ps, as) {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1511-L1512)

```diff
-         if (void 0 === sF) return void this.request(AF, 0);
-         const uF = sF.then((() => {
+         if (void 0 === as) return void this.request(Ys, 0);
+         const bs = as.then((() => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1525-L1526` → after: `L1525-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1525-L1526) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1525-L1526)

```diff
-       async get(FF, cF, IF, KF, sF) {
-         const AF = this.segment(FF, cF, IF, sF),
+       async get(ss, Ms, qs, Ps, as) {
+         const Ys = this.segment(ss, Ms, qs, as),
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1542` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1542) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1542)

```diff
-         if ((null === cF || void 0 === cF ? void 0 : cF.sequence) === FF) return this.telemetry = null, Mc(cF.nu, this.nowMs()) ? cF.nu.target : void 0
+         if ((null === Ms || void 0 === Ms ? void 0 : Ms.sequence) === ss) return this.telemetry = null, cM(Ms.fb, this.nowMs()) ? Ms.fb.target : void 0
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1550-L1552` → after: `L1550-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1550-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1550-L1552) · [Before (L1550-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1550-L1552)

```diff
-           sF = null === KF || void 0 === KF ? void 0 : KF.nu.get(IF);
-         if (void 0 !== KF && void 0 !== sF)
-           for (const [AF, uF] of KF.nu) uF.expiresAtMs <= sF.expiresAtMs && KF.nu.delete(AF)
+           as = null === Ps || void 0 === Ps ? void 0 : Ps.fb.get(qs);
+         if (void 0 !== Ps && void 0 !== as)
+           for (const [Ys, bs] of Ps.fb) bs.expiresAtMs <= as.expiresAtMs && Ps.fb.delete(Ys)
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1561-L1562` → after: `L1561-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1561-L1562) · [Before (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1561-L1562)

```diff
-         const sF = ec(FF, cF);
-         let AF = this.segments.get(sF);
+         const as = SM(ss, Ms);
+         let Ys = this.segments.get(as);
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1568` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1568) · [Before (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1568)

```diff
-           nu: new Map,
+           fb: new Map,
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1571` → after: `L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1571) · [Before (L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1571)

```diff
-         }, this.segments.set(sF, AF)), AF
+         }, this.segments.set(as, Ys)), Ys
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1574` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1574) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1574)

```diff
-         const IF = FF.nu.get(cF);
+         const qs = ss.fb.get(Ms);
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1580)

```diff
-         return this.telemetryAsked === FF || null !== cF && cF.sequence === FF && Mc(cF.nu, this.nowMs()) ? null : FF
+         return this.telemetryAsked === ss || null !== Ms && Ms.sequence === ss && cM(Ms.fb, this.nowMs()) ? null : ss
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1591-L1592)

```diff
-         const sF = "video" === FF.kind ? this.telemetryToAskFor() : null;
-         null !== sF && (this.telemetryAsked = sF);
+         const as = "video" === ss.kind ? this.telemetryToAskFor() : null;
+         null !== as && (this.telemetryAsked = as);
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1604)

```diff
-             ...null === sF ? {} : {
+             ...null === as ? {} : {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1606)

```diff
-                 sequence: sF,
+                 sequence: as,
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1639)

```diff
-               FF.nu.set(cF + KF, {
+               ss.fb.set(Ms + Ps, {
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1644-L1646` → after: `L1644-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1644-L1646) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1644-L1646)

```diff
-             return null !== sF && sF >= this.nextTelemetrySequence() && (null !== (AF = null === (uF = this.telemetry) || void 0 === uF ? void 0 : uF.sequence) && void 0 !== AF ? AF : -1) <= sF && void 0 !== IF.telemetryTarget && (this.telemetry = {
-               sequence: sF,
-               nu: {
+             return null !== as && as >= this.nextTelemetrySequence() && (null !== (Ys = null === (bs = this.telemetry) || void 0 === bs ? void 0 : bs.sequence) && void 0 !== Ys ? Ys : -1) <= as && void 0 !== qs.telemetryTarget && (this.telemetry = {
+               sequence: as,
+               fb: {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1659` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1659) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1659)

```diff
-           FF.requests.splice(FF.requests.indexOf(bF), 1), null !== sF && this.telemetryAsked === sF && (this.telemetryAsked = null)
+           ss.requests.splice(ss.requests.indexOf(vs), 1), null !== as && this.telemetryAsked === as && (this.telemetryAsked = null)
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1670)

```diff
-       return `${FF}:${cF}`
+       return `${ss}:${Ms}`
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1701` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1701) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1701)

```diff
-           return null !== (FF = this.nextSequence.get("telemetry")) && void 0 !== FF ? FF : 0
+           return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1731-L1732` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1731-L1732) · [Before (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1731-L1732)

```diff
-         const sF = this.takeSequence(FF);
-         return this.prefetchTargets(FF, sF, cF, IF, KF), sF
+         const as = this.takeSequence(ss);
+         return this.prefetchTargets(ss, as, Ms, qs, Ps), as
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1734-L1735` → after: `L1734-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1734-L1735) · [Before (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1734-L1735)

```diff
-       prefetchTargets(FF, cF, IF, KF, sF) {
-         this.stopped || this.targets.prefetch(FF, cF, IF, KF, sF)
+       prefetchTargets(ss, Ms, qs, Ps, as) {
+         this.stopped || this.targets.prefetch(ss, Ms, qs, Ps, as)
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1745-L1747` → after: `L1745-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1745-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1745-L1747) · [Before (L1745-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1745-L1747)

```diff
-         const sF = null !== (cF = null !== (IF = null === (KF = FF.part) || void 0 === KF ? void 0 : KF.sequence) && void 0 !== IF ? IF : FF.sequence) && void 0 !== cF ? cF : null;
-         if (this.stopped) return this.callbacks.onDropped(FF, "uploader stopped", sF), null;
-         if (null !== sF && FF.kind === xc && this.brokenSegments.has(sF)) return this.callbacks.onDropped(FF, qc, sF), null;
+         const as = null !== (Ms = null !== (qs = null === (Ps = ss.part) || void 0 === Ps ? void 0 : Ps.sequence) && void 0 !== qs ? qs : ss.sequence) && void 0 !== Ms ? Ms : null;
+         if (this.stopped) return this.callbacks.onDropped(ss, "uploader stopped", as), null;
+         if (null !== as && ss.kind === nM && this.brokenSegments.has(as)) return this.callbacks.onDropped(ss, kM, as), null;
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1751) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1751)

```diff
-             sequence: null !== sF && void 0 !== sF ? sF : this.takeSequence(FF.kind)
+             sequence: null !== as && void 0 !== as ? as : this.takeSequence(ss.kind)
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1762` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1762) · [Before (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1762)

```diff
-         const IF = null !== (cF = this.nextSequence.get(FF)) && void 0 !== cF ? cF : 0;
+         const qs = null !== (Ms = this.nextSequence.get(ss)) && void 0 !== Ms ? Ms : 0;
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1781-L1782` → after: `L1781-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1781-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1781-L1782) · [Before (L1781-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1781-L1782)

```diff
-               const [sF] = this.queue.splice(IF, 1);
-               this.queuedBytes -= sF.bytes.byteLength, this.callbacks.onDropped(sF, "backlog over cap", sF.sequence), this.segmentBroken(sF)
+               const [as] = this.queue.splice(qs, 1);
+               this.queuedBytes -= as.bytes.byteLength, this.callbacks.onDropped(as, "backlog over cap", as.sequence), this.segmentBroken(as)
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1800` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1800) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1800)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= FF.bytes.byteLength, "uploaded" !== cF.type ? (this.callbacks.onDropped(FF, cF.reason, FF.sequence), this.segmentBroken(FF), "refused" !== cF.type || this.stopped || "telemetry" !== FF.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== Ms.type ? (this.callbacks.onDropped(ss, Ms.reason, ss.sequence), this.segmentBroken(ss), "refused" !== Ms.type || this.stopped || "telemetry" !== ss.kind || (console. … [truncated]
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1808) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1808)

```diff
-         for (let sF = 1;; sF++) {
+         for (let as = 1;; as++) {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1817)

```diff
-                 throw new Error(`rejected for now: ${IF.reason}`)
+                 throw new Error(`rejected for now: ${qs.reason}`)
```
