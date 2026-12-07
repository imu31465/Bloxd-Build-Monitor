# Changed — Bundle Modifications Report (Part 080 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `80 / 82` (**431** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 079](part-079.md) · [Part 081 →](part-081.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/main.js` (2187 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1272. `bundles/bloxd.io/main.js` (Changed code · before: `L22493` → after: `L22784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22784) · [Before (L22493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22493)

```diff
-               this.fail(`${ss} must be {min?, max?}, numbers with min no more than max`)
+               this.fail(`${bb} must be {min?, max?}, numbers with min no more than max`)
```

#### 1273. `bundles/bloxd.io/main.js` (Changed code · before: `L22498-L22499` → after: `L22789-L22790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22789-L22790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22789-L22790) · [Before (L22498-L22499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22498-L22499)

```diff
-               const ks = null !== (Cs = this.fields[ss]) && void 0 !== Cs ? Cs : ts ? null : {};
-               return Es(ks) || this.fail(`${ss} must be an object`), new Os(Es(ks) ? ks : {}, `${this.where}${ss}.`, this.errors)
+               const Yb = null !== (Lb = this.fields[bb]) && void 0 !== Lb ? Lb : Qb ? null : {};
+               return Vb(Yb) || this.fail(`${bb} must be an object`), new rb(Vb(Yb) ? Yb : {}, `${this.where}${bb}.`, this.errors)
```

#### 1274. `bundles/bloxd.io/main.js` (Changed code · before: `L22503-L22532` → after: `L22794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22794) · [Before (L22503-L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22503-L22532)

```diff
-               return !Array.isArray(ks) || ks.length < Cs || ks.length > ts || !ks.every(Es) ? (this.fail(`${ss} must be a list of ${Cs} to ${ts} objects`), []) : ks.map(((Cs, ts) => new Os(Cs, `${this.where}${ss}[${ts}].`, this.errors)))
-             }
-           }
-           const zs = ["js", "wasm"];
-           hs = ks.n, hs.filter((ss => ss !== os.e));
-           var hs;
-           var ps = ts(1046);
-           const xs = /^[a-z0-9][a-z0-9._@-]{0,63}$/,
-             Ds = /^[a-z0-9_-]{1,16}$/;
- 
-           function qs(ss) {
-             const Cs = Object.keys(ps.d);
-             ss.onlyKnown(Cs);
-             const ts = {};
-             for (const ks of Cs) {
-               const Cs = ss.oneOf(ks, ps.d[ks].values);
- ... (14 more removed lines; see GitHub link above)
+               return !Array.isArray(Yb) || Yb.length < Lb || Yb.length > Qb || !Yb.every(Vb) ? (this.fail(`${bb} must be a list of ${Lb} to ${Qb} objects`), []) : Yb.map(((Lb, Qb) => new rb(Lb, `${this.where}${bb}[${Qb}].`, this.errors)))
```

#### 1275. `bundles/bloxd.io/main.js` (Changed code · before: `L22535-L22552` → after: `L22797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22797) · [Before (L22535-L22552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22535-L22552)

```diff
- 
-           function Hs(ss) {
-             var Cs;
-             if (!Es(ss)) return null;
-             const ts = [],
-               ks = new Os(ss, "", ts);
-             ks.onlyKnown(["claimId", "ruleId", "arm", "perClientLines", "iosCapOverride", "expMs"]);
-             const os = {
-               claimId: ks.string("claimId", ps.b),
-               ruleId: ks.string("ruleId", xs),
-               arm: fs(ks.object("arm"), null),
-               perClientLines: ks.whole("perClientLines", 1, ps.h),
-               iosCapOverride: null !== (Cs = ks.boolean("iosCapOverride")) && void 0 !== Cs && Cs,
-               expMs: ks.whole("expMs", 0, Number.MAX_SAFE_INTEGER)
-             };
-             return ts.length > 0 ? null : os
- ... (2 more removed lines; see GitHub link above)
+         }, , , (bb, Lb, Qb) => {
```

#### 1276. `bundles/bloxd.io/main.js` (Changed code · before: `L22556-L22557` → after: `L22801-L22802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22801-L22802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22801-L22802) · [Before (L22556-L22557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22556-L22557)

```diff
-             h: () => Ps,
-             i: () => ks,
+             f: () => Sb,
+             g: () => Yb,
```

#### 1277. `bundles/bloxd.io/main.js` (Changed code · before: `L22560` → after: `L22805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22805) · [Before (L22560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22560)

```diff
-           const ks = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu"],
+           const Yb = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu", "spawn"],
```

#### 1278. `bundles/bloxd.io/main.js` (Changed code · before: `L22598` → after: `L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22843) · [Before (L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22598)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1279. `bundles/bloxd.io/main.js` (Changed code · before: `L22600-L22601` → after: `L22845-L22846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22845-L22846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22845-L22846) · [Before (L22600-L22601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22600-L22601)

```diff
-             b: () => os,
-             c: () => ks
+             d: () => Vb,
+             e: () => Yb
```

#### 1280. `bundles/bloxd.io/main.js` (Changed code · before: `L22605` → after: `L22850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22850) · [Before (L22605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22605)

```diff
-         }, , , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , (bb, Lb, Qb) => {
```

#### 1281. `bundles/bloxd.io/main.js` (Changed code · before: `L22607` → after: `L22852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22852) · [Before (L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22607)

```diff
-             c: () => qs
+             b: () => Xb
```

#### 1282. `bundles/bloxd.io/main.js` (Changed code · before: `L22609-L22610` → after: `L22854-L22855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22854-L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22854-L22855) · [Before (L22609-L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22609-L22610)

```diff
-           var ks = ts(1046),
-             os = ts(1034);
+           var Yb = Qb(1101),
+             Vb = Qb(1091);
```

#### 1283. `bundles/bloxd.io/main.js` (Changed code · before: `L22639` → after: `L22884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22884) · [Before (L22639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22639)

```diff
-             return "missing" in ss ? "no renderer runs" : `drew ${ss.backend}${zs.includes(ss.reason)?"":`: ${ss.reason}`}`
+             return "missing" in bb ? "no renderer runs" : `drew ${bb.backend}${fb.includes(bb.reason)?"":`: ${bb.reason}`}`
```

#### 1284. `bundles/bloxd.io/main.js` (Changed code · before: `L22648` → after: `L22893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22893) · [Before (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22648)

```diff
-               return Es = "client" === zs ? Cs.client === ps ? null : `played ${Cs.client}: ${Cs.reason}` : "js" === Cs.client ? "played js" : "renderer" === zs ? function(ss, Cs) {
+               return Hb = "client" === fb ? Lb.client === Ab ? null : `played ${Lb.client}: ${Lb.reason}` : "js" === Lb.client ? "played js" : "renderer" === fb ? function(bb, Lb) {
```

#### 1285. `bundles/bloxd.io/main.js` (Changed code · before: `L22652` → after: `L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22897) · [Before (L22652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22652)

```diff
-                 return void 0 === ts ? hs(Cs) : `${ts}, ${hs(Cs)}`
+                 return void 0 === Qb ? mb(Lb) : `${Qb}, ${mb(Lb)}`
```

#### 1286. `bundles/bloxd.io/main.js` (Changed code · before: `L22657` → after: `L22902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22902) · [Before (L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22657)

```diff
-                 return null !== Es && Es !== Cs ? `address ?${ss}=${Es}` : "uploadCopies" === ss && "compatibility_mode" !== ts.reason ? "core WebGPU device, which never reads it" : null
+                 return null !== Hb && Hb !== Lb ? `address ?${bb}=${Hb}` : "uploadCopies" === bb && "compatibility_mode" !== Qb.reason ? "core WebGPU device, which never reads it" : null
```

#### 1287. `bundles/bloxd.io/main.js` (Changed code · before: `L22675-L22676` → after: `L22920-L22921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22920-L22921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22920-L22921) · [Before (L22675-L22676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22675-L22676)

```diff
-               of ss) null === Es ? Cs.push(`${ks} ${os}`) : ts.push(`${ks} ${os} (${Es})`);
-             return 0 === ts.length ? `diag arm applied: ${Cs.join(", ")}` : `diag arm not applied: ${ts.join(", ")}${0===Cs.length?"":`; applied: ${Cs.join(", ")}`}`
+               of bb) null === Hb ? Lb.push(`${Yb} ${Vb}`) : Qb.push(`${Yb} ${Vb} (${Hb})`);
+             return 0 === Qb.length ? `diag arm applied: ${Lb.join(", ")}` : `diag arm not applied: ${Qb.join(", ")}${0===Lb.length?"":`; applied: ${Lb.join(", ")}`}`
```

#### 1288. `bundles/bloxd.io/main.js` (Changed code · before: `L22684` → after: `L22929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22929) · [Before (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22684)

```diff
-               this.hO = ss, this.search = Cs, this.chosen = null, this.Uq = void 0, this.line = null, this.done = !1, this.send = null
+               this.zA = bb, this.search = Lb, this.chosen = null, this.wX = void 0, this.line = null, this.done = !1, this.send = null
```

#### 1289. `bundles/bloxd.io/main.js` (Changed code · before: `L22697` → after: `L22942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22942) · [Before (L22697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22697)

```diff
-                 const ss = `force ended: ${Cs.badOutcome}`;
+                 const bb = `force ended: ${Lb.badOutcome}`;
```

#### 1290. `bundles/bloxd.io/main.js` (Changed code · before: `L22707` → after: `L22952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22952) · [Before (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22707)

```diff
-               this.Uq = ss
+               this.wX = bb
```

#### 1291. `bundles/bloxd.io/main.js` (Changed code · before: `L22711` → after: `L22956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22956) · [Before (L22711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22711)

```diff
-               null === ss || null === this.chosen || this.done || void 0 === this.Uq || this.finish(Ds(ss.claim.arm, this.chosen, this.Uq, this.search()))
+               null === bb || null === this.chosen || this.done || void 0 === this.wX || this.finish(wb(bb.claim.arm, this.chosen, this.wX, this.search()))
```

#### 1292. `bundles/bloxd.io/main.js` (Changed code · before: `L22714` → after: `L22959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22959) · [Before (L22714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22714)

```diff
-               return null !== this.hO && Es(this.hO.claim.arm).length > 0 ? this.hO : null
+               return null !== this.zA && Hb(this.zA.claim.arm).length > 0 ? this.zA : null
```

#### 1293. `bundles/bloxd.io/main.js` (Changed code · before: `L22725-L22726` → after: `L22970-L22980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22970-L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22970-L22980) · [Before (L22725-L22726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22725-L22726)

```diff
-           }(os.v, (() => "undefined" === typeof window ? "" : window.location.search))
-         }, , , , , , , , , (ss, Cs, ts) => {
+           }(Vb.t, (() => "undefined" === typeof window ? "" : window.location.search))
+         }, , , , , , , (bb, Lb, Qb) => {
+           Qb.d(Lb, {
+             e: () => Vb
+           });
+           var Yb = Qb(111);
+ 
+           function Vb() {
+             return "ios" === (0, Yb.pageOperatingSystem)() && !("popover" in HTMLElement.prototype)
+           }
+         }, , (bb, Lb, Qb) => {
```

#### 1294. `bundles/bloxd.io/main.js` (Changed code · before: `L22735-L22736` → after: `L22989-L22990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22989-L22990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22989-L22990) · [Before (L22735-L22736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22735-L22736)

```diff
-             b: () => os,
-             c: () => ks
+             e: () => Vb,
+             f: () => Yb
```

#### 1295. `bundles/bloxd.io/main.js` (Changed code · before: `L22738` → after: `L22992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22992) · [Before (L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22738)

