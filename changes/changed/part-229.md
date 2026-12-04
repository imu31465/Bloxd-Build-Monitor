# Changed — Bundle Modifications Report (Part 229 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `229 / 235` (**443** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 228](part-228.md) · [Part 230 →](part-230.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/main.js` (3005 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L596-L599` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L596-L599) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L596-L599)

```diff
-             var FF, KF, sF = [];
-             if (0 === this._eventsCount) return sF;
-             for (KF in FF = this._events) cF.call(FF, KF) && sF.push(IF ? KF.slice(1) : KF);
-             return Object.getOwnPropertySymbols ? sF.concat(Object.getOwnPropertySymbols(FF)) : sF
+             var ss, Ps, as = [];
+             if (0 === this._eventsCount) return as;
+             for (Ps in ss = this._events) Ms.call(ss, Ps) && as.push(qs ? Ps.slice(1) : Ps);
+             return Object.getOwnPropertySymbols ? as.concat(Object.getOwnPropertySymbols(ss)) : as
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L601)

```diff
-             var cF = IF ? IF + FF : FF,
+             var Ms = qs ? qs + ss : ss,
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L604-L605` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L604-L605) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L604-L605)

```diff
-             if (KF.fG) return [KF.fG];
-             for (var sF = 0, AF = KF.length, uF = new Array(AF); sF < AF; sF++) uF[sF] = KF[sF].fG;
+             if (Ps.jz) return [Ps.jz];
+             for (var as = 0, Ys = Ps.length, bs = new Array(Ys); as < Ys; as++) bs[as] = Ps[as].jz;
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L608)

```diff
-             var cF = IF ? IF + FF : FF,
+             var Ms = qs ? qs + ss : ss,
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L610-L612` → after: `L610-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L610-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L610-L612) · [Before (L610-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L610-L612)

```diff
-             return KF ? KF.fG ? 1 : KF.length : 0
-           }, iF.prototype.emit = function(FF, cF, KF, sF, AF, uF) {
-             var iF = IF ? IF + FF : FF;
+             return Ps ? Ps.jz ? 1 : Ps.length : 0
+           }, gs.prototype.emit = function(ss, Ms, Ps, as, Ys, bs) {
+             var gs = qs ? qs + ss : ss;
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L616-L617` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L616-L617) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L616-L617)

```diff
-             if (rF.fG) {
-               switch (rF.once && this.removeListener(FF, rF.fG, void 0, !0), GF) {
+             if (zs.jz) {
+               switch (zs.once && this.removeListener(ss, zs.jz, void 0, !0), Xs) {
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L619)

```diff
-                   return rF.fG.call(rF.context), !0;
+                   return zs.jz.call(zs.context), !0;
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L621)

```diff
-                   return rF.fG.call(rF.context, cF), !0;
+                   return zs.jz.call(zs.context, Ms), !0;
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L623)

```diff
-                   return rF.fG.call(rF.context, cF, KF), !0;
+                   return zs.jz.call(zs.context, Ms, Ps), !0;
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L625)

```diff
-                   return rF.fG.call(rF.context, cF, KF, sF), !0;
+                   return zs.jz.call(zs.context, Ms, Ps, as), !0;
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L627)

```diff
-                   return rF.fG.call(rF.context, cF, KF, sF, AF), !0;
+                   return zs.jz.call(zs.context, Ms, Ps, as, Ys), !0;
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L629)

```diff
-                   return rF.fG.call(rF.context, cF, KF, sF, AF, uF), !0
+                   return zs.jz.call(zs.context, Ms, Ps, as, Ys, bs), !0
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L632)

```diff
-               rF.fG.apply(rF.context, bF)
+               zs.jz.apply(zs.context, vs)
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L635)

```diff
-               for (oF = 0; oF < QF; oF++) switch (rF[oF].once && this.removeListener(FF, rF[oF].fG, void 0, !0), GF) {
+               for (Fs = 0; Fs < os; Fs++) switch (zs[Fs].once && this.removeListener(ss, zs[Fs].jz, void 0, !0), Xs) {
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L637) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L637)

```diff
-                   rF[oF].fG.call(rF[oF].context);
+                   zs[Fs].jz.call(zs[Fs].context);
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L640)

```diff
-                   rF[oF].fG.call(rF[oF].context, cF);
+                   zs[Fs].jz.call(zs[Fs].context, Ms);
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L643)

```diff
-                   rF[oF].fG.call(rF[oF].context, cF, KF);
+                   zs[Fs].jz.call(zs[Fs].context, Ms, Ps);
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L646)

```diff
-                   rF[oF].fG.call(rF[oF].context, cF, KF, sF);
+                   zs[Fs].jz.call(zs[Fs].context, Ms, Ps, as);
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L651)

```diff
-                   rF[oF].fG.apply(rF[oF].context, bF)
+                   zs[Fs].jz.apply(zs[Fs].context, vs)
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L659-L660` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L659-L660) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L659-L660)

```diff
-           }, iF.prototype.removeListener = function(FF, cF, KF, sF) {
-             var AF = IF ? IF + FF : FF;
+           }, gs.prototype.removeListener = function(ss, Ms, Ps, as) {
+             var Ys = qs ? qs + ss : ss;
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L664)

```diff
-             if (iF.fG) iF.fG !== cF || sF && !iF.once || KF && iF.context !== KF || uF(this, AF);
+             if (gs.jz) gs.jz !== Ms || as && !gs.once || Ps && gs.context !== Ps || bs(this, Ys);
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L666-L667` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L666-L667) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L666-L667)

```diff
-               for (var bF = 0, oF = [], rF = iF.length; bF < rF; bF++)(iF[bF].fG !== cF || sF && !iF[bF].once || KF && iF[bF].context !== KF) && oF.push(iF[bF]);
-               oF.length ? this._events[AF] = 1 === oF.length ? oF[0] : oF : uF(this, AF)
+               for (var vs = 0, Fs = [], zs = gs.length; vs < zs; vs++)(gs[vs].jz !== Ms || as && !gs[vs].once || Ps && gs[vs].context !== Ps) && Fs.push(gs[vs]);
+               Fs.length ? this._events[Ys] = 1 === Fs.length ? Fs[0] : Fs : bs(this, Ys)
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L670)

```diff
-           }, iF.prototype.FJ = function(FF) {
+           }, gs.prototype.eJ = function(ss) {
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L672)

```diff
-             return FF ? (cF = IF ? IF + FF : FF, this._events[cF] && uF(this, cF)) : (this._events = new KF, this._eventsCount = 0), this
+             return ss ? (Ms = qs ? qs + ss : ss, this._events[Ms] && bs(this, Ms)) : (this._events = new Ps, this._eventsCount = 0), this
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L678-L682` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L677-L682) · [Before (L678-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L678-L682)

```diff
-             g: () => YF,
-             i: () => zF,
-             j: () => SF,
-             k: () => JF,
-             n: () => kF
+             f: () => is,
+             h: () => Bs,
+             l: () => Os,
+             o: () => ts,
+             q: () => Ds,
+             u: () => ds
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L684-L686` → after: `L684-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L684-L686) · [Before (L684-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L684-L686)

```diff
-           var KF, sF = IF(55),
-             AF = IF.n(sF),
-             uF = IF(62),
+           var Ps, as = qs(40),
+             Ys = qs.n(as),
+             bs = qs(43),
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L688)

```diff
-             bF = IF(67);
+             vs = qs(47);
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L691)

```diff
-               return `bloxd-${FF}`
+               return `bloxd-${ss}`
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L719)

```diff
-                   ...IF ? GF : rF,
+                   ...qs ? Xs : zs,
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L731)

```diff
-                 return console.error("Caught error", IF, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (cF = this._cachedVals[FF]) && void 0 !== cF ? cF : null
+                 return console.error("Caught error", qs, "when attempting to read from cookies. Some parts of bloxd may not work as intended. Please enable cookies in your browser settings."), null !== (Ms = this._cachedVals[ss]) && void 0 !== Ms ? Ms : null
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L740)

```diff
-                 iF().remove(FF, cF ? GF : rF)
+                 gs().remove(ss, Ms ? Xs : zs)
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L768)

```diff
-                 return console.error("Caught error", IF, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
+                 return console.error("Caught error", qs, "when attempting to read from localStorage. Some parts of bloxd may not work as intended. Please use a browser that supports localStorage (some browsers such as Brave do not). Also try playing bloxd in a normal tab instead  … [truncated]
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L799)

```diff
-                 return console.error("Caught error", IF, "when attempting to read from sessionStorage."), null !== (cF = this._cachedVals[FF]) && void 0 !== cF ? cF : null
+                 return console.error("Caught error", qs, "when attempting to read from sessionStorage."), null !== (Ms = this._cachedVals[ss]) && void 0 !== Ms ? Ms : null
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L826)

```diff
-                 return null !== (KF = this._cachedVals[FF]) && void 0 !== KF ? KF : null
+                 return null !== (Ps = this._cachedVals[ss]) && void 0 !== Ps ? Ps : null
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L843)

```diff
-               let sF = IF[cF -= 391];
+               let as = qs[Ms -= 391];
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L848-L849` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L848-L849) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L848-L849)

```diff
-                   for (let KF, sF, AF = 0, uF = 0; sF = FF.charAt(uF++); ~sF && (KF = AF % 4 ? 64 * KF + sF : sF, AF++ % 4) ? cF += String.fromCharCode(255 & KF >> (-2 * AF & 6)) : 0) sF = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(sF);
-                   for (let KF = 0, sF = cF.length; KF < sF; KF++) IF += "%" + ("00" + cF.charCodeAt(KF).toString(16)).slice(-2);
+                   for (let Ps, as, Ys = 0, bs = 0; as = ss.charAt(bs++); ~as && (Ps = Ys % 4 ? 64 * Ps + as : as, Ys++ % 4) ? Ms += String.fromCharCode(255 & Ps >> (-2 * Ys & 6)) : 0) as = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=".indexOf(as);
+                   for (let Ps = 0, as = Ms.length; Ps < as; Ps++) qs += "%" + ("00" + Ms.charCodeAt(Ps).toString(16)).slice(-2);
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L855) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L855)

```diff
-               return uF ? sF = uF : (sF = VF.FZAkcO(sF), FF[AF] = sF), sF
+               return bs ? as = bs : (as = Gs.FZAkcO(as), ss[Ys] = as), as
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L878)

```diff
-               sF = [atob("bWFpbi5qcw=="), atob("aW5kZXguanM="), atob("dXNlcnNjcmlwdA=="), atob("Y29udGVudC5qcw=="), atob("b3B0aW9ucy5qcw=="), atob("cG9wdXAuanM="), atob("LnVzZXIuanM="), atob("Y2hyb21lLWV4dGVuc2lvbg==")];
+               as = [atob("bWFpbi5qcw=="), atob("aW5kZXguanM="), atob("dXNlcnNjcmlwdA=="), atob("Y29udGVudC5qcw=="), atob("b3B0aW9ucy5qcw=="), atob("cG9wdXAuanM="), atob("LnVzZXIuanM="), atob("Y2hyb21lLWV4dGVuc2lvbg==")];
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L882-L883` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L882-L883) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L882-L883)

```diff
-               let uF = sF.length - 1;
-               if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (uF = sF.length), "undefined" !== typeof window) try {
+               let bs = as.length - 1;
+               if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (bs = as.length), "undefined" !== typeof window) try {
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L890)

```diff
-                 AF && (oF = (0, bF.g)(oF), GF && (GF = (0, bF.g)(GF)));
+                 Ys && (Fs = (0, vs.h)(Fs), Xs && (Xs = (0, vs.h)(Xs)));
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L892)

```diff
-                   const cF = sF[FF];
+                   const Ms = as[ss];
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L902) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L902)

```diff
-         }, , , , , , (FF, cF, IF) => {
+         }, , , , (ss, Ms, qs) => {
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L904)

```diff
-             function sF(uF, iF) {
+             function as(bs, gs) {
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L916)

```diff
-                   return sF(IF || FF)
+                   return as(qs || ss)
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L921-L922` → after: `L921-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L921-L922) · [Before (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L921-L922)

```diff
-             for (var AF = void 0, uF = 0; uF < KF.length; uF++) sF(KF[uF]);
-             return sF
+             for (var Ys = void 0, bs = 0; bs < Ps.length; bs++) as(Ps[bs]);
+             return as
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L926-L927` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L926-L927) · [Before (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L926-L927)

```diff
-                 var IF, KF, sF = FF.MutationObserver || FF.WebKitMutationObserver;
-                 if (sF) {
+                 var qs, Ps, as = ss.MutationObserver || ss.WebKitMutationObserver;
+                 if (as) {
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L929)

```diff
-                     uF = new sF(rF),
+                     bs = new as(zs),
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L971)

```diff
-               function sF() {}
+               function as() {}
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L979` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L979) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L979)

```diff
-                 this.state = bF, this.queue = [], this.outcome = void 0, FF !== sF && QF(this, FF)
+                 this.state = vs, this.queue = [], this.outcome = void 0, ss !== as && os(this, ss)
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L991-L992` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L991-L992) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L991-L992)

```diff
-                   } catch (sF) {
-                     return AF.reject(FF, sF)
+                   } catch (as) {
+                     return Ys.reject(ss, as)
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1012) · [Before (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1012)

```diff
-                 function sF(cF) {
+                 function as(Ms) {
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1017` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1017) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1017)

```diff
-                   cF(sF, KF)
+                   Ms(as, Ps)
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1034)

```diff
-                 return FF instanceof this ? FF : AF.resolve(new this(sF), FF)
+                 return ss instanceof this ? ss : Ys.resolve(new this(as), ss)
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1038)

```diff
-                 var cF = new this(sF);
+                 var Ms = new this(as);
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1048)

```diff
-                 for (var uF = new Array(IF), iF = 0, bF = -1, oF = new this(sF); ++bF < IF;) rF(FF[bF], bF);
+                 for (var bs = new Array(qs), gs = 0, vs = -1, Fs = new this(as); ++vs < qs;) zs(ss[vs], vs);
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1051)

```diff
-                 function rF(FF, sF) {
+                 function zs(ss, as) {
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1053)

```diff
-                     uF[sF] = FF, ++iF !== IF || KF || (KF = !0, AF.resolve(oF, uF))
+                     bs[as] = ss, ++gs !== qs || Ps || (Ps = !0, Ys.resolve(Fs, bs))
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1067) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1067)

```diff
-                 for (var uF = -1, iF = new this(sF); ++uF < IF;) bF(FF[uF]);
+                 for (var bs = -1, gs = new this(as); ++bs < qs;) vs(ss[bs]);
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L1082-L1083` → after: `L1082-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1082-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1082-L1083) · [Before (L1082-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1082-L1083)

```diff
-                 var IF = new this.constructor(sF);
-                 return this.state !== bF ? GF(IF, this.state === iF ? FF : cF, this.outcome) : this.queue.push(new rF(IF, FF, cF)), IF
+                 var qs = new this.constructor(as);
+                 return this.state !== vs ? Xs(qs, this.state === gs ? ss : Ms, this.outcome) : this.queue.push(new zs(qs, ss, Ms)), qs
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L1099` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1099) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1099)

```diff
-                   for (var sF = -1, uF = FF.queue.length; ++sF < uF;) FF.queue[sF].callFulfilled(cF)
+                   for (var as = -1, bs = ss.queue.length; ++as < bs;) ss.queue[as].callFulfilled(Ms)
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1124)

```diff
-               function sF(FF, cF) {
+               function as(ss, Ms) {
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L1156-L1157` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1156-L1157) · [Before (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1156-L1157)

```diff
-                 } catch (sF) {
-                   if ("TypeError" !== sF.name) throw sF;
+                 } catch (as) {
+                   if ("TypeError" !== as.name) throw as;
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L1192` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1192) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1192)

```diff
-                 for (var cF = FF.length, IF = new ArrayBuffer(cF), KF = new Uint8Array(IF), sF = 0; sF < cF; sF++) KF[sF] = FF.charCodeAt(sF);
+                 for (var Ms = ss.length, qs = new ArrayBuffer(Ms), Ps = new Uint8Array(qs), as = 0; as < Ms; as++) Ps[as] = ss.charCodeAt(as);
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L1244-L1246` → after: `L1244-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1244-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1244-L1246) · [Before (L1244-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1244-L1246)

```diff
-                   var sF = [FF.name];
-                   cF && sF.push(FF.version);
-                   var AF = uF.open.apply(uF, sF);
+                   var as = [ss.name];
+                   Ms && as.push(ss.version);
+                   var Ys = bs.open.apply(bs, as);
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L1278-L1279` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1278-L1279) · [Before (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1278-L1279)

```diff
-                   sF = FF.version > FF.db.version;
-                 if (KF && (FF.version !== cF && console.warn('The database "' + FF.name + "\" can't be downgraded from version " + FF.db.version + " to version " + FF.version + "."), FF.version = FF.db.version), sF || IF) {
+                   as = ss.version > ss.db.version;
+                 if (Ps && (ss.version !== Ms && console.warn('The database "' + ss.name + "\" can't be downgraded from version " + ss.db.version + " to version " + ss.version + "."), ss.version = ss.db.version), as || qs) {
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L1325-L1326` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1325-L1326) · [Before (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1325-L1326)

```diff
-                   var sF = IF[KF];
-                   sF._dbInfo.db && (sF._dbInfo.db.close(), sF._dbInfo.db = null)
+                   var as = qs[Ps];
+                   as._dbInfo.db && (as._dbInfo.db.close(), as._dbInfo.db = null)
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L1332` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1332) · [Before (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1332)

```diff
-                   for (var sF = 0; sF < IF.length; sF++) IF[sF]._dbInfo.db = KF
+                   for (var as = 0; as < qs.length; as++) qs[as]._dbInfo.db = Ps
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L1341-L1342` → after: `L1341-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1341-L1342) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1341-L1342)

