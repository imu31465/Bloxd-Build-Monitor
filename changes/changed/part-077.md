# Changed — Bundle Modifications Report (Part 077 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `77 / 77` (**4** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/main.js` (2278 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 2275. `bundles/bloxd.io/main.js` (Changed code · before: `L32192-L32193` → after: `L32120-L32121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32120-L32121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/main.js#L32120-L32121) · [Before (L32192-L32193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/main.js#L32192-L32193)

```diff
-             q: () => zO,
-             u: () => dO
+             o: () => UD,
+             p: () => dD
```

#### 2276. `bundles/bloxd.io/main.js` (Changed code · before: `L32220` → after: `L32148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/main.js#L32148) · [Before (L32220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/main.js#L32220)

```diff
-             return "data:" === yO.protocol ? "data:" : "blob:" === yO.protocol ? `blob:${yO.origin}` : `${yO.protocol}//${yO.host}${yO.pathname}`.slice(0, EO)
+             return "data:" === JD.protocol ? "data:" : "blob:" === JD.protocol ? `blob:${JD.origin}` : `${JD.protocol}//${JD.host}${JD.pathname}`.slice(0, FD)
```

#### 2277. `bundles/bloxd.io/main.js` (Changed code · before: `L32225` → after: `L32153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/main.js#L32153) · [Before (L32225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/main.js#L32225)

```diff
-             return "classic-script" === yO || "module-script" === yO ? dO(OO, EO) : OO.replace(/(\[src=)(.*)(\][^\]]*)$/, ((OO, yO, EO, kO) => `${yO}${function(OO){let yO;try{yO=new URL(OO)}catch{return""}return""===yO.host?"":`
+             return "classic-script" === JD || "module-script" === JD ? dD(DD, FD) : DD.replace(/(\[src=)(.*)(\][^\]]*)$/, ((DD, JD, FD, kD) => `${JD}${function(DD){let JD;try{JD=new URL(DD)}catch{return""}return""===JD.host?"":`
```

#### 2278. `bundles/bloxd.io/main.js` (Changed code · before: `L32228` → after: `L32156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/main.js#L32156) · [Before (L32228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/main.js#L32228)

```diff
-                   } //${yO.host}`}(EO)}${kO}`)).slice(0,EO)}function HO(OO){return OO.slice(0,LO)}class QO{constructor(OO,yO){this.client=OO,this.send=yO,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(OO){this.windowLo … [truncated]
+                   } //${JD.host}`}(FD)}${kD}`)).slice(0,FD)}function pD(DD){return DD.slice(0,sD)}class zD{constructor(DD,JD){this.client=DD,this.send=JD,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(DD){this.windowLo … [truncated]
```