```diff
-         }, , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1296. `bundles/bloxd.io/main.js` (Changed code · before: `L22742` → after: `L22995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22995) · [Before (L22742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22742)

```diff
-             f: () => os,
+             e: () => Yb,
```

#### 1297. `bundles/bloxd.io/main.js` (Changed code · before: `L22744-L22745` → after: `L22997-L22999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22997-L22999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L22997-L22999) · [Before (L22744-L22745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22744-L22745)

```diff
-             j: () => Ds,
-             m: () => hs
+             i: () => fb,
+             k: () => wb,
+             o: () => mb
```

#### 1298. `bundles/bloxd.io/main.js` (Changed code · before: `L22750` → after: `L23004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23004) · [Before (L22750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22750)

```diff
-             Ps = `bloxd-${Es}`;
+             Sb = `bloxd-${Hb}`;
```

#### 1299. `bundles/bloxd.io/main.js` (Changed code · before: `L22780` → after: `L23034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23034) · [Before (L22780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22780)

```diff
-             return "string" === typeof ss && "" !== ss && "undefined" !== ss ? ss : null
+             return "string" === typeof bb && "" !== bb && "undefined" !== bb ? bb : null
```

#### 1300. `bundles/bloxd.io/main.js` (Changed code · before: `L22785` → after: `L23039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23039) · [Before (L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22785)

```diff
-             const ts = null !== (Cs = xs(ps(ks))) && void 0 !== Cs ? Cs : xs(ps(os));
+             const Qb = null !== (Lb = Fb(Ab(Yb))) && void 0 !== Lb ? Lb : Fb(Ab(Vb));
```

#### 1301. `bundles/bloxd.io/main.js` (Changed code · before: `L22789` → after: `L23043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23043) · [Before (L22789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22789)

```diff
-               const Cs = null !== (Es = null === ss || void 0 === ss ? void 0 : ss.getItem(Ps)) && void 0 !== Es ? Es : null;
+               const Lb = null !== (Hb = null === bb || void 0 === bb ? void 0 : bb.getItem(Sb)) && void 0 !== Hb ? Hb : null;
```

#### 1302. `bundles/bloxd.io/main.js` (Changed code · before: `L22800` → after: `L23054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23054) · [Before (L22800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22800)

```diff
-         }, , , (ss, Cs, ts) => {
+         }, , , , (bb, Lb, Qb) => {
```

#### 1303. `bundles/bloxd.io/main.js` (Changed code · before: `L22809` → after: `L23063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23063) · [Before (L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22809)

```diff
-         }, , , , , , , (ss, Cs, ts) => {
+         }, , , , , , (bb, Lb, Qb) => {
```

#### 1304. `bundles/bloxd.io/main.js` (Changed code · before: `L22812` → after: `L23066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23066) · [Before (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22812)

```diff
-             f: () => os,
+             e: () => Vb,
```

#### 1305. `bundles/bloxd.io/main.js` (Changed code · before: `L22847-L22849` → after: `L23101-L23103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23101-L23103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23101-L23103) · [Before (L22847-L22849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22847-L22849)

```diff
-             d: () => os,
-             e: () => ks,
-             h: () => Es
+             c: () => Vb,
+             g: () => Yb,
+             i: () => Hb
```

#### 1306. `bundles/bloxd.io/main.js` (Changed code · before: `L22855` → after: `L23109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23109) · [Before (L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22855)

```diff
-             const Ps = null !== (Cs = null !== (ts = ks(ss)) && void 0 !== ts ? ts : null === (Es = /\bVersion\/(\d+)/.exec(ss)) || void 0 === Es ? void 0 : Es[1]) && void 0 !== Cs ? Cs : null,
+             const Sb = null !== (Lb = null !== (Qb = Yb(bb)) && void 0 !== Qb ? Qb : null === (Hb = /\bVersion\/(\d+)/.exec(bb)) || void 0 === Hb ? void 0 : Hb[1]) && void 0 !== Lb ? Lb : null,
```

#### 1307. `bundles/bloxd.io/main.js` (Changed code · before: `L22859` → after: `L23113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23113) · [Before (L22859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22859)

```diff
-         }, , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , , , (bb, Lb, Qb) => {
```

#### 1308. `bundles/bloxd.io/main.js` (Changed code · before: `L22861-L22866` → after: `L23115-L23120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23115-L23120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23115-L23120) · [Before (L22861-L22866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22861-L22866)

```diff
-             e: () => ps,
-             f: () => fs,
-             j: () => Ts,
-             k: () => Hs,
-             m: () => Ds,
-             n: () => Ms
+             d: () => Ab,
+             h: () => Gb,
+             l: () => kb,
+             n: () => Tb,
+             r: () => wb,
+             v: () => ib
```

#### 1309. `bundles/bloxd.io/main.js` (Changed code · before: `L22868-L22871` → after: `L23122-L23125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23122-L23125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23122-L23125) · [Before (L22868-L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22868-L22871)

```diff
-           var ks = ts(881),
-             os = ts(91),
-             Es = ts(1093),
-             Ps = ts(1108);
+           var Yb = Qb(967),
+             Vb = Qb(111),
+             Hb = Qb(1150),
+             Sb = Qb(1161);
```

#### 1310. `bundles/bloxd.io/main.js` (Changed code · before: `L22886` → after: `L23140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23140) · [Before (L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22886)

```diff
-             const os = (0, Es.h)(Cs);
+             const Vb = (0, Hb.i)(Lb);
```

#### 1311. `bundles/bloxd.io/main.js` (Changed code · before: `L22904` → after: `L23158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23158) · [Before (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22904)

```diff
-               return qs() && (ss = (0, os.getOperatingSystem)(), Cs = navigator.userAgent, ts = Ds(), Es = Ps.d, Os = ks.b.ios26_app_webgpu_hold_v1, ps(ss, Cs, ts, Es) || "webgl_hold" === Os && xs(ss, ts, Es))
+               return Xb() && (bb = (0, Vb.getOperatingSystem)(), Lb = navigator.userAgent, Qb = wb(), Hb = Sb.f, rb = Yb.c.ios26_app_webgpu_hold_v1, Ab(bb, Lb, Qb, Hb) || "webgl_hold" === rb && Fb(bb, Qb, Hb))
```

#### 1312. `bundles/bloxd.io/main.js` (Changed code · before: `L22913` → after: `L23167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23167) · [Before (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22913)

```diff
-               return qs() && xs((0, os.getOperatingSystem)(), Ds(), Ps.d)
+               return Xb() && Fb((0, Vb.getOperatingSystem)(), wb(), Sb.f)
```

#### 1313. `bundles/bloxd.io/main.js` (Changed code · before: `L22920` → after: `L23174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23174) · [Before (L22920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22920)

```diff
-             return "webgpu_packs_paused" === ks.b.ios26_app_webgpu_hold_v1 && Hs()
+             return "webgpu_packs_paused" === Yb.c.ios26_app_webgpu_hold_v1 && Tb()
```

#### 1314. `bundles/bloxd.io/main.js` (Changed code · before: `L22926` → after: `L23180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23180) · [Before (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22926)

```diff
-         }, , , , , , , (ss, Cs, ts) => {
+         }, , (bb, Lb, Qb) => {
```

#### 1315. `bundles/bloxd.io/main.js` (Changed code · before: `L22930` → after: `L23183-L23185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23183-L23185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23183-L23185) · [Before (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22930)

```diff
-             f: () => As
+             f: () => ab,
+             g: () => Pb,
+             h: () => gb
```

#### 1316. `bundles/bloxd.io/main.js` (Changed code · before: `L22932-L22936` → after: `L23187-L23192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23187-L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23187-L23192) · [Before (L22932-L22936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22932-L22936)

```diff
-           var ks = ts(818),
-             os = ts(91),
-             Es = ts(763),
-             Ps = ts(100),
-             Os = ts(21);
+           var Yb = Qb(885),
+             Vb = Qb(1098),
+             Hb = Qb(111),
+             Sb = Qb(810),
+             rb = Qb(116),
+             fb = Qb(40);
```

#### 1317. `bundles/bloxd.io/main.js` (Changed code · before: `L22948-L22949` → after: `L23204-L23205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23204-L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23204-L23205) · [Before (L22948-L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22948-L22949)

```diff
-             } = null !== ss && void 0 !== ss ? ss : {};
-             return "string" === typeof Cs && ks.t.test(Cs) && Number.isSafeInteger(ts) && ts > 0
+             } = null !== bb && void 0 !== bb ? bb : {};
+             return "string" === typeof Lb && Yb.s.test(Lb) && Number.isSafeInteger(Qb) && Qb > 0
```

#### 1318. `bundles/bloxd.io/main.js` (Changed code · before: `L22961` → after: `L23217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23217) · [Before (L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22961)

```diff
-               return (0, os.isMobileApp)() && fs(ss) ? ss : null
+               return (0, Hb.isMobileApp)() && Tb(bb) ? bb : null
```

#### 1319. `bundles/bloxd.io/main.js` (Changed code · before: `L22969` → after: `L23225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23225) · [Before (L22969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22969)

```diff
-               return "mobileIos" === Es.siteUsed && "string" === typeof ss && qs.test(ss) ? ss : null
+               return "mobileIos" === Sb.siteUsed && "string" === typeof bb && Gb.test(bb) ? bb : null
```

#### 1320. `bundles/bloxd.io/main.js` (Changed code · before: `L22971-L22972` → after: `L23227-L23230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23227-L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23227-L23230) · [Before (L22971-L22972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22971-L22972)

```diff
-             ws = "rendererGone";
-           let Xs = Hs ? function() {
+             lb = ["crash", "killed"],
+             Nb = ["anr", "crash", "crashNative", "lowMemory", "excessiveResource", "signaled", "exitSelf", "userRequested", "userStopped", "initFailure", "permissionChange", "dependencyDied", "freezer", "packageStateChange", "packageUpdated", "other"];
+ 
+           function sb(bb) {
```

#### 1321. `bundles/bloxd.io/main.js` (Changed code · before: `L22975` → after: `L23233-L23247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23233-L23247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23233-L23247) · [Before (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22975)

```diff
-             return Ps.currentUrl.removeSearchParam(ws), "crash" !== ss && "killed" !== ss ? (console.warn("Ignoring an unknown renderer gone reason from the app", ss), null) : ss
+             return rb.currentUrl.removeSearchParam(bb), Lb
+           }
+           let xb = kb ? function() {
+             const bb = sb("rendererGone");
+             return null === bb ? null : (0, Vb.k)(lb, bb) ? bb : (console.warn("Ignoring an unknown renderer gone reason from the app", bb), null)
+           }() : null;
+           let zb = kb ? function() {
+             const bb = sb("lastExit");
+             if (null === bb) return null;
+             const Lb = bb.endsWith("_bg"),
+               Qb = Lb ? bb.slice(0, -3) : bb;
+             return (0, Vb.k)(Nb, Qb) ? {
+               reason: Qb,
+               foreground: !Lb
+             } : (console.warn("Ignoring an unknown last exit from the app", bb), null)
```

#### 1322. `bundles/bloxd.io/main.js` (Changed code · before: `L22982` → after: `L23254-L23259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23254-L23259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23254-L23259) · [Before (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22982)

```diff
-         }, , , , , , , , (ss, Cs, ts) => {
+ 
+           function gb() {
+             const bb = xb;
+             return xb = null, bb
+           }
+         }, , , , , , , , , (bb, Lb, Qb) => {
```

#### 1323. `bundles/bloxd.io/main.js` (Changed code · before: `L22989-L22992` → after: `L23266-L23269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23266-L23269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23266-L23269) · [Before (L22989-L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22989-L22992)

```diff
-           var ks = ts(392),
-             os = ts(1121),
-             Es = ts(21),
-             Ps = ts(1123);
+           var Yb = Qb(430),
+             Vb = Qb(1179),
+             Hb = Qb(40),
+             Sb = Qb(1187);
```

#### 1324. `bundles/bloxd.io/main.js` (Changed code · before: `L22999` → after: `L23276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23276) · [Before (L22999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L22999)

```diff
-             return ss ? (os = Cs, ps.includes(os) ? Cs : ts ? ks ? "bothNoticeDue" : "packNoticeDue" : ks ? "webGpuNoticeDue" : null) : null;
+             return bb ? (Vb = Lb, Ab.includes(Vb) ? Lb : Qb ? Yb ? "bothNoticeDue" : "packNoticeDue" : Yb ? "webGpuNoticeDue" : null) : null;
```

#### 1325. `bundles/bloxd.io/main.js` (Changed code · before: `L23006` → after: `L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23283) · [Before (L23006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23006)

```diff
-             return "packsOnly" === ss ? zs : Os
+             return "packsOnly" === bb ? fb : rb
```

#### 1326. `bundles/bloxd.io/main.js` (Changed code · before: `L23013-L23016` → after: `L23290-L23293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23290-L23293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23290-L23293) · [Before (L23013-L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23013-L23016)

```diff
-                 ts = Es.i.getItem(Cs),
-                 Os = "guard" === ss && (!0 === Es.i.getItem(ks.xc) || !0 === Es.i.getItem(Ps.b)),
-                 zs = !(!0 === Es.i.getItem(hs)) && !0 === Es.i.getItem(os.d);
-               Ds = xs(null !== ss, ts, zs, Os), null !== Ds && Ds !== ts && ("guard" === ss && (Es.i.removeItem(ks.xc), Es.i.removeItem(Ps.b)), Es.i.setItem(Cs, Ds))
+                 Qb = Hb.j.getItem(Lb),
+                 rb = "guard" === bb && (!0 === Hb.j.getItem(Yb.qc) || !0 === Hb.j.getItem(Sb.b)),
+                 fb = !(!0 === Hb.j.getItem(mb)) && !0 === Hb.j.getItem(Vb.e);
+               wb = Fb(null !== bb, Qb, fb, rb), null !== wb && wb !== Qb && ("guard" === bb && (Hb.j.removeItem(Yb.qc), Hb.j.removeItem(Sb.b)), Hb.j.setItem(Lb, wb))
```

#### 1327. `bundles/bloxd.io/main.js` (Changed code · before: `L23032` → after: `L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23309) · [Before (L23032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23032)

```diff
-             null !== ss && ("webGpu" !== ss && Es.i.setItem(hs, !0), Ds = "paused", Es.i.setItem(fs(qs), Ds))
+             null !== bb && ("webGpu" !== bb && Hb.j.setItem(mb, !0), wb = "paused", Hb.j.setItem(Gb(Xb), wb))
```

#### 1328. `bundles/bloxd.io/main.js` (Changed code · before: `L23034` → after: `L23311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23311) · [Before (L23034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23034)

```diff
-         }, , , , , (ss, Cs, ts) => {
+         }, , , , , , , , , (bb, Lb, Qb) => {
```

#### 1329. `bundles/bloxd.io/main.js` (Changed code · before: `L23036` → after: `L23313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23313) · [Before (L23036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23036)

```diff
-             d: () => ks
+             e: () => Yb
```

#### 1330. `bundles/bloxd.io/main.js` (Changed code · before: `L23039` → after: `L23316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23316) · [Before (L23039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23039)

```diff
-         }, , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1331. `bundles/bloxd.io/main.js` (Changed code · before: `L23046` → after: `L23323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23323) · [Before (L23046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23046)

```diff
-             c: () => os
+             b: () => Vb
```

#### 1332. `bundles/bloxd.io/main.js` (Changed code · before: `L23048-L23049` → after: `L23325-L23326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23325-L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23325-L23326) · [Before (L23048-L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23048-L23049)

```diff
-           var ks = ts(1138);
-           const os = "undefined" !== typeof navigator && (Es = navigator.userAgent, (0, ks.c)(Es));
+           var Yb = Qb(1201);
+           const Vb = "undefined" !== typeof navigator && (Hb = navigator.userAgent, (0, Yb.d)(Hb));
```

#### 1333. `bundles/bloxd.io/main.js` (Changed code · before: `L23051` → after: `L23328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23328) · [Before (L23051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23051)

```diff
-         }, , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1334. `bundles/bloxd.io/main.js` (Changed code · before: `L23056` → after: `L23333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23333) · [Before (L23056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23056)

```diff
-             c: () => ks
+             d: () => Yb
```

#### 1335. `bundles/bloxd.io/main.js` (Changed code · before: `L23058` → after: `L23335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23335) · [Before (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23058)

```diff
-         }, , , , , , , (ss, Cs, ts) => {
+         }, , , (bb, Lb, Qb) => {
```

#### 1336. `bundles/bloxd.io/main.js` (Changed code · before: `L23067` → after: `L23344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23344) · [Before (L23067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23067)

```diff
-         }, , , , , (ss, Cs, ts) => {
+         }, , , (bb, Lb, Qb) => {
```

#### 1337. `bundles/bloxd.io/main.js` (Changed code · before: `L23069-L23070` → after: `L23346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23346) · [Before (L23069-L23070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23069-L23070)

```diff
-             b: () => Ps,
-             e: () => ks,
+             d: () => Sb,
```

#### 1338. `bundles/bloxd.io/main.js` (Changed code · before: `L23072` → after: `L23348-L23349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23348-L23349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23348-L23349) · [Before (L23072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23072)

```diff
-             j: () => os
+             g: () => Hb,
+             i: () => Vb
```

#### 1339. `bundles/bloxd.io/main.js` (Changed code · before: `L23078` → after: `L23355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23355) · [Before (L23078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23078)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1340. `bundles/bloxd.io/main.js` (Changed code · before: `L23083` → after: `L23360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23360) · [Before (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23083)

```diff
-             k: () => fs
+             l: () => Gb
```

#### 1341. `bundles/bloxd.io/main.js` (Changed code · before: `L23085-L23090` → after: `L23362-L23367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23362-L23367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23362-L23367) · [Before (L23085-L23090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23085-L23090)

```diff
-           var ks = ts(392),
-             os = ts(1158),
-             Es = ts(1176),
-             Ps = ts(881),
-             Os = ts(21),
-             zs = ts(1193);
+           var Yb = Qb(430),
+             Vb = Qb(1220),
+             Hb = Qb(1239),
+             Sb = Qb(967),
+             rb = Qb(40),
+             fb = Qb(1252);
```

#### 1342. `bundles/bloxd.io/main.js` (Changed code · before: `L23094` → after: `L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23371) · [Before (L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23094)

```diff
-             return "new" === ss ? "on" === Ps.b.mobile_action_buttons_v2 : "kept_on" === ss
+             return "new" === bb ? "on" === Sb.c.mobile_action_buttons_v2 : "kept_on" === bb
```

#### 1343. `bundles/bloxd.io/main.js` (Changed code · before: `L23099-L23100` → after: `L23376-L23377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23376-L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23376-L23377) · [Before (L23099-L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23099-L23100)

```diff
-               cameraFOV: Es.c,
-               cameraFOVPortrait: (0, zs.n)(),
+               cameraFOV: Hb.e,
+               cameraFOVPortrait: (0, fb.o)(),
```

#### 1344. `bundles/bloxd.io/main.js` (Changed code · before: `L23106` → after: `L23383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23383) · [Before (L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23106)

```diff
-               touchEdgeGuard: "off" !== Ps.b.mobile_edge_guard_v1
+               touchEdgeGuard: "off" !== Sb.c.mobile_edge_guard_v1
```

#### 1345. `bundles/bloxd.io/main.js` (Changed code · before: `L23111` → after: `L23388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23388) · [Before (L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23111)

```diff
-             return "long" === Ps.b.mobile_edge_guard_v1
+             return "long" === Sb.c.mobile_edge_guard_v1
```

#### 1346. `bundles/bloxd.io/main.js` (Changed code · before: `L23117` → after: `L23394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23394) · [Before (L23117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23117)

```diff
-             return xs() ? qs : Ds
+             return Fb() ? Xb : wb
```

#### 1347. `bundles/bloxd.io/main.js` (Changed code · before: `L23125` → after: `L23402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23402) · [Before (L23125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23125)

```diff
-                 return [ts, null !== (Cs = Os.i.getItem(ts)) && void 0 !== Cs ? Cs : ks]
+                 return [Qb, null !== (Lb = rb.j.getItem(Qb)) && void 0 !== Lb ? Lb : Yb]
```

#### 1348. `bundles/bloxd.io/main.js` (Changed code · before: `L23127` → after: `L23404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23404) · [Before (L23127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23127)

```diff
-             return Cs.cameraFOVPortrait = (0, zs.k)(), ks.Eb.includes(Cs.joystickMode) || (console.warn("Dropping stored joystick mode", Cs.joystickMode), Os.i.removeItem("joystickMode"), Cs.joystickMode = ss.joystickMode), Cs
+             return Lb.cameraFOVPortrait = (0, fb.k)(), Yb.Bb.includes(Lb.joystickMode) || (console.warn("Dropping stored joystick mode", Lb.joystickMode), rb.j.removeItem("joystickMode"), Lb.joystickMode = bb.joystickMode), Lb
```

#### 1349. `bundles/bloxd.io/main.js` (Changed code · before: `L23133-L23135` → after: `L23410-L23412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23410-L23412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23410-L23412) · [Before (L23133-L23135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23133-L23135)

```diff
-               os = (0, zs.r)();
-             for (const Es of Object.keys(ts)) ss[Es] !== Cs[Es] && "cameraFOVPortrait" !== Es && (ss[Es] === ts[Es] ? Os.i.removeItem(Es) : Os.i.setItem(Es, ss[Es]));
-             (0, zs.u)(ss, Cs, ks, os)
+               Vb = (0, fb.s)();
+             for (const Hb of Object.keys(Qb)) bb[Hb] !== Lb[Hb] && "cameraFOVPortrait" !== Hb && (bb[Hb] === Qb[Hb] ? rb.j.removeItem(Hb) : rb.j.setItem(Hb, bb[Hb]));
+             (0, fb.v)(bb, Lb, Yb, Vb)
```

#### 1350. `bundles/bloxd.io/main.js` (Changed code · before: `L23137` → after: `L23414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23414) · [Before (L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23137)

```diff
-         }, , (ss, Cs, ts) => {
+         }, , , , , , (bb, Lb, Qb) => {
```

#### 1351. `bundles/bloxd.io/main.js` (Changed code · before: `L23141-L23144` → after: `L23418-L23421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23418-L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23418-L23421) · [Before (L23141-L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23141-L23144)

```diff
-           var ks = ts(887),
-             os = ts(91),
-             Es = ts(21),
-             Ps = ts(1164);
+           var Yb = Qb(972),
+             Vb = Qb(111),
+             Hb = Qb(40),
+             Sb = Qb(1228);
```

#### 1352. `bundles/bloxd.io/main.js` (Changed code · before: `L23151` → after: `L23428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23428) · [Before (L23151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23151)

```diff
-               const ss = parseFloat(Es.i.getItem(zs));
+               const bb = parseFloat(Hb.j.getItem(fb));
```

#### 1353. `bundles/bloxd.io/main.js` (Changed code · before: `L23157` → after: `L23434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23434) · [Before (L23157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23157)

```diff
-             return null !== Cs ? "on" === Cs ? "kept_on" : "kept_off" : ss && null === Es.i.getItem("touchActionButtons") ? os.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
+             return null !== Lb ? "on" === Lb ? "kept_on" : "kept_off" : bb && null === Hb.j.getItem("touchActionButtons") ? Vb.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
```

#### 1354. `bundles/bloxd.io/main.js` (Changed code · before: `L23162-L23166` → after: `L23439-L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23439-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23439-L23443) · [Before (L23162-L23166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23162-L23166)

```diff
-               const Cs = Es.i.getItem(Os);
-               "new" === (ss = Cs) || "kept_on" === ss || "kept_off" === ss || "excluded" === ss ? hs = Cs : (hs = ps(Ps.E), "new" !== hs || function() {
-                 const ss = Es.i.setItem(Os, "new");
-                 return Es.i.removeItem(Os), ss
-               }() || (hs = "excluded"), Ps.n.then(Ds))
+               const Lb = Hb.j.getItem(rb);
+               "new" === (bb = Lb) || "kept_on" === bb || "kept_off" === bb || "excluded" === bb ? mb = Lb : (mb = Ab(Sb.t), "new" !== mb || function() {
+                 const bb = Hb.j.setItem(rb, "new");
+                 return Hb.j.removeItem(rb), bb
+               }() || (mb = "excluded"), Sb.f.then(wb))
```

#### 1355. `bundles/bloxd.io/main.js` (Changed code · before: `L23173` → after: `L23450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23450) · [Before (L23173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23173)

```diff
-             hs = ps(ss), Es.i.setItem(Os, hs) || "new" !== hs || (hs = "excluded")
+             mb = Ab(bb), Hb.j.setItem(rb, mb) || "new" !== mb || (mb = "excluded")
```

#### 1356. `bundles/bloxd.io/main.js` (Changed code · before: `L23175` → after: `L23452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23452) · [Before (L23175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23175)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1357. `bundles/bloxd.io/main.js` (Changed code · before: `L23177-L23178` → after: `L23454-L23458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23454-L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23454-L23458) · [Before (L23177-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23177-L23178)

```diff
-             e: () => Ks,
-             h: () => As,
+             b: () => Ib,
+             c: () => Nb,
+             d: () => xb,
+             f: () => Bb,
+             j: () => zb,
```

#### 1358. `bundles/bloxd.io/main.js` (Changed code · before: `L23180` → after: `L23460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23460) · [Before (L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23180)

```diff
-             n: () => gs,
+             l: () => Mb,
```

#### 1359. `bundles/bloxd.io/main.js` (Changed code · before: `L23182-L23187` → after: `L23462-L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23462-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23462-L23464) · [Before (L23182-L23187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23182-L23187)

```diff
-             s: () => Fs,
-             w: () => Bs,
-             A: () => ys,
-             E: () => Rs,
-             I: () => Gs,
-             K: () => Ws
+             t: () => Eb,
+             u: () => eb,
+             v: () => Cb
```

#### 1360. `bundles/bloxd.io/main.js` (Changed code · before: `L23189-L23194` → after: `L23466-L23471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23466-L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23466-L23471) · [Before (L23189-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23189-L23194)

```diff
-           var ks = ts(1084),
-             os = ts(1007),
-             Es = ts(770),
-             Ps = ts(781),
-             Os = ts(21),
-             zs = ts(1170);
+           var Yb = Qb(1141),
+             Vb = Qb(1060),
+             Hb = Qb(817),
+             Sb = Qb(826),
+             rb = Qb(40),
+             fb = Qb(1231);
```

#### 1361. `bundles/bloxd.io/main.js` (Changed code · before: `L23196-L23198` → after: `L23473-L23475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23473-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23473-L23475) · [Before (L23196-L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23196-L23198)

```diff
-           var ps = ts(91),
-             xs = ts(918),
-             Ds = ts(1074);
+           var Ab = Qb(111),
+             Fb = Qb(848),
+             wb = Qb(1131);
```

#### 1362. `bundles/bloxd.io/main.js` (Changed code · before: `L23206-L23207` → after: `L23483-L23484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23483-L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23483-L23484) · [Before (L23206-L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23206-L23207)

```diff
-             const Cs = Os.b.getItem(ss);
-             return (0, Os.t)(Cs) ? Cs : null
+             const Lb = rb.c.getItem(bb);
+             return (0, rb.t)(Lb) ? Lb : null
```

#### 1363. `bundles/bloxd.io/main.js` (Changed code · before: `L23211-L23212` → after: `L23488-L23489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23488-L23489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23488-L23489) · [Before (L23211-L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23211-L23212)

```diff
-             const ss = Os.i.getItem(Ds.b);
-             return "string" === typeof ss ? ss : null
+             const bb = rb.j.getItem(wb.d);
+             return "string" === typeof bb ? bb : null
```

#### 1364. `bundles/bloxd.io/main.js` (Changed code · before: `L23225` → after: `L23502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23502) · [Before (L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23225)

```diff
-             return null !== (ss = null !== (Cs = ws(Ds.d, qs)) && void 0 !== Cs ? Cs : ws(Ds.f, fs)) && void 0 !== ss ? ss : function() {
+             return null !== (bb = null !== (Lb = ab(wb.e, Xb)) && void 0 !== Lb ? Lb : ab(wb.h, Gb)) && void 0 !== bb ? bb : function() {
```

#### 1365. `bundles/bloxd.io/main.js` (Changed code · before: `L23227` → after: `L23504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23504) · [Before (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23227)

```diff
-                 Cs = Os.i.getItem(qs);
+                 Lb = rb.j.getItem(Xb);
```

#### 1366. `bundles/bloxd.io/main.js` (Changed code · before: `L23230` → after: `L23507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23507) · [Before (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23230)

```diff
-                 recoveredGuestId: "string" === typeof Cs ? Cs : null
+                 recoveredGuestId: "string" === typeof Lb ? Lb : null
```

#### 1367. `bundles/bloxd.io/main.js` (Changed code · before: `L23237` → after: `L23514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23514) · [Before (L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23237)

```diff
-             return null !== (ss = null === (Cs = Xs()) || void 0 === Cs ? void 0 : Cs.token) && void 0 !== ss ? ss : null
+             return null !== (bb = null === (Lb = lb()) || void 0 === Lb ? void 0 : Lb.token) && void 0 !== bb ? bb : null
```

#### 1368. `bundles/bloxd.io/main.js` (Changed code · before: `L23241` → after: `L23518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23518) · [Before (L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23241)

```diff
-             return (0, ks.i)((0, os.i)(), (0, os.i)(), (0, os.i)())
+             return (0, Yb.i)((0, Vb.d)(), (0, Vb.d)(), (0, Vb.d)())
```

#### 1369. `bundles/bloxd.io/main.js` (Changed code · before: `L23246` → after: `L23523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23523) · [Before (L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23246)

```diff
-             return null !== (Cs = null === (ts = (0, ks.b)(ss)) || void 0 === ts ? void 0 : ts.x) && void 0 !== Cs ? Cs : null
+             return null !== (Lb = null === (Qb = (0, Yb.b)(bb)) || void 0 === Qb ? void 0 : Qb.x) && void 0 !== Lb ? Lb : null
```

#### 1370. `bundles/bloxd.io/main.js` (Changed code · before: `L23253-L23254` → after: `L23530-L23531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23530-L23531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23530-L23531) · [Before (L23253-L23254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23253-L23254)

```diff
-             const ts = null !== (ss = (0, Ds.h)()) && void 0 !== ss ? ss : Ss();
-             return (0, Ds.m)(ts), ts
+             const Qb = null !== (bb = (0, wb.i)()) && void 0 !== bb ? bb : sb();
+             return (0, wb.o)(Qb), Qb
```

#### 1371. `bundles/bloxd.io/main.js` (Changed code · before: `L23259` → after: `L23536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23536) · [Before (L23259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23259)

```diff
-             Os.b.setItem(ss, ts.token, ks), null !== ts.recoveredGuestId ? Os.b.setItem(Cs, ts.recoveredGuestId, ks) : null !== Ts(Cs) && Os.b.removeItem(Cs, ks)
+             rb.c.setItem(bb, Qb.token, Yb), null !== Qb.recoveredGuestId ? rb.c.setItem(Lb, Qb.recoveredGuestId, Yb) : null !== kb(Lb) && rb.c.removeItem(Lb, Yb)
```

#### 1372. `bundles/bloxd.io/main.js` (Changed code · before: `L23263` → after: `L23540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23540) · [Before (L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23263)

```diff
-             Os.i.setItem(Ds.b, ss.token), null !== ss.recoveredGuestId ? Os.i.setItem(qs, ss.recoveredGuestId) : Os.i.removeItem(qs)
+             rb.j.setItem(wb.d, bb.token), null !== bb.recoveredGuestId ? rb.j.setItem(Xb, bb.recoveredGuestId) : rb.j.removeItem(Xb)
```

#### 1373. `bundles/bloxd.io/main.js` (Changed code · before: `L23272-L23276` → after: `L23549-L23553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23549-L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23549-L23553) · [Before (L23272-L23276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23272-L23276)

```diff
-             vs(Ds.d, qs, ks), (0, xs.e)() ? Ts(Ds.d) === ss ? function() {
-               null !== Ts(Ds.f) && Os.b.removeItem(Ds.f, Hs);
-               null !== Ts(fs) && Os.b.removeItem(fs, Hs);
-               null !== Ms() && (Os.i.removeItem(Ds.b), Os.i.removeItem(qs))
-             }() : (vs(Ds.f, fs, ks, Hs), ls(ks)) : (0, ps.isMobileApp)() && ls(ks)
+             Pb(wb.e, Xb, Yb), (0, Fb.d)() ? kb(wb.e) === bb ? function() {
+               null !== kb(wb.h) && rb.c.removeItem(wb.h, Tb);
+               null !== kb(Gb) && rb.c.removeItem(Gb, Tb);
+               null !== ib() && (rb.j.removeItem(wb.d), rb.j.removeItem(Xb))
+             }() : (Pb(wb.h, Gb, Yb, Tb), gb(Yb)) : (0, Ab.isMobileApp)() && gb(Yb)
```

#### 1374. `bundles/bloxd.io/main.js` (Changed code · before: `L23280` → after: `L23557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23557) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23280)

```diff
-             (0, Ds.m)(null), Vs(ss, Cs.fromRecovery), Ks.keep(as(ss))
+             (0, wb.o)(null), Jb(bb, Lb.fromRecovery), Ib.keep(Kb(bb))
```

#### 1375. `bundles/bloxd.io/main.js` (Changed code · before: `L23283` → after: `L23560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23560) · [Before (L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23283)

```diff
-           function as(ss) {
+           function Kb(bb) {
```

#### 1376. `bundles/bloxd.io/main.js` (Changed code · before: `L23288` → after: `L23565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23565) · [Before (L23288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23288)

```diff
-               accountId: null !== (Cs = us(ss)) && void 0 !== Cs ? Cs : void 0
+               accountId: null !== (Lb = xb(bb)) && void 0 !== Lb ? Lb : void 0
```

#### 1377. `bundles/bloxd.io/main.js` (Changed code · before: `L23294-L23295` → after: `L23571-L23572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23571-L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23571-L23572) · [Before (L23294-L23295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23294-L23295)

```diff
-             const ks = null !== (Cs = null === (ts = Xs()) || void 0 === ts ? void 0 : ts.recoveredGuestId) && void 0 !== Cs ? Cs : null;
-             return null !== ks && us(ss) === ks ? ks : null
+             const Yb = null !== (Lb = null === (Qb = lb()) || void 0 === Qb ? void 0 : Qb.recoveredGuestId) && void 0 !== Lb ? Lb : null;
+             return null !== Yb && xb(bb) === Yb ? Yb : null
```

#### 1378. `bundles/bloxd.io/main.js` (Changed code · before: `L23299` → after: `L23576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23576) · [Before (L23299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23299)

```diff
-             return (0, Ds.m)(null), Os.b.removeItem(Ds.d), Os.b.removeItem(qs), Os.b.removeItem(Ds.f, Hs), Os.b.removeItem(fs, Hs), Os.i.removeItem(Ds.b), Os.i.removeItem(qs), Ks.keep(null)
+             return (0, wb.o)(null), rb.c.removeItem(wb.e), rb.c.removeItem(Xb), rb.c.removeItem(wb.h, Tb), rb.c.removeItem(Gb, Tb), rb.j.removeItem(wb.d), rb.j.removeItem(Xb), Ib.keep(null)
```

#### 1379. `bundles/bloxd.io/main.js` (Changed code · before: `L23302` → after: `L23579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23579) · [Before (L23302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23302)

```diff
-             cs = bs ? (0, Es.c)() : null,
+             jb = ob ? (0, Hb.d)() : null,
```

#### 1380. `bundles/bloxd.io/main.js` (Changed code · before: `L23305` → after: `L23582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23582) · [Before (L23305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23305)

```diff
-                 this.loadBridge = ss, this.page = Cs, this.appHello = ts, this.repliesWithHello = ks, this.read = !1, this.conflicting = null, this.hO = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
+                 this.loadBridge = bb, this.page = Lb, this.appHello = Qb, this.repliesWithHello = Yb, this.read = !1, this.conflicting = null, this.zA = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
```

#### 1381. `bundles/bloxd.io/main.js` (Changed code · before: `L23323` → after: `L23600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23600) · [Before (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23323)

```diff
-                   ts = this.hO;
+                   Qb = this.zA;
```

#### 1382. `bundles/bloxd.io/main.js` (Changed code · before: `L23351` → after: `L23628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23628) · [Before (L23351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23351)

```diff
-                     ts || (Cs = new zs.e(3500, (() => {
+                     Qb || (Lb = new fb.d(3500, (() => {
```

#### 1383. `bundles/bloxd.io/main.js` (Changed code · before: `L23358` → after: `L23635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23635) · [Before (L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23358)

```diff
-                 await this.waitForReply(), void 0 === this.hO && this.sync(), await this.lastStore
+                 await this.waitForReply(), void 0 === this.zA && this.sync(), await this.lastStore
```

#### 1384. `bundles/bloxd.io/main.js` (Changed code · before: `L23361` → after: `L23638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23638) · [Before (L23361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23361)

```diff
-                 this.read || Os.i.setItem(hs, ss)
+                 this.read || rb.j.setItem(mb, bb)
```

#### 1385. `bundles/bloxd.io/main.js` (Changed code · before: `L23370` → after: `L23647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23647) · [Before (L23370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23370)

```diff
-                   unread: Os.i.getItem(hs) === Cs
+                   unread: rb.j.getItem(mb) === Lb
```

#### 1386. `bundles/bloxd.io/main.js` (Changed code · before: `L23391` → after: `L23668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23668) · [Before (L23391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23391)

```diff
-                     await Cs.request("guestBackup.store", null !== ss && void 0 !== ss ? ss : {
+                     await Lb.request("guestBackup.store", null !== bb && void 0 !== bb ? bb : {
```

#### 1387. `bundles/bloxd.io/main.js` (Changed code · before: `L23394` → after: `L23671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23671) · [Before (L23394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23394)

```diff
-                     }), this.hO = ss, null !== ss && ss.accountId === Os.i.getItem(hs) && Os.i.removeItem(hs)
+                     }), this.zA = bb, null !== bb && bb.accountId === rb.j.getItem(mb) && rb.j.removeItem(mb)
```

#### 1388. `bundles/bloxd.io/main.js` (Changed code · before: `L23396` → after: `L23673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23673) · [Before (L23396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23396)

```diff
-                     this.hO = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", Cs)
+                     this.zA = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", Lb)
```

#### 1389. `bundles/bloxd.io/main.js` (Changed code · before: `L23402-L23403` → after: `L23679-L23680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23679-L23680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23679-L23680) · [Before (L23402-L23403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23402-L23403)

```diff
-                 const Cs = this.hO;
-                 return void 0 === Cs || null === ss || null === Cs ? Cs === ss : Cs.token === ss.token && Cs.fromRecovery === ss.fromRecovery && Cs.accountId === ss.accountId
+                 const Lb = this.zA;
+                 return void 0 === Lb || null === bb || null === Lb ? Lb === bb : Lb.token === bb.token && Lb.fromRecovery === bb.fromRecovery && Lb.accountId === bb.accountId
```

#### 1390. `bundles/bloxd.io/main.js` (Changed code · before: `L23406` → after: `L23683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23683) · [Before (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23406)

```diff
-                 this.read = !0, this.hO = ss;
+                 this.read = !0, this.zA = bb;
```

#### 1391. `bundles/bloxd.io/main.js` (Changed code · before: `L23414` → after: `L23691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23691) · [Before (L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23414)

```diff
-                 return null !== ts && (null !== ks && ks.accountId !== ts.accountId ? (this.conflicting = ts, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (Os.i.removeItem(hs), null === ks && (this.page.re … [truncated]
+                 return null !== Qb && (null !== Yb && Yb.accountId !== Qb.accountId ? (this.conflicting = Qb, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (rb.j.removeItem(mb), null === Yb && (this.page.re … [truncated]
```

#### 1392. `bundles/bloxd.io/main.js` (Changed code · before: `L23426` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23703) · [Before (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23426)

```diff
-             }((async () => (await Promise.resolve().then((() => ts(2030)))).appBridge), {
+             }((async () => (await Promise.resolve().then((() => Qb(2113)))).appBridge), {
```

#### 1393. `bundles/bloxd.io/main.js` (Changed code · before: `L23429` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23706) · [Before (L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23429)

```diff
-                 return null === ss ? null : as(ss)
+                 return null === bb ? null : Kb(bb)
```

#### 1394. `bundles/bloxd.io/main.js` (Changed code · before: `L23439` → after: `L23716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23716) · [Before (L23439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23439)

```diff
-             }, cs, bs && null === cs && (0, Es.e)(), bs ? (0, Es.g)() : void 0),
+             }, jb, ob && null === jb && (0, Hb.e)(), ob ? (0, Hb.i)() : void 0),
```

#### 1395. `bundles/bloxd.io/main.js` (Changed code · before: `L23449` → after: `L23726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23726) · [Before (L23449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23449)

```diff
-             return await Ls, null !== (ss = As()) && void 0 !== ss ? ss : Us(ns())
+             return await Ob, null !== (bb = Nb()) && void 0 !== bb ? bb : hb(zb())
```

#### 1396. `bundles/bloxd.io/main.js` (Changed code · before: `L23458-L23459` → after: `L23735-L23736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23735-L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23735-L23736) · [Before (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23458-L23459)

```diff
-           Rs || null !== Ts(Ds.d) || console.warn(null === Ts(Ds.f) ? "Using the guest account's local storage backup, as its cookie was lost" : "Using the guest account's partitioned cookie, as its cookie was lost")
-         }, , , , , , (ss, Cs, ts) => {
+           Eb || null !== kb(wb.e) || console.warn(null === kb(wb.h) ? "Using the guest account's local storage backup, as its cookie was lost" : "Using the guest account's partitioned cookie, as its cookie was lost")
+         }, , , (bb, Lb, Qb) => {
```

#### 1397. `bundles/bloxd.io/main.js` (Changed code · before: `L23461-L23462` → after: `L23738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23738) · [Before (L23461-L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23461-L23462)

```diff
-             e: () => Es,
-             f: () => os,
+             d: () => Hb,
```

#### 1398. `bundles/bloxd.io/main.js` (Changed code · before: `L23464` → after: `L23740-L23741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23740-L23741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23740-L23741) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23464)

```diff
-             k: () => Ps
+             k: () => Yb,
+             m: () => Sb
```

#### 1399. `bundles/bloxd.io/main.js` (Changed code · before: `L23478` → after: `L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23755) · [Before (L23478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23478)

```diff
-                 this.kD()
+                 this.pF()
```

#### 1400. `bundles/bloxd.io/main.js` (Changed code · before: `L23510` → after: `L23787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23787) · [Before (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23510)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1401. `bundles/bloxd.io/main.js` (Changed code · before: `L23512-L23515` → after: `L23789-L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23789-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23789-L23790) · [Before (L23512-L23515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23512-L23515)

```diff
-             A: () => Ss,
-             C: () => as,
-             G: () => bs,
-             I: () => cs,
+             B: () => Kb,
+             F: () => ob,
```

#### 1402. `bundles/bloxd.io/main.js` (Changed code · before: `L23517-L23518` → after: `L23792-L23793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23792-L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23792-L23793) · [Before (L23517-L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23517-L23518)

```diff
-             c: () => Ps,
-             f: () => zs,
+             M: () => zb,
+             e: () => Sb,
```

#### 1403. `bundles/bloxd.io/main.js` (Changed code · before: `L23522` → after: `L23797-L23798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23797-L23798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23797-L23798) · [Before (L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23522)

```diff
-             p: () => us,
+             m: () => Vb,
+             o: () => xb,
```

#### 1404. `bundles/bloxd.io/main.js` (Changed code · before: `L23524-L23525` → after: `L23800-L23802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23800-L23802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23800-L23802) · [Before (L23524-L23525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23524-L23525)

```diff
-             s: () => Fs,
-             w: () => xs
+             t: () => pb,
+             v: () => Fb,
+             x: () => sb
```

#### 1405. `bundles/bloxd.io/main.js` (Changed code · before: `L23527` → after: `L23804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23804) · [Before (L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23527)

```diff
-           var ks = ts(1182);
+           var Yb = Qb(1241);
```

#### 1406. `bundles/bloxd.io/main.js` (Changed code · before: `L23544` → after: `L23821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23821) · [Before (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23544)

```diff
-             return ps() && (0, ks.g)(xs)
+             return Ab() && (0, Yb.h)(Fb)
```

#### 1407. `bundles/bloxd.io/main.js` (Changed code · before: `L23578` → after: `L23855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23855) · [Before (L23578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23578)

```diff
-               Ts = document.documentElement.clientWidth, hs = Ds(), (0, ks.v)(Xs), window.addEventListener("focusout", As)
+               kb = document.documentElement.clientWidth, mb = wb(), (0, Yb.u)(lb), window.addEventListener("focusout", Nb)
```

#### 1408. `bundles/bloxd.io/main.js` (Changed code · before: `L23585` → after: `L23862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23862) · [Before (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23585)

```diff
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ss()) && null !== (Cs = ss.cameraFOVPortrait) && void 0 !== Cs ? Cs : ss.cameraFOV
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sb()) && null !== (Lb = bb.cameraFOVPortrait) && void 0 !== Lb ? Lb : bb.cameraFOV
```

#### 1409. `bundles/bloxd.io/main.js` (Changed code · before: `L23598` → after: `L23875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23875) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23598)

```diff
-           function as(ss, Cs, ts, ks, os) {
+           function Kb(bb, Lb, Qb, Yb, Vb) {
```

#### 1410. `bundles/bloxd.io/main.js` (Changed code · before: `L23627` → after: `L23904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23904) · [Before (L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23627)

```diff
-             return Cs > 0 && ts > 0 ? Cs / ts : 1
+             return Lb > 0 && Qb > 0 ? Lb / Qb : 1
```

#### 1411. `bundles/bloxd.io/main.js` (Changed code · before: `L23638` → after: `L23915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23915) · [Before (L23638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23638)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , (bb, Lb, Qb) => {
```

#### 1412. `bundles/bloxd.io/main.js` (Changed code · before: `L23641-L23642` → after: `L23918-L23919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23918-L23919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23918-L23919) · [Before (L23641-L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23641-L23642)

```diff
-             g: () => Xs,
-             j: () => fs,
+             h: () => lb,
+             l: () => Gb,
```

#### 1413. `bundles/bloxd.io/main.js` (Changed code · before: `L23645` → after: `L23922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23922) · [Before (L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23645)

```diff
-             v: () => As
+             u: () => Nb
```

#### 1414. `bundles/bloxd.io/main.js` (Changed code · before: `L23647-L23649` → after: `L23924-L23926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23924-L23926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23924-L23926) · [Before (L23647-L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23647-L23649)

```diff
-           var ks = ts(49),
-             os = ts(66),
-             Es = ts(1186);
+           var Yb = Qb(73),
+             Vb = Qb(90),
+             Hb = Qb(1243);
```

#### 1415. `bundles/bloxd.io/main.js` (Changed code · before: `L23689` → after: `L23966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23966) · [Before (L23689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23689)

```diff
-             const Cs = "function" === typeof window.matchMedia ? (0, Es.d)("(orientation: portrait)", ss) : null;
+             const Lb = "function" === typeof window.matchMedia ? (0, Hb.h)("(orientation: portrait)", bb) : null;
```

#### 1416. `bundles/bloxd.io/main.js` (Changed code · before: `L23710` → after: `L23987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23987) · [Before (L23710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23710)

```diff
-         }, , , , (ss, Cs, ts) => {
+         }, , (bb, Lb, Qb) => {
```

#### 1417. `bundles/bloxd.io/main.js` (Changed code · before: `L23714` → after: `L23990-L23991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23990-L23991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23990-L23991) · [Before (L23714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23714)

```diff
-             d: () => Es
+             g: () => Sb,
+             h: () => Hb
```

#### 1418. `bundles/bloxd.io/main.js` (Changed code · before: `L23716` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L23993) · [Before (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23716)

```diff
-           var ks = ts(49);
+           var Yb = Qb(73);
```

#### 1419. `bundles/bloxd.io/main.js` (Changed code · before: `L23736` → after: `L24013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24013) · [Before (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23736)

```diff
-         }, , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , , , (bb, Lb, Qb) => {
```

#### 1420. `bundles/bloxd.io/main.js` (Changed code · before: `L23740` → after: `L24017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24017) · [Before (L23740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23740)

```diff
-             j: () => fs,
+             i: () => Gb,
```

#### 1421. `bundles/bloxd.io/main.js` (Changed code · before: `L23742-L23744` → after: `L24019-L24021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24019-L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24019-L24021) · [Before (L23742-L23744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23742-L23744)

```diff
-             n: () => hs,
-             r: () => qs,
-             u: () => Ts
+             o: () => mb,
+             s: () => Xb,
+             v: () => kb
```

#### 1422. `bundles/bloxd.io/main.js` (Changed code · before: `L23746-L23748` → after: `L24023-L24025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24023-L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24023-L24025) · [Before (L23746-L23748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23746-L23748)

```diff
-           var ks = ts(1176),
-             os = ts(881),
-             Es = ts(21);
+           var Yb = Qb(1239),
+             Vb = Qb(967),
+             Hb = Qb(40);
```

#### 1423. `bundles/bloxd.io/main.js` (Changed code · before: `L23754` → after: `L24031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24031) · [Before (L23754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23754)

```diff
-             return "wide" === os.b.portrait_fov_v1 ? Ps : ks.c
+             return "wide" === Vb.c.portrait_fov_v1 ? Sb : Yb.e
```

#### 1424. `bundles/bloxd.io/main.js` (Changed code · before: `L23758` → after: `L24035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24035) · [Before (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23758)

```diff
-             return null !== Es.i.getItem("cameraFOV")
+             return null !== Hb.j.getItem("cameraFOV")
```

#### 1425. `bundles/bloxd.io/main.js` (Changed code · before: `L23762` → after: `L24039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24039) · [Before (L23762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23762)

```diff
-             return null !== Es.i.getItem("cameraFOVPortrait")
+             return null !== Hb.j.getItem("cameraFOVPortrait")
```

#### 1426. `bundles/bloxd.io/main.js` (Changed code · before: `L23766-L23767` → after: `L24043-L24044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24043-L24044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24043-L24044) · [Before (L23766-L23767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23766-L23767)

```diff
-             const ss = Es.i.getItem("cameraFOV");
-             return null !== ss && !0 !== Es.i.getItem(Os) ? ss : hs()
+             const bb = Hb.j.getItem("cameraFOV");
+             return null !== bb && !0 !== Hb.j.getItem(rb) ? bb : mb()
```

#### 1427. `bundles/bloxd.io/main.js` (Changed code · before: `L23771-L23772` → after: `L24048-L24049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24048-L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24048-L24049) · [Before (L23771-L23772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23771-L23772)

```diff
-             const ss = Es.i.getItem(zs);
-             return "eligible" === ss || "saved" === ss ? ss : ps() || xs() ? "saved" : "eligible"
+             const bb = Hb.j.getItem(fb);
+             return "eligible" === bb || "saved" === bb ? bb : Ab() || Fb() ? "saved" : "eligible"
```

#### 1428. `bundles/bloxd.io/main.js` (Changed code · before: `L23781` → after: `L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24058) · [Before (L23781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23781)

```diff
-             return null !== (ss = Es.i.getItem("cameraFOVPortrait")) && void 0 !== ss ? ss : Ds()
+             return null !== (bb = Hb.j.getItem("cameraFOVPortrait")) && void 0 !== bb ? bb : wb()
```

#### 1429. `bundles/bloxd.io/main.js` (Changed code · before: `L23786` → after: `L24063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24063) · [Before (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23786)

```diff
-             (os || ss.cameraFOVPortrait !== Cs.cameraFOVPortrait) && Es.i.setItem(zs, ks);
+             (Vb || bb.cameraFOVPortrait !== Lb.cameraFOVPortrait) && Hb.j.setItem(fb, Yb);
```

#### 1430. `bundles/bloxd.io/main.js` (Changed code · before: `L23788` → after: `L24065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24065) · [Before (L23788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23788)

```diff
-             Ps && !ts && Es.i.setItem(Os, !0), (ss.cameraFOVPortrait !== Cs.cameraFOVPortrait || Ps) && (ss.cameraFOVPortrait === Ds() ? Es.i.removeItem("cameraFOVPortrait") : Es.i.setItem("cameraFOVPortrait", ss.cameraFOVPortrait))
+             Sb && !Qb && Hb.j.setItem(rb, !0), (bb.cameraFOVPortrait !== Lb.cameraFOVPortrait || Sb) && (bb.cameraFOVPortrait === wb() ? Hb.j.removeItem("cameraFOVPortrait") : Hb.j.setItem("cameraFOVPortrait", bb.cameraFOVPortrait))
```

#### 1431. `bundles/bloxd.io/main.js` (Changed code · before: `L23790` → after: `L24067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24067) · [Before (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23790)

```diff
-         }, , , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1432. `bundles/bloxd.io/main.js` (Changed code · before: `L23792-L23793` → after: `L24069-L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24069-L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24069-L24070) · [Before (L23792-L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23792-L23793)

```diff
-             e: () => Es,
-             g: () => Ps
+             c: () => Hb,
+             d: () => Sb
```

#### 1433. `bundles/bloxd.io/main.js` (Changed code · before: `L23795` → after: `L24072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24072) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23795)

```diff
-           var ks = ts(21);
+           var Yb = Qb(40);
```

#### 1434. `bundles/bloxd.io/main.js` (Changed code · before: `L23799` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24076) · [Before (L23799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23799)

```diff
-             return ks.i.getItem(os)
+             return Yb.j.getItem(Vb)
```

#### 1435. `bundles/bloxd.io/main.js` (Changed code · before: `L23803` → after: `L24080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24080) · [Before (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23803)

```diff
-             null === ss ? ks.i.removeItem(os) : ks.i.setItem(os, ss)
+             null === bb ? Yb.j.removeItem(Vb) : Yb.j.setItem(Vb, bb)
```

#### 1436. `bundles/bloxd.io/main.js` (Changed code · before: `L23805` → after: `L24082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24082) · [Before (L23805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23805)

```diff
-         }, , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1437. `bundles/bloxd.io/main.js` (Changed code · before: `L23812` → after: `L24089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24089) · [Before (L23812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23812)

```diff
-             Ps = `${ks}, ${os}`,
+             Sb = `${Yb}, ${Vb}`,
```

#### 1438. `bundles/bloxd.io/main.js` (Changed code · before: `L23852` → after: `L24129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24129) · [Before (L23852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23852)

```diff
-         }, , (ss, Cs, ts) => {
+         }, , , , , (bb, Lb, Qb) => {
```

#### 1439. `bundles/bloxd.io/main.js` (Changed code · before: `L23855-L23858` → after: `L24132-L24134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24132-L24134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24132-L24134) · [Before (L23855-L23858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23855-L23858)

```diff
-             f: () => Ls,
-             j: () => Us,
-             m: () => gs,
-             n: () => Rs,
+             g: () => Ob,
+             i: () => hb,
+             k: () => Bb,
```

#### 1440. `bundles/bloxd.io/main.js` (Changed code · before: `L23860-L23862` → after: `L24136-L24139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24136-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24136-L24139) · [Before (L23860-L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23860-L23862)

```diff
-             s: () => bs,
-             t: () => cs,
-             x: () => ys
+             p: () => Mb,
+             r: () => ob,
+             v: () => jb,
+             y: () => tb
```

#### 1441. `bundles/bloxd.io/main.js` (Changed code · before: `L23864-L23879` → after: `L24141-L24156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24141-L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24141-L24156) · [Before (L23864-L23879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23864-L23879)

```diff
-           var ks = ts(1321),
-             os = ts(108),
-             Es = ts(1259),
-             Ps = ts(1267),
-             Os = ts(1269),
-             zs = ts(1278),
-             hs = ts(1287),
-             ps = ts(1294),
-             xs = ts(1317),
-             Ds = ts(763),
-             qs = ts(357),
-             fs = ts(707),
-             Hs = ts(392),
-             Ts = ts(717),
-             Ms = ts(1221),
-             ws = ts(1241);
+           var Yb = Qb(1378),
+             Vb = Qb(127),
+             Hb = Qb(1319),
+             Sb = Qb(1326),
+             rb = Qb(1334),
+             fb = Qb(1341),
+             mb = Qb(1344),
+             Ab = Qb(1353),
+             Fb = Qb(1374),
+             wb = Qb(810),
+             Xb = Qb(396),
+             Gb = Qb(745),
+             Tb = Qb(430),
+             kb = Qb(760),
+             ib = Qb(1275),
+             ab = Qb(1301);
```

#### 1442. `bundles/bloxd.io/main.js` (Changed code · before: `L23901` → after: `L24178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24178) · [Before (L23901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23901)

```diff
-             as = !1;
+             Kb = !1;
```

#### 1443. `bundles/bloxd.io/main.js` (Changed code · before: `L23904` → after: `L24181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24181) · [Before (L23904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23904)

```diff
-             (0, qs.l)() || (0, Ds.isDiscordClient)() && ((0, qs.g)() ? (console.log("Discord: in discord preprod, loading preprod"), ss = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), ss = "bloxd.io"));
+             (0, Xb.k)() || (0, wb.isDiscordClient)() && ((0, Xb.f)() ? (console.log("Discord: in discord preprod, loading preprod"), bb = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), bb = "bloxd.io"));
```

#### 1444. `bundles/bloxd.io/main.js` (Changed code · before: `L23906-L23909` → after: `L24183-L24186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24183-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24183-L24186) · [Before (L23906-L23909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23906-L23909)

```diff
-               crazyGamesNinetyNineNightsBundle: Es.b,
-               coolmathgames: Ps.c,
-               preprod: Os.e,
-               staging: zs.d,
+               crazyGamesNinetyNineNightsBundle: Hb.e,
+               coolmathgames: Sb.b,
+               preprod: rb.c,
+               staging: fb.c,
```

#### 1445. `bundles/bloxd.io/main.js` (Changed code · before: `L23916` → after: `L24193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24193) · [Before (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23916)

```diff
-               } if (console.log(`Aggregator is ${ss}`), "bloxd.io" === ss && ws.l) return as = !0,
+               } if (console.log(`Aggregator is ${bb}`), "bloxd.io" === bb && ab.g) return Kb = !0,
```

#### 1446. `bundles/bloxd.io/main.js` (Changed code · before: `L23923` → after: `L24200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24200) · [Before (L23923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23923)

```diff
-                   Es = ss => !ks.has(ss) && !(0, fs.N)(os.d[ss]) && (ks.add(ss), !0),
+                   Hb = bb => !Yb.has(bb) && !(0, Gb.I)(Vb.d[bb]) && (Yb.add(bb), !0),
```

#### 1447. `bundles/bloxd.io/main.js` (Changed code · before: `L23942` → after: `L24219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24219) · [Before (L23942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23942)

```diff
-             if ("bloxd.io" === ss && Ms.e) {
+             if ("bloxd.io" === bb && ib.c) {
```

#### 1448. `bundles/bloxd.io/main.js` (Changed code · before: `L23951` → after: `L24228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24228) · [Before (L23951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23951)

```diff
-                   return 0 !== Cs ? os : 0 === ts ? [...os, As] : [...os, ...null !== (ks = Ss[ts]) && void 0 !== ks ? ks : []]
+                   return 0 !== Lb ? Vb : 0 === Qb ? [...Vb, Nb] : [...Vb, ...null !== (Yb = sb[Qb]) && void 0 !== Yb ? Yb : []]
```

#### 1449. `bundles/bloxd.io/main.js` (Changed code · before: `L23968` → after: `L24245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24245) · [Before (L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23968)

```diff
-             return as ? vs : Hs.Vb
+             return Kb ? Pb : Tb.Tb
```

#### 1450. `bundles/bloxd.io/main.js` (Changed code · before: `L23972` → after: `L24249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24249) · [Before (L23972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23972)

```diff
-             return as ? 2 : 1
+             return Kb ? 2 : 1
```

#### 1451. `bundles/bloxd.io/main.js` (Changed code · before: `L23991-L23992` → after: `L24268-L24269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24268-L24269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24268-L24269) · [Before (L23991-L23992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23991-L23992)

```diff
-             const Cs = null !== (ss = Rs().availableGameNamesWithVariation.categoryGroup) && void 0 !== ss ? ss : [];
-             return (0, ps.k)(Cs)
+             const Lb = null !== (bb = Eb().availableGameNamesWithVariation.categoryGroup) && void 0 !== bb ? bb : [];
+             return (0, Ab.h)(Lb)
```

#### 1452. `bundles/bloxd.io/main.js` (Changed code · before: `L23997` → after: `L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24274) · [Before (L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L23997)

```diff
-             return as ? function(ss) {
+             return Kb ? function(bb) {
```

#### 1453. `bundles/bloxd.io/main.js` (Changed code · before: `L24003` → after: `L24280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24280) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24003)

```diff
-             const ss = (0, xs.c)(Rs());
+             const bb = (0, Fb.e)(Eb());
```

#### 1454. `bundles/bloxd.io/main.js` (Changed code · before: `L24010-L24012` → after: `L24287-L24289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24287-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24287-L24289) · [Before (L24010-L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24010-L24012)

```diff
-             const ks = new Set((0, Hs.kc)(ts));
-             return [...new Set((0, xs.c)(Rs()))].filter((ss => {
-               if ((0, Ts.j)(ss)) return !1;
+             const Yb = new Set((0, Tb.gc)(Qb));
+             return [...new Set((0, Fb.e)(Eb()))].filter((bb => {
+               if ((0, kb.l)(bb)) return !1;
```

#### 1455. `bundles/bloxd.io/main.js` (Changed code · before: `L24014` → after: `L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24291) · [Before (L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24014)

```diff
-               return !(0, fs.N)(Es) && (Cs(Es.title).toLowerCase().includes(ts) || Cs(Es.description).toLowerCase().includes(ts) || ks.has(Es.type))
+               return !(0, Gb.I)(Hb) && (Lb(Hb.title).toLowerCase().includes(Qb) || Lb(Hb.description).toLowerCase().includes(Qb) || Yb.has(Hb.type))
```

#### 1456. `bundles/bloxd.io/main.js` (Changed code · before: `L24017` → after: `L24294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24294) · [Before (L24017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24017)

```diff
-         }, , , , , , , , , (ss, Cs, ts) => {
+         }, , , , (bb, Lb, Qb) => {
```

#### 1457. `bundles/bloxd.io/main.js` (Changed code · before: `L24024-L24027` → after: `L24301-L24304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24301-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24301-L24304) · [Before (L24024-L24027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24024-L24027)

```diff
-           var ks = ts(1227),
-             os = ts(881),
-             Es = ts(763),
-             Ps = ts(21);
+           var Yb = Qb(1279),
+             Vb = Qb(967),
+             Hb = Qb(810),
+             Sb = Qb(40);
```

#### 1458. `bundles/bloxd.io/main.js` (Changed code · before: `L24040` → after: `L24317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24317) · [Before (L24040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24040)

```diff
-             ps = (0, ks.d)("cg_first_screen_v1", (() => (0, ks.h)("cg_first_screen_v1"))),
+             Ab = (0, Yb.b)("cg_first_screen_v1", (() => (0, Yb.c)("cg_first_screen_v1"))),
```

#### 1459. `bundles/bloxd.io/main.js` (Changed code · before: `L24042` → after: `L24319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24319) · [Before (L24042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24042)

```diff
-             Ds = ps.inCohort ? os.b.cg_first_screen_v1 : null,
+             wb = Ab.inCohort ? Vb.c.cg_first_screen_v1 : null,
```

#### 1460. `bundles/bloxd.io/main.js` (Changed code · before: `L24046` → after: `L24323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24323) · [Before (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24046)

```diff
-             return null !== Ds && Ds in zs ? Ds : null
+             return null !== wb && wb in fb ? wb : null
```

#### 1461. `bundles/bloxd.io/main.js` (Changed code · before: `L24050-L24051` → after: `L24327-L24328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24327-L24328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24327-L24328) · [Before (L24050-L24051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24050-L24051)

```diff
-             const ss = Ps.i.getItem(Os);
-             return "number" === typeof ss && Number.isFinite(ss) ? ss : 0
+             const bb = Sb.j.getItem(rb);
+             return "number" === typeof bb && Number.isFinite(bb) ? bb : 0
```

#### 1462. `bundles/bloxd.io/main.js` (Changed code · before: `L24055` → after: `L24332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24332) · [Before (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24055)

```diff
-             null !== fs() && Ps.i.setItem(Os, Hs() + 1)
+             null !== Gb() && Sb.j.setItem(rb, Tb() + 1)
```

#### 1463. `bundles/bloxd.io/main.js` (Changed code · before: `L24062` → after: `L24339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24339) · [Before (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24062)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , , , (bb, Lb, Qb) => {
```

#### 1464. `bundles/bloxd.io/main.js` (Changed code · before: `L24064-L24065` → after: `L24341-L24342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24341-L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24341-L24342) · [Before (L24064-L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24064-L24065)

```diff
-             d: () => Ds,
-             h: () => qs
+             b: () => wb,
+             c: () => Xb
```

#### 1465. `bundles/bloxd.io/main.js` (Changed code · before: `L24067-L24072` → after: `L24344-L24349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24344-L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24344-L24349) · [Before (L24067-L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24067-L24072)

```diff
-           var ks = ts(1234),
-             os = ts(881),
-             Es = ts(763),
-             Ps = ts(100),
-             Os = ts(1237),
-             zs = ts(21);
+           var Yb = Qb(1285),
+             Vb = Qb(967),
+             Hb = Qb(810),
+             Sb = Qb(116),
+             rb = Qb(1293),
+             fb = Qb(40);
```

#### 1466. `bundles/bloxd.io/main.js` (Changed code · before: `L24081` → after: `L24358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24358) · [Before (L24081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24081)

```diff
-             if ("undefined" === typeof window || !(0, os.k)(ss)) return {
+             if ("undefined" === typeof window || !(0, Vb.g)(bb)) return {
```

#### 1467. `bundles/bloxd.io/main.js` (Changed code · before: `L24085` → after: `L24362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24362) · [Before (L24085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24085)

```diff
-             const ts = zs.i.getItem(hs[ss]);
+             const Qb = fb.j.getItem(mb[bb]);
```

#### 1468. `bundles/bloxd.io/main.js` (Changed code · before: `L24091` → after: `L24368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24368) · [Before (L24091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24091)

```diff
-               Es = zs.i.setItem(hs[ss], ks ? "in" : "out"),
+               Hb = fb.j.setItem(mb[bb], Yb ? "in" : "out"),
```

#### 1469. `bundles/bloxd.io/main.js` (Changed code · before: `L24101-L24103` → after: `L24378-L24380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24378-L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24378-L24380) · [Before (L24101-L24103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24101-L24103)

```diff
-             if ("crazygames" !== Es.siteUsed || "true" !== Ps.currentUrl.getSearchParam("isFirstSession") || !Os.j || (0, ks.f)()) return !1;
-             if ((0, Es.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === ss && "in" !== zs.i.getItem(hs.classic_home_v1);
-             const ts = null !== (Cs = xs) && void 0 !== Cs ? Cs : zs.i.getItem(ps);
+             if ("crazygames" !== Hb.siteUsed || "true" !== Sb.currentUrl.getSearchParam("isFirstSession") || !rb.k || (0, Yb.g)()) return !1;
+             if ((0, Hb.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === bb && "in" !== fb.j.getItem(mb.classic_home_v1);
+             const Qb = null !== (Lb = Fb) && void 0 !== Lb ? Lb : fb.j.getItem(Ab);
```

#### 1470. `bundles/bloxd.io/main.js` (Changed code · before: `L24108` → after: `L24385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24385) · [Before (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24108)

```diff
-               const Cs = zs.i.getItem(hs[ss]);
+               const Lb = fb.j.getItem(mb[bb]);
```

#### 1471. `bundles/bloxd.io/main.js` (Changed code · before: `L24110` → after: `L24387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24387) · [Before (L24110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24110)

```diff
-             }(qs) && (!(0, os.k)(qs) || (xs = Math.random() < .5 ? ss : qs, zs.i.setItem(ps, xs), xs === ss))
+             }(Xb) && (!(0, Vb.g)(Xb) || (Fb = Math.random() < .5 ? bb : Xb, fb.j.setItem(Ab, Fb), Fb === bb))
```

#### 1472. `bundles/bloxd.io/main.js` (Changed code · before: `L24112` → after: `L24389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24389) · [Before (L24112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24112)

```diff
-         }, , , , , , , (ss, Cs, ts) => {
+         }, , , , , , (bb, Lb, Qb) => {
```

#### 1473. `bundles/bloxd.io/main.js` (Changed code · before: `L24114` → after: `L24391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24391) · [Before (L24114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24114)

```diff
-             c: () => Ds,
+             b: () => wb,
```

#### 1474. `bundles/bloxd.io/main.js` (Changed code · before: `L24116` → after: `L24393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24393) · [Before (L24116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24116)

```diff
-             f: () => Os,
+             g: () => rb,
```

#### 1475. `bundles/bloxd.io/main.js` (Changed code · before: `L24119-L24122` → after: `L24396-L24399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24396-L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24396-L24399) · [Before (L24119-L24122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24119-L24122)

```diff
-           var ks = ts(14),
-             os = ts(763),
-             Es = ts(100),
-             Ps = ts(1237);
+           var Yb = Qb(30),
+             Vb = Qb(810),
+             Hb = Qb(116),
+             Sb = Qb(1293);
```

#### 1476. `bundles/bloxd.io/main.js` (Changed code · before: `L24125` → after: `L24402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24402) · [Before (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24125)

```diff
-             return (0, Ps.r)() || Es.currentUrl.hasSearchParam("g") || (0, os.is99NightsCrazyGamesBundle)()
+             return (0, Sb.p)() || Hb.currentUrl.hasSearchParam("g") || (0, Vb.is99NightsCrazyGamesBundle)()
```

#### 1477. `bundles/bloxd.io/main.js` (Changed code · before: `L24135` → after: `L24412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24412) · [Before (L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24135)

```diff
-             let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.r;
+             let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.p;
```

#### 1478. `bundles/bloxd.io/main.js` (Changed code · before: `L24140` → after: `L24417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24417) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24140)

```diff
-             let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ps.r;
+             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sb.p;
```

#### 1479. `bundles/bloxd.io/main.js` (Changed code · before: `L24144` → after: `L24421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24421) · [Before (L24144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24144)

```diff
-                 ks.j.unsubscribe(ps), hs.delete(Os), Cs()
+                 Yb.i.unsubscribe(Ab), mb.delete(rb), Lb()
```

#### 1480. `bundles/bloxd.io/main.js` (Changed code · before: `L24149` → after: `L24426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24426) · [Before (L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24149)

```diff
-               ps = ks.j.subscribe("appManagerUpdated|gameState", (ss => {
+               Ab = Yb.i.subscribe("appManagerUpdated|gameState", (bb => {
```

#### 1481. `bundles/bloxd.io/main.js` (Changed code · before: `L24154` → after: `L24431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24431) · [Before (L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24154)

```diff
-         }, , , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1482. `bundles/bloxd.io/main.js` (Changed code · before: `L24160` → after: `L24437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24437) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24160)