```diff
-                   var sF = FF.db.transaction(FF.storeName, cF);
-                   IF(null, sF)
+                   var as = ss.db.transaction(ss.storeName, Ms);
+                   qs(null, as)
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L1371-L1372` → after: `L1371-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1371-L1372) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1371-L1372)

```diff
-                 var sF = BF[IF.name];
-                 sF || (sF = yF(), BF[IF.name] = sF), sF.forages.push(cF), cF._initReady || (cF._initReady = cF.ready, cF.ready = TF);
+                 var as = is[qs.name];
+                 as || (as = ls(), is[qs.name] = as), as.forages.push(Ms), Ms._initReady || (Ms._initReady = Ms.ready, Ms.ready = xs);
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L1378-L1379` → after: `L1378-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1378-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1378-L1379) · [Before (L1378-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1378-L1379)

```diff
-                 for (var iF = 0; iF < sF.forages.length; iF++) {
-                   var bF = sF.forages[iF];
+                 for (var gs = 0; gs < as.forages.length; gs++) {
+                   var vs = as.forages[gs];
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1382)

```diff
-                 var rF = sF.forages.slice(0);
+                 var zs = as.forages.slice(0);
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L1384` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1384) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1384)

```diff
-                   return IF.db = sF.db, LF(IF)
+                   return qs.db = as.db, ps(qs)
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L1388` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1388) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1388)

```diff
-                   IF.db = sF.db = FF, cF._dbInfo = IF;
+                   qs.db = as.db = ss, Ms._dbInfo = qs;
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L1401-L1402` → after: `L1401-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1401-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1401-L1402) · [Before (L1401-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1401-L1402)

```diff
-                     XF(IF._dbInfo, SF, (function(sF, AF) {
-                       if (sF) return KF(sF);
+                     Ts(qs._dbInfo, ts, (function(as, Ys) {
+                       if (as) return Ps(as);
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L1424-L1425` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1424-L1425) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1424-L1425)

```diff
-                       XF(IF._dbInfo, SF, (function(sF, AF) {
-                         if (sF) return KF(sF);
+                       Ts(qs._dbInfo, ts, (function(as, Ys) {
+                         if (as) return Ps(as);
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L1434-L1435` → after: `L1434-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1434-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1434-L1435) · [Before (L1434-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1434-L1435)

```diff
-                               var sF = FF(KF, IF.key, iF++);
-                               void 0 !== sF ? cF(sF) : IF.continue()
+                               var as = ss(Ps, qs.key, gs++);
+                               void 0 !== as ? Ms(as) : qs.continue()
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1452)

```diff
-                 var sF = new oF((function(IF, sF) {
+                 var as = new Fs((function(qs, as) {
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L1456` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1456) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1456)

```diff
-                       return FF ? cF : aF(cF)
+                       return ss ? Ms : ns(Ms)
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L1460` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1460) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1460)

```diff
-                       if (AF) return sF(AF);
+                       if (Ys) return as(Ys);
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L1469` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1469) · [Before (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1469)

```diff
-                           sF(FF)
+                           as(ss)
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1472)

```diff
-                         sF(oF)
+                         as(Fs)
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L1475` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1475) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1475)

```diff
-                   })).catch(sF)
+                   })).catch(as)
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1477) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1477)

```diff
-                 return rF(sF, IF), sF
+                 return zs(as, qs), as
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L1485-L1486` → after: `L1485-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1485-L1486) · [Before (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1485-L1486)

```diff
-                     XF(IF._dbInfo, VF, (function(sF, AF) {
-                       if (sF) return KF(sF);
+                     Ts(qs._dbInfo, Gs, (function(as, Ys) {
+                       if (as) return Ps(as);
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L1510` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1510) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1510)

```diff
-                       XF(cF._dbInfo, VF, (function(KF, sF) {
+                       Ts(Ms._dbInfo, Gs, (function(Ps, as) {
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L1513-L1514` → after: `L1513-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1513-L1514) · [Before (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1513-L1514)

```diff
-                           var AF = sF.objectStore(cF._dbInfo.storeName).clear();
-                           sF.oncomplete = function() {
+                           var Ys = as.objectStore(Ms._dbInfo.storeName).clear();
+                           as.oncomplete = function() {
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1516)

```diff
-                           }, sF.onabort = sF.onerror = function() {
+                           }, as.onabort = as.onerror = function() {
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L1533` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1533) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1533)

```diff
-                       XF(cF._dbInfo, SF, (function(KF, sF) {
+                       Ts(Ms._dbInfo, ts, (function(Ps, as) {
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L1536` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1536) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1536)

```diff
-                           var AF = sF.objectStore(cF._dbInfo.storeName).count();
+                           var Ys = as.objectStore(Ms._dbInfo.storeName).count();
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L1555-L1556` → after: `L1555-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1555-L1556) · [Before (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1555-L1556)

```diff
-                       XF(IF._dbInfo, SF, (function(sF, AF) {
-                         if (sF) return KF(sF);
+                       Ts(qs._dbInfo, ts, (function(as, Ys) {
+                         if (as) return Ps(as);
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1580)

```diff
-                       XF(cF._dbInfo, SF, (function(KF, sF) {
+                       Ts(Ms._dbInfo, ts, (function(Ps, as) {
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L1583` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1583) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1583)

```diff
-                           var AF = sF.objectStore(cF._dbInfo.storeName).openKeyCursor(),
+                           var Ys = as.objectStore(Ms._dbInfo.storeName).openKeyCursor(),
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1604)

```diff
-                 var KF, sF = this;
+                 var Ps, as = this;
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1606)

```diff
-                   var AF = FF.name === IF.name && sF._dbInfo.db ? oF.resolve(sF._dbInfo.db) : LF(FF).then((function(cF) {
+                   var Ys = ss.name === qs.name && as._dbInfo.db ? Fs.resolve(as._dbInfo.db) : ps(ss).then((function(Ms) {
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L1610` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1610) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1610)

```diff
-                     for (var sF = 0; sF < KF.length; sF++) KF[sF]._dbInfo.db = cF;
+                     for (var as = 0; as < Ps.length; as++) Ps[as]._dbInfo.db = Ms;
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L1618` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1618) · [Before (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1618)

```diff
-                         sF = KF.forages;
+                         as = Ps.forages;
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L1620-L1621` → after: `L1620-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1620-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1620-L1621) · [Before (L1620-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1620-L1621)

```diff
-                       for (var AF = 0; AF < sF.length; AF++) {
-                         var iF = sF[AF];
+                       for (var Ys = 0; Ys < as.length; Ys++) {
+                         var gs = as[Ys];
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L1625-L1631` → after: `L1625-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1625-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1625-L1631) · [Before (L1625-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1625-L1631)

```diff
-                         var sF = uF.open(FF.name, IF);
-                         sF.onerror = function(FF) {
-                           sF.result.close(), KF(FF)
-                         }, sF.onupgradeneeded = function() {
-                           sF.result.deleteObjectStore(FF.storeName)
-                         }, sF.onsuccess = function() {
-                           var FF = sF.result;
+                         var as = bs.open(ss.name, qs);
+                         as.onerror = function(ss) {
+                           as.result.close(), Ps(ss)
+                         }, as.onupgradeneeded = function() {
+                           as.result.deleteObjectStore(ss.storeName)
+                         }, as.onsuccess = function() {
+                           var ss = as.result;
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L1637-L1638` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1637-L1638) · [Before (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1637-L1638)

```diff
-                         for (var cF = 0; cF < sF.length; cF++) {
-                           var IF = sF[cF];
+                         for (var Ms = 0; Ms < as.length; Ms++) {
+                           var qs = as[Ms];
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L1650` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1650) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1650)

```diff
-                     for (var sF = 0; sF < KF.length; sF++) KF[sF]._dbInfo.db = null;
+                     for (var as = 0; as < Ps.length; as++) Ps[as]._dbInfo.db = null;
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L1711` → after: `L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1711) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1711)

```diff
-                 var cF, IF, KF, sF, AF, uF = .75 * FF.length,
+                 var Ms, qs, Ps, as, Ys, bs = .75 * ss.length,
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1717)

```diff
-                 for (cF = 0; cF < iF; cF += 4) IF = gF.indexOf(FF[cF]), KF = gF.indexOf(FF[cF + 1]), sF = gF.indexOf(FF[cF + 2]), AF = gF.indexOf(FF[cF + 3]), rF[bF++] = IF << 2 | KF >> 4, rF[bF++] = (15 & KF) << 4 | sF >> 2, rF[bF++] = (3 & sF) << 6 | 63 & AF;
+                 for (Ms = 0; Ms < gs; Ms += 4) qs = ms.indexOf(ss[Ms]), Ps = ms.indexOf(ss[Ms + 1]), as = ms.indexOf(ss[Ms + 2]), Ys = ms.indexOf(ss[Ms + 3]), zs[vs++] = qs << 2 | Ps >> 4, zs[vs++] = (15 & Ps) << 4 | as >> 2, zs[vs++] = (3 & as) << 6 | 63 & Ys;
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L1731-L1732` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1731-L1732) · [Before (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1731-L1732)

```diff
-                   var KF, sF = Fc;
-                   FF instanceof ArrayBuffer ? (KF = FF, sF += Ic) : (KF = FF.buffer, "[object Int8Array]" === IF ? sF += sc : "[object Uint8Array]" === IF ? sF += Ac : "[object Uint8ClampedArray]" === IF ? sF += uc : "[object Int16Array]" === IF ? sF += ic : "[object Uint16Array] … [truncated]
+                   var Ps, as = qM;
+                   ss instanceof ArrayBuffer ? (Ps = ss, as += aM) : (Ps = ss.buffer, "[object Int8Array]" === qs ? as += bM : "[object Uint8Array]" === qs ? as += gM : "[object Uint8ClampedArray]" === qs ? as += vM : "[object Int16Array]" === qs ? as += FM : "[object Uint16Array] … [truncated]
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L1751-L1752` → after: `L1751-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1751-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1751-L1752) · [Before (L1751-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1751-L1752)

```diff
-                   var sF = IF.match(vF);
-                   cF = sF[1], IF = IF.substring(sF[0].length)
+                   var as = qs.match(MM);
+                   Ms = as[1], qs = qs.substring(as[0].length)
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L1756` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1756) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1756)

```diff
-                   case Ic:
+                   case aM:
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L1758` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1758) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1758)

```diff
-                   case Kc:
+                   case YM:
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L1762` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1762) · [Before (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1762)

```diff
-                   case sc:
+                   case bM:
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L1764` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1764) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1764)

```diff
-                   case Ac:
+                   case gM:
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L1766` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1766) · [Before (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1766)

```diff
-                   case uc:
+                   case vM:
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L1768` → after: `L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1768) · [Before (L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1768)

```diff
-                   case ic:
+                   case FM:
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L1770` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1770) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1770)

```diff
-                   case oc:
+                   case XM:
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L1772` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1772) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1772)

```diff
-                   case bc:
+                   case zM:
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L1774` → after: `L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1774) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1774)

```diff
-                   case rc:
+                   case dM:
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L1776` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1776) · [Before (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1776)

```diff
-                   case Gc:
+                   case oM:
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1778) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1778)

```diff
-                   case kc:
+                   case BM:
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L1802` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1802) · [Before (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1802)

```diff
-                 var sF = new oF((function(FF, KF) {
+                 var as = new Fs((function(ss, Ps) {
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L1805-L1806` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1805-L1806) · [Before (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1805-L1806)

```diff
-                   } catch (sF) {
-                     return KF(sF)
+                   } catch (as) {
+                     return Ps(as)
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L1808-L1809` → after: `L1808-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1808-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1808-L1809) · [Before (L1808-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1808-L1809)

```diff
-                   IF.db.transaction((function(sF) {
-                     tc(sF, IF, (function() {
+                   qs.db.transaction((function(as) {
+                     UM(as, qs, (function() {
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L1816` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1816) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1816)

```diff
-                 return IF.WJ = Vc, sF
+                 return qs.sG = ZM, as
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L1819-L1820` → after: `L1819-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1819-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1819-L1820) · [Before (L1819-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1819-L1820)

```diff
-               function pc(FF, cF, IF, KF, sF, AF) {
-                 FF.executeSql(IF, KF, sF, (function(FF, uF) {
+               function WM(ss, Ms, qs, Ps, as, Ys) {
+                 ss.executeSql(qs, Ps, as, (function(ss, bs) {
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L1823` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1823) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1823)

```diff
-                       FF.executeSql(IF, KF, sF, AF)
+                       ss.executeSql(qs, Ps, as, Ys)
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L1834-L1836` → after: `L1834-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1834-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1834-L1836) · [Before (L1834-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1834-L1836)

```diff
-                     var sF = IF._dbInfo;
-                     sF.db.transaction((function(IF) {
-                       pc(IF, sF, "SELECT * FROM " + sF.storeName + " WHERE key = ? LIMIT 1", [FF], (function(FF, IF) {
+                     var as = qs._dbInfo;
+                     as.db.transaction((function(qs) {
+                       WM(qs, as, "SELECT * FROM " + as.storeName + " WHERE key = ? LIMIT 1", [ss], (function(ss, qs) {
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L1838` → after: `L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1838) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1838)

```diff
-                         KF && (KF = sF.WJ.deserialize(KF)), cF(KF)
+                         Ps && (Ps = as.sG.deserialize(Ps)), Ms(Ps)
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L1852-L1854` → after: `L1852-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1852-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1852-L1854) · [Before (L1852-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1852-L1854)

```diff
-                       var sF = IF._dbInfo;
-                       sF.db.transaction((function(IF) {
-                         pc(IF, sF, "SELECT * FROM " + sF.storeName, [], (function(IF, KF) {
+                       var as = qs._dbInfo;
+                       as.db.transaction((function(qs) {
+                         WM(qs, as, "SELECT * FROM " + as.storeName, [], (function(qs, Ps) {
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L1858` → after: `L1858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1858) · [Before (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1858)

```diff
-                             if (oF && (oF = sF.WJ.deserialize(oF)), void 0 !== (oF = FF(oF, bF.key, iF + 1))) return void cF(oF)
+                             if (Fs && (Fs = as.sG.deserialize(Fs)), void 0 !== (Fs = ss(Fs, vs.key, gs + 1))) return void Ms(Fs)
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L1871` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1871) · [Before (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1871)

```diff
-                 var sF = this;
+                 var as = this;
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L1874` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1874) · [Before (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1874)

```diff
-                   sF.ready().then((function() {
+                   as.ready().then((function() {
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L1877-L1878` → after: `L1877-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1877-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1877-L1878) · [Before (L1877-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1877-L1878)

```diff
-                       bF = sF._dbInfo;
-                     bF.WJ.serialize(cF, (function(cF, oF) {
+                       vs = as._dbInfo;
+                     vs.sG.serialize(Ms, (function(Ms, Fs) {
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L1887` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1887) · [Before (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1887)

```diff
-                           if (KF > 0) return void AF(ec.apply(sF, [FF, iF, IF, KF - 1]));
+                           if (Ps > 0) return void Ys(SM.apply(as, [ss, gs, qs, Ps - 1]));
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L1906-L1908` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1906-L1908) · [Before (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1906-L1908)

```diff
-                     var sF = IF._dbInfo;
-                     sF.db.transaction((function(IF) {
-                       pc(IF, sF, "DELETE FROM " + sF.storeName + " WHERE key = ?", [FF], (function() {
+                     var as = qs._dbInfo;
+                     as.db.transaction((function(qs) {
+                       WM(qs, as, "DELETE FROM " + as.storeName + " WHERE key = ?", [ss], (function() {
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L1958-L1960` → after: `L1958-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1958-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1958-L1960) · [Before (L1958-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1958-L1960)

```diff
-                       var sF = IF._dbInfo;
-                       sF.db.transaction((function(IF) {
-                         pc(IF, sF, "SELECT key FROM " + sF.storeName + " WHERE id = ? LIMIT 1", [FF + 1], (function(FF, IF) {
+                       var as = qs._dbInfo;
+                       as.db.transaction((function(qs) {
+                         WM(qs, as, "SELECT key FROM " + as.storeName + " WHERE id = ? LIMIT 1", [ss + 1], (function(ss, qs) {
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L1979` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1979) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1979)

```diff
-                           for (var KF = [], sF = 0; sF < IF.rows.length; sF++) KF.push(IF.rows.item(sF).key);
+                           for (var Ps = [], as = 0; as < qs.rows.length; as++) Ps.push(qs.rows.item(as).key);
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L1994` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1994) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1994)

```diff
-                       for (var sF = [], AF = 0; AF < KF.rows.length; AF++) sF.push(KF.rows.item(AF).name);
+                       for (var as = [], Ys = 0; Ys < Ps.rows.length; Ys++) as.push(Ps.rows.item(Ys).name);
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L1997` → after: `L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L1997) · [Before (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L1997)

```diff
-                         storeNames: sF
+                         storeNames: as
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L2012` → after: `L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2012) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2012)

```diff
-                 var KF, sF = this;
+                 var Ps, as = this;
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L2015` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2015) · [Before (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2015)

```diff
-                   KF = FF.name === IF.name ? sF._dbInfo.db : openDatabase(FF.name, "", "", 0), FF.storeName ? cF({
+                   Ps = ss.name === qs.name ? as._dbInfo.db : openDatabase(ss.name, "", "", 0), ss.storeName ? Ms({
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L2022` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2022) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2022)

```diff
-                       function sF(FF) {
+                       function as(ss) {
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L2031` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2031) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2031)

```diff
-                       for (var AF = [], uF = 0, iF = FF.storeNames.length; uF < iF; uF++) AF.push(sF(FF.storeNames[uF]));
+                       for (var Ys = [], bs = 0, gs = ss.storeNames.length; bs < gs; bs++) Ys.push(as(ss.storeNames[bs]));
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2089)

```diff
-                 return IF.keyPrefix = yc(FF, cF._defaultConfig), Hc() ? (cF._dbInfo = IF, IF.WJ = Vc, oF.resolve()) : oF.reject()
+                 return qs.keyPrefix = AM(ss, Ms._defaultConfig), RM() ? (Ms._dbInfo = qs, qs.sG = ZM, Fs.resolve()) : Fs.reject()
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L2109` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2109) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2109)

```diff
-                   return KF && (KF = cF.WJ.deserialize(KF)), KF
+                   return Ps && (Ps = Ms.sG.deserialize(Ps)), Ps
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2117)

```diff
-                     for (var cF = IF._dbInfo, KF = cF.keyPrefix, sF = KF.length, AF = localStorage.length, uF = 1, iF = 0; iF < AF; iF++) {
+                     for (var Ms = qs._dbInfo, Ps = Ms.keyPrefix, as = Ps.length, Ys = localStorage.length, bs = 1, gs = 0; gs < Ys; gs++) {
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L2121` → after: `L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2121) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2121)

```diff
-                         if (oF && (oF = cF.WJ.deserialize(oF)), void 0 !== (oF = FF(oF, bF.substring(sF), uF++))) return oF
+                         if (Fs && (Fs = Ms.sG.deserialize(Fs)), void 0 !== (Fs = ss(Fs, vs.substring(as), bs++))) return Fs
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L2134` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2134) · [Before (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2134)

```diff
-                     } catch (sF) {
+                     } catch (as) {
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L2145-L2146` → after: `L2145-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2145-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2145-L2146) · [Before (L2145-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2145-L2146)

```diff
-                     for (var FF = cF._dbInfo, IF = localStorage.length, KF = [], sF = 0; sF < IF; sF++) {
-                       var AF = localStorage.key(sF);
+                     for (var ss = Ms._dbInfo, qs = localStorage.length, Ps = [], as = 0; as < qs; as++) {
+                       var Ys = localStorage.key(as);
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L2174` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2174) · [Before (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2174)

```diff
-                 var sF = KF.ready().then((function() {
+                 var as = Ps.ready().then((function() {
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L2177` → after: `L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2177) · [Before (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2177)

```diff
-                   return new oF((function(sF, AF) {
+                   return new Fs((function(as, Ys) {
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L2179` → after: `L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2179) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2179)

```diff
-                     uF.WJ.serialize(cF, (function(cF, KF) {
+                     bs.sG.serialize(Ms, (function(Ms, Ps) {
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L2182` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2182) · [Before (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2182)

```diff
-                         localStorage.setItem(uF.keyPrefix + FF, cF), sF(IF)
+                         localStorage.setItem(bs.keyPrefix + ss, Ms), as(qs)
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L2189` → after: `L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2189) · [Before (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2189)

```diff
-                 return rF(sF, IF), sF
+                 return zs(as, qs), as
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2197) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2197)

```diff
-                 var KF, sF = this;
+                 var Ps, as = this;
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2199) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2199)

```diff
-                   FF.storeName ? cF(yc(FF, sF._defaultConfig)) : cF(FF.name + "/")
+                   ss.storeName ? Ms(AM(ss, as._defaultConfig)) : Ms(ss.name + "/")
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L2272` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2272) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2272)

```diff
-                     for (var IF in sF(this, FF), KI)
+                     for (var qs in as(this, ss), Yq)
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L2293-L2294` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2293-L2294) · [Before (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2293-L2294)

```diff
-                           sF = new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
-                         if (!FF._driver) return void IF(sF);
+                           as = new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
+                         if (!ss._driver) return void qs(as);
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L2297` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2297) · [Before (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2297)

```diff
-                           if ((!vc(AI, bF) || FF[bF]) && "function" !== typeof FF[bF]) return void IF(sF)
+                           if ((!Mq(gq, vs) || ss[vs]) && "function" !== typeof ss[vs]) return void qs(as)
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L2307-L2308` → after: `L2307-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2307-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2307-L2308) · [Before (L2307-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2307-L2308)

```diff
-                             var sF = AI[IF];
-                             FF[sF] || (FF[sF] = cF(sF))
+                             var as = gq[qs];
+                             ss[as] || (ss[as] = Ms(as))
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L2338` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2338) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2338)

```diff
-                     var sF = this._getSupportedDrivers(FF);
+                     var as = this._getSupportedDrivers(ss);
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L2354-L2355` → after: `L2354-L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2354-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2354-L2355) · [Before (L2354-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2354-L2355)

```diff
-                             var sF = FF[cF];
-                             return cF++, KF._dbInfo = null, KF._ready = null, KF.getDriver(sF).then(uF).catch(IF)
+                             var as = ss[Ms];
+                             return Ms++, Ps._dbInfo = null, Ps._ready = null, Ps.getDriver(as).then(bs).catch(qs)
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L2368` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2368) · [Before (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2368)

```diff
-                       var FF = sF[0];
+                       var ss = as[0];
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L2370` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2370) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2370)

```diff
-                         KF._driver = FF._driver, AF(), KF._wrapLibraryMethodsWithReady(), KF._initDriver = iF(sF)
+                         Ps._driver = ss._driver, Ys(), Ps._wrapLibraryMethodsWithReady(), Ps._initDriver = gs(as)
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L2383-L2384` → after: `L2383-L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2383-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2383-L2384) · [Before (L2383-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2383-L2384)

```diff
-                       var sF = FF[IF];
-                       this.supports(sF) && cF.push(sF)
+                       var as = ss[qs];
+                       this.supports(as) && Ms.push(as)
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L2399-L2400` → after: `L2399-L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2399-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2399-L2400) · [Before (L2399-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2399-L2400)

```diff
-         }, , , , , , , (FF, cF, IF) => {
-           var KF, sF;
+         }, , , (ss, Ms, qs) => {
+           var Ps, as;
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2402) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2402)

```diff
-             if (void 0 === (sF = "function" === typeof(KF = AF) ? KF.call(cF, IF, cF, FF) : KF) || (FF.exports = sF), FF.exports = AF(), !!0) {
+             if (void 0 === (as = "function" === typeof(Ps = Ys) ? Ps.call(Ms, qs, Ms, ss) : Ps) || (ss.exports = as), ss.exports = Ys(), !!0) {
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L2422` → after: `L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2422) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2422)

```diff
-               function sF() {}
+               function as() {}
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L2428` → after: `L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2428) · [Before (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2428)

```diff
-                   }, sF.defaults, AF)).expires && (AF.expires = new Date(1 * new Date + 864e5 * AF.expires)), AF.expires = AF.expires ? AF.expires.toUTCString() : "";
+                   }, as.defaults, Ys)).expires && (Ys.expires = new Date(1 * new Date + 864e5 * Ys.expires)), Ys.expires = Ys.expires ? Ys.expires.toUTCString() : "";
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L2442` → after: `L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2442) · [Before (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2442)

```diff
-                   for (var sF = {}, AF = document.cookie ? document.cookie.split("; ") : [], uF = 0; uF < AF.length; uF++) {
+                   for (var as = {}, Ys = document.cookie ? document.cookie.split("; ") : [], bs = 0; bs < Ys.length; bs++) {
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L2451` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2451) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2451)

```diff
-                       if (sF[oF] = bF, FF === oF) break
+                       if (as[Fs] = vs, ss === Fs) break
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L2454` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2454) · [Before (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2454)

```diff
-                   return FF ? sF[FF] : sF
+                   return ss ? as[ss] : as
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L2457` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2457) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2457)

```diff
-               return sF.set = AF, sF.get = function(FF) {
+               return as.set = Ys, as.get = function(ss) {
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L2459` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2459) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2459)

```diff
-               }, sF.getJSON = function(FF) {
+               }, as.getJSON = function(ss) {
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L2461` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2461) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2461)

```diff
-               }, sF.remove = function(cF, IF) {
+               }, as.remove = function(Ms, qs) {
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L2465` → after: `L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2465) · [Before (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2465)

```diff
-               }, sF.defaults = {}, sF.withConverter = IF, sF
+               }, as.defaults = {}, as.withConverter = qs, as
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L2468` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2468) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2468)

```diff
-         }, , , , , (FF, cF, IF) => {
+         }, , , , (ss, Ms, qs) => {
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L2470-L2471` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2470-L2471) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2470-L2471)

```diff
-             d: () => sF,
-             g: () => bF
+             d: () => as,
+             h: () => vs
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L2474` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2474) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2474)

```diff
-           const sF = "moz-extension://";
+           const as = "moz-extension://";
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L2479-L2480` → after: `L2479-L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2479-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2479-L2480) · [Before (L2479-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2479-L2480)

```diff
-               for (; cF < sF.length && FF[cF] === sF[cF];) cF++;
-               return cF === sF.length && "/" === FF[cF]
+               for (; Ms < as.length && ss[Ms] === as[Ms];) Ms++;
+               return Ms === as.length && "/" === ss[Ms]
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L2484` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2484) · [Before (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2484)

```diff
-               if (AF && bF === sF.length) {
+               if (Ys && vs === as.length) {
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2497)

```diff
-             const sF = function(FF, cF, IF) {
+             const as = function(ss, Ms, qs) {
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L2499-L2500` → after: `L2499-L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2499-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2499-L2500) · [Before (L2499-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2499-L2500)

```diff
-               for (; KF < IF && (" " === (sF = FF[KF]) || "\t" === sF);) KF++;
-               var sF;
+               for (; Ps < qs && (" " === (as = ss[Ps]) || "\t" === as);) Ps++;
+               var as;
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L2514` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2514) · [Before (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2514)

```diff
-             if (null === sF) return !1;
+             if (null === as) return !1;
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L2516-L2517` → after: `L2516-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2516-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2516-L2517) · [Before (L2516-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2516-L2517)

```diff
-               const cF = AF(FF, sF.at, sF.end, KF[iF]);
-               if (-1 === cF || cF >= sF.end || ":" !== FF[cF]) continue;
+               const Ms = Ys(ss, as.at, as.end, Ps[gs]);
+               if (-1 === Ms || Ms >= as.end || ":" !== ss[Ms]) continue;
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L2519` → after: `L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2519) · [Before (L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2519)

```diff
-               for (let KF = cF; KF < sF.end && IF; KF++) IF = ":" === (uF = FF[KF]) || uF >= "0" && uF <= "9";
+               for (let Ps = Ms; Ps < as.end && qs; Ps++) qs = ":" === (bs = ss[Ps]) || bs >= "0" && bs <= "9";
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L2528` → after: `L2528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2528) · [Before (L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2528)

```diff
-             for (let sF = cF; sF < IF; sF++) KF += FF[sF];
+             for (let as = Ms; as < qs; as++) Ps += ss[as];
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2535)

```diff
-               sF = "",
+               as = "",
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L2541` → after: `L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2541) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2541)

```diff
-               uF(FF, bF, KF, cF) ? IF || (IF = !0, AF = bF > 0, sF = AF ? iF(FF, 0, bF - 1) : "") : IF && (sF += AF ? "\n" : "", sF += iF(FF, bF, KF), AF = !0), bF = KF + 1
+               bs(ss, vs, Ps, Ms) ? qs || (qs = !0, Ys = vs > 0, as = Ys ? gs(ss, 0, vs - 1) : "") : qs && (as += Ys ? "\n" : "", as += gs(ss, vs, Ps), Ys = !0), vs = Ps + 1
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L2543` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2543) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2543)

```diff
-             return IF ? sF : FF
+             return qs ? as : ss
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L2545` → after: `L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2545) · [Before (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2545)

```diff
-         }, , , , , , , (FF, cF, IF) => {
+         }, , , , , , (ss, Ms, qs) => {
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L2547` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2547) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2547)

```diff
-             d: () => sF
+             d: () => as
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L2549` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2549) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2549)

```diff
-           var KF = IF(49);
+           var Ps = qs(36);
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L2551` → after: `L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2551) · [Before (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2551)

```diff
-           function sF() {
+           function as() {
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L2553` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2553) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2553)

```diff
-             return null !== (FF = KF.g.getItem("soundVol")) && void 0 !== FF ? FF : .5
+             return null !== (ss = Ps.h.getItem("soundVol")) && void 0 !== ss ? ss : .5
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L2555-L2559` → after: `L2555-L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2555-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2555-L2559) · [Before (L2555-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2555-L2559)

```diff
-         }, , , , , , , , , (FF, cF, IF) => {
-           FF.exports = IF(87)
-         }, , , , (FF, cF, IF) => {
-           var KF = IF(94),
-             sF = 60103,
+         }, , , , , , , (ss, Ms, qs) => {
+           ss.exports = qs(63)
+         }, , , (ss, Ms, qs) => {
+           var Ps = qs(65),
+             as = 60103,
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L2570` → after: `L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2570) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2570)

```diff
-             sF = GF("react.element"), AF = GF("react.portal"), cF.Fragment = GF("react.fragment"), cF.StrictMode = GF("react.strict_mode"), cF.Profiler = GF("react.profiler"), uF = GF("react.provider"), iF = GF("react.context"), bF = GF("react.forward_ref"), cF.Suspense = GF("rea … [truncated]
+             as = Xs("react.element"), Ys = Xs("react.portal"), Ms.Fragment = Xs("react.fragment"), Ms.StrictMode = Xs("react.strict_mode"), Ms.Profiler = Xs("react.profiler"), bs = Xs("react.provider"), gs = Xs("react.context"), vs = Xs("react.forward_ref"), Ms.Suspense = Xs("rea … [truncated]
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L2631` → after: `L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2631) · [Before (L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2631)

```diff
-               $$typeof: sF,
+               $$typeof: as,
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L2641` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2641) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2641)

```diff
-             return "object" === typeof FF && null !== FF && FF.$$typeof === sF
+             return "object" === typeof ss && null !== ss && ss.$$typeof === as
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L2669-L2670` → after: `L2669-L2670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2669-L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2669-L2670) · [Before (L2669-L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2669-L2670)

```diff
-                   case sF:
-                   case AF:
+                   case as:
+                   case Ys:
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L2678` → after: `L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2678) · [Before (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2678)

```diff
-                 $$typeof: sF,
+                 $$typeof: as,
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2691)

```diff
-                   return null === FF || "object" !== typeof FF ? null : "function" === typeof(FF = kF && FF[kF] || FF["@@iterator"]) ? FF : null
+                   return null === ss || "object" !== typeof ss ? null : "function" === typeof(ss = ds && ss[ds] || ss["@@iterator"]) ? ss : null
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L2701` → after: `L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2701) · [Before (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2701)

```diff
-               sF = 0;
+               as = 0;
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L2703` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2703) · [Before (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2703)

```diff
-               return cF.call(IF, FF, sF++)
+               return Ms.call(qs, ss, as++)
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L2779` → after: `L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2779) · [Before (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2779)

```diff
-               $$typeof: sF,
+               $$typeof: as,
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L2845` → after: `L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2845) · [Before (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2845)

```diff
-         }, , , , , , , FF => {
+         }, , ss => {
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L2862` → after: `L2862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2862) · [Before (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2862)

```diff
-             } catch (sF) {
+             } catch (as) {
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L2865` → after: `L2865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2865) · [Before (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2865)

```diff
-           }() ? Object.assign : function(FF, sF) {
+           }() ? Object.assign : function(ss, as) {
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L2885-L2889` → after: `L2885-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2885-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2885-L2889) · [Before (L2885-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2885-L2889)

```diff
-           }(), FF.exports = IF(112)
-         }, , , , , , , , , (FF, cF, IF) => {
-           var KF = IF(83),
-             sF = IF(94),
-             AF = IF(114);
+           }(), ss.exports = qs(76)
+         }, , (ss, Ms, qs) => {
+           var Ps = qs(60),
+             as = qs(65),
+             Ys = qs(78);
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L2912-L2913` → after: `L2912-L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2912-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2912-L2913) · [Before (L2912-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2912-L2913)

```diff
-           function BF(FF, cF, IF, KF, sF, AF, uF) {
-             this.acceptsBooleans = 2 === cF || 3 === cF || 4 === cF, this.attributeName = KF, this.attributeNamespace = sF, this.mustUseProperty = IF, this.propertyName = FF, this.type = cF, this.sanitizeURL = AF, this.removeEmptyString = uF
+           function is(ss, Ms, qs, Ps, as, Ys, bs) {
+             this.acceptsBooleans = 2 === Ms || 3 === Ms || 4 === Ms, this.attributeName = Ps, this.attributeNamespace = as, this.mustUseProperty = qs, this.propertyName = ss, this.type = Ms, this.sanitizeURL = Ys, this.removeEmptyString = bs
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L2948-L2949` → after: `L2948-L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2948-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2948-L2949) · [Before (L2948-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2948-L2949)

```diff
-             var sF = JF.hasOwnProperty(cF) ? JF[cF] : null;
-             (null !== sF ? 0 === sF.type : !KF && (2 < cF.length && ("o" === cF[0] || "O" === cF[0]) && ("n" === cF[1] || "N" === cF[1]))) || (function(FF, cF, IF, KF) {
+             var as = Ds.hasOwnProperty(Ms) ? Ds[Ms] : null;
+             (null !== as ? 0 === as.type : !Ps && (2 < Ms.length && ("o" === Ms[0] || "O" === Ms[0]) && ("n" === Ms[1] || "N" === Ms[1]))) || (function(ss, Ms, qs, Ps) {
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L2974` → after: `L2974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2974) · [Before (L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2974)

```diff
-             }(cF, IF, sF, KF) && (IF = null), KF || null === sF ? function(FF) {
+             }(Ms, qs, as, Ps) && (qs = null), Ps || null === as ? function(ss) {
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L2976` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L2976) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L2976)

```diff
-             }(cF) && (null === IF ? FF.removeAttribute(cF) : FF.setAttribute(cF, "" + IF)) : sF.mustUseProperty ? FF[sF.propertyName] = null === IF ? 3 !== sF.type && "" : IF : (cF = sF.attributeName, KF = sF.attributeNamespace, null === IF ? FF.removeAttribute(cF) : (IF = 3 ===  … [truncated]
+             }(Ms) && (null === qs ? ss.removeAttribute(Ms) : ss.setAttribute(Ms, "" + qs)) : as.mustUseProperty ? ss[as.propertyName] = null === qs ? 3 !== as.type && "" : qs : (Ms = as.attributeName, Ps = as.attributeNamespace, null === qs ? ss.removeAttribute(Ms) : (qs = 3 ===  … [truncated]
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L3017` → after: `L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3017) · [Before (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3017)

```diff
-             return null === FF || "object" !== typeof FF ? null : "function" === typeof(FF = hF && FF[hF] || FF["@@iterator"]) ? FF : null
+             return null === ss || "object" !== typeof ss ? null : "function" === typeof(ss = Cs && ss[Cs] || ss["@@iterator"]) ? ss : null
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L3069` → after: `L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3069) · [Before (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3069)

```diff
-                 for (var sF = bF.stack.split("\n"), AF = KF.stack.split("\n"), uF = sF.length - 1, iF = AF.length - 1; 1 <= uF && 0 <= iF && sF[uF] !== AF[iF];) iF--;
+                 for (var as = vs.stack.split("\n"), Ys = Ps.stack.split("\n"), bs = as.length - 1, gs = Ys.length - 1; 1 <= bs && 0 <= gs && as[bs] !== Ys[gs];) gs--;
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L3071` → after: `L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3071) · [Before (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3071)

```diff
-                   if (sF[uF] !== AF[iF]) {
+                   if (as[bs] !== Ys[gs]) {
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L3074` → after: `L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3074) · [Before (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3074)

```diff
-                         if (uF--, 0 > --iF || sF[uF] !== AF[iF]) return "\n" + sF[uF].replace(" at new ", " at ")
+                         if (bs--, 0 > --gs || as[bs] !== Ys[gs]) return "\n" + as[bs].replace(" at new ", " at ")
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L3115` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3115) · [Before (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3115)

```diff
-               case MF:
+               case Es:
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L3117` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3117) · [Before (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3117)

```diff
-               case fF:
+               case Ws:
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L3119` → after: `L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3119) · [Before (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3119)

```diff
-               case DF:
+               case Ss:
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L3121` → after: `L3121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3121) · [Before (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3121)

```diff
-               case eF:
+               case cs:
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L3123` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3123) · [Before (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3123)

```diff
-               case aF:
+               case ns:
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L3125` → after: `L3125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3125) · [Before (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3125)

```diff
-               case qF:
+               case Is:
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L3129` → after: `L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3129) · [Before (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3129)

```diff
-               case CF:
+               case Hs:
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L3131` → after: `L3131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3131) · [Before (L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3131)

```diff
-               case LF:
+               case ps:
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L3133` → after: `L3133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3133) · [Before (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3133)

```diff
-               case xF:
+               case Ks:
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L3136` → after: `L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3136) · [Before (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3136)

```diff
-               case PF:
+               case ks:
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L3138` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3138) · [Before (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3138)

```diff
-               case dF:
+               case Ls:
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L3140` → after: `L3140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3140) · [Before (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3140)

```diff
-               case TF:
+               case xs:
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L3173` → after: `L3173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3173) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3173)

```diff
-                 var sF = IF.get,
+                 var as = qs.get,
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L3178` → after: `L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3178) · [Before (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3178)

```diff
-                     return sF.call(this)
+                     return as.call(this)
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L3220` → after: `L3220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3220) · [Before (L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3220)

```diff
-             return sF({}, cF, {
+             return as({}, Ms, {
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L3224` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3224) · [Before (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3224)

```diff
-               checked: null != IF ? IF : FF._wrapperState.initialChecked
+               checked: null != qs ? qs : ss._wrapperState.initialChecked
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L3265` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3265) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3265)

```diff
-             return FF = sF({
+             return ss = as({
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L3278-L3279` → after: `L3278-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3278-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3278-L3279) · [Before (L3278-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3278-L3279)

```diff
-               for (var sF = 0; sF < IF.length; sF++) cF["$" + IF[sF]] = !0;
-               for (IF = 0; IF < FF.length; IF++) sF = cF.hasOwnProperty("$" + FF[IF].value), FF[IF].selected !== sF && (FF[IF].selected = sF), sF && KF && (FF[IF].defaultSelected = !0)
+               for (var as = 0; as < qs.length; as++) Ms["$" + qs[as]] = !0;
+               for (qs = 0; qs < ss.length; qs++) as = Ms.hasOwnProperty("$" + ss[qs].value), ss[qs].selected !== as && (ss[qs].selected = as), as && Ps && (ss[qs].defaultSelected = !0)
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L3281-L3283` → after: `L3281-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3281-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3281-L3283) · [Before (L3281-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3281-L3283)

```diff
-               for (IF = "" + EF(IF), cF = null, sF = 0; sF < FF.length; sF++) {
-                 if (FF[sF].value === IF) return FF[sF].selected = !0, void(KF && (FF[sF].defaultSelected = !0));
-                 null !== cF || FF[sF].disabled || (cF = FF[sF])
+               for (qs = "" + rs(qs), Ms = null, as = 0; as < ss.length; as++) {
+                 if (ss[as].value === qs) return ss[as].selected = !0, void(Ps && (ss[as].defaultSelected = !0));
+                 null !== Ms || ss[as].disabled || (Ms = ss[as])
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L3291` → after: `L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3291) · [Before (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3291)

```diff
-             return sF({}, cF, {
+             return as({}, Ms, {
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L3416-L3417` → after: `L3416-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3416-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3416-L3417) · [Before (L3416-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3416-L3417)

```diff
-                   sF = fc(IF, cF[IF], KF);
-                 "float" === IF && (IF = "cssFloat"), KF ? FF.setProperty(IF, sF) : FF[IF] = sF
+                   as = EM(qs, Ms[qs], Ps);
+                 "float" === qs && (qs = "cssFloat"), Ps ? ss.setProperty(qs, as) : ss[qs] = as
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L3425` → after: `L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3425) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3425)

```diff
-           var ec = sF({
+           var SM = as({
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L3505-L3506` → after: `L3505-L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3505-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3505-L3506) · [Before (L3505-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3505-L3506)

```diff
-           function yc(FF, cF, IF, KF, sF) {
-             return FF(cF, IF, KF, sF)
+           function AM(ss, Ms, qs, Ps, as) {
+             return ss(Ms, qs, Ps, as)
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L3524` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3524) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3524)

```diff
-             FF: switch (cF) {
+             ss: switch (Ms) {
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L3557` → after: `L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3557) · [Before (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3557)

```diff
-           function jc(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+           function VM(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L3575` → after: `L3575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3575) · [Before (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3575)

```diff
-           function vc(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+           function Mq(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L3590` → after: `L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3590) · [Before (L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3590)

```diff
-             return 3 === cF.tag ? IF : null
+             return 3 === Ms.tag ? qs : null
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L3613-L3615` → after: `L3613-L3615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3613-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3613-L3615) · [Before (L3613-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3613-L3615)

```diff
-                   var sF = IF.return;
-                   if (null === sF) break;
-                   var AF = sF.alternate;
+                   var as = qs.return;
+                   if (null === as) break;
+                   var Ys = as.alternate;
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3617) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3617)

```diff
-                     if (null !== (KF = sF.return)) {
+                     if (null !== (Ps = as.return)) {
```

#### 309. `bundles/bloxd.io/main.js` (Changed code · before: `L3623-L3626` → after: `L3623-L3626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3623-L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3623-L3626) · [Before (L3623-L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3623-L3626)

```diff
-                   if (sF.child === AF.child) {
-                     for (AF = sF.child; AF;) {
-                       if (AF === IF) return II(sF), FF;
-                       if (AF === KF) return II(sF), cF;
+                   if (as.child === Ys.child) {
+                     for (Ys = as.child; Ys;) {
+                       if (Ys === qs) return aq(as), ss;
+                       if (Ys === Ps) return aq(as), Ms;
```

#### 310. `bundles/bloxd.io/main.js` (Changed code · before: `L3631` → after: `L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3631) · [Before (L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3631)

```diff
-                   if (IF.return !== KF.return) IF = sF, KF = AF;
+                   if (qs.return !== Ps.return) qs = as, Ps = Ys;
```

#### 311. `bundles/bloxd.io/main.js` (Changed code · before: `L3633` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3633) · [Before (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3633)

```diff
-                     for (var iF = !1, bF = sF.child; bF;) {
+                     for (var gs = !1, vs = as.child; vs;) {
```

#### 312. `bundles/bloxd.io/main.js` (Changed code · before: `L3635` → after: `L3635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3635) · [Before (L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3635)

```diff
-                         iF = !0, IF = sF, KF = AF;
+                         gs = !0, qs = as, Ps = Ys;
```

#### 313. `bundles/bloxd.io/main.js` (Changed code · before: `L3639` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3639) · [Before (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3639)

```diff
-                         iF = !0, KF = sF, IF = AF;
+                         gs = !0, Ps = as, qs = Ys;
```

#### 314. `bundles/bloxd.io/main.js` (Changed code · before: `L3647` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3647) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3647)

```diff
-                           iF = !0, IF = AF, KF = sF;
+                           gs = !0, qs = Ys, Ps = as;
```

#### 315. `bundles/bloxd.io/main.js` (Changed code · before: `L3651` → after: `L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3651) · [Before (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3651)

```diff
-                           iF = !0, KF = AF, IF = sF;
+                           gs = !0, Ps = Ys, qs = as;
```

#### 316. `bundles/bloxd.io/main.js` (Changed code · before: `L3662` → after: `L3662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3662) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3662)

```diff
-                 return IF.stateNode.current === IF ? FF : cF
+                 return qs.stateNode.current === qs ? ss : Ms
```

#### 317. `bundles/bloxd.io/main.js` (Changed code · before: `L3696` → after: `L3696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3696) · [Before (L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3696)

```diff
-           function SI(FF, cF, IF, KF, sF) {
+           function Gq(ss, Ms, qs, Ps, as) {
```

#### 318. `bundles/bloxd.io/main.js` (Changed code · before: `L3701` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3701) · [Before (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3701)

```diff
-               nativeEvent: sF,
+               nativeEvent: as,
```

#### 319. `bundles/bloxd.io/main.js` (Changed code · before: `L3730-L3731` → after: `L3730-L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3730-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3730-L3731) · [Before (L3730-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3730-L3731)

```diff
-           function tI(FF, cF, IF, KF, sF, AF) {
-             return null === FF || FF.nativeEvent !== AF ? (FF = SI(cF, IF, KF, sF, AF), null !== cF && (null !== (cF = YA(cF)) && uI(cF)), FF) : (FF.eventSystemFlags |= KF, cF = FF.targetContainers, null !== sF && -1 === cF.indexOf(sF) && cF.push(sF), FF)
+           function Uq(ss, Ms, qs, Ps, as, Ys) {
+             return null === ss || ss.nativeEvent !== Ys ? (ss = Gq(Ms, qs, Ps, as, Ys), null !== Ms && (null !== (Ms = BY(Ms)) && vq(Ms)), ss) : (ss.eventSystemFlags |= Ps, Ms = ss.targetContainers, null !== as && -1 === Ms.indexOf(as) && Ms.push(as), ss)
```

#### 320. `bundles/bloxd.io/main.js` (Changed code · before: `L3836-L3837` → after: `L3836-L3837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3836-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3836-L3837) · [Before (L3836-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3836-L3837)

```diff
-                 sF = FF[IF + 1];
-               sF = "on" + (sF[0].toUpperCase() + sF.slice(1)), lI.set(KF, cF), yI.set(KF, sF), oF(sF, [KF])
+                 as = ss[qs + 1];
+               as = "on" + (as[0].toUpperCase() + as.slice(1)), fq.set(Ps, Ms), Aq.set(Ps, as), Fs(as, [Ps])
```

#### 321. `bundles/bloxd.io/main.js` (Changed code · before: `L3854` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3854) · [Before (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3854)

```diff
-               sF = 0,
+               as = 0,
```

#### 322. `bundles/bloxd.io/main.js` (Changed code · before: `L3858` → after: `L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3858) · [Before (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3858)

```diff
-             if (0 !== AF) KF = AF, sF = UI = 15;
+             if (0 !== Ys) Ps = Ys, as = Cq = 15;
```

#### 323. `bundles/bloxd.io/main.js` (Changed code · before: `L3861-L3862` → after: `L3861-L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3861-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3861-L3862) · [Before (L3861-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3861-L3862)

```diff
-               0 !== bF ? (KF = hI(bF), sF = UI) : 0 !== (iF &= AF) && (KF = hI(iF), sF = UI)
-             } else 0 !== (AF = IF & ~uF) ? (KF = hI(AF), sF = UI) : 0 !== iF && (KF = hI(iF), sF = UI);
+               0 !== vs ? (Ps = eq(vs), as = Cq) : 0 !== (gs &= Ys) && (Ps = eq(gs), as = Cq)
+             } else 0 !== (Ys = qs & ~bs) ? (Ps = eq(Ys), as = Cq) : 0 !== gs && (Ps = eq(gs), as = Cq);
```

#### 324. `bundles/bloxd.io/main.js` (Changed code · before: `L3865-L3866` → after: `L3865-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3865-L3866) · [Before (L3865-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3865-L3866)

```diff
-               if (hI(cF), sF <= UI) return cF;
-               UI = sF
+               if (eq(Ms), as <= Cq) return Ms;
+               Cq = as
```

#### 325. `bundles/bloxd.io/main.js` (Changed code · before: `L3869` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3869) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3869)

```diff
-               for (FF = FF.entanglements, cF &= KF; 0 < cF;) sF = 1 << (IF = 31 - EI(cF)), KF |= FF[IF], cF &= ~sF;
+               for (ss = ss.entanglements, Ms &= Ps; 0 < Ms;) as = 1 << (qs = 31 - jq(Ms)), Ps |= ss[qs], Ms &= ~as;
```

#### 326. `bundles/bloxd.io/main.js` (Changed code · before: `L3874` → after: `L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3874) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3874)

```diff
-             return 0 !== (FF = -1073741825 & FF.pendingLanes) ? FF : 1073741824 & FF ? 1073741824 : 0
+             return 0 !== (ss = -1073741825 & ss.pendingLanes) ? ss : 1073741824 & ss ? 1073741824 : 0
```

#### 327. `bundles/bloxd.io/main.js` (Changed code · before: `L3920` → after: `L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3920) · [Before (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3920)

```diff
-             var sF = sK,
+             var as = bP,
```

#### 328. `bundles/bloxd.io/main.js` (Changed code · before: `L3924` → after: `L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3924) · [Before (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3924)

```diff
-               yc(sF, FF, cF, IF, KF)
+               AM(as, ss, Ms, qs, Ps)
```

#### 329. `bundles/bloxd.io/main.js` (Changed code · before: `L3935` → after: `L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3935) · [Before (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3935)

```diff
-             var sF;
+             var as;
```

#### 330. `bundles/bloxd.io/main.js` (Changed code · before: `L3937` → after: `L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3937) · [Before (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3937)

```diff
-               if ((sF = 0 === (4 & cF)) && 0 < rI.length && -1 < JI.indexOf(FF)) FF = SI(null, FF, cF, IF, KF), rI.push(FF);
+               if ((as = 0 === (4 & Ms)) && 0 < dq.length && -1 < tq.indexOf(ss)) ss = Gq(null, ss, Ms, qs, Ps), dq.push(ss);
```

#### 331. `bundles/bloxd.io/main.js` (Changed code · before: `L3940` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3940) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3940)

```diff
-                 if (null === AF) sF && VI(FF, KF);
+                 if (null === Ys) as && Zq(ss, Ps);
```

#### 332. `bundles/bloxd.io/main.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3942)

```diff
-                   if (sF) {
+                   if (as) {
```

#### 333. `bundles/bloxd.io/main.js` (Changed code · before: `L3944` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3944) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3944)

```diff
-                     if (function(FF, cF, IF, KF, sF) {
+                     if (function(ss, Ms, qs, Ps, as) {
```

#### 334. `bundles/bloxd.io/main.js` (Changed code · before: `L3947` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3947) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3947)

```diff
-                             return GI = tI(GI, FF, cF, IF, KF, sF), !0;
+                             return oq = Uq(oq, ss, Ms, qs, Ps, as), !0;
```

#### 335. `bundles/bloxd.io/main.js` (Changed code · before: `L3949` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3949) · [Before (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3949)

```diff
-                             return kI = tI(kI, FF, cF, IF, KF, sF), !0;
+                             return Bq = Uq(Bq, ss, Ms, qs, Ps, as), !0;
```

#### 336. `bundles/bloxd.io/main.js` (Changed code · before: `L3951` → after: `L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3951) · [Before (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3951)

```diff
-                             return QI = tI(QI, FF, cF, IF, KF, sF), !0;
+                             return Oq = Uq(Oq, ss, Ms, qs, Ps, as), !0;
```

#### 337. `bundles/bloxd.io/main.js` (Changed code · before: `L3953-L3954` → after: `L3953-L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3953-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3953-L3954) · [Before (L3953-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3953-L3954)

```diff
-                             var AF = sF.pointerId;
-                             return YI.set(AF, tI(YI.get(AF) || null, FF, cF, IF, KF, sF)), !0;
+                             var Ys = as.pointerId;
+                             return Jq.set(Ys, Uq(Jq.get(Ys) || null, ss, Ms, qs, Ps, as)), !0;
```

#### 338. `bundles/bloxd.io/main.js` (Changed code · before: `L3956` → after: `L3956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3956) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3956)

```diff
-                             return AF = sF.pointerId, zI.set(AF, tI(zI.get(AF) || null, FF, cF, IF, KF, sF)), !0
+                             return Ys = as.pointerId, iq.set(Ys, Uq(iq.get(Ys) || null, ss, Ms, qs, Ps, as)), !0
```

#### 339. `bundles/bloxd.io/main.js` (Changed code · before: `L3968-L3971` → after: `L3968-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3968-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3968-L3971) · [Before (L3968-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3968-L3971)

```diff
-             var sF = Cc(KF);
-             if (null !== (sF = QA(sF))) {
-               var AF = FI(sF);
-               if (null === AF) sF = null;
+             var as = KM(Ps);
+             if (null !== (as = oY(as))) {
+               var Ys = qq(as);
+               if (null === Ys) as = null;
```

#### 340. `bundles/bloxd.io/main.js` (Changed code · before: `L3975-L3976` → after: `L3975-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3975-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3975-L3976) · [Before (L3975-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3975-L3976)

```diff
-                   if (null !== (sF = cI(AF))) return sF;
-                   sF = null
+                   if (null !== (as = Pq(Ys))) return as;
+                   as = null
```

#### 341. `bundles/bloxd.io/main.js` (Changed code · before: `L3979-L3980` → after: `L3979-L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3979-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3979-L3980) · [Before (L3979-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3979-L3980)

```diff
-                   sF = null
-                 } else AF !== sF && (sF = null)
+                   as = null
+                 } else Ys !== as && (as = null)
```

#### 342. `bundles/bloxd.io/main.js` (Changed code · before: `L3983` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3983) · [Before (L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3983)

```diff
-             return ns(FF, cF, KF, sF, IF), null
+             return ha(ss, Ms, Ps, as, qs), null
```

#### 343. `bundles/bloxd.io/main.js` (Changed code · before: `L3993-L3995` → after: `L3993-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3993-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3993-L3995) · [Before (L3993-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3993-L3995)

```diff
-               sF = "value" in uK ? uK.value : uK.textContent,
-               AF = sF.length;
-             for (FF = 0; FF < KF && IF[FF] === sF[FF]; FF++);
+               as = "value" in vP ? vP.value : vP.textContent,
+               Ys = as.length;
+             for (ss = 0; ss < Ps && qs[ss] === as[ss]; ss++);
```

#### 344. `bundles/bloxd.io/main.js` (Changed code · before: `L3997-L3998` → after: `L3997-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3997-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L3997-L3998) · [Before (L3997-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L3997-L3998)

```diff
-             for (cF = 1; cF <= uF && IF[KF - cF] === sF[AF - cF]; cF++);
-             return bK = sF.slice(FF, 1 < cF ? 1 - cF : void 0)
+             for (Ms = 1; Ms <= bs && qs[Ps - Ms] === as[Ys - Ms]; Ms++);
+             return zP = as.slice(ss, 1 < Ms ? 1 - Ms : void 0)
```

#### 345. `bundles/bloxd.io/main.js` (Changed code · before: `L4003` → after: `L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4003) · [Before (L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4003)

```diff
-             return "charCode" in FF ? 0 === (FF = FF.charCode) && 13 === cF && (FF = 13) : FF = cF, 10 === FF && (FF = 13), 32 <= FF || 13 === FF ? FF : 0
+             return "charCode" in ss ? 0 === (ss = ss.charCode) && 13 === Ms && (ss = 13) : ss = Ms, 10 === ss && (ss = 13), 32 <= ss || 13 === ss ? ss : 0
```

#### 346. `bundles/bloxd.io/main.js` (Changed code · before: `L4015-L4017` → after: `L4015-L4017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4015-L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4015-L4017) · [Before (L4015-L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4015-L4017)

```diff
-             function cF(cF, IF, KF, sF, AF) {
-               for (var uF in this._reactName = cF, this._targetInst = KF, this.type = IF, this.nativeEvent = sF, this.target = AF, this.currentTarget = null, FF) FF.hasOwnProperty(uF) && (cF = FF[uF], this[uF] = cF ? cF(sF) : sF[uF]);
-               return this.isDefaultPrevented = (null != sF.defaultPrevented ? sF.defaultPrevented : !1 === sF.returnValue) ? GK : kK, this.isPropagationStopped = kK, this
+             function Ms(Ms, qs, Ps, as, Ys) {
+               for (var bs in this._reactName = Ms, this._targetInst = Ps, this.type = qs, this.nativeEvent = as, this.target = Ys, this.currentTarget = null, ss) ss.hasOwnProperty(bs) && (Ms = ss[bs], this[bs] = Ms ? Ms(as) : as[bs]);
+               return this.isDefaultPrevented = (null != as.defaultPrevented ? as.defaultPrevented : !1 === as.returnValue) ? oP : BP, this.isPropagationStopped = BP, this
```

#### 347. `bundles/bloxd.io/main.js` (Changed code · before: `L4019` → after: `L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4019) · [Before (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4019)

```diff
-             return sF(cF.prototype, {
+             return as(Ms.prototype, {
```

#### 348. `bundles/bloxd.io/main.js` (Changed code · before: `L4044` → after: `L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4044) · [Before (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4044)

```diff
-             VK = sF({}, JK, {
+             ZP = as({}, tP, {
```

#### 349. `bundles/bloxd.io/main.js` (Changed code · before: `L4049` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4049) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4049)

```diff
-             RK = sF({}, VK, {
+             QP = as({}, ZP, {
```

#### 350. `bundles/bloxd.io/main.js` (Changed code · before: `L4074` → after: `L4074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4074) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4074)

```diff
-             fK = QK(sF({}, RK, {
+             EP = OP(as({}, QP, {
```

#### 351. `bundles/bloxd.io/main.js` (Changed code · before: `L4077` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4077) · [Before (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4077)

```diff
-             MK = QK(sF({}, VK, {
+             cP = OP(as({}, ZP, {
```

#### 352. `bundles/bloxd.io/main.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4080) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4080)

```diff
-             eK = QK(sF({}, JK, {
+             SP = OP(as({}, tP, {
```

#### 353. `bundles/bloxd.io/main.js` (Changed code · before: `L4085` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4085) · [Before (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4085)

```diff
-             DK = sF({}, JK, {
+             pP = as({}, tP, {
```

#### 354. `bundles/bloxd.io/main.js` (Changed code · before: `L4091` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4091) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4091)

```diff
-             CK = QK(sF({}, JK, {
+             KP = OP(as({}, tP, {
```

#### 355. `bundles/bloxd.io/main.js` (Changed code · before: `L4161` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4161) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4161)

```diff
-           var dK = sF({}, VK, {
+           var TP = as({}, ZP, {
```

#### 356. `bundles/bloxd.io/main.js` (Changed code · before: `L4189` → after: `L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4189) · [Before (L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4189)

```diff
-             yK = QK(sF({}, RK, {
+             AP = OP(as({}, QP, {
```

#### 357. `bundles/bloxd.io/main.js` (Changed code · before: `L4201` → after: `L4201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4201) · [Before (L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4201)

```diff
-             lK = QK(sF({}, VK, {
+             fP = OP(as({}, ZP, {
```

#### 358. `bundles/bloxd.io/main.js` (Changed code · before: `L4211` → after: `L4211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4211) · [Before (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4211)

```diff
-             HK = QK(sF({}, JK, {
+             RP = OP(as({}, tP, {
```

#### 359. `bundles/bloxd.io/main.js` (Changed code · before: `L4216` → after: `L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4216) · [Before (L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4216)

```diff
-             OK = sF({}, RK, {
+             yP = as({}, QP, {
```

#### 360. `bundles/bloxd.io/main.js` (Changed code · before: `L4377` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4377) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4377)

```diff
-               FF: {
+               ss: {
```

#### 361. `bundles/bloxd.io/main.js` (Changed code · before: `L4416` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4416) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4416)

```diff
-             as = !1;
+             na = !1;
```

#### 362. `bundles/bloxd.io/main.js` (Changed code · before: `L4419-L4420` → after: `L4419-L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4419-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4419-L4420) · [Before (L4419-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4419-L4420)

```diff
-             var KF = IF.window === IF ? IF.document : 9 === IF.nodeType ? IF : IF.ownerDocument;
-             as || null == Ls || Ls !== Fc(KF) || ("selectionStart" in (KF = Ls) && es(KF) ? KF = {
+             var Ps = qs.window === qs ? qs.document : 9 === qs.nodeType ? qs : qs.ownerDocument;
+             na || null == pa || pa !== qM(Ps) || ("selectionStart" in (Ps = pa) && ca(Ps) ? Ps = {
```

#### 363. `bundles/bloxd.io/main.js` (Changed code · before: `L4442` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4442) · [Before (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4442)

```diff
-               function(FF, cF, IF, KF, sF, AF, iF, bF, oF) {
+               function(ss, Ms, qs, Ps, as, Ys, gs, vs, Fs) {
```

#### 364. `bundles/bloxd.io/main.js` (Changed code · before: `L4455` → after: `L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4455) · [Before (L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4455)

```diff
-                 sF = KF.event;
+                 as = Ps.event;
```

#### 365. `bundles/bloxd.io/main.js` (Changed code · before: `L4457` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4457) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4457)

```diff
-               FF: {
+               ss: {
```

#### 366. `bundles/bloxd.io/main.js` (Changed code · before: `L4464-L4465` → after: `L4464-L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4464-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4464-L4465) · [Before (L4464-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4464-L4465)

```diff
-                     if (iF = iF.listener, bF !== AF && sF.isPropagationStopped()) break FF;
-                     ys(sF, iF, oF), AF = bF
+                     if (gs = gs.listener, vs !== Ys && as.isPropagationStopped()) break ss;
+                     la(as, gs, Fs), Ys = vs
```

#### 367. `bundles/bloxd.io/main.js` (Changed code · before: `L4468-L4469` → after: `L4468-L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4468-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4468-L4469) · [Before (L4468-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4468-L4469)

```diff
-                       if (bF = (iF = KF[uF]).instance, oF = iF.currentTarget, iF = iF.listener, bF !== AF && sF.isPropagationStopped()) break FF;
-                       ys(sF, iF, oF), AF = bF
+                       if (vs = (gs = Ps[bs]).instance, Fs = gs.currentTarget, gs = gs.listener, vs !== Ys && as.isPropagationStopped()) break ss;
+                       la(as, gs, Fs), Ys = vs
```

#### 368. `bundles/bloxd.io/main.js` (Changed code · before: `L4490` → after: `L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4490) · [Before (L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4490)

```diff
-             var sF = 4 < arguments.length && void 0 !== arguments[4] ? arguments[4] : 0,
+             var as = 4 < arguments.length && void 0 !== arguments[4] ? arguments[4] : 0,
```

#### 369. `bundles/bloxd.io/main.js` (Changed code · before: `L4494` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4494) · [Before (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4494)

```diff
-               sF |= 2, AF = KF
+               as |= 2, Ys = Ps
```

#### 370. `bundles/bloxd.io/main.js` (Changed code · before: `L4498` → after: `L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4498) · [Before (L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4498)

```diff
-             uF.has(iF) || (cF && (sF |= 4), ms(AF, FF, sF, cF), uF.add(iF))
+             bs.has(gs) || (Ms && (as |= 4), ea(Ys, ss, as, Ms), bs.add(gs))
```

#### 371. `bundles/bloxd.io/main.js` (Changed code · before: `L4502-L4503` → after: `L4502-L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4502-L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4502-L4503) · [Before (L4502-L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4502-L4503)

```diff
-             var sF = lI.get(cF);
-             switch (void 0 === sF ? 2 : sF) {
+             var as = fq.get(Ms);
+             switch (void 0 === as ? 2 : as) {
```

#### 372. `bundles/bloxd.io/main.js` (Changed code · before: `L4505` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4505) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4505)

```diff
-                 sF = IK;
+                 as = aP;
```

#### 373. `bundles/bloxd.io/main.js` (Changed code · before: `L4508` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4508) · [Before (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4508)

```diff
-                 sF = KK;
+                 as = YP;
```

#### 374. `bundles/bloxd.io/main.js` (Changed code · before: `L4511` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4511) · [Before (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4511)

```diff
-                 sF = sK
+                 as = bP
```

#### 375. `bundles/bloxd.io/main.js` (Changed code · before: `L4513` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4513) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4513)

```diff
-             IF = sF.bind(null, cF, IF, FF), sF = void 0, !nc || "touchstart" !== cF && "touchmove" !== cF && "wheel" !== cF || (sF = !0), KF ? void 0 !== sF ? FF.addEventListener(cF, IF, {
+             qs = as.bind(null, Ms, qs, ss), as = void 0, !NM || "touchstart" !== Ms && "touchmove" !== Ms && "wheel" !== Ms || (as = !0), Ps ? void 0 !== as ? ss.addEventListener(Ms, qs, {
```

#### 376. `bundles/bloxd.io/main.js` (Changed code · before: `L4515-L4517` → after: `L4515-L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4515-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4515-L4517) · [Before (L4515-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4515-L4517)

```diff
-               passive: sF
-             }) : FF.addEventListener(cF, IF, !0) : void 0 !== sF ? FF.addEventListener(cF, IF, {
-               passive: sF
+               passive: as
+             }) : ss.addEventListener(Ms, qs, !0) : void 0 !== as ? ss.addEventListener(Ms, qs, {
+               passive: as
```

#### 377. `bundles/bloxd.io/main.js` (Changed code · before: `L4521` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4521) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4521)

```diff
-           function ns(FF, cF, IF, KF, sF) {
+           function ha(ss, Ms, qs, Ps, as) {
```

#### 378. `bundles/bloxd.io/main.js` (Changed code · before: `L4523` → after: `L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4523) · [Before (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4523)

```diff
-             if (0 === (1 & cF) && 0 === (2 & cF) && null !== KF) FF: for (;;) {
+             if (0 === (1 & Ms) && 0 === (2 & Ms) && null !== Ps) ss: for (;;) {
```

#### 379. `bundles/bloxd.io/main.js` (Changed code · before: `L4528` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4528) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4528)

```diff
-                 if (iF === sF || 8 === iF.nodeType && iF.parentNode === sF) break;
+                 if (gs === as || 8 === gs.nodeType && gs.parentNode === as) break;
```

#### 380. `bundles/bloxd.io/main.js` (Changed code · before: `L4532` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4532) · [Before (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4532)

```diff
-                     if ((3 === bF || 4 === bF) && ((bF = uF.stateNode.containerInfo) === sF || 8 === bF.nodeType && bF.parentNode === sF)) return;
+                     if ((3 === vs || 4 === vs) && ((vs = bs.stateNode.containerInfo) === as || 8 === vs.nodeType && vs.parentNode === as)) return;
```

#### 381. `bundles/bloxd.io/main.js` (Changed code · before: `L4555` → after: `L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4555) · [Before (L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4555)

```diff
-                 sF = Cc(IF),
+                 as = KM(qs),
```

#### 382. `bundles/bloxd.io/main.js` (Changed code · before: `L4557` → after: `L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4557) · [Before (L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4557)

```diff
-               FF: {
+               ss: {
```

#### 383. `bundles/bloxd.io/main.js` (Changed code · before: `L4607-L4609` → after: `L4607-L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4607-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4607-L4609) · [Before (L4607-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4607-L4609)

```diff
-                     case PI:
-                     case TI:
-                     case dI:
+                     case xq:
+                     case Lq:
+                     case Tq:
```

#### 384. `bundles/bloxd.io/main.js` (Changed code · before: `L4612` → after: `L4612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4612) · [Before (L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4612)

```diff
-                     case XI:
+                     case lq:
```

#### 385. `bundles/bloxd.io/main.js` (Changed code · before: `L4645` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4645) · [Before (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4645)

```diff
-                   0 < rF.length && (iF = new bF(iF, oF, null, IF, sF), uF.push({
+                   0 < zs.length && (gs = new vs(gs, Fs, null, qs, as), bs.push({
```

#### 386. `bundles/bloxd.io/main.js` (Changed code · before: `L4652-L4653` → after: `L4652-L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4652-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4652-L4653) · [Before (L4652-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4652-L4653)

```diff
-                 if (bF = "mouseout" === FF || "pointerout" === FF, (!(iF = "mouseover" === FF || "pointerover" === FF) || 0 !== (16 & cF) || !(oF = IF.relatedTarget || IF.fromElement) || !QA(oF) && !oF[GA]) && (bF || iF) && (iF = sF.window === sF ? sF : (iF = sF.ownerDocument) ?  … [truncated]
-                   if (rF = pK, zF = "onMouseLeave", kF = "onMouseEnter", YF = "mouse", "pointerout" !== FF && "pointerover" !== FF || (rF = yK, zF = "onPointerLeave", kF = "onPointerEnter", YF = "pointer"), GF = null == bF ? iF : zA(bF), QF = null == oF ? iF : zA(oF), (iF = new r … [truncated]
+                 if (vs = "mouseout" === ss || "pointerout" === ss, (!(gs = "mouseover" === ss || "pointerover" === ss) || 0 !== (16 & Ms) || !(Fs = qs.relatedTarget || qs.fromElement) || !oY(Fs) && !Fs[XY]) && (vs || gs) && (gs = as.window === as ? as : (gs = as.ownerDocument) ?  … [truncated]
+                   if (zs = WP, Os = "onMouseLeave", ds = "onMouseEnter", Bs = "mouse", "pointerout" !== ss && "pointerover" !== ss || (zs = AP, Os = "onPointerLeave", ds = "onPointerEnter", Bs = "pointer"), Xs = null == vs ? gs : OY(vs), os = null == Fs ? gs : OY(Fs), (gs = new z … [truncated]
```

#### 387. `bundles/bloxd.io/main.js` (Changed code · before: `L4677` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4677) · [Before (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4677)

```diff
-                 switch (BF && (BF = BF(FF, KF)) ? cs(uF, BF, IF, sF) : (JF && JF(FF, iF, KF), "focusout" === FF && (JF = iF._wrapperState) && JF.controlled && "number" === iF.type && uc(iF, "number", iF.value)), JF = KF ? zA(KF) : window, FF) {
+                 switch (is && (is = is(ss, Ps)) ? Pa(bs, is, qs, as) : (Ds && Ds(ss, gs, Ps), "focusout" === ss && (Ds = gs._wrapperState) && Ds.controlled && "number" === gs.type && vM(gs, "number", gs.value)), Ds = Ps ? OY(Ps) : window, ss) {
```

#### 388. `bundles/bloxd.io/main.js` (Changed code · before: `L4685` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4685) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4685)

```diff
-                     as = !0;
+                     na = !0;
```

#### 389. `bundles/bloxd.io/main.js` (Changed code · before: `L4690` → after: `L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4690) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4690)

```diff
-                     as = !1, qs(uF, IF, sF);
+                     na = !1, Ia(bs, qs, as);
```

#### 390. `bundles/bloxd.io/main.js` (Changed code · before: `L4696` → after: `L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4696) · [Before (L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4696)

```diff
-                     qs(uF, IF, sF)
+                     Ia(bs, qs, as)
```

#### 391. `bundles/bloxd.io/main.js` (Changed code · before: `L4699` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4699) · [Before (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4699)

```diff
-                 if (mK) FF: {
+                 if (hP) ss: {
```

#### 392. `bundles/bloxd.io/main.js` (Changed code · before: `L4714` → after: `L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4714) · [Before (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4714)

```diff
-                 VF && (jK && "ko" !== IF.locale && (WK || "onCompositionStart" !== VF ? "onCompositionEnd" === VF && WK && (SF = oK()) : (iK = "value" in (uK = sF) ? uK.value : uK.textContent, WK = !0)), 0 < (JF = Ns(KF, VF)).length && (VF = new CK(VF, FF, null, IF, sF), uF.push( … [truncated]
+                 Gs && (VP && "ko" !== qs.locale && (sa || "onCompositionStart" !== Gs ? "onCompositionEnd" === Gs && sa && (ts = XP()) : (FP = "value" in (vP = as) ? vP.value : vP.textContent, sa = !0)), 0 < (Ds = ua(Ps, Gs)).length && (Gs = new KP(Gs, ss, null, qs, as), bs.push( … [truncated]
```

#### 393. `bundles/bloxd.io/main.js` (Changed code · before: `L4717` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4717) · [Before (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4717)

```diff
-                 }), SF ? VF.data = SF : null !== (SF = gK(IF)) && (VF.data = SF))), (SF = ZK ? function(FF, cF) {
+                 }), ts ? Gs.data = ts : null !== (ts = mP(qs)) && (Gs.data = ts))), (ts = uP ? function(ss, Ms) {
```

#### 394. `bundles/bloxd.io/main.js` (Changed code · before: `L4743-L4744` → after: `L4743-L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4743-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4743-L4744) · [Before (L4743-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4743-L4744)

```diff
-                 }(FF, IF)) && (0 < (KF = Ns(KF, "onBeforeInput")).length && (sF = new CK("onBeforeInput", "beforeinput", null, IF, sF), uF.push({
-                   event: sF,
+                 }(ss, qs)) && (0 < (Ps = ua(Ps, "onBeforeInput")).length && (as = new KP("onBeforeInput", "beforeinput", null, qs, as), bs.push({
+                   event: as,
```

#### 395. `bundles/bloxd.io/main.js` (Changed code · before: `L4746` → after: `L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4746) · [Before (L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4746)

```diff
-                 }), sF.data = SF))
+                 }), as.data = ts))
```

#### 396. `bundles/bloxd.io/main.js` (Changed code · before: `L4762-L4764` → after: `L4762-L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4762-L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4762-L4764) · [Before (L4762-L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4762-L4764)

```diff
-               var sF = FF,
-                 AF = sF.stateNode;
-               5 === sF.tag && null !== AF && (sF = AF, null != (AF = mc(FF, IF)) && KF.unshift(Zs(FF, AF, sF)), null != (AF = mc(FF, cF)) && KF.push(Zs(FF, AF, sF))), FF = FF.return
+               var as = ss,
+                 Ys = as.stateNode;
+               5 === as.tag && null !== Ys && (as = Ys, null != (Ys = hM(ss, qs)) && Ps.unshift(Na(ss, Ys, as)), null != (Ys = hM(ss, Ms)) && Ps.push(Na(ss, Ys, as))), ss = ss.return
```

#### 397. `bundles/bloxd.io/main.js` (Changed code · before: `L4777` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4777) · [Before (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4777)

```diff
-           function Es(FF, cF, IF, KF, sF) {
+           function wa(ss, Ms, qs, Ps, as) {
```

#### 398. `bundles/bloxd.io/main.js` (Changed code · before: `L4783` → after: `L4783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4783) · [Before (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4783)

```diff
-               5 === iF.tag && null !== oF && (iF = oF, sF ? null != (bF = mc(IF, AF)) && uF.unshift(Zs(IF, bF, iF)) : sF || null != (bF = mc(IF, AF)) && uF.push(Zs(IF, bF, iF))), IF = IF.return
+               5 === gs.tag && null !== Fs && (gs = Fs, as ? null != (vs = hM(qs, Ys)) && bs.unshift(Na(qs, vs, gs)) : as || null != (vs = hM(qs, Ys)) && bs.push(Na(qs, vs, gs))), qs = qs.return
```

#### 399. `bundles/bloxd.io/main.js` (Changed code · before: `L4905-L4906` → after: `L4905-L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4905-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4905-L4906) · [Before (L4905-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4905-L4906)

```diff
-             var sF, AF = {};
-             for (sF in IF) AF[sF] = cF[sF];
+             var as, Ys = {};
+             for (as in qs) Ys[as] = Ms[as];
```

#### 400. `bundles/bloxd.io/main.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4928) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4928)

```diff
-             return sF({}, IF, KF)
+             return as({}, qs, Ps)
```

#### 401. `bundles/bloxd.io/main.js` (Changed code · before: `L4955` → after: `L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4955) · [Before (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4955)

```diff
-             gA = void 0 !== UA ? UA : function() {},
+             rY = void 0 !== RY ? RY : function() {},
```

#### 402. `bundles/bloxd.io/main.js` (Changed code · before: `L4960` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4960) · [Before (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4960)

```diff
-             Iu = 1e4 > cu ? hA : function() {
+             qb = 1e4 > Mb ? yY : function() {
```

#### 403. `bundles/bloxd.io/main.js` (Changed code · before: `L4966` → after: `L4966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4966) · [Before (L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4966)

```diff
-               case nA:
+               case eY:
```

#### 404. `bundles/bloxd.io/main.js` (Changed code · before: `L4968` → after: `L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4968) · [Before (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4968)

```diff
-               case ZA:
+               case hY:
```

#### 405. `bundles/bloxd.io/main.js` (Changed code · before: `L4970` → after: `L4970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4970) · [Before (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4970)

```diff
-               case jA:
+               case NY:
```

#### 406. `bundles/bloxd.io/main.js` (Changed code · before: `L4972` → after: `L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4972) · [Before (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4972)

```diff
-               case NA:
+               case uY:
```

#### 407. `bundles/bloxd.io/main.js` (Changed code · before: `L4974` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L4974) · [Before (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L4974)

```diff
-               case wA:
+               case VY:
```

#### 408. `bundles/bloxd.io/main.js` (Changed code · before: `L5039` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5039) · [Before (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5039)

```diff
-               for (var IF in cF = sF({}, cF), FF = FF.defaultProps) void 0 === cF[IF] && (cF[IF] = FF[IF]);
+               for (var qs in Ms = as({}, Ms), ss = ss.defaultProps) void 0 === Ms[qs] && (Ms[qs] = ss[qs]);
```

#### 409. `bundles/bloxd.io/main.js` (Changed code · before: `L5127` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5127) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5127)

```diff
-               null === IF ? cF.next = cF : (cF.next = IF.next, IF.next = cF), FF.pending = cF
+               null === qs ? Ms.next = Ms : (Ms.next = qs.next, qs.next = Ms), ss.pending = Ms
```

#### 410. `bundles/bloxd.io/main.js` (Changed code · before: `L5135` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5135) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5135)

```diff
-               var sF = null,
+               var as = null,
```

#### 411. `bundles/bloxd.io/main.js` (Changed code · before: `L5147` → after: `L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5147) · [Before (L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5147)

```diff
-                   null === AF ? sF = AF = uF : AF = AF.next = uF, IF = IF.next
+                   null === Ys ? as = Ys = bs : Ys = Ys.next = bs, qs = qs.next
```

#### 412. `bundles/bloxd.io/main.js` (Changed code · before: `L5149-L5150` → after: `L5149-L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5149-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5149-L5150) · [Before (L5149-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5149-L5150)

```diff
-                 null === AF ? sF = AF = cF : AF = AF.next = cF
-               } else sF = AF = cF;
+                 null === Ys ? as = Ys = Ms : Ys = Ys.next = Ms
+               } else as = Ys = Ms;
```

#### 413. `bundles/bloxd.io/main.js` (Changed code · before: `L5153` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5153) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5153)

```diff
-                 firstBaseUpdate: sF,
+                 firstBaseUpdate: as,
```

#### 414. `bundles/bloxd.io/main.js` (Changed code · before: `L5159` → after: `L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5159) · [Before (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5159)

```diff
-             null === (FF = IF.lastBaseUpdate) ? IF.firstBaseUpdate = cF : FF.next = cF, IF.lastBaseUpdate = cF
+             null === (ss = qs.lastBaseUpdate) ? qs.firstBaseUpdate = Ms : ss.next = Ms, qs.lastBaseUpdate = Ms
```

#### 415. `bundles/bloxd.io/main.js` (Changed code · before: `L5172` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5172) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5172)

```diff
-               oF.next = null, null === iF ? uF = rF : iF.next = rF, iF = oF;
+               Fs.next = null, null === gs ? bs = zs : gs.next = zs, gs = Fs;
```

#### 416. `bundles/bloxd.io/main.js` (Changed code · before: `L5176` → after: `L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5176) · [Before (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5176)

```diff
-                 kF !== iF && (null === kF ? GF.firstBaseUpdate = rF : kF.next = rF, GF.lastBaseUpdate = oF)
+                 ds !== gs && (null === ds ? Xs.firstBaseUpdate = zs : ds.next = zs, Xs.lastBaseUpdate = Fs)
```

#### 417. `bundles/bloxd.io/main.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5192)

```diff
-                   FF: {
+                   ss: {
```

#### 418. `bundles/bloxd.io/main.js` (Changed code · before: `L5207` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5207) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5207)

```diff
-                         kF = sF({}, kF, bF);
+                         ds = as({}, ds, vs);
```

#### 419. `bundles/bloxd.io/main.js` (Changed code · before: `L5235-L5238` → after: `L5235-L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5235-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5235-L5238) · [Before (L5235-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5235-L5238)

```diff
-                   sF = KF.callback;
-                 if (null !== sF) {
-                   if (KF.callback = null, KF = IF, "function" !== typeof sF) throw Error(uF(191, sF));
-                   sF.call(KF)
+                   as = Ps.callback;
+                 if (null !== as) {
+                   if (Ps.callback = null, Ps = qs, "function" !== typeof as) throw Error(bs(191, as));
+                   as.call(Ps)
```

#### 420. `bundles/bloxd.io/main.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5245)

```diff
-             IF = null === (IF = IF(KF, cF = FF.memoizedState)) || void 0 === IF ? cF : sF({}, cF, IF), FF.memoizedState = IF, 0 === FF.lanes && (FF.updateQueue.baseState = IF)
+             qs = null === (qs = qs(Ps, Ms = ss.memoizedState)) || void 0 === qs ? Ms : as({}, Ms, qs), ss.memoizedState = qs, 0 === ss.lanes && (ss.updateQueue.baseState = qs)
```

#### 421. `bundles/bloxd.io/main.js` (Changed code · before: `L5254-L5256` → after: `L5254-L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5254-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5254-L5256) · [Before (L5254-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5254-L5256)

```diff
-                 sF = Xo(FF),
-                 AF = fu(KF, sF);
-               AF.payload = cF, void 0 !== IF && null !== IF && (AF.callback = IF), Mu(FF, AF), yo(FF, sF, KF)
+                 as = IF(ss),
+                 Ys = Qb(Ps, as);
+               Ys.payload = Ms, void 0 !== qs && null !== qs && (Ys.callback = qs), Wb(ss, Ys), kF(ss, as, Ps)
```

#### 422. `bundles/bloxd.io/main.js` (Changed code · before: `L5261-L5263` → after: `L5261-L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5261-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5261-L5263) · [Before (L5261-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5261-L5263)

```diff
-                 sF = Xo(FF),
-                 AF = fu(KF, sF);
-               AF.tag = 1, AF.payload = cF, void 0 !== IF && null !== IF && (AF.callback = IF), Mu(FF, AF), yo(FF, sF, KF)
+                 as = IF(ss),
+                 Ys = Qb(Ps, as);
+               Ys.tag = 1, Ys.payload = Ms, void 0 !== qs && null !== qs && (Ys.callback = qs), Wb(ss, Ys), kF(ss, as, Ps)
```

#### 423. `bundles/bloxd.io/main.js` (Changed code · before: `L5269-L5270` → after: `L5269-L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5269-L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5269-L5270) · [Before (L5269-L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5269-L5270)

```diff
-                 sF = fu(IF, KF);
-               sF.tag = 2, void 0 !== cF && null !== cF && (sF.callback = cF), Mu(FF, sF), yo(FF, KF, IF)
+                 as = Qb(qs, Ps);
+               as.tag = 2, void 0 !== Ms && null !== Ms && (as.callback = Ms), Wb(ss, as), kF(ss, Ps, qs)
```

#### 424. `bundles/bloxd.io/main.js` (Changed code · before: `L5274-L5275` → after: `L5274-L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5274-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5274-L5275) · [Before (L5274-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5274-L5275)

```diff
-           function qu(FF, cF, IF, KF, sF, AF, uF) {
-             return "function" === typeof(FF = FF.stateNode).shouldComponentUpdate ? FF.shouldComponentUpdate(KF, AF, uF) : !cF.prototype || !cF.prototype.isPureReactComponent || (!ts(IF, KF) || !ts(sF, AF))
+           function nb(ss, Ms, qs, Ps, as, Ys, bs) {
+             return "function" === typeof(ss = ss.stateNode).shouldComponentUpdate ? ss.shouldComponentUpdate(Ps, Ys, bs) : !Ms.prototype || !Ms.prototype.isPureReactComponent || (!Za(qs, Ps) || !Za(as, Ys))
```

#### 425. `bundles/bloxd.io/main.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5280)

```diff
-               sF = fA,
+               as = QY,
```

#### 426. `bundles/bloxd.io/main.js` (Changed code · before: `L5282` → after: `L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5282) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5282)

```diff
-             return "object" === typeof AF && null !== AF ? AF = Vu(AF) : (sF = CA(cF) ? DA : MA.current, AF = (KF = null !== (KF = cF.contextTypes) && void 0 !== KF) ? LA(FF, sF) : fA), cF = new cF(IF, AF), FF.memoizedState = null !== cF.state && void 0 !== cF.state ? cF.state :  … [truncated]
+             return "object" === typeof Ys && null !== Ys ? Ys = tb(Ys) : (as = pY(Ms) ? cY : WY.current, Ys = (Ps = null !== (Ps = Ms.contextTypes) && void 0 !== Ps) ? SY(ss, as) : QY), Ms = new Ms(qs, Ys), ss.memoizedState = null !== Ms.state && void 0 !== Ms.state ? Ms.state :  … [truncated]
```

#### 427. `bundles/bloxd.io/main.js` (Changed code · before: `L5290-L5291` → after: `L5290-L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5290-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5290-L5291) · [Before (L5290-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5290-L5291)

```diff
-             var sF = FF.stateNode;
-             sF.props = IF, sF.state = FF.memoizedState, sF.refs = Cu, Ru(FF);
+             var as = ss.stateNode;
+             as.props = qs, as.state = ss.memoizedState, as.refs = pb, Zb(ss);
```

#### 428. `bundles/bloxd.io/main.js` (Changed code · before: `L5293` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5293) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5293)

```diff
-             "object" === typeof AF && null !== AF ? sF.context = Vu(AF) : (AF = CA(cF) ? DA : MA.current, sF.context = LA(FF, AF)), Du(FF, IF, sF, KF), sF.state = FF.memoizedState, "function" === typeof(AF = cF.getDerivedStateFromProps) && (xu(FF, cF, AF, IF), sF.state = FF.memoi … [truncated]
+             "object" === typeof Ys && null !== Ys ? as.context = tb(Ys) : (Ys = pY(Ms) ? cY : WY.current, as.context = SY(ss, Ys)), cb(ss, qs, as, Ps), as.state = ss.memoizedState, "function" === typeof(Ys = Ms.getDerivedStateFromProps) && (Hb(ss, Ms, Ys, qs), as.state = ss.memoi … [truncated]
```

#### 429. `bundles/bloxd.io/main.js` (Changed code · before: `L5305-L5306` → after: `L5305-L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5305-L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5305-L5306) · [Before (L5305-L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5305-L5306)

```diff
-                 var sF = "" + FF;
-                 return null !== cF && null !== cF.ref && "function" === typeof cF.ref && cF.ref._stringRef === sF ? cF.ref : (cF = function(FF) {
+                 var as = "" + ss;
+                 return null !== Ms && null !== Ms.ref && "function" === typeof Ms.ref && Ms.ref._stringRef === as ? Ms.ref : (Ms = function(ss) {
```

#### 430. `bundles/bloxd.io/main.js` (Changed code · before: `L5308-L5309` → after: `L5308-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5308-L5309) · [Before (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5308-L5309)

```diff
-                   cF === Cu && (cF = KF.refs = {}), null === FF ? delete cF[sF] : cF[sF] = FF
-                 }, cF._stringRef = sF, cF)
+                   Ms === pb && (Ms = Ps.refs = {}), null === ss ? delete Ms[as] : Ms[as] = ss
+                 }, Ms._stringRef = as, Ms)
```

#### 431. `bundles/bloxd.io/main.js` (Changed code · before: `L5340` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5340) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5340)

```diff
-             function sF(FF, cF) {
+             function as(ss, Ms) {
```

#### 432. `bundles/bloxd.io/main.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5345)

```diff
-               return cF.index = KF, FF ? null !== (KF = cF.alternate) ? (KF = KF.index) < IF ? (cF.flags = 2, IF) : KF : (cF.flags = 2, IF) : IF
+               return Ms.index = Ps, ss ? null !== (Ps = Ms.alternate) ? (Ps = Ps.index) < qs ? (Ms.flags = 2, qs) : Ps : (Ms.flags = 2, qs) : qs
```

#### 433. `bundles/bloxd.io/main.js` (Changed code · before: `L5353` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5353) · [Before (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5353)

```diff
-               return null === cF || 6 !== cF.tag ? ((cF = Rr(IF, FF.mode, KF)).return = FF, cF) : ((cF = sF(cF, IF)).return = FF, cF)
+               return null === Ms || 6 !== Ms.tag ? ((Ms = iz(qs, ss.mode, Ps)).return = ss, Ms) : ((Ms = as(Ms, qs)).return = ss, Ms)
```

#### 434. `bundles/bloxd.io/main.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5357) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5357)

```diff
-               return null !== cF && cF.elementType === IF.type ? ((KF = sF(cF, IF.props)).ref = yu(FF, cF, IF), KF.return = FF, KF) : ((KF = Sr(IF.type, IF.key, IF.props, null, FF.mode, KF)).ref = yu(FF, cF, IF), KF.return = FF, KF)
+               return null !== Ms && Ms.elementType === qs.type ? ((Ps = as(Ms, qs.props)).ref = Tb(ss, Ms, qs), Ps.return = ss, Ps) : ((Ps = Bz(qs.type, qs.key, qs.props, null, ss.mode, Ps)).ref = Tb(ss, Ms, qs), Ps.return = ss, Ps)
```

#### 435. `bundles/bloxd.io/main.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5361)

```diff
-               return null === cF || 4 !== cF.tag || cF.stateNode.containerInfo !== IF.containerInfo || cF.stateNode.implementation !== IF.implementation ? ((cF = pr(IF, FF.mode, KF)).return = FF, cF) : ((cF = sF(cF, IF.children || [])).return = FF, cF)
+               return null === Ms || 4 !== Ms.tag || Ms.stateNode.containerInfo !== qs.containerInfo || Ms.stateNode.implementation !== qs.implementation ? ((Ms = Dz(qs, ss.mode, Ps)).return = ss, Ms) : ((Ms = as(Ms, qs.children || [])).return = ss, Ms)
```

#### 436. `bundles/bloxd.io/main.js` (Changed code · before: `L5365` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5365) · [Before (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5365)

```diff
-               return null === cF || 7 !== cF.tag ? ((cF = Vr(IF, FF.mode, KF, AF)).return = FF, cF) : ((cF = sF(cF, IF)).return = FF, cF)
+               return null === Ms || 7 !== Ms.tag ? ((Ms = Oz(qs, ss.mode, Ps, Ys)).return = ss, Ms) : ((Ms = as(Ms, qs)).return = ss, Ms)
```

#### 437. `bundles/bloxd.io/main.js` (Changed code · before: `L5372` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5372) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5372)

```diff
-                   case pF:
+                   case Qs:
```

#### 438. `bundles/bloxd.io/main.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5374)

```diff
-                   case fF:
+                   case Ws:
```

#### 439. `bundles/bloxd.io/main.js` (Changed code · before: `L5384-L5385` → after: `L5384-L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5384-L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5384-L5385) · [Before (L5384-L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5384-L5385)

```diff
-               var sF = null !== cF ? cF.key : null;
-               if ("string" === typeof IF || "number" === typeof IF) return null !== sF ? null : bF(FF, cF, "" + IF, KF);
+               var as = null !== Ms ? Ms.key : null;
+               if ("string" === typeof qs || "number" === typeof qs) return null !== as ? null : vs(ss, Ms, "" + qs, Ps);
```

#### 440. `bundles/bloxd.io/main.js` (Changed code · before: `L5388-L5391` → after: `L5388-L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5388-L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5388-L5391) · [Before (L5388-L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5388-L5391)

```diff
-                   case pF:
-                     return IF.key === sF ? IF.type === MF ? GF(FF, cF, IF.props.children, KF, sF) : oF(FF, cF, IF, KF) : null;
-                   case fF:
-                     return IF.key === sF ? rF(FF, cF, IF, KF) : null
+                   case Qs:
+                     return qs.key === as ? qs.type === Es ? Xs(ss, Ms, qs.props.children, Ps, as) : Fs(ss, Ms, qs, Ps) : null;
+                   case Ws:
+                     return qs.key === as ? zs(ss, Ms, qs, Ps) : null
```

#### 441. `bundles/bloxd.io/main.js` (Changed code · before: `L5393` → after: `L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5393) · [Before (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5393)

```diff
-                 if (Xu(IF) || mF(IF)) return null !== sF ? null : GF(FF, cF, IF, KF, null);
+                 if (Lb(qs) || es(qs)) return null !== as ? null : Xs(ss, Ms, qs, Ps, null);
```

#### 442. `bundles/bloxd.io/main.js` (Changed code · before: `L5399-L5400` → after: `L5399-L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5399-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5399-L5400) · [Before (L5399-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5399-L5400)

```diff
-             function YF(FF, cF, IF, KF, sF) {
-               if ("string" === typeof KF || "number" === typeof KF) return bF(cF, FF = FF.get(IF) || null, "" + KF, sF);
+             function Bs(ss, Ms, qs, Ps, as) {
+               if ("string" === typeof Ps || "number" === typeof Ps) return vs(Ms, ss = ss.get(qs) || null, "" + Ps, as);
```

#### 443. `bundles/bloxd.io/main.js` (Changed code · before: `L5403-L5406` → after: `L5403-L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5403-L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5403-L5406) · [Before (L5403-L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5403-L5406)

```diff
-                   case pF:
-                     return FF = FF.get(null === KF.key ? IF : KF.key) || null, KF.type === MF ? GF(cF, FF, KF.props.children, sF, KF.key) : oF(cF, FF, KF, sF);
-                   case fF:
-                     return rF(cF, FF = FF.get(null === KF.key ? IF : KF.key) || null, KF, sF)
+                   case Qs:
+                     return ss = ss.get(null === Ps.key ? qs : Ps.key) || null, Ps.type === Es ? Xs(Ms, ss, Ps.props.children, as, Ps.key) : Fs(Ms, ss, Ps, as);
+                   case Ws:
+                     return zs(Ms, ss = ss.get(null === Ps.key ? qs : Ps.key) || null, Ps, as)
```

#### 444. `bundles/bloxd.io/main.js` (Changed code · before: `L5408` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5408) · [Before (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5408)

```diff
-                 if (Xu(KF) || mF(KF)) return GF(cF, FF = FF.get(IF) || null, KF, sF, null);
+                 if (Lb(Ps) || es(Ps)) return Xs(Ms, ss = ss.get(qs) || null, Ps, as, null);
```

#### 445. `bundles/bloxd.io/main.js` (Changed code · before: `L5414` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5414) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5414)

```diff
-             function zF(sF, uF, iF, bF) {
+             function Os(as, bs, gs, vs) {
```

#### 446. `bundles/bloxd.io/main.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5417)

```diff
-                 var JF = QF(sF, GF, iF[zF], bF);
+                 var Ds = os(as, Xs, gs[Os], vs);
```

#### 447. `bundles/bloxd.io/main.js` (Changed code · before: `L5422` → after: `L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5422) · [Before (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5422)

```diff
-                 FF && GF && null === JF.alternate && cF(sF, GF), uF = AF(JF, uF, zF), null === rF ? oF = JF : rF.sibling = JF, rF = JF, GF = BF
+                 ss && Xs && null === Ds.alternate && Ms(as, Xs), bs = Ys(Ds, bs, Os), null === zs ? Fs = Ds : zs.sibling = Ds, zs = Ds, Xs = is
```

#### 448. `bundles/bloxd.io/main.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5424)

```diff
-               if (zF === iF.length) return IF(sF, GF), oF;
+               if (Os === gs.length) return qs(as, Xs), Fs;
```

#### 449. `bundles/bloxd.io/main.js` (Changed code · before: `L5426` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5426) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5426)

```diff
-                 for (; zF < iF.length; zF++) null !== (GF = kF(sF, iF[zF], bF)) && (uF = AF(GF, uF, zF), null === rF ? oF = GF : rF.sibling = GF, rF = GF);
+                 for (; Os < gs.length; Os++) null !== (Xs = ds(as, gs[Os], vs)) && (bs = Ys(Xs, bs, Os), null === zs ? Fs = Xs : zs.sibling = Xs, zs = Xs);
```

#### 450. `bundles/bloxd.io/main.js` (Changed code · before: `L5429` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5429) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5429)

```diff
-               for (GF = KF(sF, GF); zF < iF.length; zF++) null !== (BF = YF(GF, sF, zF, iF[zF], bF)) && (FF && null !== BF.alternate && GF.delete(null === BF.key ? zF : BF.key), uF = AF(BF, uF, zF), null === rF ? oF = BF : rF.sibling = BF, rF = BF);
+               for (Xs = Ps(as, Xs); Os < gs.length; Os++) null !== (is = Bs(Xs, as, Os, gs[Os], vs)) && (ss && null !== is.alternate && Xs.delete(null === is.key ? Os : is.key), bs = Ys(is, bs, Os), null === zs ? Fs = is : zs.sibling = is, zs = is);
```

#### 451. `bundles/bloxd.io/main.js` (Changed code · before: `L5431` → after: `L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5431) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5431)

```diff
-                 return cF(sF, FF)
+                 return Ms(as, ss)
```

#### 452. `bundles/bloxd.io/main.js` (Changed code · before: `L5435` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5435) · [Before (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5435)

```diff
-             function BF(sF, iF, bF, oF) {
+             function is(as, gs, vs, Fs) {
```

#### 453. `bundles/bloxd.io/main.js` (Changed code · before: `L5441` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5441) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5441)

```diff
-                 var VF = QF(sF, zF, SF.value, oF);
+                 var Gs = os(as, Os, ts.value, Fs);
```

#### 454. `bundles/bloxd.io/main.js` (Changed code · before: `L5446` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5446) · [Before (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5446)

```diff
-                 FF && zF && null === VF.alternate && cF(sF, zF), iF = AF(VF, iF, BF), null === GF ? rF = VF : GF.sibling = VF, GF = VF, zF = JF
+                 ss && Os && null === Gs.alternate && Ms(as, Os), gs = Ys(Gs, gs, is), null === Xs ? zs = Gs : Xs.sibling = Gs, Xs = Gs, Os = Ds
```

#### 455. `bundles/bloxd.io/main.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5448)

```diff
-               if (SF.done) return IF(sF, zF), rF;
+               if (ts.done) return qs(as, Os), zs;
```

#### 456. `bundles/bloxd.io/main.js` (Changed code · before: `L5450` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5450) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5450)

```diff
-                 for (; !SF.done; BF++, SF = bF.next()) null !== (SF = kF(sF, SF.value, oF)) && (iF = AF(SF, iF, BF), null === GF ? rF = SF : GF.sibling = SF, GF = SF);
+                 for (; !ts.done; is++, ts = vs.next()) null !== (ts = ds(as, ts.value, Fs)) && (gs = Ys(ts, gs, is), null === Xs ? zs = ts : Xs.sibling = ts, Xs = ts);
```

#### 457. `bundles/bloxd.io/main.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5453)

```diff
-               for (zF = KF(sF, zF); !SF.done; BF++, SF = bF.next()) null !== (SF = YF(zF, sF, BF, SF.value, oF)) && (FF && null !== SF.alternate && zF.delete(null === SF.key ? BF : SF.key), iF = AF(SF, iF, BF), null === GF ? rF = SF : GF.sibling = SF, GF = SF);
+               for (Os = Ps(as, Os); !ts.done; is++, ts = vs.next()) null !== (ts = Bs(Os, as, is, ts.value, Fs)) && (ss && null !== ts.alternate && Os.delete(null === ts.key ? is : ts.key), gs = Ys(ts, gs, is), null === Xs ? zs = ts : Xs.sibling = ts, Xs = ts);
```

#### 458. `bundles/bloxd.io/main.js` (Changed code · before: `L5455` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5455) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5455)

```diff
-                 return cF(sF, FF)
+                 return Ms(as, ss)
```

#### 459. `bundles/bloxd.io/main.js` (Changed code · before: `L5463-L5464` → after: `L5463-L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5463-L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5463-L5464) · [Before (L5463-L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5463-L5464)

```diff
-                 case pF:
-                   FF: {
+                 case Qs:
+                   ss: {
```

#### 460. `bundles/bloxd.io/main.js` (Changed code · before: `L5469` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5469) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5469)

```diff
-                             IF(FF, oF.sibling), (KF = sF(oF, AF.props.children)).return = FF, FF = KF;
+                             qs(ss, Fs.sibling), (Ps = as(Fs, Ys.props.children)).return = ss, ss = Ps;
```

#### 461. `bundles/bloxd.io/main.js` (Changed code · before: `L5473` → after: `L5473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5473) · [Before (L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5473)

```diff
-                           IF(FF, oF.sibling), (KF = sF(oF, AF.props)).ref = yu(FF, oF, AF), KF.return = FF, FF = KF;
+                           qs(ss, Fs.sibling), (Ps = as(Fs, Ys.props)).ref = Tb(ss, Fs, Ys), Ps.return = ss, ss = Ps;
```

#### 462. `bundles/bloxd.io/main.js` (Changed code · before: `L5484-L5485` → after: `L5484-L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5484-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5484-L5485) · [Before (L5484-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5484-L5485)

```diff
-                 case fF:
-                   FF: {
+                 case Ws:
+                   ss: {
```

#### 463. `bundles/bloxd.io/main.js` (Changed code · before: `L5489` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5489) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5489)

```diff
-                           IF(FF, KF.sibling), (KF = sF(KF, AF.children || [])).return = FF, FF = KF;
+                           qs(ss, Ps.sibling), (Ps = as(Ps, Ys.children || [])).return = ss, ss = Ps;
```

#### 464. `bundles/bloxd.io/main.js` (Changed code · before: `L5501` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5501) · [Before (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5501)

```diff
-               if ("string" === typeof AF || "number" === typeof AF) return AF = "" + AF, null !== KF && 6 === KF.tag ? (IF(FF, KF.sibling), (KF = sF(KF, AF)).return = FF, FF = KF) : (IF(FF, KF), (KF = Rr(AF, FF.mode, bF)).return = FF, FF = KF), iF(FF);
+               if ("string" === typeof Ys || "number" === typeof Ys) return Ys = "" + Ys, null !== Ps && 6 === Ps.tag ? (qs(ss, Ps.sibling), (Ps = as(Ps, Ys)).return = ss, ss = Ps) : (qs(ss, Ps), (Ps = iz(Ys, ss.mode, vs)).return = ss, ss = Ps), gs(ss);
```

#### 465. `bundles/bloxd.io/main.js` (Changed code · before: `L5623` → after: `L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5623) · [Before (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5623)

```diff
-               FF: {
+               ss: {
```

#### 466. `bundles/bloxd.io/main.js` (Changed code · before: `L5672-L5673` → after: `L5672-L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5672-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5672-L5673) · [Before (L5672-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5672-L5673)

```diff
-           function Ri(FF, cF, IF, KF, sF, AF) {
-             if (Qi = AF, Yi = cF, cF.memoizedState = null, cF.updateQueue = null, cF.lanes = 0, Gi.current = null === FF || null === FF.memoizedState ? gi : Wi, FF = IF(KF, sF), Si) {
+           function Zg(ss, Ms, qs, Ps, as, Ys) {
+             if (og = Ys, Bg = Ms, Ms.memoizedState = null, Ms.updateQueue = null, Ms.lanes = 0, Xg.current = null === ss || null === ss.memoizedState ? Vg : wg, ss = qs(Ps, as), Dg) {
```

#### 467. `bundles/bloxd.io/main.js` (Changed code · before: `L5677` → after: `L5677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5677) · [Before (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5677)

```diff
-                 AF += 1, Bi = zi = null, cF.updateQueue = null, Gi.current = vi, FF = IF(KF, sF)
+                 Ys += 1, Jg = Og = null, Ms.updateQueue = null, Xg.current = rg, ss = qs(Ps, as)
```

#### 468. `bundles/bloxd.io/main.js` (Changed code · before: `L5692` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5692) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5692)

```diff
-             return null === Bi ? Yi.memoizedState = Bi = FF : Bi = Bi.next = FF, Bi
+             return null === Jg ? Bg.memoizedState = Jg = ss : Jg = Jg.next = ss, Jg
```

#### 469. `bundles/bloxd.io/main.js` (Changed code · before: `L5710` → after: `L5710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5710) · [Before (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5710)

```diff
-               }, null === Bi ? Yi.memoizedState = Bi = FF : Bi = Bi.next = FF
+               }, null === Jg ? Bg.memoizedState = Jg = ss : Jg = Jg.next = ss
```

#### 470. `bundles/bloxd.io/main.js` (Changed code · before: `L5725` → after: `L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5725) · [Before (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5725)

```diff
-               sF = KF.baseQueue,
+               as = Ps.baseQueue,
```

#### 471. `bundles/bloxd.io/main.js` (Changed code · before: `L5728-L5730` → after: `L5728-L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5728-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5728-L5730) · [Before (L5728-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5728-L5730)

```diff
-               if (null !== sF) {
-                 var iF = sF.next;
-                 sF.next = AF.next, AF.next = iF
+               if (null !== as) {
+                 var gs = as.next;
+                 as.next = Ys.next, Ys.next = gs
```

#### 472. `bundles/bloxd.io/main.js` (Changed code · before: `L5732` → after: `L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5732) · [Before (L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5732)

```diff
-               KF.baseQueue = sF = AF, IF.pending = null
+               Ps.baseQueue = as = Ys, qs.pending = null
```

#### 473. `bundles/bloxd.io/main.js` (Changed code · before: `L5734-L5735` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5734-L5735) · [Before (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5734-L5735)

```diff
-             if (null !== sF) {
-               sF = sF.next, KF = KF.baseState;
+             if (null !== as) {
+               as = as.next, Ps = Ps.baseState;
```

#### 474. `bundles/bloxd.io/main.js` (Changed code · before: `L5737` → after: `L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5737) · [Before (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5737)

```diff
-                 oF = sF;
+                 Fs = as;
```

#### 475. `bundles/bloxd.io/main.js` (Changed code · before: `L5758-L5759` → after: `L5758-L5759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5758-L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5758-L5759) · [Before (L5758-L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5758-L5759)

```diff
-               } while (null !== oF && oF !== sF);
-               null === bF ? AF = KF : bF.next = iF, Ss(KF, cF.memoizedState) || (cb = !0), cF.memoizedState = KF, cF.baseState = AF, cF.baseQueue = bF, IF.lastRenderedState = KF
+               } while (null !== Fs && Fs !== as);
+               null === vs ? Ys = Ps : vs.next = gs, ta(Ps, Ms.memoizedState) || (mg = !0), Ms.memoizedState = Ps, Ms.baseState = Ys, Ms.baseQueue = vs, qs.lastRenderedState = Ps
```

#### 476. `bundles/bloxd.io/main.js` (Changed code · before: `L5770` → after: `L5770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5770) · [Before (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5770)

```diff
-               sF = IF.pending,
+               as = qs.pending,
```

#### 477. `bundles/bloxd.io/main.js` (Changed code · before: `L5772` → after: `L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5772) · [Before (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5772)

```diff
-             if (null !== sF) {
+             if (null !== as) {
```

#### 478. `bundles/bloxd.io/main.js` (Changed code · before: `L5774` → after: `L5774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5774) · [Before (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5774)

```diff
-               var iF = sF = sF.next;
+               var gs = as = as.next;
```

#### 479. `bundles/bloxd.io/main.js` (Changed code · before: `L5777` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5777) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5777)

```diff
-               } while (iF !== sF);
+               } while (gs !== as);
```

#### 480. `bundles/bloxd.io/main.js` (Changed code · before: `L5786-L5787` → after: `L5786-L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5786-L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5786-L5787) · [Before (L5786-L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5786-L5787)

```diff
-             var sF = cF._workInProgressVersionPrimary;
-             if (null !== sF ? FF = sF === KF : (FF = FF.mutableReadLanes, (FF = (Qi & FF) === FF) && (cF._workInProgressVersionPrimary = KF, oi.push(cF))), FF) return IF(cF._source);
+             var as = Ms._workInProgressVersionPrimary;
+             if (null !== as ? ss = as === Ps : (ss = ss.mutableReadLanes, (ss = (og & ss) === ss) && (Ms._workInProgressVersionPrimary = Ps, Fg.push(Ms))), ss) return qs(Ms._source);
```

#### 481. `bundles/bloxd.io/main.js` (Changed code · before: `L5792-L5793` → after: `L5792-L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5792-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5792-L5793) · [Before (L5792-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5792-L5793)

```diff
-             var sF = Fo;
-             if (null === sF) throw Error(uF(349));
+             var as = jv;
+             if (null === as) throw Error(bs(349));
```

#### 482. `bundles/bloxd.io/main.js` (Changed code · before: `L5798` → after: `L5798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5798) · [Before (L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5798)

```diff
-                 return Ci(sF, cF, IF)
+                 return Sg(as, Ms, qs)
```

#### 483. `bundles/bloxd.io/main.js` (Changed code · before: `L5817-L5818` → after: `L5817-L5818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5817-L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5817-L5818) · [Before (L5817-L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5817-L5818)

```diff
-                 FF = IF(cF._source), Ss(GF, FF) || (rF(FF), FF = Xo(BF), sF.mutableReadLanes |= FF & sF.pendingLanes), FF = sF.mutableReadLanes, sF.entangledLanes |= FF;
-                 for (var KF = sF.entanglements, uF = FF; 0 < uF;) {
+                 ss = qs(Ms._source), ta(Xs, ss) || (zs(ss), ss = IF(is), as.mutableReadLanes |= ss & as.pendingLanes), ss = as.mutableReadLanes, as.entangledLanes |= ss;
+                 for (var Ps = as.entanglements, bs = ss; 0 < bs;) {
```

#### 484. `bundles/bloxd.io/main.js` (Changed code · before: `L5831` → after: `L5831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5831) · [Before (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5831)

```diff
-                   sF.mutableReadLanes |= KF & sF.pendingLanes
+                   as.mutableReadLanes |= Ps & as.pendingLanes
```

#### 485. `bundles/bloxd.io/main.js` (Changed code · before: `L5843` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5843) · [Before (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5843)

```diff
-             }).dispatch = rF = wi.bind(null, Yi, FF), oF.queue = FF, oF.baseQueue = null, GF = Ci(sF, cF, IF), oF.memoizedState = oF.baseState = GF), GF
+             }).dispatch = zs = Ng.bind(null, Bg, ss), Fs.queue = ss, Fs.baseQueue = null, Xs = Sg(as, Ms, qs), Fs.memoizedState = Fs.baseState = Xs), Xs
```

#### 486. `bundles/bloxd.io/main.js` (Changed code · before: `L5869` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5869) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5869)

```diff
-             }, Yi.updateQueue = cF, cF.lastEffect = FF.next = FF) : null === (IF = cF.lastEffect) ? cF.lastEffect = FF.next = FF : (KF = IF.next, IF.next = FF, FF.next = KF, cF.lastEffect = FF), FF
+             }, Bg.updateQueue = Ms, Ms.lastEffect = ss.next = ss) : null === (qs = Ms.lastEffect) ? Ms.lastEffect = ss.next = ss : (Ps = qs.next, qs.next = ss, ss.next = Ps, Ms.lastEffect = ss), ss
```

#### 487. `bundles/bloxd.io/main.js` (Changed code · before: `L5883-L5884` → after: `L5883-L5884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5883-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5883-L5884) · [Before (L5883-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5883-L5884)

```diff
-             var sF = fi();
-             Yi.flags |= FF, sF.memoizedState = Pi(1 | cF, IF, void 0, void 0 === KF ? null : KF)
+             var as = Ug();
+             Bg.flags |= ss, as.memoizedState = ng(1 | Ms, qs, void 0, void 0 === Ps ? null : Ps)
```

#### 488. `bundles/bloxd.io/main.js` (Changed code · before: `L5888` → after: `L5888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5888) · [Before (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5888)

```diff
-             var sF = Mi();
+             var as = Qg();
```

#### 489. `bundles/bloxd.io/main.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5895)

```diff
-             Yi.flags |= FF, sF.memoizedState = Pi(1 | cF, IF, AF, KF)
+             Bg.flags |= ss, as.memoizedState = ng(1 | Ms, qs, Ys, Ps)
```

#### 490. `bundles/bloxd.io/main.js` (Changed code · before: `L5955` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5955) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5955)

```diff
-               sF = Xo(FF),
+               as = IF(ss),
```

#### 491. `bundles/bloxd.io/main.js` (Changed code · before: `L5957` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5957) · [Before (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5957)

```diff
-                 lane: sF,
+                 lane: as,
```

#### 492. `bundles/bloxd.io/main.js` (Changed code · before: `L5964` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5964) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5964)

```diff
-             if (null === uF ? AF.next = AF : (AF.next = uF.next, uF.next = AF), cF.pending = AF, uF = FF.alternate, FF === Yi || null !== uF && uF === Yi) Si = Ji = !0;
+             if (null === bs ? Ys.next = Ys : (Ys.next = bs.next, bs.next = Ys), Ms.pending = Ys, bs = ss.alternate, ss === Bg || null !== bs && bs === Bg) Dg = ig = !0;
```

#### 493. `bundles/bloxd.io/main.js` (Changed code · before: `L5971` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L5971) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L5971)

```diff
-               yo(FF, sF, KF)
+               kF(ss, as, Ps)
```

#### 494. `bundles/bloxd.io/main.js` (Changed code · before: `L6155` → after: `L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6155) · [Before (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6155)

```diff
-           function Kb(FF, cF, IF, KF, sF) {
+           function Mv(ss, Ms, qs, Ps, as) {
```

#### 495. `bundles/bloxd.io/main.js` (Changed code · before: `L6158` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6158) · [Before (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6158)

```diff
-             return Su(cF, sF), KF = Ri(FF, cF, IF, KF, AF, sF), null === FF || cb ? (cF.flags |= 1, Ib(FF, cF, KF, sF), cF.child) : (cF.updateQueue = FF.updateQueue, cF.flags &= -517, FF.lanes &= ~sF, Mb(FF, cF, sF))
+             return Db(Ms, as), Ps = Zg(ss, Ms, qs, Ps, Ys, as), null === ss || mg ? (Ms.flags |= 1, sv(ss, Ms, Ps, as), Ms.child) : (Ms.updateQueue = ss.updateQueue, Ms.flags &= -517, ss.lanes &= ~as, Uv(ss, Ms, as))
```

#### 496. `bundles/bloxd.io/main.js` (Changed code · before: `L6161` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6161) · [Before (L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6161)

```diff
-           function sb(FF, cF, IF, KF, sF, AF) {
+           function qv(ss, Ms, qs, Ps, as, Ys) {
```

#### 497. `bundles/bloxd.io/main.js` (Changed code · before: `L6164` → after: `L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6164) · [Before (L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6164)

```diff
-               return "function" !== typeof uF || Br(uF) || void 0 !== uF.defaultProps || null !== IF.compare || void 0 !== IF.defaultProps ? ((FF = Sr(IF.type, null, KF, cF, cF.mode, AF)).ref = cF.ref, FF.return = cF, cF.child = FF) : (cF.tag = 15, cF.type = uF, Ab(FF, cF, uF, KF … [truncated]
+               return "function" !== typeof bs || dz(bs) || void 0 !== bs.defaultProps || null !== qs.compare || void 0 !== qs.defaultProps ? ((ss = Bz(qs.type, null, Ps, Ms, Ms.mode, Ys)).ref = Ms.ref, ss.return = Ms, Ms.child = ss) : (Ms.tag = 15, Ms.type = bs, Pv(ss, Ms, bs, Ps … [truncated]
```

#### 498. `bundles/bloxd.io/main.js` (Changed code · before: `L6166` → after: `L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6166) · [Before (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6166)

```diff
-             return uF = FF.child, 0 === (sF & AF) && (sF = uF.memoizedProps, (IF = null !== (IF = IF.compare) ? IF : ts)(sF, KF) && FF.ref === cF.ref) ? Mb(FF, cF, AF) : (cF.flags |= 1, (FF = Jr(uF, KF)).ref = cF.ref, FF.return = cF, cF.child = FF)
+             return bs = ss.child, 0 === (as & Ys) && (as = bs.memoizedProps, (qs = null !== (qs = qs.compare) ? qs : Za)(as, Ps) && ss.ref === Ms.ref) ? Uv(ss, Ms, Ys) : (Ms.flags |= 1, (ss = oz(bs, Ps)).ref = Ms.ref, ss.return = Ms, Ms.child = ss)
```

#### 499. `bundles/bloxd.io/main.js` (Changed code · before: `L6169` → after: `L6169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6169) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6169)

```diff
-           function Ab(FF, cF, IF, KF, sF, AF) {
+           function Pv(ss, Ms, qs, Ps, as, Ys) {
```

#### 500. `bundles/bloxd.io/main.js` (Changed code · before: `L6171` → after: `L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6171) · [Before (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6171)

```diff
-               if (cb = !1, 0 === (AF & sF)) return cF.lanes = FF.lanes, Mb(FF, cF, AF);
+               if (mg = !1, 0 === (Ys & as)) return Ms.lanes = ss.lanes, Uv(ss, Ms, Ys);
```

#### 501. `bundles/bloxd.io/main.js` (Changed code · before: `L6179` → after: `L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6179) · [Before (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6179)

```diff
-               sF = KF.children,
+               as = Ps.children,
```

#### 502. `bundles/bloxd.io/main.js` (Changed code · before: `L6186` → after: `L6186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6186) · [Before (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6186)

```diff
-                 if (0 === (1073741824 & IF)) return FF = null !== AF ? AF.baseLanes | IF : IF, cF.lanes = cF.childLanes = 1073741824, cF.memoizedState = {
+                 if (0 === (1073741824 & qs)) return ss = null !== Ys ? Ys.baseLanes | qs : qs, Ms.lanes = Ms.childLanes = 1073741824, Ms.memoizedState = {
```

#### 503. `bundles/bloxd.io/main.js` (Changed code · before: `L6194` → after: `L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6194) · [Before (L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6194)

```diff
-             return Ib(FF, cF, sF, IF), cF.child
+             return sv(ss, Ms, as, qs), Ms.child
```

#### 504. `bundles/bloxd.io/main.js` (Changed code · before: `L6202-L6204` → after: `L6202-L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6202-L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6202-L6204) · [Before (L6202-L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6202-L6204)

```diff
-           function bb(FF, cF, IF, KF, sF) {
-             var AF = CA(IF) ? DA : MA.current;
-             return AF = LA(cF, AF), Su(cF, sF), IF = Ri(FF, cF, IF, KF, AF, sF), null === FF || cb ? (cF.flags |= 1, Ib(FF, cF, IF, sF), cF.child) : (cF.updateQueue = FF.updateQueue, cF.flags &= -517, FF.lanes &= ~sF, Mb(FF, cF, sF))
+           function bv(ss, Ms, qs, Ps, as) {
+             var Ys = pY(qs) ? cY : WY.current;
+             return Ys = SY(Ms, Ys), Db(Ms, as), qs = Zg(ss, Ms, qs, Ps, Ys, as), null === ss || mg ? (Ms.flags |= 1, sv(ss, Ms, qs, as), Ms.child) : (Ms.updateQueue = ss.updateQueue, Ms.flags &= -517, ss.lanes &= ~as, Uv(ss, Ms, as))
```

#### 505. `bundles/bloxd.io/main.js` (Changed code · before: `L6207` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6207) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6207)

```diff
-           function ob(FF, cF, IF, KF, sF) {
+           function gv(ss, Ms, qs, Ps, as) {
```

#### 506. `bundles/bloxd.io/main.js` (Changed code · before: `L6212` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6212) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6212)

```diff
-             if (Su(cF, sF), null === cF.stateNode) null !== FF && (FF.alternate = null, cF.alternate = null, cF.flags |= 2), Pu(cF, IF, KF), du(cF, IF, KF, sF), KF = !0;
+             if (Db(Ms, as), null === Ms.stateNode) null !== ss && (ss.alternate = null, Ms.alternate = null, Ms.flags |= 2), Ib(Ms, qs, Ps), xb(Ms, qs, Ps, as), Ps = !0;
```

#### 507. `bundles/bloxd.io/main.js` (Changed code · before: `L6219` → after: `L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6219) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6219)

```diff
-               "object" === typeof oF && null !== oF ? oF = Vu(oF) : oF = LA(cF, oF = CA(IF) ? DA : MA.current);
+               "object" === typeof Fs && null !== Fs ? Fs = tb(Fs) : Fs = SY(Ms, Fs = pY(qs) ? cY : WY.current);
```

#### 508. `bundles/bloxd.io/main.js` (Changed code · before: `L6224` → after: `L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6224) · [Before (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6224)

```diff
-               uF.state = kF, Du(cF, KF, uF, sF), bF = cF.memoizedState, iF !== KF || kF !== bF || eA.current || tu ? ("function" === typeof rF && (xu(cF, IF, rF, KF), bF = cF.memoizedState), (iF = tu || qu(cF, IF, iF, KF, kF, bF, oF)) ? (GF || "function" !== typeof uF.UNSAFE_comp … [truncated]
+               bs.state = ds, cb(Ms, Ps, bs, as), vs = Ms.memoizedState, gs !== Ps || ds !== vs || EY.current || Gb ? ("function" === typeof zs && (Hb(Ms, qs, zs, Ps), vs = Ms.memoizedState), (gs = Gb || nb(Ms, qs, gs, Ps, ds, vs, Fs)) ? (Xs || "function" !== typeof bs.UNSAFE_comp … [truncated]
```

#### 509. `bundles/bloxd.io/main.js` (Changed code · before: `L6226` → after: `L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6226) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6226)

```diff
-               uF = cF.stateNode, pu(FF, cF), iF = cF.memoizedProps, oF = cF.type === cF.elementType ? iF : ru(cF.type, iF), uF.props = oF, GF = cF.pendingProps, kF = uF.context, "object" === typeof(bF = IF.contextType) && null !== bF ? bF = Vu(bF) : bF = LA(cF, bF = CA(IF) ? DA : … [truncated]
+               bs = Ms.stateNode, Ub(ss, Ms), gs = Ms.memoizedProps, Fs = Ms.type === Ms.elementType ? gs : zb(Ms.type, gs), bs.props = Fs, Xs = Ms.pendingProps, ds = bs.context, "object" === typeof(vs = qs.contextType) && null !== vs ? vs = tb(vs) : vs = SY(Ms, vs = pY(qs) ? cY : … [truncated]
```

#### 510. `bundles/bloxd.io/main.js` (Changed code · before: `L6228` → after: `L6228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/main.js#L6228) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/main.js#L6228)

```diff
-               (rF = "function" === typeof QF || "function" === typeof uF.getSnapshotBeforeUpdate) || "function" !== typeof uF.UNSAFE_componentWillReceiveProps && "function" !== typeof uF.componentWillReceiveProps || (iF !== GF || kF !== bF) && Tu(cF, uF, KF, bF), tu = !1, kF = cF … [truncated]
+               (zs = "function" === typeof os || "function" === typeof bs.getSnapshotBeforeUpdate) || "function" !== typeof bs.UNSAFE_componentWillReceiveProps && "function" !== typeof bs.componentWillReceiveProps || (gs !== Xs || ds !== vs) && kb(Ms, bs, Ps, vs), Gb = !1, ds = Ms … [truncated]
```