```diff
-             c: () => os,
+             b: () => Vb,
```

#### 1483. `bundles/bloxd.io/main.js` (Changed code · before: `L24162-L24166` → after: `L24439-L24443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24439-L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24439-L24443) · [Before (L24162-L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24162-L24166)

```diff
-             h: () => Es,
-             j: () => hs,
-             n: () => zs,
-             r: () => Os,
-             s: () => Ps
+             i: () => Hb,
+             k: () => mb,
+             m: () => fb,
+             p: () => rb,
+             q: () => Sb
```

#### 1484. `bundles/bloxd.io/main.js` (Changed code · before: `L24183` → after: `L24460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24460) · [Before (L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24183)

```diff
-         }, , , , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1485. `bundles/bloxd.io/main.js` (Changed code · before: `L24186-L24188` → after: `L24465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24465) · [Before (L24186-L24188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24186-L24188)

```diff
-             i: () => zs,
-             j: () => ps,
-             l: () => Ds
+             g: () => wb
```

#### 1486. `bundles/bloxd.io/main.js` (Changed code · before: `L24190-L24194` → after: `L24467-L24471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24467-L24471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24467-L24471) · [Before (L24190-L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24190-L24194)

```diff
-           var ks = ts(881),
-             os = ts(1227),
-             Es = ts(763),
-             Ps = ts(1249),
-             Os = ts(21);
+           var Yb = Qb(967),
+             Vb = Qb(1279),
+             Hb = Qb(810),
+             Sb = Qb(1306),
+             rb = Qb(40);
```

#### 1487. `bundles/bloxd.io/main.js` (Changed code · before: `L24196-L24197` → after: `L24473-L24474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24473-L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24473-L24474) · [Before (L24196-L24197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24196-L24197)

```diff
-           const hs = (0, os.d)("classic_home_v1", (function() {
-               return "crazygames" === Es.siteUsed ? (0, os.h)("classic_home_v1") : Ps.f
+           const mb = (0, Vb.b)("classic_home_v1", (function() {
+               return "crazygames" === Hb.siteUsed ? (0, Vb.c)("classic_home_v1") : Sb.h
```

#### 1488. `bundles/bloxd.io/main.js` (Changed code · before: `L24200-L24202` → after: `L24477-L24479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24477-L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24477-L24479) · [Before (L24200-L24202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24200-L24202)

```diff
-             xs = hs.inCohort ? ks.b.classic_home_v1 : null,
-             Ds = "classic" === xs && !0 !== Os.i.getItem(zs) && !(0, Es.is99NightsCrazyGamesBundle)()
-         }, , , , , , , , (ss, Cs, ts) => {
+             Fb = mb.inCohort ? Yb.c.classic_home_v1 : null,
+             wb = "classic" === Fb && !0 !== rb.j.getItem(fb) && !(0, Hb.is99NightsCrazyGamesBundle)()
+         }, , , , , (bb, Lb, Qb) => {
```

#### 1489. `bundles/bloxd.io/main.js` (Changed code · before: `L24205` → after: `L24482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24482) · [Before (L24205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24205)

```diff
-             f: () => Ds
+             h: () => wb
```

#### 1490. `bundles/bloxd.io/main.js` (Changed code · before: `L24207-L24212` → after: `L24484-L24489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24484-L24489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24484-L24489) · [Before (L24207-L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24207-L24212)

```diff
-           var ks = ts(1251),
-             os = ts(1234),
-             Es = ts(91),
-             Ps = ts(1237),
-             Os = ts(21),
-             zs = ts(1164);
+           var Yb = Qb(1311),
+             Vb = Qb(1285),
+             Hb = Qb(111),
+             Sb = Qb(1293),
+             rb = Qb(40),
+             fb = Qb(1228);
```

#### 1491. `bundles/bloxd.io/main.js` (Changed code · before: `L24216` → after: `L24493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24493) · [Before (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24216)

```diff
-             return Es.featureFlags.tellsNewPlayers && Ps.j && !(0, os.f)() && !ks.b
+             return Hb.featureFlags.tellsNewPlayers && Sb.k && !(0, Vb.g)() && !Yb.e
```

#### 1492. `bundles/bloxd.io/main.js` (Changed code · before: `L24220` → after: `L24497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24497) · [Before (L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24220)

```diff
-             const ss = Os.i.getItem(hs);
+             const bb = rb.j.getItem(mb);
```

#### 1493. `bundles/bloxd.io/main.js` (Changed code · before: `L24223` → after: `L24500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24500) · [Before (L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24223)

```diff
-           const Ds = "undefined" !== typeof window && zs.E && ps() && !xs(),
+           const wb = "undefined" !== typeof window && fb.t && Ab() && !Fb(),
```

#### 1494. `bundles/bloxd.io/main.js` (Changed code · before: `L24226-L24227` → after: `L24503-L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24503-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24503-L24504) · [Before (L24226-L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24226-L24227)

```diff
-               const ss = ps() && await zs.n;
-               return Os.i.setItem(hs, ss ? "in" : "out"), ss
+               const bb = Ab() && await fb.f;
+               return rb.j.setItem(mb, bb ? "in" : "out"), bb
```

#### 1495. `bundles/bloxd.io/main.js` (Changed code · before: `L24229` → after: `L24506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24506) · [Before (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24229)

```diff
-         }, , (ss, Cs, ts) => {
+         }, , , , , (bb, Lb, Qb) => {
```

#### 1496. `bundles/bloxd.io/main.js` (Changed code · before: `L24231-L24232` → after: `L24508-L24509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24508-L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24508-L24509) · [Before (L24231-L24232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24231-L24232)

```diff
-             b: () => ks,
-             c: () => os
+             e: () => Yb,
+             g: () => Vb
```

#### 1497. `bundles/bloxd.io/main.js` (Changed code · before: `L24238` → after: `L24515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24515) · [Before (L24238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24238)

```diff
-             const Cs = null !== (ss = window.bloxdRecoveryLink) && void 0 !== ss ? ss : null;
+             const Lb = null !== (bb = window.bloxdRecoveryLink) && void 0 !== bb ? bb : null;
```

#### 1498. `bundles/bloxd.io/main.js` (Changed code · before: `L24243` → after: `L24520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24520) · [Before (L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24243)

```diff
-             b: () => ks
+             e: () => Yb
```

#### 1499. `bundles/bloxd.io/main.js` (Changed code · before: `L24262` → after: `L24539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24539) · [Before (L24262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24262)

```diff
-         }, , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1500. `bundles/bloxd.io/main.js` (Changed code · before: `L24264` → after: `L24541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24541) · [Before (L24264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24264)

```diff
-             c: () => ks
+             b: () => Yb
```

#### 1501. `bundles/bloxd.io/main.js` (Changed code · before: `L24295` → after: `L24572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24572) · [Before (L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24295)

```diff
-         }, , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1502. `bundles/bloxd.io/main.js` (Changed code · before: `L24297` → after: `L24574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24574) · [Before (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24297)

```diff
-             e: () => os
+             c: () => Vb
```

#### 1503. `bundles/bloxd.io/main.js` (Changed code · before: `L24311` → after: `L24588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24588) · [Before (L24311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24311)

```diff
-         }, , , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1504. `bundles/bloxd.io/main.js` (Changed code · before: `L24313` → after: `L24590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24590) · [Before (L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24313)

```diff
-             d: () => ks
+             c: () => Yb
```

#### 1505. `bundles/bloxd.io/main.js` (Changed code · before: `L24329` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24606) · [Before (L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24329)

```diff
-         }, , , , , , , , , (ss, Cs, ts) => {
+         }, , , (bb, Lb, Qb) => {
```

#### 1506. `bundles/bloxd.io/main.js` (Changed code · before: `L24348` → after: `L24625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24625) · [Before (L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24348)

```diff
-         }, , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , , , (bb, Lb, Qb) => {
```

#### 1507. `bundles/bloxd.io/main.js` (Changed code · before: `L24350-L24352` → after: `L24627-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24627-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24627-L24629) · [Before (L24350-L24352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24350-L24352)

```diff
-             d: () => hs,
-             g: () => ps,
-             k: () => xs
+             c: () => mb,
+             f: () => Ab,
+             h: () => Fb
```

#### 1508. `bundles/bloxd.io/main.js` (Changed code · before: `L24354-L24359` → after: `L24631-L24636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24631-L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24631-L24636) · [Before (L24354-L24359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24354-L24359)

```diff
-           var ks = ts(717),
-             os = ts(1300),
-             Es = ts(1309),
-             Ps = ts(720),
-             Os = ts(108);
-           const zs = new Set([...Es.h, Ps.k]);
+           var Yb = Qb(760),
+             Vb = Qb(1360),
+             Hb = Qb(1368),
+             Sb = Qb(765),
+             rb = Qb(127);
+           const fb = new Set([...Hb.g, Sb.g]);
```

#### 1509. `bundles/bloxd.io/main.js` (Changed code · before: `L24365-L24366` → after: `L24642-L24643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24642-L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24642-L24643) · [Before (L24365-L24366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24365-L24366)

```diff
-               if (!zs.has(ts) || (0, ks.j)(Es)) continue;
-               const Ps = (0, os.f)(Es, !0);
+               if (!fb.has(Qb) || (0, Yb.l)(Hb)) continue;
+               const Sb = (0, Vb.e)(Hb, !0);
```

#### 1510. `bundles/bloxd.io/main.js` (Changed code · before: `L24379` → after: `L24656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24656) · [Before (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24379)

```diff
-             return null !== (Cs = hs.find((Cs => Cs === ss))) && void 0 !== Cs ? Cs : null
+             return null !== (Lb = mb.find((Lb => Lb === bb))) && void 0 !== Lb ? Lb : null
```

#### 1511. `bundles/bloxd.io/main.js` (Changed code · before: `L24390` → after: `L24667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24667) · [Before (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24390)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , , , , , , (bb, Lb, Qb) => {
```

#### 1512. `bundles/bloxd.io/main.js` (Changed code · before: `L24392-L24394` → after: `L24669-L24671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24669-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24669-L24671) · [Before (L24392-L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24392-L24394)

```diff
-             b: () => zs,
-             f: () => Os,
-             i: () => hs
+             c: () => fb,
+             e: () => rb,
+             f: () => mb
```

#### 1513. `bundles/bloxd.io/main.js` (Changed code · before: `L24396-L24398` → after: `L24673-L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24673-L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24673-L24675) · [Before (L24396-L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24396-L24398)

```diff
-           var ks = ts(717),
-             os = ts(404),
-             Es = ts(720);
+           var Yb = Qb(760),
+             Vb = Qb(445),
+             Hb = Qb(765);
```

#### 1514. `bundles/bloxd.io/main.js` (Changed code · before: `L24402` → after: `L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24679) · [Before (L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24402)

```diff
-             return (0, ks.j)(ss) ? zs((0, ks.p)(ss)) : ss !== Es.i || Cs ? Ps.includes(ss) ? "classic_survivalFactory" : "classic" === (0, os.mc)(ss) ? ss : (0, os.mc)(ss) : "classic_worlds"
+             return (0, Yb.l)(bb) ? fb((0, Yb.s)(bb)) : bb !== Hb.d || Lb ? Sb.includes(bb) ? "classic_survivalFactory" : "classic" === (0, Vb.dc)(bb) ? bb : (0, Vb.dc)(bb) : "classic_worlds"
```

#### 1515. `bundles/bloxd.io/main.js` (Changed code · before: `L24406` → after: `L24683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24683) · [Before (L24406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24406)

```diff
-             return (0, ks.w)(ss)
+             return (0, Yb.A)(bb)
```

#### 1516. `bundles/bloxd.io/main.js` (Changed code · before: `L24410-L24411` → after: `L24687-L24688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24687-L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24687-L24688) · [Before (L24410-L24411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24410-L24411)

```diff
-             const Cs = (0, ks.p)(ss);
-             return Cs && (0, os.dd)(Cs) ? Cs : null
+             const Lb = (0, Yb.s)(bb);
+             return Lb && (0, Vb.Oc)(Lb) ? Lb : null
```

#### 1517. `bundles/bloxd.io/main.js` (Changed code · before: `L24413` → after: `L24690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24690) · [Before (L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24413)

```diff
-         }, , , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , , , (bb, Lb, Qb) => {
```

#### 1518. `bundles/bloxd.io/main.js` (Changed code · before: `L24416` → after: `L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24693) · [Before (L24416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24416)

```diff
-             h: () => ks
+             g: () => Yb
```

#### 1519. `bundles/bloxd.io/main.js` (Changed code · before: `L24420` → after: `L24697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24697) · [Before (L24420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24420)

```diff
-         }, , , , , , , , (ss, Cs, ts) => {
+         }, , , , , , (bb, Lb, Qb) => {
```

#### 1520. `bundles/bloxd.io/main.js` (Changed code · before: `L24432` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24709) · [Before (L24432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24432)

```diff
-             c: () => ks
+             e: () => Yb
```

#### 1521. `bundles/bloxd.io/main.js` (Changed code · before: `L24438-L24440` → after: `L24715-L24717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24715-L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24715-L24717) · [Before (L24438-L24440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24438-L24440)

```diff
-             j: () => zs,
-             n: () => hs,
-             r: () => os
+             g: () => fb,
+             k: () => mb,
+             o: () => Vb
```

#### 1522. `bundles/bloxd.io/main.js` (Changed code · before: `L24520` → after: `L24797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24797) · [Before (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24520)

```diff
-         }, , , , (ss, Cs) => {
+         }, , , , , , , (bb, Lb) => {
```

#### 1523. `bundles/bloxd.io/main.js` (Changed code · before: `L24548` → after: `L24825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24825) · [Before (L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24548)

```diff
-         }, , , , , , (ss, Cs, ts) => {
+         }, , , , , (bb, Lb, Qb) => {
```

#### 1524. `bundles/bloxd.io/main.js` (Changed code · before: `L24550` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24827) · [Before (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24550)

```diff
-             b: () => ds
+             d: () => Ub
```

#### 1525. `bundles/bloxd.io/main.js` (Changed code · before: `L24552-L24558` → after: `L24829-L24835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24829-L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24829-L24835) · [Before (L24552-L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24552-L24558)

```diff
-           var ks = ts(49),
-             os = ts(1334),
-             Es = ts(1343),
-             Ps = ts(2295),
-             Os = ts(1428),
-             zs = ts(91),
-             hs = ts(1325),
+           var Yb = Qb(73),
+             Vb = Qb(1395),
+             Hb = Qb(1400),
+             Sb = Qb(2367),
+             rb = Qb(1477),
+             fb = Qb(111),
+             mb = Qb(1385),
```

#### 1526. `bundles/bloxd.io/main.js` (Changed code · before: `L24560-L24592` → after: `L24837-L24866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24837-L24866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24837-L24866) · [Before (L24560-L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24560-L24592)

```diff
-             xs = ts(2517),
-             Ds = ts(1778),
-             qs = ts(1679),
-             fs = ts(763),
-             Hs = ts(2549),
-             Ts = ts(12),
-             Ms = ts(392),
-             ws = ts(3962),
-             Xs = ts(3999),
-             As = ts(1978),
-             Ss = ts(1649),
-             us = ts(1636),
-             ns = ts(3695),
-             vs = ts(4013),
-             ls = ts(4019),
-             Vs = ts(1974),
- ... (17 more removed lines; see GitHub link above)
+             Fb = Qb(2583),
+             wb = Qb(1821),
+             Xb = Qb(1729),
+             Gb = Qb(810),
+             Tb = Qb(2600),
+             kb = Qb(23),
+             ib = Qb(430),
+             ab = Qb(3970),
+             lb = Qb(4007),
+             Nb = Qb(2028),
+             sb = Qb(1710),
+             xb = Qb(1694),
+             zb = Qb(3735),
+             Pb = Qb(4017),
+             gb = Qb(4023),
+             Jb = Qb(2025),
+ ... (14 more added lines; see GitHub link above)
```

#### 1527. `bundles/bloxd.io/main.js` (Changed code · before: `L24594` → after: `L24868-L24871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24868-L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24868-L24871) · [Before (L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24594)

```diff
-             Ys = ts(4150);
+             cb = Qb(4147),
+             yb = Qb(3738),
+             Wb = Qb(4170),
+             Db = Qb(4185);
```

#### 1528. `bundles/bloxd.io/main.js` (Changed code · before: `L24608-L24609` → after: `L24885-L24886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24885-L24886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24885-L24886) · [Before (L24608-L24609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24608-L24609)

```diff
-             } = (0, Es.b)();
-             (0, Ts.j)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
+             } = (0, Hb.e)();
+             (0, kb.m)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
```

#### 1529. `bundles/bloxd.io/main.js` (Changed code · before: `L24614-L24617` → after: `L24891-L24894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24891-L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24891-L24894) · [Before (L24614-L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24614-L24617)

```diff
-               } = (0, As.i)(),
-               EC = (0, As.c)(kC).length,
-               PC = `${ms("socialBar:onlineFriendCount",{count:EC})}. ${ms("socialBar:friendRequestCount",{count:oC.length})}`,
-               OC = (0, Rs.H)(),
+               } = (0, Nb.m)(),
+               YL = (0, Nb.e)(LL).length,
+               VL = `${vb("socialBar:onlineFriendCount",{count:YL})}. ${vb("socialBar:friendRequestCount",{count:QL.length})}`,
+               HL = (0, Eb.O)(),
```

#### 1530. `bundles/bloxd.io/main.js` (Changed code · before: `L24621-L24622` → after: `L24898-L24899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24898-L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24898-L24899) · [Before (L24621-L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24621-L24622)

```diff
-               } = (0, gs.i)(),
-               pC = (0, ys.E)(),
+               } = (0, Bb.h)(),
+               fL = (0, tb.L)(),
```

#### 1531. `bundles/bloxd.io/main.js` (Changed code · before: `L24625-L24627` → after: `L24902-L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24902-L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24902-L24904) · [Before (L24625-L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24625-L24627)

```diff
-               fC = null !== (Cs = null === DC || void 0 === DC ? void 0 : DC.querySelector(".TitleContainer")) && void 0 !== Cs ? Cs : null,
-               HC = null !== (ts = null === DC || void 0 === DC ? void 0 : DC.querySelector(".HomeHeaderRightContainer")) && void 0 !== ts ? ts : null,
-               TC = (0, xs.e)({
+               wL = null !== (Lb = null === AL || void 0 === AL ? void 0 : AL.querySelector(".TitleContainer")) && void 0 !== Lb ? Lb : null,
+               XL = null !== (Qb = null === AL || void 0 === AL ? void 0 : AL.querySelector(".HomeHeaderRightContainer")) && void 0 !== Qb ? Qb : null,
+               GL = (0, Fb.c)({
```

#### 1532. `bundles/bloxd.io/main.js` (Changed code · before: `L24633` → after: `L24910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24910) · [Before (L24633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24633)

```diff
-               XC = (0, Is.d)(),
+               iL = (0, Wb.h)(),
```

#### 1533. `bundles/bloxd.io/main.js` (Changed code · before: `L24636` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24913) · [Before (L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24636)

```diff
-               } = (0, rs.d)(),
+               } = (0, ub.g)(),
```

#### 1534. `bundles/bloxd.io/main.js` (Changed code · before: `L24644-L24645` → after: `L24921-L24922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24921-L24922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24921-L24922) · [Before (L24644-L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24644-L24645)

```diff
-                   return Cs && ((0, Gs.S)(), (0, ns.e)().then((ss => {
-                     os || 0 === ss.length || "popup" === (0, vs.b)((0, ls.f)(ss[0]), {
+                   return Lb && ((0, eb.Z)(), (0, zb.f)().then((bb => {
+                     Vb || 0 === bb.length || "popup" === (0, Pb.d)((0, gb.e)(bb[0]), {
```

#### 1535. `bundles/bloxd.io/main.js` (Changed code · before: `L24647` → after: `L24924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24924) · [Before (L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24647)

```diff
-                       isMenuOpen: (0, Vs.p)()
+                       isMenuOpen: (0, Jb.o)()
```

#### 1536. `bundles/bloxd.io/main.js` (Changed code · before: `L24650` → after: `L24927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24927) · [Before (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24650)

```diff
-                         body: ss => (0, Fs.jsx)(as.g, {
+                         body: bb => (0, pb.jsx)(Kb.g, {
```

#### 1537. `bundles/bloxd.io/main.js` (Changed code · before: `L24660` → after: `L24937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24937) · [Before (L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24660)

```diff
-                     os = !0, clearTimeout(ks), ts && ts.tearDownNotification(), Cs && (0, Gs.W)()
+                     Vb = !0, clearTimeout(Yb), Qb && Qb.tearDownNotification(), Lb && (0, eb.$)()
```

#### 1538. `bundles/bloxd.io/main.js` (Changed code · before: `L24664` → after: `L24941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24941) · [Before (L24664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24664)

```diff
-             const uC = ms((0, Us.p)("store:title")),
+             const NL = vb((0, hb.k)("store:title")),
```

#### 1539. `bundles/bloxd.io/main.js` (Changed code · before: `L24666` → after: `L24943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24943) · [Before (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24666)

```diff
-               vC = nC && (0, Fs.jsx)(Ss.g, {
+               xL = sL && (0, pb.jsx)(sb.d, {
```

#### 1540. `bundles/bloxd.io/main.js` (Changed code · before: `L24677-L24679` → after: `L24954-L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24954-L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24954-L24956) · [Before (L24677-L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24677-L24679)

```diff
-                   ...Ks.f,
-                   onPointerEnter: Rs.o,
-                   onPointerDown: Rs.o,
+                   ...Ib.g,
+                   onPointerEnter: Eb.r,
+                   onPointerDown: Eb.r,
```

#### 1541. `bundles/bloxd.io/main.js` (Changed code · before: `L24681` → after: `L24958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24958) · [Before (L24681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24681)

```diff
-                     hC && (0, gs.e)("homeHeader", ss.target), (0, Rs.m)({
+                     rL && (0, Bb.g)("homeHeader", bb.target), (0, Eb.n)({
```

#### 1542. `bundles/bloxd.io/main.js` (Changed code · before: `L24683` → after: `L24960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24960) · [Before (L24683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24683)

```diff
-                       source: (0, ys.l)(hC, xC, "homeHeader")
+                       source: (0, tb.n)(rL, mL, "homeHeader")
```

#### 1543. `bundles/bloxd.io/main.js` (Changed code · before: `L24686` → after: `L24963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24963) · [Before (L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24686)

```diff
-                   children: [(0, Fs.jsx)(Ls.D, {}), (0, Fs.jsx)(qs.c, {
+                   children: [(0, pb.jsx)(Ob.N, {}), (0, pb.jsx)(Xb.b, {
```

#### 1544. `bundles/bloxd.io/main.js` (Changed code · before: `L24692` → after: `L24969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24969) · [Before (L24692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24692)

```diff
-                   }), xC && (0, Fs.jsx)(Ws.e, {
+                   }), mL && (0, pb.jsx)(Cb.c, {
```

#### 1545. `bundles/bloxd.io/main.js` (Changed code · before: `L24696` → after: `L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24973) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24696)

```diff
-                   }), hC && (0, Fs.jsx)(gs.b, {
+                   }), rL && (0, pb.jsx)(Bb.e, {
```

#### 1546. `bundles/bloxd.io/main.js` (Changed code · before: `L24707` → after: `L24984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L24984) · [Before (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24707)

```diff
-                   openEverythingMenuName: Ms.l.SETTINGS
+                   openEverythingMenuName: ib.p.SETTINGS
```

#### 1547. `bundles/bloxd.io/main.js` (Changed code · before: `L24734` → after: `L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25011) · [Before (L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24734)

```diff
-                       ...Ks.f,
+                       ...Ib.g,
```

#### 1548. `bundles/bloxd.io/main.js` (Changed code · before: `L24737` → after: `L25014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25014) · [Before (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24737)

```diff
-                           openEverythingMenuName: Ms.l.SETTINGS,
+                           openEverythingMenuName: ib.p.SETTINGS,
```

#### 1549. `bundles/bloxd.io/main.js` (Changed code · before: `L24741` → after: `L25018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25018) · [Before (L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24741)

```diff
-                       children: [es ? (0, Fs.jsx)(qs.c, {
+                       children: [Zb ? (0, pb.jsx)(Xb.b, {
```

#### 1550. `bundles/bloxd.io/main.js` (Changed code · before: `L24743` → after: `L25020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25020) · [Before (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24743)

```diff
-                       }) : CC ? (0, Fs.jsx)(Ds.b, {
+                       }) : db ? (0, pb.jsx)(wb.c, {
```

#### 1551. `bundles/bloxd.io/main.js` (Changed code · before: `L24745` → after: `L25022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25022) · [Before (L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24745)

```diff
-                       }) : (0, Fs.jsx)(Bs.b, {
+                       }) : (0, pb.jsx)(Mb.c, {
```

#### 1552. `bundles/bloxd.io/main.js` (Changed code · before: `L24751` → after: `L25028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25028) · [Before (L24751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24751)

```diff
-                         children: (0, Fs.jsx)(qs.c, {
+                         children: (0, pb.jsx)(Xb.b, {
```

#### 1553. `bundles/bloxd.io/main.js` (Changed code · before: `L24759` → after: `L25036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25036) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24759)

```diff
-                       children: [(0, Fs.jsx)(xs.c, {}), es && !CC && !sC.isLoggedIn() && (0, Fs.jsxs)("div", {
+                       children: [(0, pb.jsx)(Fb.b, {}), Zb && !db && !Rb.isLoggedIn() && (0, pb.jsxs)("div", {
```

#### 1554. `bundles/bloxd.io/main.js` (Changed code · before: `L24761` → after: `L25038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25038) · [Before (L24761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24761)

```diff
-                         children: [(0, Fs.jsx)(qs.c, {
+                         children: [(0, pb.jsx)(Xb.b, {
```

#### 1555. `bundles/bloxd.io/main.js` (Changed code · before: `L24768` → after: `L25045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25045) · [Before (L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24768)

```diff
-                         ...Ks.f,
+                         ...Ib.g,
```

#### 1556. `bundles/bloxd.io/main.js` (Changed code · before: `L24770` → after: `L25047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25047) · [Before (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24770)

```diff
-                         children: (0, Fs.jsx)(Ds.b, {
+                         children: (0, pb.jsx)(wb.c, {
```

#### 1557. `bundles/bloxd.io/main.js` (Changed code · before: `L24782` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25059) · [Before (L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24782)

```diff
-                         ...Ks.f,
+                         ...Ib.g,
```

#### 1558. `bundles/bloxd.io/main.js` (Changed code · before: `L24784` → after: `L25061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25061) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24784)

```diff
-                         children: !CC && (0, Fs.jsx)(Ps.c, {
+                         children: !db && (0, pb.jsx)(Sb.d, {
```

#### 1559. `bundles/bloxd.io/main.js` (Changed code · before: `L24790-L24792` → after: `L25067-L25069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25067-L25069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25067-L25069) · [Before (L24790-L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24790-L24792)

```diff
-                       onPointerEnter: Rs.o,
-                       onPointerDown: Rs.o,
-                       children: [(0, Fs.jsx)(Zs.d, {
+                       onPointerEnter: Eb.r,
+                       onPointerDown: Eb.r,
+                       children: [(0, pb.jsx)(cb.c, {
```

#### 1560. `bundles/bloxd.io/main.js` (Changed code · before: `L24794` → after: `L25071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25071) · [Before (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24794)

```diff
-                       }), null !== XC && (0, Fs.jsx)(Ys.d, {
+                       }), null !== iL && (0, pb.jsx)(Db.e, {
```

#### 1561. `bundles/bloxd.io/main.js` (Changed code · before: `L24796` → after: `L25073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25073) · [Before (L24796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24796)

```diff
-                         labelKeys: (0, Qs.t)(Date.now()).socialBarKeys,
+                         labelKeys: (0, yb.u)(Date.now()).socialBarKeys,
```

#### 1562. `bundles/bloxd.io/main.js` (Changed code · before: `L24802` → after: `L25079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25079) · [Before (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24802)

```diff
-                     }), zs.featureFlags.useSocialFeatures && !es && (0, Fs.jsx)(Ss.g, {
+                     }), fb.featureFlags.useSocialFeatures && !Zb && (0, pb.jsx)(sb.d, {
```

#### 1563. `bundles/bloxd.io/main.js` (Changed code · before: `L24824` → after: `L25101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25101) · [Before (L24824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24824)

```diff
-                         ...Ks.f,
+                         ...Ib.g,
```

#### 1564. `bundles/bloxd.io/main.js` (Changed code · before: `L24827` → after: `L25104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25104) · [Before (L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24827)

```diff
-                             openEverythingMenuName: Ms.l.SOCIAL
+                             openEverythingMenuName: ib.p.SOCIAL
```

#### 1565. `bundles/bloxd.io/main.js` (Changed code · before: `L24830` → after: `L25107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25107) · [Before (L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24830)

```diff
-                         children: [(0, Fs.jsx)(qs.c, {
+                         children: [(0, pb.jsx)(Xb.b, {
```

#### 1566. `bundles/bloxd.io/main.js` (Changed code · before: `L24832` → after: `L25109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25109) · [Before (L24832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24832)

```diff
-                         }), (0, Fs.jsx)(bs.b, {})]
+                         }), (0, pb.jsx)(ob.d, {})]
```

#### 1567. `bundles/bloxd.io/main.js` (Changed code · before: `L24835` → after: `L25112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25112) · [Before (L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24835)

```diff
-                   }), (0, Fs.jsx)(Xs.e, {
+                   }), (0, pb.jsx)(lb.d, {
```

#### 1568. `bundles/bloxd.io/main.js` (Changed code · before: `L24841` → after: `L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25118) · [Before (L24841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24841)

```diff
-                     children: [!tC && (0, Fs.jsx)(ws.e, {
+                     children: [!bL && (0, pb.jsx)(ab.d, {
```

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L24846` → after: `L25123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25123) · [Before (L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24846)

```diff
-                       children: (0, Fs.jsx)(Hs.c, {
+                       children: (0, pb.jsx)(Tb.b, {
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L24856` → after: `L25133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25133) · [Before (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24856)

```diff
-         }, , , (ss, Cs, ts) => {
+         }, , , , , (bb, Lb, Qb) => {
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L24858-L24859` → after: `L25135-L25136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25135-L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25135-L25136) · [Before (L24858-L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24858-L24859)

```diff
-             c: () => Ps,
-             g: () => os,
+             d: () => Sb,
+             e: () => Vb,
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L24863` → after: `L25140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25140) · [Before (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24863)

```diff
-           var ks = ts(1182);
+           var Yb = Qb(1241);
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L24875` → after: `L25152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25152) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24875)

```diff
-             return (0, ks.r)(ks.j)
+             return (0, Yb.r)(Yb.l)
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L24877` → after: `L25154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25154) · [Before (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24877)

```diff
-         }, , , , , , , , , (ss, Cs, ts) => {
+         }, , , , , (bb, Lb, Qb) => {
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L24879` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25156) · [Before (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24879)

```diff
-             b: () => qs
+             e: () => Xb
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L24881-L24884` → after: `L25158-L25161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25158-L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25158-L25161) · [Before (L24881-L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24881-L24884)

```diff
-           var ks = ts(49),
-             os = ts(66),
-             Es = ts(14),
-             Ps = ts(1350);
+           var Yb = Qb(73),
+             Vb = Qb(90),
+             Hb = Qb(30),
+             Sb = Qb(1403);
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L24902` → after: `L25179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25179) · [Before (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24902)

```diff
-             return (0, ks.useEffect)((() => (hs || (hs = !0, Es.j.subscribe("userContextUpdated", (ss => {
+             return (0, Yb.useEffect)((() => (mb || (mb = !0, Hb.i.subscribe("userContextUpdated", (bb => {
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L24907` → after: `L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25184) · [Before (L24907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24907)

```diff
-             })), Es.j.subscribe("userContextIsUpdating", (() => {
+             })), Hb.i.subscribe("userContextIsUpdating", (() => {
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L24928` → after: `L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25205) · [Before (L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24928)

```diff
-         }, , , , , , , (ss, Cs, ts) => {
+         }, , , (bb, Lb, Qb) => {
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L24951-L24952` → after: `L25229-L25230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25229-L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25229-L25230) · [Before (L24951-L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24951-L24952)

```diff
-           var ks = ts(1084),
-             os = ts(1353),
+           var Yb = Qb(1141),
+             Vb = Qb(1412),
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L24954-L24960` → after: `L25232-L25238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25232-L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25232-L25238) · [Before (L24954-L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24954-L24960)

```diff
-             Ps = ts(692),
-             Os = ts(715),
-             zs = ts(1419),
-             hs = ts(2272),
-             ps = ts(685),
-             xs = ts(362),
-             Ds = ts(720);
+             Sb = Qb(725),
+             rb = Qb(753),
+             fb = Qb(1464),
+             mb = Qb(2335),
+             Ab = Qb(717),
+             Fb = Qb(413),
+             wb = Qb(765);
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L24965-L24967` → after: `L25243-L25245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25243-L25245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25243-L25245) · [Before (L24965-L24967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24965-L24967)

```diff
-           var fs = ts(108),
-             Hs = ts(717),
-             Ts = ts(380);
+           var Gb = Qb(127),
+             Tb = Qb(760),
+             kb = Qb(424);
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L24973` → after: `L25251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25251) · [Before (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24973)

```diff
-             Es = (0, Hs.j)(Cs) ? {
+             Hb = (0, Tb.l)(Lb) ? {
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L24976` → after: `L25254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25254) · [Before (L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24976)

```diff
-               schematicId: (0, Hs.p)(Cs),
+               schematicId: (0, Tb.s)(Lb),
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L24978` → after: `L25256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25256) · [Before (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24978)

```diff
-             } : "classic" === Cs && ts && !(0, Ts.z)(ts) ? {
+             } : "classic" === Lb && Qb && !(0, kb.F)(Qb) ? {
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L24984` → after: `L25262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25262) · [Before (L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L24984)

```diff
-               gameNameWithVariation: null !== os && void 0 !== os ? os : Cs,
+               gameNameWithVariation: null !== Vb && void 0 !== Vb ? Vb : Lb,
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L25010` → after: `L25288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25288) · [Before (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25010)

```diff
-             }(ss, Es, !!ts && (0, Ts.p)(ts) === Ds.b.STANDARD && !os ? ts : void 0)
+             }(bb, Hb, !!Qb && (0, kb.p)(Qb) === wb.b.STANDARD && !Vb ? Qb : void 0)
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L25012-L25013` → after: `L25290-L25291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25290-L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25290-L25291) · [Before (L25012-L25013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25012-L25013)

```diff
-           var ws = ts(14),
-             Xs = ts(1360);
+           var ab = Qb(30),
+             lb = Qb(1416);
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L25027` → after: `L25305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25305) · [Before (L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25027)

```diff
-               return Cs instanceof Error ? Cs : us(Cs)
+               return Lb instanceof Error ? Lb : xb(Lb)
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L25088-L25089` → after: `L25366-L25367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25366-L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25366-L25367) · [Before (L25088-L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25088-L25089)

```diff
-                 }).intervalCap && ss.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${ss.intervalCap?.toString()??""}\` (${typeof ss.intervalCap})`);
-               if (void 0 === ss.interval || !(Number.isFinite(ss.interval) && ss.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${ss.interval?.toString()??""}\` (${typeof ss.interval})`);
+                 }).intervalCap && bb.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${bb.intervalCap?.toString()??""}\` (${typeof bb.intervalCap})`);
+               if (void 0 === bb.interval || !(Number.isFinite(bb.interval) && bb.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${bb.interval?.toString()??""}\` (${typeof bb.interval})`);
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L25111` → after: `L25389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25389) · [Before (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25111)

```diff
-                 this.#ks = this.#Cs ? this.#ps : 0
+                 this.#Yb = this.#Lb ? this.#Ab : 0
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L25132` → after: `L25410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25410) · [Before (L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25132)

```diff
-               0 === this.#ks && 0 === this.#ps && this.#Os && (clearInterval(this.#Os), this.#Os = void 0), this.#ks = this.#Cs ? this.#ps : 0, this.#us()
+               0 === this.#Yb && 0 === this.#Ab && this.#rb && (clearInterval(this.#rb), this.#rb = void 0), this.#Yb = this.#Lb ? this.#Ab : 0, this.#xb()
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L25141` → after: `L25419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25419) · [Before (L25141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25141)

```diff
-               if (!("number" === typeof ss && ss >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ss}\` (${typeof ss})`);
+               if (!("number" === typeof bb && bb >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${bb}\` (${typeof bb})`);
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L25179` → after: `L25457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25457) · [Before (L25179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25179)

```diff
-                         if ("number" !== typeof ts || 1 !== Math.sign(ts)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${ts}\``);
+                         if ("number" !== typeof Qb || 1 !== Math.sign(Qb)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${Qb}\``);
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L25195` → after: `L25473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25473) · [Before (L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25195)

```diff
-                           } else "function" === typeof ss.cancel && ss.cancel(), !1 === os ? Os() : os instanceof Error ? zs(os) : (hs.message = os ?? `Promise timed out after ${ts} milliseconds`, zs(hs))
+                           } else "function" === typeof bb.cancel && bb.cancel(), !1 === Vb ? rb() : Vb instanceof Error ? fb(Vb) : (mb.message = Vb ?? `Promise timed out after ${Qb} milliseconds`, fb(mb))
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L25265` → after: `L25543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25543) · [Before (L25265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25265)

```diff
-           var Vs = ts(1366),
+           var Jb = Qb(1420),
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L25267-L25284` → after: `L25545-L25563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25545-L25563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25545-L25563) · [Before (L25267-L25284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25267-L25284)

```diff
-             as = ts(21),
-             Fs = (ts(1390), ts(1399)),
-             Bs = ts(1410),
-             bs = ts(1421),
-             cs = ts(1586),
-             Ks = ts(1610);
-           var Rs = ts(2291),
-             Ls = ts(1636),
-             gs = ts(1438),
-             Us = ts(707),
-             ys = ts(1464),
-             Ws = ts(2080),
-             is = ts(1428),
-             rs = ts(763),
-             Zs = ts(2109),
-             Qs = ts(91),
- ... (2 more removed lines; see GitHub link above)
+             Kb = Qb(40),
+             pb = (Qb(1445), Qb(1448)),
+             Mb = Qb(1456),
+             ob = Qb(1469),
+             jb = Qb(1637),
+             Ib = Qb(1645),
+             Eb = Qb(1664);
+           var Ob = Qb(2364),
+             Bb = Qb(1694),
+             hb = Qb(1484),
+             tb = Qb(745),
+             Cb = Qb(1518),
+             qb = Qb(2167),
+             ub = Qb(1477),
+             cb = Qb(810),
+             yb = Qb(2193),
+ ... (3 more added lines; see GitHub link above)
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L25299` → after: `L25578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25578) · [Before (L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25299)

```diff
-               return ks = !0 === ts.deleted ? this.deletedReplacement(ss) : null, null === ks ? ts : await Cs(ks, (() => {}))
+               return Yb = !0 === Qb.deleted ? this.deletedReplacement(bb) : null, null === Yb ? Qb : await Lb(Yb, (() => {}))
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L25302-L25303` → after: `L25581-L25582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25581-L25582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25581-L25582) · [Before (L25302-L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25302-L25303)

```diff
-               if (!(ss instanceof Ps.b && 401 === ss.httpCode)) return null;
-               const ts = (0, Is.h)();
+               if (!(bb instanceof Sb.c && 401 === bb.httpCode)) return null;
+               const Qb = (0, Db.c)();
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L25305` → after: `L25584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25584) · [Before (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25305)

```diff
-               const ks = (0, Is.s)(Cs),
+               const Yb = (0, Db.k)(Lb),
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L25307` → after: `L25586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25586) · [Before (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25307)

```diff
-               return null !== os && (console.error(`guest_token_fallback: the index refused recovered guest ${ks}'s token, so the page plays as a fresh guest`), (0, Ys.e)((0, Is.k)(os))), os
+               return null !== Vb && (console.error(`guest_token_fallback: the index refused recovered guest ${Yb}'s token, so the page plays as a fresh guest`), (0, Ub.c)((0, Db.d)(Vb))), Vb
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L25310` → after: `L25589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25589) · [Before (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25310)

```diff
-               const Cs = (0, Is.h)();
+               const Lb = (0, Db.c)();
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L25312-L25313` → after: `L25591-L25592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25591-L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25591-L25592) · [Before (L25312-L25313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25312-L25313)

```diff
-               const ts = "none" === Is.e.state() ? null : this.freshGuest("deleted");
-               return null !== ts && console.warn(`guest_token_fallback: the page's guest ${(0,Is.k)(ss)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), ts
+               const Qb = "none" === Db.b.state() ? null : this.freshGuest("deleted");
+               return null !== Qb && console.warn(`guest_token_fallback: the page's guest ${(0,Db.d)(bb)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Qb
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L25316` → after: `L25595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25595) · [Before (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25316)

```diff
-               return this.fellBack.has(ss) ? null : (this.fellBack.add(ss), (0, Is.K)())
+               return this.fellBack.has(bb) ? null : (this.fellBack.add(bb), (0, Db.v)())
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L25319-L25320` → after: `L25598-L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25598-L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25598-L25599) · [Before (L25319-L25320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25319-L25320)

```diff
-           var es = ts(2115),
-             Ns = ts(1562);
+           var nb = Qb(2211),
+             vb = Qb(1619);
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L25322-L25325` → after: `L25601-L25604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25601-L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25601-L25604) · [Before (L25322-L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25322-L25325)

```diff
-           var sC = ts(1478),
-             CC = ts(2006),
-             tC = ts(2118),
-             kC = ts(1997);
+           var db = Qb(1534),
+             bL = Qb(2077),
+             LL = Qb(2214),
+             QL = Qb(2064);
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L25329` → after: `L25608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25608) · [Before (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25329)

```diff
-             return ss instanceof Ps.b && 435 === ss.httpCode ? ss.responseBody : null
+             return bb instanceof Sb.c && 435 === bb.httpCode ? bb.responseBody : null
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L25394` → after: `L25673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25673) · [Before (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25394)

```diff
-                   typedConfirm: (0, is.z)(ys.g.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, ub.A)(Cb.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L25406` → after: `L25685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25685) · [Before (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25406)

```diff
-                 const ts = await (0, CC.f)(`${gs.clientSideServerUrls.indexUrl}${ss}`, {
+                 const Qb = await (0, bL.e)(`${hb.clientSideServerUrls.indexUrl}${bb}`, {
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L25409` → after: `L25688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25688) · [Before (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25409)

```diff
-                 if (ts.status >= 500) throw new Ps.b(ts.status, `${ts.status} ${ss}`, null, null, null, (0, kC.d)(ts));
+                 if (Qb.status >= 500) throw new Sb.c(Qb.status, `${Qb.status} ${bb}`, null, null, null, (0, QL.c)(Qb));
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L25415` → after: `L25694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25694) · [Before (L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25415)

```diff
-               console.error(`Failed to post ${ss}:`, ks), ts = "accountDeletion:failed"
+               console.error(`Failed to post ${bb}:`, Yb), Qb = "accountDeletion:failed"
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L25422-L25426` → after: `L25701-L25703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25701-L25703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25701-L25703) · [Before (L25422-L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25422-L25426)

```diff
-           var pC = ts(2030),
-             xC = ts(12),
-             DC = ts(797),
-             qC = ts(2035),
-             fC = ts(2057),
+           var mL = Qb(2113),
+             AL = Qb(23),
+             FL = Qb(861),
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L25428-L25431` → after: `L25705-L25712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25705-L25712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25705-L25712) · [Before (L25428-L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25428-L25431)

```diff
-             TC = ts(2157),
-             MC = ts(2182),
-             wC = ts(994);
-           const XC = qC.c.requests["appCheck.getToken"].timeoutMs;
+             XL = Qb(2151),
+             GL = Qb(2219),
+             TL = Qb(2250),
+             kL = Qb(2264),
+             iL = Qb(1050),
+             aL = Qb(1497),
+             lL = Qb(1642);
+           const NL = wL.e.requests["appCheck.getToken"].timeoutMs;
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L25436-L25437` → after: `L25717-L25718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25717-L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25717-L25718) · [Before (L25436-L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25436-L25437)

```diff
-               if (ss instanceof Ps.b) return String(ss.httpCode);
-               if (ss instanceof fC.e && "timeout" === ss.code) return;
+               if (bb instanceof Sb.c) return String(bb.httpCode);
+               if (bb instanceof XL.b && "timeout" === bb.code) return;
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L25440` → after: `L25721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25721) · [Before (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25440)

```diff
-             (0, HC.reportClientError)("app_check", Cs, void 0 === ts ? ss : `${ss}_${ts}`)
+             (0, GL.reportClientError)("app_check", Lb, void 0 === Qb ? bb : `${bb}_${Qb}`)
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L25446` → after: `L25727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25727) · [Before (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25446)

```diff
-               } = await (0, MC.c)(XC);
+               } = await (0, kL.e)(NL);
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L25453` → after: `L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25734) · [Before (L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25453)

```diff
-                 return ss instanceof fC.e && "failed" === ss.code ? "failed" : ss instanceof fC.e && "timeout" === ss.code ? "timeout" : "error"
+                 return bb instanceof XL.b && "failed" === bb.code ? "failed" : bb instanceof XL.b && "timeout" === bb.code ? "timeout" : "error"
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L25458-L25470` → after: `L25739-L25742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25739-L25742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25739-L25742) · [Before (L25458-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25458-L25470)

```diff
-           async function uC(ss) {
-             let Cs = null;
-             const ts = () => (null === Cs && ((0, Ns.i)("appCheck_b"), Cs = async function() {
-                 try {
-                   return {
-                     method: "b",
-                     token: await Fs.e.getRecaptchaToken()
-                   }
-                 } catch (ss) {
-                   return console.error("Failed to get token via method B:", ss), null
-                 }
-               }()), Cs),
-               ks = {
+           let zL = null;
+ 
+           function PL() {
+             const bb = {
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L25473-L25475` → after: `L25745-L25799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25745-L25799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25745-L25799) · [Before (L25473-L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25473-L25475)

```diff
-               os = SC(ks),
-               Es = await Promise.race([os, (0, Us.S)(2500).then((() => "tooSlow"))]),
-               Ps = "tooSlow" === Es ? await (Os = [os, ts()], new Promise((ss => {
+               Lb = {
+                 token: xL(bb),
+                 failure: bb,
+                 askedAt: Date.now(),
+                 gaveNoToken: !1,
+                 posted: !1,
+                 holders: 0
+               };
+             return Lb.token.then((bb => {
+               Lb.gaveNoToken = null === bb
+             })), Lb
+           }
+           let gL = !1;
+ 
+           function JL() {
+             if (null === zL || zL.gaveNoToken || zL.posted || zL.holders > 0) return null;
+ ... (39 more added lines; see GitHub link above)
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L25482-L25484` → after: `L25806-L25808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25806-L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25806-L25808) · [Before (L25482-L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25482-L25484)

```diff
-             const zs = ks.reason;
-             let hs = !1;
-             if ("appCheck" === (null === Ps || void 0 === Ps ? void 0 : Ps.method)) {
+             const wb = Sb.failure.reason;
+             if ("appCheck" === (null === Ab || void 0 === Ab ? void 0 : Ab.method) && !Sb.posted) {
+               Sb.posted = !0;
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L25489` → after: `L25813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25813) · [Before (L25489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25489)

```diff
-                   } = await kk(`${gs.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await mY(`${hb.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L25499-L25500` → after: `L25823-L25824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25823-L25824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25823-L25824) · [Before (L25499-L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25499-L25500)

```diff
-               if (null !== Cs) return (0, TC.s)("appCheck"), Cs;
-               hs = !0
+               if (null !== Qb) return (0, TL.o)("appCheck"), Qb;
+               fb = !0, Lb.refused = !0
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L25502` → after: `L25826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25826) · [Before (L25502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25502)

```diff
-             const ps = "b" === (null === Ps || void 0 === Ps ? void 0 : Ps.method) ? Ps : await ts();
+             const Xb = "b" === (null === Ab || void 0 === Ab ? void 0 : Ab.method) ? Ab : await Yb();
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L25507` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25831) · [Before (L25507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25507)

```diff
-             return (0, TC.s)(`appCheck_b_${hs?"refused":null!==zs&&void 0!==zs?zs:"late"}`), xs
+             return (0, TL.o)(`appCheck_b_${(Hb?Lb.refused:fb)?"refused":null!==wb&&void 0!==wb?wb:"late"}`), Gb
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L25512` → after: `L25836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25836) · [Before (L25512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25512)

```diff
-             } = await kk(`${gs.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await mY(`${hb.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L25517` → after: `L25841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25841) · [Before (L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25517)

```diff
-               [Ps.S]: wC.t.client
+               [Sb.T]: iL.x.client
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L25521-L25529` → after: `L25845-L25853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25845-L25853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25845-L25853) · [Before (L25521-L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25521-L25529)

```diff
-           var vC = ts(2190),
-             lC = ts(404),
-             VC = ts(2194),
-             GC = ts(1544),
-             aC = ts(818),
-             FC = ts(1808),
-             BC = ts(1815),
-             bC = ts(1813),
-             cC = ts(1598);
+           var pL = Qb(2273),
+             ML = Qb(445),
+             oL = Qb(2279),
+             jL = Qb(1594),
+             IL = Qb(885),
+             EL = Qb(1854),
+             OL = Qb(1862),
+             BL = Qb(1858),
+             hL = Qb(1657);
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L25531` → after: `L25855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25855) · [Before (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25531)

```diff
-             RC = cC.b;
+             CL = hL.e;
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L25537` → after: `L25861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25861) · [Before (L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25537)

```diff
-               durationMs: (0, bC.b)(Cs, aC.Z),
+               durationMs: (0, BL.b)(Lb, IL.R),
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L25541` → after: `L25865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25865) · [Before (L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25541)

```diff
-           }(0, Ns.x)((ss => {
+           }(0, vb.z)((bb => {
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L25549` → after: `L25873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25873) · [Before (L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25549)

```diff
-             if (!cC.b || KC >= 3) return;
+             if (!hL.e || tL >= 3) return;
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L25552` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25876) · [Before (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25552)

```diff
-             LC(`${aC.xb}:${Cs}:${ts}:${Ps}`, os), null !== Es && (LC(`widget_blocked:${Ps}`, Es.blockedMs), LC(`widget_longest:${Ps}`, Es.longestMs), null !== Es.crossOriginTaskMs && LC(`widget_xorigin:${Ps}`, Es.crossOriginTaskMs))
+             qL(`${IL.tb}:${Lb}:${Qb}:${Sb}`, Vb), null !== Hb && (qL(`widget_blocked:${Sb}`, Hb.blockedMs), qL(`widget_longest:${Sb}`, Hb.longestMs), null !== Hb.crossOriginTaskMs && qL(`widget_xorigin:${Sb}`, Hb.crossOriginTaskMs))
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L25554-L25559` → after: `L25878-L25883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25878-L25883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25878-L25883) · [Before (L25554-L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25554-L25559)

```diff
-           var gC = ts(2196),
-             UC = ts(2209),
-             yC = ts(2212),
-             WC = ts(2214),
-             iC = ts(1440),
-             rC = ts(2217);
+           var uL = Qb(2282),
+             cL = Qb(2296),
+             yL = Qb(2304),
+             WL = Qb(2306),
+             DL = Qb(1489),
+             UL = Qb(2313);
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L25566` → after: `L25890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25890) · [Before (L25566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25566)

```diff
-               durationMs: (0, bC.b)(Cs, aC.Z),
+               durationMs: (0, BL.b)(Lb, IL.R),
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L25577` → after: `L25901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25901) · [Before (L25577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25577)

```diff
-                 switch ((0, rC.v)(ss)) {
+                 switch ((0, UL.B)(bb)) {
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L25589` → after: `L25913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25913) · [Before (L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25589)

```diff
-             const ts = await Ks.l.discordActivity(),
+             const Qb = await Eb.bloxdSdkManager.discordActivity(),
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L25604` → after: `L25928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25928) · [Before (L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25604)

```diff
-                     QC("discord_authorise", ss instanceof WC.b && null !== (Cs = ss.code) && void 0 !== Cs ? Cs : 0, (0, WC.d)(ss) ? "authorise_cancelled" : "authorise_error"), (0, HC.reportClientError)("login_failed", ss, "discord_authorise")
+                     nL("discord_authorise", bb instanceof WL.c && null !== (Lb = bb.code) && void 0 !== Lb ? Lb : 0, (0, WL.g)(bb) ? "authorise_cancelled" : "authorise_error"), (0, GL.reportClientError)("login_failed", bb, "discord_authorise")
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L25606-L25607` → after: `L25930-L25931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25930-L25931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25930-L25931) · [Before (L25606-L25607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25606-L25607)

```diff
-                   const ts = (0, WC.d)(ss);
-                   throw new(Gs().AbortError)(new it(zs.d.DISCORD, ss instanceof Error ? ss.message : String(ss), {
+                   const Qb = (0, WL.g)(bb);
+                   throw new(eb().AbortError)(new DQ(fb.e.DISCORD, bb instanceof Error ? bb.message : String(bb), {
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L25616` → after: `L25940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25940) · [Before (L25616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25616)

```diff
-               return await kk(`${gs.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+               return await mY(`${hb.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L25618` → after: `L25942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25942) · [Before (L25618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25618)

```diff
-                 bloxdClientEnvironment: iC.d.clientEnvironment,
+                 bloxdClientEnvironment: DL.b.clientEnvironment,
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L25622` → after: `L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25946) · [Before (L25622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25622)

```diff
-               }, Es.getMetricsCookies()).catch(yC.g)
+               }, Hb.getMetricsCookies()).catch(yL.f)
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L25627` → after: `L25951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25951) · [Before (L25627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25627)

```diff
-               throw new it(zs.d.DISCORD, (0, yC.c)(ss) ? zs.e : ss.message, {
+               throw new DQ(fb.e.DISCORD, (0, yL.d)(bb) ? fb.h : bb.message, {
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L25636` → after: `L25960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25960) · [Before (L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25636)

```diff
-                 confirmText: (0, sC.n)(Es),
+                 confirmText: (0, db.q)(Hb),
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L25648-L25653` → after: `L25972-L25990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25972-L25990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25972-L25990) · [Before (L25648-L25653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25648-L25653)

```diff
-           var YC = ts(2224),
-             dC = ts(2231),
-             eC = ts(2243),
-             NC = ts(2277),
-             mC = ts(2285),
-             jC = ts(2282);
+           async function dL(bb, Lb) {
+             const Qb = await Eb.bloxdSdkManager.discordActivity();
+             for (const Vb of Lb) Qb.registerGuild(Vb.id, Vb.name);
+             await Qb.authenticate(bb).catch((Lb => {
+               if (!(0, WL.f)(Lb) || !Qb.isAuthenticatedWith(bb)) throw function(bb) {
+                 (0, GL.reportClientError)("login_failed", bb, "discord_authenticate")
+               }(Lb), new DQ(fb.e.DISCORD, "auth:discordLoginFailedRetry", {
+                 showPopup: !0
+               })
+             })), Qb.setCachedAccessToken(bb);
+             const Yb = await Qb.getUserLocale();
+             null !== Yb && Cb.f.get().setCurrentLanguage(Yb)
+           }
+           var bQ = Qb(2316),
+             LQ = Qb(2322),
+             QQ = Qb(2333),
+ ... (3 more added lines; see GitHub link above)
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L25656-L25657` → after: `L25993-L25994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25993-L25994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25993-L25994) · [Before (L25656-L25657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25656-L25657)

```diff
-               this.bridge = ss, this.appVersionPolicySettled = Cs, this.logInLate = ts, this.hO = null, ss.on("gameCenter.signedIn", (Cs => {
-                 (0, jC.h)("gameCenter", Cs), this.logInOnHomepage(new dC.b(ss, Cs))
+               this.bridge = bb, this.appVersionPolicySettled = Lb, this.logInLate = Qb, this.zA = null, bb.on("gameCenter.signedIn", (Lb => {
+                 (0, HQ.g)("gameCenter", Lb), this.logInOnHomepage(new LQ.d(bb, Lb))
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L25662` → after: `L25999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L25999) · [Before (L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25662)

```diff
-               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.hO) return void(this.hO.latest = ss);
+               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.zA) return void(this.zA.latest = bb);
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L25666-L25667` → after: `L26003-L26004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26003-L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26003-L26004) · [Before (L25666-L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25666-L25667)

```diff
-               this.hO = Cs, (0, eC.g)((() => {
-                 this.hO = null, this.logIn(Cs.latest)
+               this.zA = Lb, (0, QQ.g)((() => {
+                 this.zA = null, this.logIn(Lb.latest)
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L25679` → after: `L26016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26016) · [Before (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25679)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${Cs}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${Lb}`)
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L25682` → after: `L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26019) · [Before (L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25682)

```diff
-               return (0, YC.t)(this.bridge, zs.d.GAME_CENTER) ? null !== xC.c.get("appUpdateStoreUrl") ? "the app must update first" : (0, mC.h)(ss) ? "the player kept playing as a guest" : null !== xC.c.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, bQ.u)(this.bridge, fb.e.GAME_CENTER) ? null !== AL.c.get("appUpdateStoreUrl") ? "the app must update first" : (0, VQ.i)(bb) ? "the player kept playing as a guest" : null !== AL.c.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L25691` → after: `L26028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26028) · [Before (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25691)

```diff
-             return ss.currentType() === zs.d.ANONYMOUS && (0, eC.c)()
+             return bb.currentType() === fb.e.ANONYMOUS && (0, QQ.c)()
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L25710` → after: `L26047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26047) · [Before (L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25710)

```diff
-               }), new st(Cs, ts, (ss => this.logInLate(zs.d.GAME_CENTER, ss)))
+               }), new SQ(Lb, Qb, (bb => this.logInLate(fb.e.GAME_CENTER, bb)))
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L25716` → after: `L26053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26053) · [Before (L25716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25716)

```diff
-                 const ts = (0, YC.h)(this.bridge);
+                 const Qb = (0, bQ.j)(this.bridge);
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L25725` → after: `L26062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26062) · [Before (L25725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25725)

```diff
-                     return null !== Cs && (0, mC.h)(Cs.accountId) ? (console.log(`Not logging in with ${ts}: the player kept playing as a guest`), null) : Cs
+                     return null !== Lb && (0, VQ.i)(Lb.accountId) ? (console.log(`Not logging in with ${Qb}: the player kept playing as a guest`), null) : Lb
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L25732` → after: `L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26069) · [Before (L25732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25732)

```diff
-                 return "timedOut" === os ? (console.warn(`No ${ts} sign-in within 6000ms, so starting as a guest`), ks.then((ss => null !== ss && this.logInLate(ts, ss))), !1) : null !== os && await this.logInSilently(ts, os, {
+                 return "timedOut" === Vb ? (console.warn(`No ${Qb} sign-in within 6000ms, so starting as a guest`), Yb.then((bb => null !== bb && this.logInLate(Qb, bb))), !1) : null !== Vb && await this.logInSilently(Qb, Vb, {
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L25742-L25743` → after: `L26079-L26080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26079-L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26079-L26080) · [Before (L25742-L25743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25742-L25743)

```diff
-               const ts = YC.d[ss];
-               if (await this.appVersionPolicySettled, !(0, YC.t)(this.bridge, ss)) throw new UC.i("unavailable");
+               const Qb = bQ.h[bb];
+               if (await this.appVersionPolicySettled, !(0, bQ.u)(this.bridge, bb)) throw new cL.k("unavailable");
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L25745-L25747` → after: `L26082-L26084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26082-L26084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26082-L26084) · [Before (L25745-L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25745-L25747)

```diff
-                 const os = await this.bridge.request(`${ts}.signIn`, {});
-                 if ((0, jC.h)(ts, os), "reason" in os) throw new UC.i(os.reason);
-                 const Es = (0, dC.c)(this.bridge, os);
+                 const Vb = await this.bridge.request(`${Qb}.signIn`, {});
+                 if ((0, HQ.g)(Qb, Vb), "reason" in Vb) throw new cL.k(Vb.reason);
+                 const Hb = (0, LQ.f)(this.bridge, Vb);
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L25751` → after: `L26088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26088) · [Before (L25751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25751)

```diff
-                   throw "linkedElsewhere" === (0, rC.v)(Os) && (0, mC.i)(Es.accountId, !1), Os
+                   throw "linkedElsewhere" === (0, UL.B)(rb) && (0, VQ.l)(Hb.accountId, !1), rb
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L25756` → after: `L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26093) · [Before (L25756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25756)

```diff
-                 return (0, mC.i)(Es.accountId, !0), Ps
+                 return (0, VQ.l)(Hb.accountId, !0), Sb
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L25762-L25763` → after: `L26099-L26100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26099-L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26099-L26100) · [Before (L25762-L25763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25762-L25763)

```diff
-               (0, YC.h)(this.bridge) === ss && ((0, YC.p)(), this.bridge.request(`${YC.d[ss]}.signOut`, {}).catch((Cs => {
-                 console.warn(`Failed to sign the app's ${ss} sign-in out:`, Cs)
+               (0, bQ.j)(this.bridge) === bb && ((0, bQ.r)(), this.bridge.request(`${bQ.h[bb]}.signOut`, {}).catch((Lb => {
+                 console.warn(`Failed to sign the app's ${bb} sign-in out:`, Lb)
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L25767` → after: `L26104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26104) · [Before (L25767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25767)

```diff
-               const ts = YC.d[ss];
+               const Qb = bQ.h[bb];
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L25769-L25773` → after: `L26106-L26110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26106-L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26106-L26110) · [Before (L25769-L25773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25769-L25773)

```diff
-                 if (await this.appVersionPolicySettled, !(0, YC.t)(this.bridge, ss)) return console.log(`Not signing in with ${ss}: the app version policy switches ${ts} off`), Ct;
-                 if (null !== xC.c.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${ss}: the app must update first`), Ct;
-                 if (!Cs()) return console.log(`Not signing in with ${ss}: the player left the homepage or signed out while the app version policy loaded`), Ct;
-                 const ks = await this.bridge.request(`${ts}.signInSilently`, {});
-                 return (0, jC.h)(ts, ks), "reason" in ks ? (console.log(`No silent ${ss} sign-in: ${ks.reason}`), "dismissed" === ks.reason && (0, YC.p)(), {
+                 if (await this.appVersionPolicySettled, !(0, bQ.u)(this.bridge, bb)) return console.log(`Not signing in with ${bb}: the app version policy switches ${Qb} off`), rQ;
+                 if (null !== AL.c.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${bb}: the app must update first`), rQ;
+                 if (!Lb()) return console.log(`Not signing in with ${bb}: the player left the homepage or signed out while the app version policy loaded`), rQ;
+                 const Yb = await this.bridge.request(`${Qb}.signInSilently`, {});
+                 return (0, HQ.g)(Qb, Yb), "reason" in Yb ? (console.log(`No silent ${bb} sign-in: ${Yb.reason}`), "dismissed" === Yb.reason && (0, bQ.r)(), {
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L25775` → after: `L26112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26112) · [Before (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25775)

```diff
-                   asked: (0, jC.f)(ks)
+                   asked: (0, HQ.e)(Yb)
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L25777` → after: `L26114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26114) · [Before (L25777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25777)

```diff
-                   credential: (0, dC.c)(this.bridge, ks),
+                   credential: (0, LQ.f)(this.bridge, Yb),
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L25781` → after: `L26118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26118) · [Before (L25781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25781)

```diff
-                 return console.warn(`The app's silent ${ss} sign-in failed:`, ks), Ct
+                 return console.warn(`The app's silent ${bb} sign-in failed:`, Yb), rQ
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L25805` → after: `L26142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26142) · [Before (L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25805)

```diff
-                 if (void 0 !== os && zs.whamm !== os) throw new UC.e(`The ${zs.type} login now goes to another account`);
+                 if (void 0 !== Vb && fb.whamm !== Vb) throw new cL.d(`The ${fb.type} login now goes to another account`);
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L25811` → after: `L26148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26148) · [Before (L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25811)

```diff
-                 return (0, mC.f)(ss.accountId) ? {
+                 return (0, VQ.e)(bb.accountId) ? {
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L25818-L25819` → after: `L26155-L26156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26155-L26156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26155-L26156) · [Before (L25818-L25819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25818-L25819)

```diff
-                 const ts = (0, UC.o)(os);
-                 return "switchNeedsConfirm" === (null === ts || void 0 === ts ? void 0 : ts.errorCode) ? this.offerSwitch(ss, Cs, ts.name) : null !== ts ? console.log(`The index server refused the silent ${ss} login: ${ts.errorCode}`) : console.warn(`Failed to log in with ${ss} a … [truncated]
+                 const Qb = (0, cL.s)(Vb);
+                 return "switchNeedsConfirm" === (null === Qb || void 0 === Qb ? void 0 : Qb.errorCode) ? this.offerSwitch(bb, Lb, Qb.name) : null !== Qb ? console.log(`The index server refused the silent ${bb} login: ${Qb.errorCode}`) : console.warn(`Failed to log in with ${bb} a … [truncated]
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L25827` → after: `L26164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26164) · [Before (L25827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25827)

```diff
-                   return ts || console.log(`Dropping a late ${ss} sign-in`), ts
+                   return Qb || console.log(`Dropping a late ${bb} sign-in`), Qb
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L25839` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26176) · [Before (L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25839)

```diff
-                     }), (0, mC.i)(Cs.accountId, !0);
+                     }), (0, VQ.l)(Lb.accountId, !0);
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L25845` → after: `L26182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26182) · [Before (L25845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25845)

```diff
-                     }) || console.log(`Didn't switch to the ${ss} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${bb} account: the player is no longer a guest on the homepage`)
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L25850` → after: `L26187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26187) · [Before (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25850)

```diff
-                     }), (0, mC.i)(Cs.accountId, !1)
+                     }), (0, VQ.l)(Lb.accountId, !1)
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L25856-L25859` → after: `L26193-L26196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26193-L26196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26193-L26196) · [Before (L25856-L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25856-L25859)

```diff
-           var ot = ts(2289),
-             Et = ts(2236),
-             Pt = ts(1803);
-           const Ot = `${zs.d.CRAZY_GAMES}:login:cg_page`;
+           var AQ = Qb(2356),
+             FQ = Qb(2327),
+             wQ = Qb(1852);
+           const XQ = `${fb.e.CRAZY_GAMES}:login:cg_page`;
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L25894` → after: `L26231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26231) · [Before (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25894)

```diff
-             return Fs.e.getRecaptchaToken().catch((ss => (console.error("Failed to get token via method B:", ss), null)))
+             return pb.c.getRecaptchaToken().catch((bb => (console.error("Failed to get token via method B:", bb), null)))
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L25896` → after: `L26233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26233) · [Before (L25896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25896)

```diff
-           async function Dt(ss, Cs) {
+           async function aQ(bb, Lb, Qb) {
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L25898` → after: `L26235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26235) · [Before (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25898)

```diff
-             if ((0, Ns.i)("pending"), await pC.appBridge.ready, Ft && ss.usesAppCheck() && await (pt ??= new Promise((ss => {
+             if ((0, vb.h)("pending"), await mL.appBridge.ready, EQ && bb.usesAppCheck() && await (kQ ??= new Promise((bb => {
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L25900` → after: `L26237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26237) · [Before (L25900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25900)

```diff
-                 gC.c.then((() => {
+                 uL.d.then((() => {
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L25903-L25904` → after: `L26240-L26241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26240-L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26240-L26241) · [Before (L25903-L25904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25903-L25904)

```diff
-               })), pt), ss.usesAppCheck()) return (0, Ns.i)("appCheck"), uC(ts);
-             Fs.e.preload();
+               })), kQ), bb.usesAppCheck()) return (0, vb.h)("appCheck"), eL(Yb, Qb);
+             pb.c.preload();
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L25912` → after: `L26249-L26250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26249-L26250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26249-L26250) · [Before (L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25912)

```diff
-               os = (0, Bs.k)();
+               Hb = (0, Mb.m)();
+             let rb = !1;
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L25914` → after: `L26252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26252) · [Before (L25914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25914)

```diff
-               (0, Ns.i)("a");
+               (0, vb.h)("a");
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L25916-L25926` → after: `L26254-L26270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26254-L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26254-L26270) · [Before (L25916-L25926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25916-L25926)

```diff
-                 const Cs = ms;
-                 if (ms = null, null === Cs) return null;
-                 if (Cs.cData !== ss) return Cs.stop.abort(), null;
-                 if (Cs.timedOut) return null;
-                 if (null !== Cs.issuedAt) {
-                   const ss = Date.now() - Cs.issuedAt;
-                   if (ss < 0 || ss > 24e4) return null
-                 }
-                 return Cs.token
-               }(ss.whamm);
-               ks.x.a = await (null !== ts && void 0 !== ts ? ts : bs.l.whenTurnstileLoaded().then((() => bs.l.getTurnstileToken(ss.whamm, Cs)))).catch((ss => (console.error("Failed to get token via method A:", ss), (0, bs.g)(ss) || (0, Bs.o)(), null)))
+                   const Lb = Rb;
+                   if (Rb = null, null === Lb) return null;
+                   if (Lb.cData !== bb) return Lb.stop.abort(), null;
+                   if (Lb.timedOut) return null;
+                   if (null !== Lb.issuedAt) {
+                     const bb = Date.now() - Lb.issuedAt;
+                     if (bb < 0 || bb > 24e4) return null
+                   }
+                   return Lb.token
+                 }(bb.whamm),
+                 Yb = (0, Mb.u)(),
+                 Hb = () => ob.j.whenTurnstileLoaded().then((() => Yb ? ob.j.getTurnstileToken(bb.whamm, Lb, void 0, jb.b) : ob.j.getTurnstileToken(bb.whamm, Lb)));
+               Vb.x.a = await (null !== Qb && void 0 !== Qb ? Qb : Hb()).catch((Qb => {
+                 if (!(0, jb.g)(Qb)) throw Qb;
+                 if ((0, Mb.n)(), Yb) throw Qb;
+                 return console.error("Turnstile errored, checking with a new widget:", Qb), rb = !0, ob.j.getTurnstileToken(bb.whamm, Lb, void 0, jb.b)
+ ... (1 more added lines; see GitHub link above)
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L25929-L25932` → after: `L26273-L26277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26273-L26277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26273-L26277) · [Before (L25929-L25932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25929-L25932)

```diff
-             null !== ks.x.a ? ks.x.w = null !== (Es = null === (Os = (0, cs.e)()) || void 0 === Os ? void 0 : Os.id) && void 0 !== Es ? Es : null : ((0, Ns.i)(os ? "a_b" : "b"), ks.x.b = await xt());
-             const zs = null !== ks.x.a ? "a" : os ? "a_b" : "b";
-             for (const Ps in ks.x)(0, Us.N)(ks.x[Ps]) && delete ks.x[Ps];
-             if (0 === Object.keys(ks.x).length) throw new vC.e("No anti-bot token, as both methods failed");
+             null !== Vb.x.a ? Vb.x.w = null !== (fb = null === (mb = (0, Ib.e)()) || void 0 === mb ? void 0 : mb.id) && void 0 !== fb ? fb : null : ((0, vb.h)(Hb ? "a_b" : "b"), Vb.x.b = await iQ());
+             const Ab = rb ? "a_retry_b" : "a_b",
+               Fb = null !== Vb.x.a ? rb ? "a_retry_a" : "a" : Hb ? Ab : "b";
+             for (const Sb in Vb.x)(0, tb.I)(Vb.x[Sb]) && delete Vb.x[Sb];
+             if (0 === Object.keys(Vb.x).length) throw new pL.c("No anti-bot token, as both methods failed");
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L25937-L25938` → after: `L26282-L26283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26282-L26283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26282-L26283) · [Before (L25937-L25938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25937-L25938)

```diff
-               if ((0, Us.N)(ks.x.w) || !(ps instanceof Ps.b) || 400 !== ps.httpCode) throw ps;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", ps), (0, Ns.i)("a_b");
+               if ((0, tb.I)(Vb.x.w) || !(Xb instanceof Sb.c) || 400 !== Xb.httpCode) throw Xb;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", Xb), (0, vb.h)("a_b");
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L25940` → after: `L26285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26285) · [Before (L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25940)

```diff
-               if (null === ss) throw new vC.e("No anti-bot token, as the index refused the Turnstile widget and method B failed");
+               if (null === bb) throw new pL.c("No anti-bot token, as the index refused the Turnstile widget and method B failed");
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L25943` → after: `L26288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26288) · [Before (L25943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25943)

```diff
-               }, ts), (0, TC.s)("a_b"), hs
+               }, Yb), (0, TL.o)(Ab), wb
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L25945` → after: `L26290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26290) · [Before (L25945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25945)

```diff
-             return (0, TC.s)(zs), hs
+             return (0, TL.o)(Fb), wb
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L25952` → after: `L26297-L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26297-L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26297-L26308) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25952)

```diff
-               return new qt((0, tC.retryTransientHttpFailures)("Traffic code fetch", (() => Dt(ss, Cs))).then((ss => ({
+               return new lQ(async function(bb) {
+                 const Lb = {
+                   ask: null,
+                   refused: !1,
+                   flagRead: !1
+                 };
+                 try {
+                   return await bb(Lb)
+                 } finally {
+                   null !== Lb.ask && Lb.ask.holders--
+                 }
+               }((Qb => (0, LL.retryTransientHttpFailures)("Traffic code fetch", (() => aQ(bb, Lb, Qb))))).then((bb => ({
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L25961` → after: `L26317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26317) · [Before (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25961)

```diff
-               return this.prom.then((ss => (this.isStored && (0, TC.s)("cached"), ss.trafficCode)))
+               return this.prom.then((bb => (this.isStored && (0, TL.o)("cached"), bb.trafficCode)))
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L25971` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26327) · [Before (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25971)

```diff
-               return !!(0, Bs.h)(Cs, Date.now()) && (ss(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, Mb.i)(Lb, Date.now()) && (bb(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L25980` → after: `L26336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26336) · [Before (L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25980)

```diff
-                 const ts = JSON.parse(null !== (Cs = as.i.getItem(this.storageKey)) && void 0 !== Cs ? Cs : "{}");
+                 const Qb = JSON.parse(null !== (Lb = Kb.j.getItem(this.storageKey)) && void 0 !== Lb ? Lb : "{}");
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L25991` → after: `L26347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26347) · [Before (L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25991)

```diff
-               this.hadFreshCodeAtBoot = !(0, Bs.g)(ss, Date.now()), this.hadAccountCodeAtBoot = (0, Bs.d)(ss), DC.c || (0, Bs.k)() && this.hadFreshCodeAtBoot || Fs.e.preload()
+               this.hadFreshCodeAtBoot = !(0, Mb.f)(bb, Date.now()), this.hadAccountCodeAtBoot = (0, Mb.e)(bb), FL.d || (0, Mb.m)() && this.hadFreshCodeAtBoot || pb.c.preload()
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L25996` → after: `L26352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26352) · [Before (L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L25996)

```diff
-               let os = null !== (ts = this.cache[ks]) && void 0 !== ts ? ts : null;
+               let Vb = null !== (Qb = this.cache[Yb]) && void 0 !== Qb ? Qb : null;
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L26010` → after: `L26366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26366) · [Before (L26010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26010)

```diff
-               return null === ss.whamm ? null : (0, Bs.q)(ss.whamm, ss.type)
+               return null === bb.whamm ? null : (0, Mb.r)(bb.whamm, bb.type)
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L26015` → after: `L26371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26371) · [Before (L26015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26015)

```diff
-               as.i.setItem(this.storageKey, JSON.stringify(ss))
+               Kb.j.setItem(this.storageKey, JSON.stringify(bb))
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L26020` → after: `L26376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26376) · [Before (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26020)

```diff
-               null !== (null !== (Cs = this.cache[ts]) && void 0 !== Cs ? Cs : null) && (delete this.cache[ts], await this.onCacheUpdated())
+               null !== (null !== (Lb = this.cache[Qb]) && void 0 !== Lb ? Lb : null) && (delete this.cache[Qb], await this.onCacheUpdated())
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L26027` → after: `L26383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26383) · [Before (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26027)

```diff
-             const Cs = as.i.getItem("pendingRecentlyPlayedJoin");
+             const Lb = Kb.j.getItem("pendingRecentlyPlayedJoin");
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L26030-L26031` → after: `L26386-L26387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26386-L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26386-L26387) · [Before (L26030-L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26030-L26031)

```diff
-               ks = [Cs[0], Cs[1], Cs[2], ss ? ts : null, ts];
-             as.i.setItem("pendingRecentlyPlayedJoin", ks)
+               Yb = [Lb[0], Lb[1], Lb[2], bb ? Qb : null, Qb];
+             Kb.j.setItem("pendingRecentlyPlayedJoin", Yb)
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L26035` → after: `L26391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26391) · [Before (L26035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26035)

```diff
-           }), 6e4), ws.j.subscribe("leaveGame", (() => {
+           }), 6e4), ab.i.subscribe("leaveGame", (() => {
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L26044` → after: `L26400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26400) · [Before (L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26044)

```diff
-                 }, this._newPlayerDeal = Xs, this._gifting = Ss, this.whamm = null !== Os && void 0 !== Os ? Os : function(ss) {
+                 }, this._newPlayerDeal = lb, this._gifting = sb, this.whamm = null !== rb && void 0 !== rb ? rb : function(bb) {
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L26051` → after: `L26407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26407) · [Before (L26051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26051)

```diff
-                 pC.appBridge.ready.then(ss).then((() => gC.c)).then(ss)
+                 mL.appBridge.ready.then(bb).then((() => uL.d)).then(bb)
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L26076` → after: `L26432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26432) · [Before (L26076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26076)

```diff
-               this.recentlyPlayedGames = ss, as.i.setItem("recentlyPlayedGames", ss), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = bb, Kb.j.setItem("recentlyPlayedGames", bb), this.publishUpdateIfCurrent()
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L26079` → after: `L26435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26435) · [Before (L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26079)

```diff
-               Ht = [this.playerName, ss, Cs, null, Date.now()], as.i.setItem("pendingRecentlyPlayedJoin", Ht), this.setRecentlyPlayedGames(Ms(this.recentlyPlayedGames, ss, Cs))
+               sQ = [this.playerName, bb, Lb, null, Date.now()], Kb.j.setItem("pendingRecentlyPlayedJoin", sQ), this.setRecentlyPlayedGames(ib(this.recentlyPlayedGames, bb, Lb))
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L26082` → after: `L26438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/main.js#L26438) · [Before (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/main.js#L26082)

```diff
-               const ss = as.i.getItem("pendingRecentlyPlayedJoin");
+               const bb = Kb.j.getItem("pendingRecentlyPlayedJoin");
```
