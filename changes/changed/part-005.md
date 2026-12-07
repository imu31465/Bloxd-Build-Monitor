# Changed — Bundle Modifications Report (Part 005 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `5 / 82` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (482 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 378. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24521-L24545` → after: `L26735-L26749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26735-L26749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26735-L26749) · [Before (L24521-L24545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24521-L24545)

```diff
-           function Cs(ss) {
-             switch (((ss & fC[18]) !== fC[0]) * fC[1] + (ss < fC[0]) * fC[20]) {
-               case fC[0]:
-                 return [ss % fC[18], Math.trunc(ss / fC[19])];
-               case fC[1]:
-                 return [ss % fC[18] - fC[18], Math.trunc(ss / fC[19]) + fC[1]];
-               case fC[20]:
-                 return [((ss + fC[18]) % fC[18] + fC[18]) % fC[18], Math.round(ss / fC[19])];
-               case fC[21]:
-                 return [ss % fC[18], Math.trunc(ss / fC[19])]
-             }
-           }
-           let ts = ss([fC[20], fC[26]]),
-             ks = ss([fC[1], fC[20]]),
-             os = ts + ks,
-             Es = os - ks,
- ... (9 more removed lines; see GitHub link above)
+                             function Ay(bb, Lb, Qb) {
+                               let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+                               const Vb = bb.map(((bb, Lb) => (0, pb.jsxs)("li", {
+                                 children: [Qy(bb.text, Qb), (0, pb.jsx)(Yy, {
+                                   text: bb.text,
+                                   context: Qb
+                                 }), bb.children.length > 0 && Ay(bb.children, !1, Qb)]
+                               }, Lb)));
+                               return Lb ? (0, pb.jsx)("ol", {
+                                 start: Yb,
+                                 children: Vb
+                               }) : (0, pb.jsx)("ul", {
+                                 children: Vb
+                               })
+                             }
```

#### 379. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24547-L24571` → after: `L26751-L26810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26751-L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26751-L26810) · [Before (L24547-L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24547-L24571)

```diff
-               function Cs() {}
-               MC(ss = function(ss, ts) {
-                 var ks, os, Es, Ps, Os, zs = fC[0];
-                 for (MC(ks = fC[0], os = new Cs(fC[0]), Es = os, Ps = ss, Os = ts); Ps !== fC[22] || Os !== fC[22];) MC(ks = (Ps ? Ps.val : fC[0]) + (Os ? Os.val : fC[0]) + zs, zs = Math.floor(ks / fC[23]), Es.next = new Cs(ks % fC[23]), Es = Es.next, Ps = Ps ? Ps.next : fC[22],  … [truncated]
-                 return zs && (Es.next = new Cs(zs)), os.next
-               }, console.log(ss))
-             }();
-             let ks = fC[0];
-             for (let os = fC[21]; os >= fC[0]; os--) {
-               function Es(ss) {
-                 var Cs, ts, ks, os, Es, Ps, Os;
-                 for (MC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = fC[0], Es = fC[0], Ps = -fC[1]), Os = fC[0]; Os < ts; Os++) {
-                   var zs = '0AZFcsNgXd.HY{;,2)muDO%}>EyCzv!*&tWfi|[$S3@rx7~P=oGRJjk9eTU+wKM`V]/h5":<4lI1#qbB?Q^n(_L6pa8'.indexOf(Cs[Os]);
-                   if (zs !== -fC[1])
-                     if (Ps < fC[0]) Ps = zs;
-                     else {
- ... (9 more removed lines; see GitHub link above)
+                             function Fy(bb, Lb, Qb) {
+                               switch (bb.kind) {
+                                 case "heading":
+                                   return bb.level <= 2 ? (0, pb.jsx)("h3", {
+                                     children: Qy(bb.text, Qb)
+                                   }, Lb) : (0, pb.jsx)("h4", {
+                                     children: Qy(bb.text, Qb)
+                                   }, Lb);
+                                 case "paragraph":
+                                   return (0, pb.jsx)("p", {
+                                     children: Qy(bb.text, Qb)
+                                   }, Lb);
+                                 case "list":
+                                   return (0, pb.jsx)(Yb.Fragment, {
+                                     children: Ay(bb.items, bb.ordered, Qb)
+                                   }, Lb);
+ ... (44 more added lines; see GitHub link above)
```

#### 380. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24573-L24601` → after: `L26812-L26822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26812-L26822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26812-L26822) · [Before (L24573-L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24573-L24601)

```diff
-               function Ps(ss) {
-                 return typeof DC[ss] === fC[5] ? DC[ss] = Es(qC[ss]) : DC[ss]
-               }
-               Ps(118), ks = ks << fC[2] | ts[Ps(119) + Ps(120)](Cs * fC[26] + os)
-             }
-             return ks >>> fC[0]
-           })),
-           os = (ss, Cs) => {
-             function ts(ss) {
-               return typeof DC[ss] === fC[5] ? DC[ss] = function(ss) {
-                 var Cs, ts, ks, os, Es, Ps, Os;
-                 for (MC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = fC[0], Es = fC[0], Ps = -fC[1]), Os = fC[0]; Os < ts; Os++) {
-                   var zs = 'iXv+GR}^sk9hejVH,N("aw6mqt4O<cL=TJ|QPSDn!A8Mo3*YId):;>p$U7lKyE#{B@WC%f&1Zz`~ubFg?./5x0[_]2r'.indexOf(Cs[Os]);
-                   if (zs !== -fC[1])
-                     if (Ps < fC[0]) Ps = zs;
-                     else {
- ... (13 more removed lines; see GitHub link above)
+                             function wy(bb, Lb, Qb) {
+                               let Vb = 0;
+                               return bb.map(((bb, Hb) => {
+                                 if ("list" !== bb.kind || !bb.ordered) return Vb = 0, Fy(bb, Hb, Lb);
+                                 Hb === (null === Qb || void 0 === Qb ? void 0 : Qb.index) && (Vb = Qb.count);
+                                 const Sb = Vb + 1;
+                                 return Vb += bb.items.length, (0, pb.jsx)(Yb.Fragment, {
+                                   children: Ay(bb.items, !0, Lb, Sb)
+                                 }, Hb)
+                               }))
+                             }
```

#### 381. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24603-L24605` → after: `L26824-L26826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26824-L26826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26824-L26826) · [Before (L24603-L24605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24603-L24605)

```diff
-                 function os(ss) {
-                   return ps(zs(qs(ss)))
-                 }
+                             function Xy(bb, Lb) {
+                               return wy((0, Xa.C)(bb), Lb)
+                             }
```

#### 382. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24607-L24609` → after: `L26828-L26838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26828-L26838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26828-L26838) · [Before (L24607-L24609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24607-L24609)

```diff
-                 function Es(ss, Cs) {
-                   return ps(hs(qs(ss), qs(Cs)))
-                 }
+                             function Gy(bb) {
+                               let {
+                                 target: Lb,
+                                 text: Qb,
+                                 t: Yb
+                               } = bb;
+                               return (0, pb.jsxs)("span", {
+                                 className: "StudioAiNextChangeBasis",
+                                 children: [Qb.includes(Lb.counts) ? "" : `${Lb.counts}. `, Yb("Why this number"), ": ", Lb.basis]
+                               })
+                             }
```

#### 383. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24611-L24613` → after: `L26840-L26842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26840-L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26840-L26842) · [Before (L24611-L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24611-L24613)

```diff
-                 function Ps(ss, Cs) {
-                   return xs(hs(qs(ss), qs(Cs)))
-                 }
+                             function Ty(bb, Lb) {
+                               return `${Lb("Target")}: ${bb.change} ${bb.counts}`
+                             }
```

#### 384. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24615-L24617` → after: `L26844-L27925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26844-L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26844-L27925) · [Before (L24615-L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24615-L24617)

```diff
-                 function Os(ss, Cs, ts) {
-                   return Ds(hs(qs(ss), qs(Cs)), ts)
-                 }
+                             function ky(bb) {
+                               let {
+                                 parts: Lb,
+                                 context: Qb
+                               } = bb;
+                               return (0, pb.jsx)(pb.Fragment, {
+                                 children: Lb.map(((bb, Lb) => {
+                                   if ("string" === typeof bb) return bb;
+                                   if ("code" in bb) return (0, pb.jsx)("code", {
+                                     children: bb.code
+                                   }, Lb);
+                                   const Yb = gQ(bb.stat);
+                                   return null === Yb ? null : (0, pb.jsx)(tc, {
+                                     link: Yb,
+                                     context: Qb,
+                                     selection: bb.selection
+ ... (1066 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24619-L24621` → after: `L27927-L27939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27927-L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L27927-L27939) · [Before (L24619-L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24619-L24621)

```diff
-                 function zs(ss) {
-                   return Hs(vs(fs(ss), ss.length * fC[2]))
-                 }
+                             function Iy(bb) {
+                               let {
+                                 name: Lb,
+                                 t: Qb
+                               } = bb;
+                               return (0, pb.jsxs)(Ky, {
+                                 icon: "triangle-exclamation",
+                                 title: Qb("Pasted, this code stops at that line: ask the AI Helper which call Bloxd has for it"),
+                                 children: [Qb("Bloxd has no"), " ", (0, pb.jsx)("code", {
+                                   children: `api.${Lb}`
+                                 }), ": ", Qb("ask the AI Helper what to use")]
+                               })
+                             }
```

#### 386. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24623-L24630` → after: `L27941-L27954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27941-L27954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L27941-L27954) · [Before (L24623-L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24623-L24630)

```diff
-                 function hs(ss, Cs) {
-                   var ts, ks, os = fs(ss);
-                   os.length > fC[28] && (os = vs(os, ss.length * fC[2]));
-                   var Es = Array(fC[28]),
-                     Ps = Array(fC[28]);
-                   for (ts = fC[0]; ts < fC[28]; ts++) MC(Es[ts] = 909522486 ^ os[ts], Ps[ts] = 1549556828 ^ os[ts]);
-                   return ks = vs(Es.concat(fs(Cs)), fC[29] + Cs.length * fC[2]), Hs(vs(Ps.concat(ks), fC[29] + 256))
-                 }
+                             function Ey(bb) {
+                               let {
+                                 name: Lb,
+                                 alias: Qb,
+                                 t: Yb
+                               } = bb;
+                               return (0, pb.jsxs)(Ky, {
+                                 icon: "plus",
+                                 className: "StudioAiNextChangeCodeAdd",
+                                 children: [Yb("Add this line first"), ": ", (0, pb.jsx)("code", {
+                                   children: `const ${Lb} = ${Qb}`
+                                 })]
+                               })
+                             }
```

#### 387. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24632-L24633` → after: `L27956-L28009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27956-L28009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L27956-L28009) · [Before (L24632-L24633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24632-L24633)

```diff
-                 function ps(ss) {
-                   var Cs, os, Es, Ps;
+                             function Oy(bb) {
+                               let {
+                                 runnable: Lb,
+                                 young: Qb,
+                                 t: Vb
+                               } = bb;
+                               const {
+                                 renamed: Hb,
+                                 loopName: Sb,
+                                 isBroadcast: rb,
+                                 once: fb,
+                                 flagNames: mb
+                               } = Lb, Ab = [];
+                               null !== Hb && Ab.push((0, pb.jsxs)(Yb.Fragment, {
+                                 children: [Vb("Uses your callback's"), " ", (0, pb.jsx)("code", {
+                                   children: Hb.to
+ ... (38 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24635-L24650` → after: `L28011-L28014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28011-L28014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28011-L28014) · [Before (L24635-L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24635-L24650)

```diff
-                   function Os(ss) {
-                     var Cs, ts, ks, os, Es, Ps, Os, zs = 'GMrEUpHbnWONCdj&QX#(JPBu5Y>yKV!Zca0[A3m.kf}t6]gzRLIeSqTohs7Fi9l1w`4|x~?=^/v{<)*28",$:;%_@D+';
-                     for (MC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = fC[0], Es = fC[0], Ps = -fC[1]), Os = fC[0]; Os < ts; Os++) {
-                       var hs = zs.indexOf(Cs[Os]);
-                       if (hs !== -fC[1])
-                         if (Ps < fC[0]) Ps = hs;
-                         else {
-                           MC(Ps += hs * fC[12], os |= Ps << Es, Es += (Ps & fC[13]) > fC[14] ? fC[15] : fC[16]);
-                           do {
-                             MC(ks.push(os & fC[3]), os >>= fC[2], Es -= fC[2])
-                           } while (Es > fC[9]);
-                           Ps = -fC[1]
-                         }
-                     }
-                     return Ps > -fC[1] && ks.push((os | Ps << Es) & fC[3]), HC(ks)
-                   }
+                             function By(bb, Lb) {
+                               const Qb = [...new Set(bb)];
+                               return 1 === Qb.length ? `${Lb("line")} ${Qb[0]}` : `${Lb("lines")} ${oy(Qb.map(String),Lb)}`
+                             }
```

#### 389. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24652-L24657` → after: `L28016-L28074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28016-L28074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28016-L28074) · [Before (L24652-L24657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24652-L24657)

```diff
-                   function zs(ss) {
-                     return typeof DC[ss] === fC[5] ? DC[ss] = Os(qC[ss]) : DC[ss]
-                   }
-                   for (MC(Cs = ks ? ts(fC[30]) + ts(129) + zs(130) : zs(131) + zs(132) + zs(133), os = "", Es = void 0), Ps = fC[0]; Ps < ss.length; Ps++) MC(Es = ss.charCodeAt(Ps), os += Cs.charAt(Es >>> fC[26] & fC[31]) + Cs.charAt(Es & fC[31]));
-                   return os
-                 }
+                             function hy(bb) {
+                               let {
+                                 places: Lb,
+                                 isOpen: Qb,
+                                 t: Vb
+                               } = bb;
+                               const Hb = Lb[0],
+                                 Sb = "top" === Hb.kind ? Hb.source : Hb.at.source,
+                                 rb = Lb.map((bb => "top" === bb.kind ? 1 : bb.at.line));
+                               return (0, pb.jsxs)("details", {
+                                 className: "StudioAiCodeInPlace",
+                                 open: Qb,
+                                 children: [(0, pb.jsxs)("summary", {
+                                   children: [(0, pb.jsx)(Nb.b, {
+                                     name: "file-lines",
+                                     "aria-hidden": !0
+ ... (43 more added lines; see GitHub link above)
```

#### 390. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24659-L24660` → after: `L28076-L28094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28076-L28094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28076-L28094) · [Before (L24659-L24660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24659-L24660)

```diff
-                 function xs(Cs) {
-                   var ts, ks, os, Es;
+                             function ty(bb) {
+                               let {
+                                 names: Lb,
+                                 isOneLine: Qb,
+                                 isKid: Yb,
+                                 t: Vb
+                               } = bb;
+                               const Hb = 1 === Lb.length,
+                                 Sb = Vb(Hb ? Qb ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : Qb ? "aren't in your code yet, so make them first or this line won't work." : "aren't in y … [truncated]
+                                 rb = Vb(Hb ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
+                               return (0, pb.jsxs)(Ky, {
+                                 icon: "triangle-exclamation",
+                                 className: "StudioAiNextChangeCodeAdd",
+                                 children: [(0, pb.jsx)(My, {
+                                   names: Lb,
+                                   t: Vb
+ ... (3 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24662-L24677` → after: `L28096-L28109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28096-L28109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28096-L28109) · [Before (L24662-L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24662-L24677)

```diff
-                   function Ps(ss) {
-                     var Cs, ts, ks, os, Es, Ps, Os, zs = 'EU1i#%+)n`g[ZDkmz;TG>N8rYbcF~3|ux9yf,(:_B<qjO^le7"HCSJ=5!@vMKhosX*w0t6d$V]PpR?{}&WI4/.2QaAL';
-                     for (MC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = fC[0], Es = fC[0], Ps = -fC[1]), Os = fC[0]; Os < ts; Os++) {
-                       var hs = zs.indexOf(Cs[Os]);
-                       if (hs !== -fC[1])
-                         if (Ps < fC[0]) Ps = hs;
-                         else {
-                           MC(Ps += hs * fC[12], os |= Ps << Es, Es += (Ps & fC[13]) > fC[14] ? fC[15] : fC[16]);
-                           do {
-                             MC(ks.push(os & fC[3]), os >>= fC[2], Es -= fC[2])
-                           } while (Es > fC[9]);
-                           Ps = -fC[1]
-                         }
-                     }
-                     return Ps > -fC[1] && ks.push((os | Ps << Es) & fC[3]), HC(ks)
-                   }
+                             function Cy(bb) {
+                               let {
+                                 names: Lb,
+                                 t: Qb
+                               } = bb;
+                               return (0, pb.jsxs)(Ky, {
+                                 icon: "plus",
+                                 className: "StudioAiNextChangeCodeAdd",
+                                 children: [Qb("Your game has no"), " ", (0, pb.jsx)(My, {
+                                   names: Lb,
+                                   t: Qb
+                                 }), " ", Qb("yet: add"), " ", 1 === Lb.length ? Qb("it") : Qb("them"), " ", Qb("before pasting this")]
+                               })
+                             }
```

#### 392. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24679-L24687` → after: `L28111-L28186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28111-L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28111-L28186) · [Before (L24679-L24687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24679-L24687)

```diff
-                   function Os(ss) {
-                     return typeof DC[ss] === fC[5] ? DC[ss] = Ps(qC[ss]) : DC[ss]
-                   }
-                   for (MC(ts = Os(134) + Os(135) + Os(136) + Os(137) + Os(138) + Os(139) + Os(140) + fC[32], ks = "", os = Cs.length), Es = fC[0]; Es < os; Es += fC[21]) {
-                     var zs, hs = Cs.charCodeAt(Es) << fC[28] | (Es + fC[1] < os ? Cs.charCodeAt(Es + fC[1]) << fC[2] : fC[0]) | (Es + fC[20] < os ? Cs.charCodeAt(Es + fC[20]) : fC[0]);
-                     for (zs = fC[0]; zs < fC[26]; zs++) Es * fC[2] + zs * fC[7] > Cs.length * fC[2] ? ks += ss : ks += ts.charAt(hs >>> fC[7] * (fC[21] - zs) & fC[6])
-                   }
-                   return ks
-                 }
+                             function qy(bb) {
+                               let {
+                                 top: Lb,
+                                 join: Qb,
+                                 isKid: Yb,
+                                 t: Vb
+                               } = bb;
+                               const Hb = Lb.join("\n"),
+                                 Sb = Qb.join("\n");
+                               return (0, pb.jsxs)("div", {
+                                 className: "StudioAiTrackLine StudioAiSetupLines",
+                                 children: [(0, pb.jsxs)("div", {
+                                   className: "StudioAiTrackLineHeader",
+                                   children: [(0, pb.jsxs)("span", {
+                                     children: [(0, pb.jsx)(Nb.b, {
+                                       name: "plus",
+ ... (60 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24689-L24699` → after: `L28188-L28314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28188-L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28188-L28314) · [Before (L24689-L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24689-L24699)

```diff
-                 function Ds(ss, Cs) {
-                   var ts, ks, os, Es, Ps, Os, zs, hs, ps = Cs.length;
-                   for (ts = Array(), ks = Array(Math.ceil(ss.length / fC[20])), Ps = fC[0]; Ps < ks.length; Ps++) ks[Ps] = ss.charCodeAt(Ps * fC[20]) << fC[2] | ss.charCodeAt(Ps * fC[20] + fC[1]);
-                   for (; ks.length > fC[0];) {
-                     for (MC(hs = Array(), zs = fC[0]), Ps = fC[0]; Ps < ks.length; Ps++) MC(zs = (zs << fC[28]) + ks[Ps], Os = Math.floor(zs / ps), zs -= Os * ps), (hs.length > fC[0] || Os > fC[0]) && (hs[hs.length] = Os);
-                     MC(ts[ts.length] = zs, ks = hs)
-                   }
-                   for (os = "", Ps = ts.length - fC[1]; Ps >= fC[0]; Ps--) os += Cs.charAt(ts[Ps]);
-                   for (Es = Math.ceil(ss.length * fC[2] / (Math.log(Cs.length) / Math.log(fC[20]))), Ps = os.length; Ps < Es; Ps++) os = Cs[fC[0]] + os;
-                   return os
-                 }
+                             function yy(bb) {
+                               let {
+                                 place: Lb,
+                                 t: Qb
+                               } = bb;
+                               const {
+                                 at: Yb
+                               } = Lb;
+                               return (0, pb.jsxs)(pb.Fragment, {
+                                 children: [(0, pb.jsxs)("span", {
+                                   className: Sb()("StudioAiCodeInPlaceLine", {
+                                     StudioAiCodeInPlaceRemoved: "replace" === Lb.kind
+                                   }),
+                                   children: [(0, pb.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: Yb.line
+ ... (111 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24701-L24705` → after: `L28316-L28475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28316-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28316-L28475) · [Before (L24701-L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24701-L24705)

```diff
-                 function qs(ss) {
-                   var Cs, ts, ks, os = "";
-                   for (Cs = -fC[1]; ++Cs < ss.length;) MC(ts = ss.charCodeAt(Cs), ks = Cs + fC[1] < ss.length ? ss.charCodeAt(Cs + fC[1]) : fC[0]), 55296 <= ts && ts <= 56319 && 56320 <= ks && ks <= 57343 && MC(ts = 65536 + ((ts & fC[33]) << fC[23]) + (ks & fC[33]), Cs++), ts <=  … [truncated]
-                   return os
-                 }
+                             function Uy(bb, Lb) {
+                               return [bb, ...Lb.map((bb => "string" === typeof bb ? bb : "code" in bb ? bb.code : ""))].join(" ")
+                             }
+                             const Zy = 350;
+ 
+                             function ny(bb) {
+                               let {
+                                 events: Lb,
+                                 isFolded: Qb,
+                                 context: Yb
+                               } = bb;
+                               const {
+                                 t: Vb
+                               } = Yb, Hb = (0, pb.jsxs)(pb.Fragment, {
+                                 children: [(0, pb.jsx)(Nb.b, {
+                                   name: "list",
+ ... (144 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24707-L24712` → after: `L28477-L28536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28477-L28536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28477-L28536) · [Before (L24707-L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24707-L24712)

```diff
-                 function fs(ss) {
-                   var Cs, ts = Array(ss.length >> fC[20]);
-                   for (Cs = fC[0]; Cs < ts.length; Cs++) ts[Cs] = fC[0];
-                   for (Cs = fC[0]; Cs < ss.length * fC[2]; Cs += fC[2]) ts[Cs >> fC[38]] |= (ss.charCodeAt(Cs / fC[2]) & fC[3]) << fC[36] - Cs % fC[37];
-                   return ts
-                 }
+                             function dy(bb) {
+                               let {
+                                 stages: Lb,
+                                 isGentle: Qb,
+                                 context: Yb
+                               } = bb;
+                               const {
+                                 onOpenStat: Vb,
+                                 t: Hb
+                               } = Yb;
+                               return (0, pb.jsx)("ol", {
+                                 className: "StudioAiJourneyStrip",
+                                 "aria-label": Hb("How players get on in your game"),
+                                 children: Lb.map((bb => {
+                                   const Lb = bb.statKeys.slice(0, Wy).flatMap((bb => {
+                                       const Lb = gQ(bb);
+ ... (44 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24714-L24718` → after: `L28538-L28556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28538-L28556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28538-L28556) · [Before (L24714-L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24714-L24718)

```diff
-                 function Hs(ss) {
-                   var Cs, ts = "";
-                   for (Cs = fC[0]; Cs < ss.length * fC[37]; Cs += fC[2]) ts += String.fromCharCode(ss[Cs >> fC[38]] >>> fC[36] - Cs % fC[37] & fC[3]);
-                   return ts
-                 }
+                             function bW(bb) {
+                               let {
+                                 sectionKey: Lb,
+                                 heading: Qb,
+                                 t: Yb
+                               } = bb;
+                               const Vb = Gf.find((bb => {
+                                 let {
+                                   key: Qb
+                                 } = bb;
+                                 return Qb === Lb
+                               }));
+                               return (0, pb.jsxs)("h3", {
+                                 children: [(0, pb.jsx)(Nb.b, {
+                                   name: Vb.icon,
+                                   "aria-hidden": !0
+ ... (3 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24720-L24722` → after: `L28558-L28571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28558-L28571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28558-L28571) · [Before (L24720-L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24720-L24722)

```diff
-                 function Ts(ss, Cs) {
-                   return ss >>> Cs | ss << fC[37] - Cs
-                 }
+                             function LW(bb, Lb, Qb) {
+                               return (0, pb.jsx)("ul", {
+                                 className: "StudioAiTrackItems",
+                                 children: bb.map((bb => (0, pb.jsxs)("li", {
+                                   children: [(0, pb.jsx)("p", {
+                                     children: Qy(bb.text, Qb, pc)
+                                   }), (0, pb.jsx)(Jy, {
+                                     line: bb.line,
+                                     isGentle: Lb,
+                                     t: Qb.t
+                                   })]
+                                 }, bb.line.id)))
+                               })
+                             }
```

#### 398. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24724-L24726` → after: `L28573-L29248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR28573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L28573-L29248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L28573-L29248) · [Before (L24724-L24726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24724-L24726)

```diff
-                 function Ms(ss, Cs) {
-                   return ss >>> Cs
-                 }
+                             function QW(bb) {
+                               var Lb, Qb, Vb, Hb, Sb;
+                               let {
+                                 markdown: rb,
+                                 onOpenStat: fb,
+                                 statDays: mb = 7,
+                                 nextChangeKey: Ab,
+                                 nextChangeTarget: Fb = null,
+                                 journey: wb,
+                                 trackLines: Xb = null,
+                                 isGentle: Tb,
+                                 knownCodeNames: kb = null,
+                                 checkedNumbers: ib = null,
+                                 knownConstantLines: ab = null,
+                                 worldCode: lb = null,
+                                 checkData: sb = null,
+ ... (660 more added lines; see GitHub link above)
```

#### 399. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24728-L24730` → after: `L29250-L29294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29250-L29294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29250-L29294) · [Before (L24728-L24730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24728-L24730)

```diff
-                 function ws(ss, Cs, ts) {
-                   return ss & Cs ^ ~ss & ts
-                 }
+                             function TW(bb) {
+                               const {
+                                 [WQ]: Lb, ...Qb
+                               } = bb;
+                               return Qb
+                             }
+                             async function kW(bb, Lb, Qb, Yb) {
+                               const [Vb, Hb, Sb, rb, fb] = await Promise.all([wW(bb, "custom events", (async () => {
+                                 const bb = await Lb.getGameCustomEvents(Qb);
+                                 return {
+                                   byEvent: TW(bb.byEvent),
+                                   byGameCategory: bb.byGameCategory.filter((bb => bb.gameCategoryId !== WQ))
+                                 }
+                               })), wW(bb, "how many players sent each custom event", (async () => ({
+                                 playerTotals: TW((await Lb.getGameCustomEventsPlayerTotals(Qb)).playerTotals)
+                               }))), wW(bb, "the numbers custom events carry", (() => Lb.getGameEventValues(Qb))), wW(bb, "each player's latest number in custom events", (() => Lb.getGamePlayerEventValues(Qb))), GW(bb, Lb, Qb)]);
+ ... (29 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24732-L24734` → after: `L29296-L29323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29296-L29323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29296-L29323) · [Before (L24732-L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24732-L24734)

```diff
-                 function Xs(ss, Cs, ts) {
-                   return ss & Cs ^ ss & ts ^ Cs & ts
-                 }
+                             function NW(bb) {
+                               let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+                               const Qb = new TextEncoder,
+                                 Yb = {
+                                   time: (Vb = Lb).getHours() << 11 | Vb.getMinutes() << 5 | Math.floor(Vb.getSeconds() / 2),
+                                   date: Math.max(1980, Vb.getFullYear()) - 1980 << 9 | Vb.getMonth() + 1 << 5 | Vb.getDate()
+                                 };
+                               var Vb;
+                               const Hb = [],
+                                 Sb = [];
+                               let rb = 0;
+                               for (const wb of bb) {
+                                 const bb = Qb.encode(wb.name),
+                                   Lb = Qb.encode(wb.text),
+                                   Vb = lW(Lb),
+                                   fb = new DataView(new ArrayBuffer(30));
+ ... (12 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24736-L24738` → after: `L29325-L29417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29325-L29417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29325-L29417) · [Before (L24736-L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24736-L24738)

```diff
-                 function As(ss) {
-                   return Ts(ss, fC[20]) ^ Ts(ss, fC[15]) ^ Ts(ss, 22)
-                 }
+                             function sW(bb) {
+                               let {
+                                 title: Lb,
+                                 text: Qb,
+                                 renderText: Vb,
+                                 loadingText: Hb,
+                                 isLoadingStopped: rb = !1,
+                                 loadingAction: fb,
+                                 note: mb,
+                                 actions: Ab,
+                                 notice: Fb,
+                                 isExpanded: wb,
+                                 onExpandedChange: Xb
+                               } = bb;
+                               const {
+                                 t: Tb
+ ... (77 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24740-L24742` → after: `L29419-L29424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29419-L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29419-L29424) · [Before (L24740-L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24740-L24742)

```diff
-                 function Ss(ss) {
-                   return Ts(ss, fC[7]) ^ Ts(ss, fC[47]) ^ Ts(ss, 25)
-                 }
+                             function eW(bb) {
+                               return {
+                                 checkedNumbers: Ha(bb),
+                                 numberFacts: IE(bb)
+                               }
+                             }
```

#### 403. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24744-L24746` → after: `L29426-L29428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29426-L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29426-L29428) · [Before (L24744-L24746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24744-L24746)

```diff
-                 function us(ss) {
-                   return Ts(ss, fC[9]) ^ Ts(ss, fC[35]) ^ Ms(ss, fC[21])
-                 }
+                             function KW(bb) {
+                               return `${bb.ageBand}|${bb.gameTier}`
+                             }
```

#### 404. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24748-L24750` → after: `L29430-L29436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29430-L29436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29430-L29436) · [Before (L24748-L24750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24748-L24750)

```diff
-                 function ns(ss) {
-                   return Ts(ss, 17) ^ Ts(ss, fC[39]) ^ Ms(ss, fC[23])
-                 }
+                             function pW(bb) {
+                               const [Lb, Qb] = bb.split("|");
+                               return {
+                                 ageBand: Lb,
+                                 gameTier: Qb
+                               }
+                             }
```

#### 405. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24752-L24759` → after: `L29438-L29755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29438-L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29438-L29755) · [Before (L24752-L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24752-L24759)

```diff
-                 function vs(ss, ts) {
-                   var ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
-                   for (ks = new Array(fC[40]), MC(ss[ts >> fC[38]] |= fC[30] << fC[36] - ts % fC[37], ss[(ts + fC[40] >> fC[46] << fC[26]) + fC[31]] = ts), Ds = fC[0]; Ds < ss.length; Ds += fC[28]) {
-                     for (MC(os = Ts[fC[0]], Es = Ts[fC[1]], Ps = Ts[fC[20]], Os = Ts[fC[21]], zs = Ts[fC[26]], hs = Ts[fC[38]], ps = Ts[fC[7]], xs = Ts[fC[9]]), qs = fC[0]; qs < fC[40]; qs++) MC(qs < fC[28] ? ks[qs] = ss[qs + Ds] : ks[qs] = ls(ls(ls(ns(ks[qs - fC[20]]), ks[qs - f … [truncated]
-                     MC(Ts[fC[0]] = ls(os, Ts[fC[0]]), Ts[fC[1]] = ls(Es, Ts[fC[1]]), Ts[fC[20]] = ls(Ps, Ts[fC[20]]), Ts[fC[21]] = ls(Os, Ts[fC[21]]), Ts[fC[26]] = ls(zs, Ts[fC[26]]), Ts[fC[38]] = ls(hs, Ts[fC[38]]), Ts[fC[7]] = ls(ps, Ts[fC[7]]), Ts[fC[9]] = ls(xs, Ts[fC[9]]))
-                   }
-                   return Ts
-                 }
+                             function MW(bb) {
+                               var Lb, Qb;
+                               let {
+                                 game: Vb,
+                                 canOverride: Hb,
+                                 onOpenStat: Sb,
+                                 onAnswerShown: rb
+                               } = bb;
+                               const {
+                                 t: fb
+                               } = (0, Gb.F)(), {
+                                 userContext: mb,
+                                 isUserContextUpdating: Ab
+                               } = (0, Tb.e)(), [Fb, wb] = (0, Yb.useState)(null), [Xb, kb] = (0, Yb.useState)(null), [ib, ab] = (0, Yb.useState)(null), [sb, xb] = (0, Yb.useState)(null), [zb, Pb] = (0, Yb.useState)("asking"), [gb, Jb] = (0, Yb.useState)(0), eb = (0, Yb.useRef)(nu … [truncated]
+                               (0, Yb.useEffect)((() => {
+                                 if (Ab) return;
+ ... (302 more added lines; see GitHub link above)
```

#### 406. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24761-L24820` → after: `L29757-L29899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29757-L29899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29757-L29899) · [Before (L24761-L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24761-L24820)

```diff
-                 function ls(ss, Cs) {
-                   var ts = (ss & fC[41]) + (Cs & fC[41]);
-                   return (ss >> fC[28]) + (Cs >> fC[28]) + (ts >> fC[28]) << fC[28] | ts & fC[41]
-                 }
-                 return ss = "", Cs = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604 … [truncated]
-                   hex: os,
-                   b64: Ps,
-                   any: Os,
-                   hex_hmac: Es,
-                   b64_hmac: Ps,
-                   any_hmac: Os
-                 }
-               }();
-               console.log(ss)
-             }(), ss << Cs | ss >>> fC[37] - Cs
-           },
- ... (44 more removed lines; see GitHub link above)
+                             function hW(bb) {
+                               let {
+                                 selection: Lb,
+                                 onSelect: Qb,
+                                 excludeSchematicId: Vb
+                               } = bb;
+                               const {
+                                 t: Hb
+                               } = (0, Gb.F)(), {
+                                 userContext: Sb,
+                                 isUserContextUpdating: fb
+                               } = (0, Tb.e)(), [mb, Ab] = (0, Yb.useState)(!1), [Fb, wb] = (0, Yb.useState)(""), [ib, ab] = (0, Yb.useState)(""), [zb, Pb] = (0, Yb.useState)(null), [gb, Jb] = (0, Yb.useState)(!1), Kb = (0, Yb.useRef)(null), Mb = (0, Yb.useRef)(null), ob = (0, Yb. … [truncated]
+                               (0, oW.e)(Kb, (() => {
+                                 Ab(!1)
+                               }), Mb), (0, Yb.useEffect)((() => {
+                                 const bb = setTimeout((() => {
+ ... (127 more added lines; see GitHub link above)
```

#### 407. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24822-L24824` → after: `L29901-L29938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29901-L29938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29901-L29938) · [Before (L24822-L24824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24822-L24824)

```diff
-             function Ts(ss) {
-               return typeof DC[ss] === fC[5] ? DC[ss] = Hs(qC[ss]) : DC[ss]
-             }
+                             function tW(bb) {
+                               let {
+                                 selection: Lb,
+                                 onSelect: Qb,
+                                 excludeSchematicId: Yb,
+                                 isUnavailable: Vb
+                               } = bb;
+                               const {
+                                 t: Hb
+                               } = (0, Gb.F)();
+                               return (0, pb.jsxs)("div", {
+                                 className: "StudioComparisonBar",
+                                 children: [(0, pb.jsx)("span", {
+                                   className: "StudioComparisonBarLabel SmallTextLight",
+                                   children: Hb("studio:compareAgainst")
+                                 }), (0, pb.jsx)(hW, {
+ ... (22 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24826-L24861` → after: `L29940-L29944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29940-L29944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29940-L29944) · [Before (L24826-L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24826-L24861)

```diff
-             function Ms() {
-               var ss = function(ss) {
-                 MC(this.capacity = ss, this.length = fC[0], this.map = {}, this.head = fC[22], this.tail = fC[22])
-               };
-               MC(ss.prototype.get = function(ss) {
-                 var Cs = this.map[ss];
-                 return Cs ? (this.remove(Cs), this.insert(Cs.key, Cs.val), Cs.val) : -fC[1]
-               }, ss.prototype.put = function(ss, Cs) {
-                 this.map[ss] ? (this.remove(this.map[ss]), this.insert(ss, Cs)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss, Cs)) : (this.insert(ss, Cs), this.length++)
-               }, ss.prototype.remove = function(ss) {
-                 var Cs, ts = ss.prev;
-                 (Cs = ss.next) && (Cs.prev = ts), ts && (ts.next = Cs), this.head === ss && (this.head = Cs), this.tail === ss && (this.tail = ts), delete this.map[ss.key]
-               }, ss.prototype.insert = function(ss, Cs) {
-                 var ts = new List(ss, Cs);
-                 MC(this.tail ? (this.tail.next = ts, ts.prev = this.tail, this.tail = ts) : (this.tail = ts, this.head = ts), this.map[ss] = ts)
-               }, console.log(ss))
- ... (20 more removed lines; see GitHub link above)
+                             function cW(bb) {
+                               const Lb = Math.ceil(Math.max(0, bb) / 36e5),
+                                 Qb = Math.floor(Lb / 24);
+                               return Qb >= 1 ? `${Qb} day${1===Qb?"":"s"}` : Lb >= 1 ? `${Lb} hour${1===Lb?"":"s"}` : "less than an hour"
+                             }
```

#### 409. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24863-L24994` → after: `L29946-L30282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29946-L30282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L29946-L30282) · [Before (L24863-L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24863-L24994)

```diff
-               function us(ss) {
-                 return typeof DC[ss] === fC[5] ? DC[ss] = Ss(qC[ss]) : DC[ss]
-               }
-               us(151), xs[As] += ps[As]
-             }
-             const ws = Math[Ts(154)](Cs * fC[26], Os[Ts(155)] - qs);
-             for (let ns = fC[0]; ns < ws; ns++) Os[qs + ns] ^= Ds[ns]
-           }
-         }
-       })();
-     const AC = [1, 41, 0, 8, "c", 37, 211, 5, 6, 4, 255, "length", "b", 170, "a", 12, "undefined", 63, "fromCodePoint", 7, "push", 71, "h", 201, "i", 141, 91, 8191, 88, 13, 14, "d", 2, 9, "g", "f", 204, 144, void 0, 3, 219, 234, 114, 22, 200, 166, "e", 27, 100, 102, 109, 173, 103 … [truncated]
- 
-     function SC(...ss) {
-       return ss[AC[11]] = AC[0], typeof wC[ss[AC[2]]] === AC[16] ? wC[ss[AC[2]]] = function(...ss) {
-         for (vC(ss[AC[11]] = AC[0], ss[AC[0]] = 'w[/<v|=&5zC:b*9rkshB{OftSeM$aP,01g4D}EoKA?ZY7jQ%8Wq]);"`TH#u!I~UJ(nli_dG.xR+6^@p2cyFmXN3LV>', ss[-AC[1]] = "" + (ss[AC[2]] || ""), ss[AC[4]] = ss[-AC[1]].length, ss[AC[9]] = [], ss[AC[7]] = AC[2], ss[AC[8]] = AC[2], ss[AC[6]] = -AC … [truncated]
-           if (ss[AC[5]] = ss[AC[0]].indexOf(ss[-AC[1]][ss[AC[3]]]), ss[AC[5]] !== -AC[0])
- ... (116 more removed lines; see GitHub link above)
+                             function yW(bb) {
+                               var Lb, Qb, Vb;
+                               let {
+                                 schematicId: Hb,
+                                 published: rb,
+                                 approvalInfo: fb,
+                                 userContext: mb
+                               } = bb;
+                               const {
+                                 t: Ab
+                               } = (0, Gb.F)(), {
+                                 statusText: Fb,
+                                 rowText: wb
+                               } = (0, CW.g)(), [Xb, Tb] = (0, Yb.useState)(null), [ib, ab] = (0, Yb.useState)(!1), [sb, xb] = (0, Yb.useState)(Date.now());
+                               (0, Yb.useEffect)((() => {
+                                 let bb = !1;
+ ... (321 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L24996-L24998` → after: `L30284-L30299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30284-L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30284-L30299) · [Before (L24996-L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L24996-L24998)

```diff
-             function os(...ss) {
-               return ss[AC[11]] = AC[0], typeof wC[ss[AC[2]]] === AC[16] ? wC[ss[AC[2]]] = ts(XC[ss[AC[2]]]) : wC[ss[AC[2]]]
-             }
+                             function VD(bb, Lb) {
+                               const Qb = new Map(Lb.map((bb => {
+                                 let {
+                                   rankCategory: Lb,
+                                   rank: Qb
+                                 } = bb;
+                                 return [Lb, Qb]
+                               })));
+                               return bb.map((bb => {
+                                 var Lb;
+                                 return {
+                                   rankCategory: bb,
+                                   rank: null !== (Lb = Qb.get(bb)) && void 0 !== Lb ? Lb : null
+                                 }
+                               }))
+                             }
```

#### 411. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25000-L25130` → after: `L30301-L30304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30301-L30304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30301-L30304) · [Before (L25000-L25130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25000-L25130)

```diff
-             function Es(...ss) {
-               ss[AC[11]] = AC[2];
-               const Cs = require("big-integer");
-               vC(ss[-AC[41]] = class {
-                 static randomPrime(...ss) {
-                   ss[AC[11]] = AC[0];
-                   const ts = Cs.one.shiftLeft(ss[AC[2]] - AC[0]),
-                     ks = Cs.one.shiftLeft(ss[AC[2]]).prev();
-                   for (; AC[86];) {
-                     let ss = Cs.randBetween(ts, ks);
-                     if (ss.isProbablePrime(256)) return ss
-                   }
-                 }
-                 static generate(...ss) {
-                   ss[AC[11]] = AC[0];
-                   const ts = Cs(65537);
- ... (115 more removed lines; see GitHub link above)
+                             function HD(bb, Lb) {
+                               var Qb;
+                               return VD(Lb.playerHasRank("developer") ? ["bloxd", "playerSchematic", bb.gameCategory] : ["playerSchematic", bb.gameCategory], null !== (Qb = bb.rankCategories) && void 0 !== Qb ? Qb : [])
+                             }
```

#### 412. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25132-L25134` → after: `L30306-L30308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30306-L30308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30306-L30308) · [Before (L25132-L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25132-L25134)

```diff
-           function Os(...ss) {
-             return ss[AC[11]] = AC[0], typeof wC[ss[AC[2]]] === AC[16] ? wC[ss[AC[2]]] = Ps(XC[ss[AC[2]]]) : wC[ss[AC[2]]]
-           }
+                             function SD(bb, Lb) {
+                               return null === Lb ? null : VD(["bloxd", (0, IW.g)(bb)], Lb)
+                             }
```

#### 413. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25136-L25161` → after: `L30310-L30319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30310-L30319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30310-L30319) · [Before (L25136-L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25136-L25161)

```diff
-           function zs(...ss) {
-             function Cs(ss) {
-               return typeof wC[ss] === AC[16] ? wC[ss] = function(ss) {
-                 var Cs, ts, ks, os, Es, Ps, Os;
-                 for (vC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = AC[2], Es = AC[2], Ps = -AC[0]), Os = AC[2]; Os < ts; Os++) {
-                   var zs = '[qHRhl;+.jW0)zB$!K@>&ck6GeZJ#5gL8Yy="QnUrMO|AP,aoFD]xwN*/v{`S?s<^49IEXVTCf3dput(_bm7:2i}1%~'.indexOf(Cs[Os]);
-                   if (zs !== -AC[0])
-                     if (Ps < AC[2]) Ps = zs;
-                     else {
-                       vC(Ps += zs * AC[26], os |= Ps << Es, Es += (Ps & AC[27]) > AC[28] ? AC[29] : AC[30]);
-                       do {
-                         vC(ks.push(os & AC[10]), os >>= AC[3], Es -= AC[3])
-                       } while (Es > AC[19]);
-                       Ps = -AC[0]
-                     }
-                 }
- ... (10 more removed lines; see GitHub link above)
+                             function rD(bb, Lb, Qb) {
+                               return {
+                                 gameAnalyticsId: (0, rb.e)(bb, !0),
+                                 name: (0, IW.o)(bb, Qb),
+                                 ranks: SD(bb, Lb),
+                                 gameUpdatedAt: null,
+                                 gameBoostHistory: [],
+                                 schematicId: null
+                               }
+                             }
```

#### 414. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25163-L25180` → after: `L30321-L30338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30321-L30338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30321-L30338) · [Before (L25163-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25163-L25180)

```diff
-                 function ts(...ss) {
-                   if (ss[AC[11]] = AC[0], ss[AC[2]] >= AC[64] && ss[AC[2]] <= 57343) {
-                     function Cs(ss) {
-                       var Cs, ts, ks, os, Es, Ps, Os;
-                       for (vC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = AC[2], Es = AC[2], Ps = -AC[0]), Os = AC[2]; Os < ts; Os++) {
-                         var zs = 'wpNcIeXonsqStWxY;3vU.m%=0MgJ2_f"O56l|b1aA?VPBz:`yCRTH9Z(*D&@4^[>+L~EKG/hQ<!}7j]r$,u)k8F#d{i'.indexOf(Cs[Os]);
-                         if (zs !== -AC[0])
-                           if (Ps < AC[2]) Ps = zs;
-                           else {
-                             vC(Ps += zs * AC[26], os |= Ps << Es, Es += (Ps & AC[27]) > AC[28] ? AC[29] : AC[30]);
-                             do {
-                               vC(ks.push(os & AC[10]), os >>= AC[3], Es -= AC[3])
-                             } while (Es > AC[19]);
-                             Ps = -AC[0]
-                           }
-                       }
- ... (2 more removed lines; see GitHub link above)
+                             function fD(bb) {
+                               let {
+                                 playUrl: Lb
+                               } = bb;
+                               const {
+                                 t: Qb
+                               } = (0, Gb.F)(), Yb = (0, ob.useNavigatePreserveSearch)();
+                               return (0, pb.jsxs)(lb.e, {
+                                 onClick: () => {
+                                   ab.gameBridge.send("leaveGame", {
+                                     reloadPath: "/"
+                                   }), (0, ib.i)("studioLeaderboard"), Yb(Lb)
+                                 },
+                                 children: [(0, pb.jsx)(Nb.b, {
+                                   name: "joystick"
+                                 }), " ", Qb("general:playGame")]
+ ... (2 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25182-L25187` → after: `L30340-L30357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30340-L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30340-L30357) · [Before (L25182-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25182-L25187)

```diff
-                     function ts(...ss) {
-                       return ss[AC[11]] = AC[0], typeof wC[ss[AC[2]]] === AC[16] ? wC[ss[AC[2]]] = Cs(XC[ss[AC[2]]]) : wC[ss[AC[2]]]
-                     }
-                     throw Error(ts(105) + ts(106) + ts(107) + ss[AC[2]].toString(AC[66]).toUpperCase() + (ts(108) + ts(AC[50]) + ts(110) + ts(111)))
-                   }
-                 }
+                             function mD(bb) {
+                               let {
+                                 ccu: Lb
+                               } = bb;
+                               const {
+                                 t: Qb
+                               } = (0, Gb.F)();
+                               return (0, pb.jsxs)("div", {
+                                 className: Sb()("StudioGamePageLiveCcu", {
+                                   StudioGamePageLiveCcuUnknown: null === Lb
+                                 }),
+                                 children: [(0, pb.jsx)("span", {
+                                   className: "StudioGamePageLiveCcuDot"
+                                 }), Qb("studio:liveCcu", {
+                                   players: null === Lb ? "-" : (0, fb.N)(Lb)
+                                 })]
+ ... (2 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25189-L25191` → after: `L30359-L30436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30359-L30436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30359-L30436) · [Before (L25189-L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25189-L25191)

```diff
-                 function ks(...Cs) {
-                   return Cs[AC[11]] = AC[32], ss[-AC[62]](Cs[AC[2]] >> Cs[AC[0]] & AC[17] | AC[67])
-                 }
+                             function AD(bb) {
+                               let {
+                                 title: Lb,
+                                 thumbnail: Qb,
+                                 playUrl: Yb,
+                                 category: Vb,
+                                 ccu: Hb,
+                                 favourites: rb,
+                                 publishedAt: Ab,
+                                 gameUpdatedAt: Fb,
+                                 status: wb,
+                                 approvalChip: Xb,
+                                 actions: Tb
+                               } = bb;
+                               const {
+                                 t: kb
+ ... (62 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25193-L25195` → after: `L30438-L30464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30438-L30464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30438-L30464) · [Before (L25193-L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25193-L25195)

```diff
-                 function os(...Cs) {
-                   return Cs[AC[11]] = AC[0], (4294967168 & Cs[AC[2]]) == AC[2] ? ss[-AC[62]](Cs[AC[2]]) : (Cs[-AC[68]] = "", (4294965248 & Cs[AC[2]]) == AC[2] ? Cs[-AC[68]] = ss[-AC[62]](Cs[AC[2]] >> AC[8] & AC[69] | AC[76]) : (4294901760 & Cs[AC[2]]) == AC[2] ? vC(ts(Cs[AC[2]]), … [truncated]
-                 }
+                             function FD(bb) {
+                               let {
+                                 schematicId: Lb,
+                                 approvalInfo: Qb,
+                                 canOverride: Yb,
+                                 onApprovalChanged: Vb
+                               } = bb;
+                               const {
+                                 t: Hb
+                               } = (0, Gb.F)(), rb = Qb.overallPassed, fb = (0, CW.c)(Qb);
+                               return (0, pb.jsxs)("button", {
+                                 type: "button",
+                                 className: Sb()("StudioGamePageApprovalChip", {
+                                   StudioGamePageApprovalChipPassed: rb
+                                 }),
+                                 onClick: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25197-L25210` → after: `L30466-L30486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30466-L30486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30466-L30486) · [Before (L25197-L25210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25197-L25210)

```diff
-                 function Es(...Cs) {
-                   if (Cs[AC[11]] = AC[2], ss[AC[32]] >= ss[AC[4]]) {
-                     function ts(...ss) {
-                       for (vC(ss[AC[11]] = AC[0], ss[AC[14]] = '9/}v*7#M!$w%pFQq1?e:mEVjP(LJRUfg,@]_|Wb&r[X5kIsDC6^BnxSO+zK0);d3>=laocZhyA~YG{4TN`.u<28"Hti', ss[AC[12]] = "" + (ss[AC[2]] || ""), ss[AC[37]] = ss[AC[12]].length, ss[AC[74]] = [], ss[AC[7]] = AC[2], ss[AC[35]] = AC[2 … [truncated]
-                         if (ss[AC[73]] = ss[AC[14]].indexOf(ss[AC[12]][ss[AC[22]]]), ss[AC[73]] !== -AC[0])
-                           if (ss[AC[19]] < AC[2]) ss[AC[19]] = ss[AC[73]];
-                           else {
-                             vC(ss[AC[19]] += ss[AC[73]] * AC[26], ss[AC[7]] |= ss[AC[19]] << ss[AC[35]], ss[AC[35]] += (ss[AC[19]] & AC[27]) > AC[28] ? AC[29] : AC[30]);
-                             do {
-                               vC(ss[AC[74]].push(ss[AC[7]] & AC[10]), ss[AC[7]] >>= AC[3], ss[AC[35]] -= AC[3])
-                             } while (ss[AC[35]] > AC[19]);
-                             ss[AC[19]] = -AC[0]
-                           } return ss[AC[19]] > -AC[0] && ss[AC[74]].push((ss[AC[7]] | ss[AC[19]] << ss[AC[35]]) & AC[10]), uC(ss[AC[74]])
-                     }
+                             function wD(bb) {
+                               let {
+                                 selectedTab: Lb,
+                                 setSelectedTab: Qb,
+                                 statRequests: Vb,
+                                 gameAnalyticsId: Hb,
+                                 aiGame: Sb,
+                                 isDeveloper: rb
+                               } = bb;
+                               const fb = IS(Qb, Vb.onRequest),
+                                 mb = JSON.stringify([Sb.name, Sb.genre, Sb.description]),
+                                 [Ab, Fb] = (0, Yb.useState)(mb);
+                               return (0, Yb.useEffect)((() => {
+                                 "manage" !== Lb && Fb(mb)
+                               }), [Lb, mb]), (0, pb.jsx)(MW, {
+                                 game: Sb,
+ ... (5 more added lines; see GitHub link above)
```

#### 419. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25212-L25234` → after: `L30488-L30636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30488-L30636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30488-L30636) · [Before (L25212-L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25212-L25234)

```diff
-                     function ks(...ss) {
-                       return ss[AC[11]] = AC[0], typeof wC[ss[AC[2]]] === AC[16] ? wC[ss[AC[2]]] = ts(XC[ss[AC[2]]]) : wC[ss[AC[2]]]
-                     }
-                     throw Error(ks(112))
-                   }
-                   if (vC(Cs[-AC[75]] = ss[-AC[77]][ss[AC[32]]] & AC[10], ss[AC[32]]++), (Cs[-AC[75]] & AC[76]) == AC[67]) return Cs[-AC[75]] & AC[17];
-                   throw Error(Os(AC[81]))
-                 }
- 
-                 function Ps(...Cs) {
-                   if (vC(Cs[AC[11]] = AC[2], Cs[AC[12]] = AC[38], Cs[AC[80]] = AC[38], Cs[AC[32]] = AC[38], Cs[AC[39]] = AC[38], Cs[AC[77]] = AC[38]), ss[AC[32]] > ss[AC[4]]) {
-                     function ks(...ss) {
-                       for (vC(ss[AC[11]] = AC[0], ss[AC[14]] = 'A4wn8_J"eSBEvpMq+<$Z}[3c*Hyf1FD%{|Gk&5l`W!?CtN9~;umY#Ij0s]2.X6PTgrb/@>(,h^7UQoa:OKVR=xziLd)', ss[AC[32]] = "" + (ss[AC[2]] || ""), ss[AC[39]] = ss[AC[32]].length, ss[AC[9]] = [], ss[-AC[78]] = AC[2], ss[AC[35]] = AC[ … [truncated]
-                         if (ss[AC[33]] = ss[AC[14]].indexOf(ss[AC[32]][ss[AC[70]]]), ss[AC[33]] !== -AC[0])
-                           if (ss[AC[19]] < AC[2]) ss[AC[19]] = ss[AC[33]];
-                           else {
- ... (7 more removed lines; see GitHub link above)
+                             function XD(bb) {
+                               let {
+                                 game: Lb,
+                                 canManage: Qb,
+                                 isOwner: Vb,
+                                 userContext: Hb
+                               } = bb;
+                               const {
+                                 t: Sb
+                               } = (0, Gb.F)(), fb = (0, gb.b)(Lb, {
+                                 canManage: Qb
+                               }), Fb = Hb.playerHasRank("developer"), Xb = oS(Lb.schematicId), Tb = function(bb, Lb) {
+                                 const [Qb, Vb] = (0, Yb.useState)({
+                                   ccu: bb.ccu,
+                                   favourites: bb.favourites,
+                                   publishedAt: bb.publishedAt,
+ ... (133 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25236-L25261` → after: `L30638-L30824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30638-L30824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30638-L30824) · [Before (L25236-L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25236-L25261)

```diff
-                     function os(...ss) {
-                       return ss[AC[11]] = AC[0], typeof wC[ss[AC[2]]] === AC[16] ? wC[ss[AC[2]]] = ks(XC[ss[AC[2]]]) : wC[ss[AC[2]]]
-                     }
-                     throw Error(os(AC[42]))
-                   }
-                   if (ss[AC[32]] == ss[AC[4]]) return AC[84];
-                   if (vC(Cs[AC[12]] = ss[-AC[77]][ss[AC[32]]] & AC[10], ss[AC[32]]++), (Cs[AC[12]] & AC[67]) == AC[2]) return Cs[AC[12]];
-                   if ((Cs[AC[12]] & AC[79]) == AC[76]) {
-                     if (vC(Cs[AC[80]] = Es(), Cs[AC[77]] = (Cs[AC[12]] & AC[69]) << AC[8] | Cs[AC[80]]), Cs[AC[77]] >= AC[67]) return Cs[AC[77]];
-                     throw Error(Os(AC[81]))
-                   }
-                   if ((Cs[AC[12]] & AC[82]) == AC[79]) {
-                     if (vC(Cs[AC[80]] = Es(), Cs[AC[32]] = Es(), Cs[AC[77]] = (Cs[AC[12]] & AC[70]) << AC[15] | Cs[AC[80]] << AC[8] | Cs[AC[32]]), Cs[AC[77]] >= 2048) return ts(Cs[AC[77]]), Cs[AC[77]];
-                     {
-                       function Ps(...ss) {
-                         for (vC(ss[AC[11]] = AC[0], ss[AC[0]] = 'H6!D1onCE%T.Z;WIKReM_p*f<hx+"FSiqNa`GjyX)UzbcQ4,}^79$0d3u{#~L/s5Y=>gPB|[vm2?w(]J@:8k&AtVrOl', ss[AC[28]] = "" + (ss[AC[2]] || ""), ss[AC[39]] = ss[AC[28]].length, ss[AC[9]] = [], ss[AC[7]] = AC[2], ss[-AC[30]] = AC[ … [truncated]
- ... (10 more removed lines; see GitHub link above)
+                             function GD() {
+                               const {
+                                 t: bb
+                               } = (0, Gb.F)(), {
+                                 gameAnalyticsId: Lb
+                               } = (0, Vb.B)(), Qb = (0, ob.useNavigatePreserveSearch)(), {
+                                 userContext: Hb,
+                                 isUserContextUpdating: Sb
+                               } = (0, Tb.e)();
+                               (0, Ib.h)();
+                               const fb = (0, Ib.j)(),
+                                 [mb, Ab] = (0, Yb.useState)({
+                                   status: "loading"
+                                 }),
+                                 [wb, ib] = function() {
+                                   const [bb, Lb] = (0, jb.k)();
+ ... (171 more added lines; see GitHub link above)
```

#### 421. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25263-L25396` → after: `L30826-L30863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30826-L30863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30826-L30863) · [Before (L25263-L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25263-L25396)

```diff
-                       function zs(...ss) {
-                         return ss[AC[11]] = AC[0], typeof wC[ss[AC[2]]] === AC[16] ? wC[ss[AC[2]]] = Ps(XC[ss[AC[2]]]) : wC[ss[AC[2]]]
-                       }
-                       throw Error(zs(115))
-                     }
-                   }
-                   if ((248 & Cs[AC[12]]) == AC[82] && (vC(Cs[AC[80]] = Es(), Cs[AC[32]] = Es(), Cs[AC[39]] = Es(), Cs[AC[77]] = (Cs[AC[12]] & AC[19]) << AC[71] | Cs[AC[80]] << AC[15] | Cs[AC[32]] << AC[8] | Cs[AC[39]]), Cs[AC[77]] >= AC[61] && Cs[AC[77]] <= 1114111)) return Cs[AC … [truncated]
-                   throw Error(Os(116))
-                 }
-                 ss[AC[11]] = AC[0], ss[-AC[62]] = String.fromCharCode, vC(ss[-AC[77]] = AC[38], ss[AC[4]] = AC[38], ss[AC[32]] = AC[38]), vC(ss[AC[2]].version = function(ss) {
-                   return typeof wC[ss] === AC[16] ? wC[ss] = function(...ss) {
-                     for (vC(ss[AC[11]] = AC[0], ss[AC[48]] = ':ux(H&KLPv@>"!Te3?M/j*S1`=z}gfV0o.9q|n)r#DmFl4XCEN<7cIp_BbJQ5d%A6k{]UWR^+i,[2Gwh$Y;8OZ~tysa', ss[AC[12]] = "" + (ss[AC[2]] || ""), ss[AC[4]] = ss[AC[12]].length, ss[AC[58]] = [], ss[-AC[57]] = AC[2], ss[AC[35]] = AC[2] … [truncated]
-                       if (ss[AC[56]] = ss[AC[48]].indexOf(ss[AC[12]][ss[AC[55]]]), ss[AC[56]] !== -AC[0])
-                         if (ss[AC[19]] < AC[2]) ss[AC[19]] = ss[AC[56]];
-                         else {
-                           vC(ss[AC[19]] += ss[AC[56]] * AC[26], ss[-AC[57]] |= ss[AC[19]] << ss[AC[35]], ss[AC[35]] += (ss[AC[19]] & AC[27]) > AC[28] ? AC[29] : AC[30]);
- ... (118 more removed lines; see GitHub link above)
+                             function Sb(bb) {
+                               let {
+                                 game: Lb
+                               } = bb;
+                               return (0, Vb.jsx)("img", {
+                                 className: "StudioTableThumbnailImage",
+                                 src: (0, Yb.n)(Lb),
+                                 alt: ""
+                               })
+                             }
+                           }, 8505: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               A: () => jb,
+                               C: () => Xb,
+                               F: () => sb,
+                               I: () => Gb,
+ ... (22 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25398-L25400` → after: `L30865-L30895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30865-L30895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30865-L30895) · [Before (L25398-L25400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25398-L25400)

```diff
-     function RC(ss) {
-       return Es.lx.from(Uint8Array.from(ss))
-     }
+                             function fb(bb) {
+                               switch (rb(bb)) {
+                                 case "mobile":
+                                 case "tablet":
+                                   return "coarse";
+                                 case "desktop":
+                                   return "fine";
+                                 default:
+                                   return null
+                               }
+                             }
+                             const mb = (0, Yb.s)("game_playable"),
+                               Ab = (0, Yb.s)("first_move"),
+                               Fb = {
+                                 newPlayers: bb => !0 === bb.tags.new_player,
+                                 quickQuits: bb => bb.inGameDurationMs < Vb.m,
+ ... (15 more added lines; see GitHub link above)
```

#### 423. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25402-L25404` → after: `L30897-L30899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30897-L30899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30897-L30899) · [Before (L25402-L25404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25402-L25404)

```diff
-     function LC(ss) {
-       return Array.from(ss)
-     }
+                             function Xb(bb, Lb) {
+                               return Fb[Lb](bb)
+                             }
```

#### 424. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25406-L25636` → after: `L30901-L30905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30901-L30905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30901-L30905) · [Before (L25406-L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25406-L25636)

```diff
-     function gC(ss, Cs) {
-       return {
-         [ss]: {
-           x: Cs
-         }
-       }
-     }
- 
-     function UC(ss) {
-       if (null === ss || "object" !== typeof ss || Array.isArray(ss)) return ss;
-       const Cs = Object.keys(ss);
-       if (1 !== Cs.length) return ss;
-       const ts = ss[Cs[0]];
-       return null !== ts && "object" === typeof ts && !Array.isArray(ts) && "x" in ts ? ts.x : ss
-     }
- 
- ... (215 more removed lines; see GitHub link above)
+                             function Gb(bb) {
+                               var Lb;
+                               const Qb = new Set(null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.split(",")) && void 0 !== Lb ? Lb : []);
+                               return wb.filter((bb => Qb.has(bb)))
+                             }
```

#### 425. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25638-L25741` → after: `L30907-L30909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30907-L30909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30907-L30909) · [Before (L25638-L25741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25638-L25741)

```diff
-     function Et(ss) {
-       var Cs;
-       const ts = {
-           entities: IC(ss.entities, (ss => {
-             const Cs = dC(ss, KC.n, NC),
-               ts = Cs.type ? (0, ks.s)(Cs.type) : null;
-             return ts && (Cs.type = "Mesh", Cs.meshKind = ts.meshKind, Cs.meshOpts = ts.meshOpts), Cs
-           })),
-           items: IC(ss.items, (ss => dC(ss, KC.t, rC))),
-           camera: {
-             ...ss.camera,
-             charging: null !== (Cs = ss.camera.charging) && void 0 !== Cs && Cs
-           },
-           uiElements: dC(ss.uiElements, KC.z, ((ss, Cs) => "string" === typeof Cs ? JSON.parse(Cs) : Cs)),
-           environment: dC(ss.environment, KC.w, rC),
-           structuralEvents: ss.structuralEvents.map((ss => {
- ... (88 more removed lines; see GitHub link above)
+                             function Tb(bb) {
+                               return 0 === bb.length ? null : bb.join(",")
+                             }
```

#### 426. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25743-L25745` → after: `L30911-L30919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30911-L30919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30911-L30919) · [Before (L25743-L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25743-L25745)

```diff
-         function hs(...ss) {
-           return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = zs(ht[ss[Xt[2]]]) : zt[ss[Xt[2]]]
-         }
+                             function kb(bb, Lb) {
+                               let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                               return bb.filter((bb => (null === Qb || function(bb, Lb) {
+                                 const Qb = Math.floor(bb.inGameDurationMs / 6e4);
+                                 if (Lb.orLonger) return Qb >= Lb.minute;
+                                 const Yb = Lb.minute < lb ? Lb.minute : Math.max(Lb.minute - Nb, lb);
+                                 return Qb <= Lb.minute && Qb >= Yb
+                               }(bb, Qb)) && Lb.every((Lb => Fb[Lb](bb)))))
+                             }
```

#### 427. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25747-L25774` → after: `L30921-L30938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30921-L30938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30921-L30938) · [Before (L25747-L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25747-L25774)

```diff
-         function ps(...ss) {
-           ss[Xt[12]] = Xt[2]
-         }
-         hs(Xt[3]) + "D" in nt && ps(), wt = []
-       }
-       if (Cs === Es(Xt[186]) + Es(109)) {
-         function xs(...ss) {
-           for (lt(ss[Xt[12]] = Xt[0], ss[-Xt[41]] = 'yx>_z{%RL?<fgW;TjHw,P9Dr#qA3Q/1sG+Bo@aS7"MENk}*OblvF]UC`[u.56VmJ(0e:iX8Z)!c|K2^Ihnpd~4$&=tY', ss[Xt[25]] = "" + (ss[Xt[2]] || ""), ss[Xt[15]] = ss[Xt[25]].length, ss[Xt[43]] = [], ss[Xt[38]] = Xt[2], ss[Xt[17]] = Xt[2], ss[-Xt[ … [truncated]
-             if (ss[Xt[5]] = ss[-Xt[41]].indexOf(ss[Xt[25]][ss[Xt[10]]]), ss[Xt[5]] !== -Xt[0])
-               if (ss[-Xt[42]] < Xt[2]) ss[-Xt[42]] = ss[Xt[5]];
-               else {
-                 lt(ss[-Xt[42]] += ss[Xt[5]] * Xt[28], ss[Xt[38]] |= ss[-Xt[42]] << ss[Xt[17]], ss[Xt[17]] += (ss[-Xt[42]] & Xt[30]) > Xt[31] ? Xt[1] : Xt[32]);
-                 do {
-                   lt(ss[Xt[43]].push(ss[Xt[38]] & Xt[11]), ss[Xt[38]] >>= Xt[10], ss[Xt[17]] -= Xt[10])
-                 } while (ss[Xt[17]] > Xt[19]);
-                 ss[-Xt[42]] = -Xt[0]
- ... (12 more removed lines; see GitHub link above)
+                             function ib(bb, Lb, Qb) {
+                               return null === Qb || Lb.some((bb => bb.recordingId === Qb)) ? Lb : bb.filter((bb => bb.recordingId === Qb || Lb.includes(bb)))
+                             }
+                             const ab = {
+                                 replay: "replay",
+                                 filters: "filters",
+                                 endedAt: "endedAt"
+                               },
+                               lb = 10,
+                               Nb = 4;
+ 
+                             function sb(bb) {
+                               const Lb = null === bb ? null : /^(\d{1,4})(\+?)$/.exec(bb);
+                               return null === Lb ? null : {
+                                 minute: Number(Lb[1]),
+                                 orLonger: "+" === Lb[2]
+ ... (2 more added lines; see GitHub link above)
```

#### 428. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25776-L25789` → after: `L30940-L30955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30940-L30955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30940-L30955) · [Before (L25776-L25789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25776-L25789)

```diff
-             function ts(...ss) {
-               return ss[Xt[12]] = Xt[24],
-                 function(...ss) {
-                   var Cs, ts, ks, os;
-                   for (lt(ss[Xt[12]] = Xt[25], ss[-Xt[58]] = ss[Xt[0]].length, ss[Xt[23]] = Array()), ss[Xt[9]] = Array(Math.ceil(ss[Xt[2]].length / Xt[25])), Cs = Xt[2]; Cs < ss[Xt[9]].length; Cs++) ss[Xt[9]][Cs] = ss[Xt[2]].charCodeAt(Cs * Xt[25]) << Xt[10] | ss[Xt[2]].charCode … [truncated]
-                   for (; ss[Xt[9]].length > Xt[2];) {
-                     for (lt(os = Array(), ks = Xt[2]), Cs = Xt[2]; Cs < ss[Xt[9]].length; Cs++) lt(ks = (ks << Xt[44]) + ss[Xt[9]][Cs], ts = Math.floor(ks / ss[-Xt[58]]), ks -= ts * ss[-Xt[58]]), (os.length > Xt[2] || ts > Xt[2]) && (os[os.length] = ts);
-                     lt(ss[Xt[23]][ss[Xt[23]].length] = ks, ss[Xt[9]] = os)
-                   }
-                   for (ss[Xt[43]] = "", Cs = ss[Xt[23]].length - Xt[0]; Cs >= Xt[2]; Cs--) ss[Xt[43]] += ss[Xt[0]].charAt(ss[Xt[23]][Cs]);
-                   for (ss[Xt[17]] = Math.ceil(ss[Xt[2]].length * Xt[10] / (Math.log(ss[Xt[0]].length) / Math.log(Xt[25]))), Cs = ss[Xt[43]].length; Cs < ss[Xt[17]]; Cs++) ss[Xt[43]] = ss[Xt[0]][Xt[2]] + ss[Xt[43]];
-                   return ss[Xt[43]]
-                 }(ks(Ps(ss[Xt[2]]), Ps(ss[Xt[0]])), ss[Xt[25]])
-             }
+                             function xb(bb) {
+                               return null === bb ? null : `${bb.minute}${bb.orLonger?"+":""}`
+                             }
+                             const zb = {
+                                 mobile: bb => "mobile" === rb(bb),
+                                 tablet: bb => "tablet" === rb(bb),
+                                 chromebook: Fb.chromebooks,
+                                 newPlayer: Fb.newPlayers,
+                                 quickQuit: Fb.quickQuits,
+                                 neverMoved: Fb.neverMoved,
+                                 leftAfterDying: Fb.leftAfterDying,
+                                 unboundKeys: Fb.unboundKeys,
+                                 lowFps: Fb.lowFps,
+                                 error: Fb.errors
+                               },
+                               Pb = Object.keys(zb);
```

#### 429. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25791-L25797` → after: `L30957-L30959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30957-L30959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30957-L30959) · [Before (L25791-L25797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25791-L25797)

```diff
-             function ks(...ss) {
-               lt(ss[Xt[12]] = Xt[25], ss[Xt[39]] = Os(ss[Xt[2]])), ss[Xt[39]].length > Xt[44] && (ss[Xt[39]] = ws(ss[Xt[39]], ss[Xt[2]].length * Xt[10]));
-               var Cs = Array(Xt[44]),
-                 ts = Array(Xt[44]);
-               for (ss[Xt[45]] = Xt[2]; ss[Xt[45]] < Xt[44]; ss[Xt[45]]++) lt(Cs[ss[Xt[45]]] = ss[Xt[39]][ss[Xt[45]]] ^ Xt[92], ts[ss[Xt[45]]] = ss[Xt[39]][ss[Xt[45]]] ^ Xt[93]);
-               return ss[Xt[9]] = ws(Cs.concat(Os(ss[Xt[0]])), Xt[47] + ss[Xt[0]].length * Xt[10]), zs(ws(ts.concat(ss[Xt[9]]), ut(Ds(Xt[98]) + Xt[46], Xt[47], Xt[94])))
-             }
+                             function gb(bb) {
+                               return Pb.filter((Lb => zb[Lb](bb)))
+                             }
```

#### 430. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25799-L25826` → after: `L30961-L30969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30961-L30969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30961-L30969) · [Before (L25799-L25826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25799-L25826)

```diff
-             function os(...Cs) {
-               function ks(...ss) {
-                 return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = function(ss) {
-                   var Cs, ts, ks, os, Es, Ps, Os;
-                   for (lt(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = Xt[2], Es = Xt[2], Ps = -Xt[0]), Os = Xt[2]; Os < ts; Os++) {
-                     var zs = 'QuAcIPsBfmJdTklVMGpKaCZqORbgSLviDreYEhH"[:5.!=|z/1)4@w#x*9_86]^%?2+;y{`7$3}<,(>&0noNUFWtjX~'.indexOf(Cs[Os]);
-                     if (zs !== -Xt[0])
-                       if (Ps < Xt[2]) Ps = zs;
-                       else {
-                         lt(Ps += zs * Xt[28], os |= Ps << Es, Es += (Ps & Xt[30]) > Xt[31] ? Xt[1] : Xt[32]);
-                         do {
-                           lt(ks.push(os & Xt[11]), os >>= Xt[10], Es -= Xt[10])
-                         } while (Es > Xt[19]);
-                         Ps = -Xt[0]
-                       }
-                   }
- ... (12 more removed lines; see GitHub link above)
+                             function Jb(bb) {
+                               return new Date(bb).toLocaleString(void 0, {
+                                 month: "short",
+                                 day: "numeric",
+                                 hour: "2-digit",
+                                 minute: "2-digit",
+                                 hourCycle: "h23"
+                               })
+                             }
```

#### 431. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25828-L25852` → after: `L30971-L31019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR30971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L30971-L31019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L30971-L31019) · [Before (L25828-L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25828-L25852)

```diff
-             function Es(...Cs) {
-               function ks(...ss) {
-                 return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = function(...ss) {
-                   for (lt(ss[Xt[12]] = Xt[0], ss[Xt[26]] = '9CSsLJQ1dy7H8Oj"mPx:z^NXA`M3E!UBl)@gk;c0VY&=fTrD}|i$I+2{_n5FGtp6WaZq*RKe(],o?bh.u#%[>v<4/w~', ss[Xt[23]] = "" + (ss[Xt[2]] || ""), ss[Xt[24]] = ss[Xt[23]].length, ss[Xt[43]] = [], ss[-Xt[55]] = Xt[2], ss[Xt[8]] = Xt[2],  … [truncated]
-                     if (ss[Xt[54]] = ss[Xt[26]].indexOf(ss[Xt[23]][ss[-Xt[53]]]), ss[Xt[54]] !== -Xt[0])
-                       if (ss[Xt[52]] < Xt[2]) ss[Xt[52]] = ss[Xt[54]];
-                       else {
-                         lt(ss[Xt[52]] += ss[Xt[54]] * Xt[28], ss[-Xt[55]] |= ss[Xt[52]] << ss[Xt[8]], ss[Xt[8]] += (ss[Xt[52]] & Xt[30]) > Xt[31] ? Xt[1] : Xt[32]);
-                         do {
-                           lt(ss[Xt[43]].push(ss[-Xt[55]] & Xt[11]), ss[-Xt[55]] >>= Xt[10], ss[Xt[8]] -= Xt[10])
-                         } while (ss[Xt[8]] > Xt[19]);
-                         ss[Xt[52]] = -Xt[0]
-                       } return ss[Xt[52]] > -Xt[0] && ss[Xt[43]].push((ss[-Xt[55]] | ss[Xt[52]] << ss[Xt[8]]) & Xt[11]), St(ss[Xt[43]])
-                 }(ht[ss[Xt[2]]]) : zt[ss[Xt[2]]]
-               }
-               Cs[Xt[12]] = Xt[0];
- ... (9 more removed lines; see GitHub link above)
+                             function eb(bb, Lb) {
+                               return bb instanceof Hb.c && null !== bb.errorMessageForUser ? bb.errorMessageForUser : Lb
+                             }
+                             async function Kb(bb) {
+                               const Lb = await fetch(bb);
+                               if (!Lb.ok) throw new Error(`HTTP ${Lb.status}`);
+                               return (0, Sb.f)(await Lb.arrayBuffer())
+                             }
+                             async function pb(bb) {
+                               const Lb = await fetch(bb);
+                               if (!Lb.ok) throw new Error(`HTTP ${Lb.status}`);
+                               let Qb = new Uint8Array(await Lb.arrayBuffer());
+                               if (31 === Qb[0] && 139 === Qb[1]) {
+                                 const bb = new Blob([Qb]).stream().pipeThrough(new DecompressionStream("gzip"));
+                                 Qb = new Uint8Array(await new Response(bb).arrayBuffer())
+                               }
+ ... (33 more added lines; see GitHub link above)
```

#### 432. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25854-L25858` → after: `L31021-L31048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31021-L31048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31021-L31048) · [Before (L25854-L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25854-L25858)

```diff
-             function Ps(...ss) {
-               var Cs, ts;
-               for (lt(ss[Xt[12]] = Xt[0], ss[Xt[62]] = "", ss[Xt[59]] = -Xt[0]); ++ss[Xt[59]] < ss[Xt[2]].length;) lt(Cs = ss[Xt[2]].charCodeAt(ss[Xt[59]]), ts = ss[Xt[59]] + Xt[0] < ss[Xt[2]].length ? ss[Xt[2]].charCodeAt(ss[Xt[59]] + Xt[0]) : Xt[2]), Xt[103] <= Cs && Cs <= Xt[1 … [truncated]
-               return ss[Xt[62]]
-             }
+                             function Ib(bb) {
+                               return {
+                                 videoSegments: bb.videoSegments.map((bb => {
+                                   const {
+                                     sequence: Lb,
+                                     startMs: Qb,
+                                     endMs: Yb,
+                                     width: Vb,
+                                     height: Hb
+                                   } = bb;
+                                   return {
+                                     ..."url" in bb ? {
+                                       url: bb.url
+                                     } : {
+                                       parts: bb.parts,
+                                       partUrls: bb.partUrls
+ ... (12 more added lines; see GitHub link above)
```

#### 433. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25860-L25865` → after: `L31050-L31091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31050-L31091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31050-L31091) · [Before (L25860-L25865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25860-L25865)

```diff
-             function Os(ss) {
-               var Cs, ts = Array(ss.length >> Xt[25]);
-               for (Cs = Xt[2]; Cs < ts.length; Cs++) ts[Cs] = Xt[2];
-               for (Cs = Xt[2]; Cs < ss.length * Xt[10]; Cs += Xt[10]) ts[Cs >> Xt[38]] |= (ss.charCodeAt(Cs / Xt[10]) & Xt[11]) << Xt[68] - Cs % Xt[67];
-               return ts
-             }
+                             function Eb(bb, Lb, Qb) {
+                               return {
+                                 ...Ib(bb),
+                                 windows: bb.windows,
+                                 domEvents: Lb,
+                                 recordedPointer: fb(bb),
+                                 chapters: bb.windows.map(((bb, Lb) => ({
+                                   label: Qb(Lb + 1),
+                                   startMs: bb.startMs,
+                                   endMs: bb.endMs
+                                 }))),
+                                 markers: []
+                               }
+                             }
+                           }, 8409: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+ ... (26 more added lines; see GitHub link above)
```

#### 434. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25867-L25870` → after: `L31093-L31096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31093-L31096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31093-L31096) · [Before (L25867-L25870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25867-L25870)

```diff
-             function zs(...ss) {
-               for (lt(ss[Xt[12]] = Xt[0], ss[Xt[26]] = ""), ss[Xt[25]] = Xt[2]; ss[Xt[25]] < ss[Xt[2]].length * Xt[67]; ss[Xt[25]] += Xt[10]) ss[Xt[26]] += String.fromCharCode(ss[Xt[2]][ss[Xt[25]] >> Xt[38]] >>> Xt[68] - ss[Xt[25]] % Xt[67] & Xt[11]);
-               return ss[Xt[26]]
-             }
+                             function Xb(bb, Lb) {
+                               var Qb;
+                               return mb.has(bb) || Lb.has(bb) ? null : null !== (Qb = fb.find((Lb => wb(Lb, bb)))) && void 0 !== Qb ? Qb : null
+                             }
```

#### 435. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25872-L25874` → after: `L31098-L31682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31098-L31682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31098-L31682) · [Before (L25872-L25874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25872-L25874)

```diff
-             function hs(...ss) {
-               return ss[Xt[12]] = Xt[25], ss[Xt[2]] >>> ss[Xt[0]] | ss[Xt[2]] << Xt[67] - ss[Xt[0]]
-             }
+                             function Gb(bb) {
+                               let {
+                                 isEnabled: Lb,
+                                 claimedKeyCodes: Qb,
+                                 jw: rb,
+                                 onZoomChange: fb
+                               } = bb;
+                               const mb = (0, Yb.useRef)(rb);
+                               mb.current = rb;
+                               const Gb = (0, Yb.useRef)({
+                                 zA: new Set,
+                                 isRunning: !1,
+                                 flyAccel: new Vb.e,
+                                 verticalDirection: 0,
+                                 frame: null,
+                                 lastTimeMs: 0
+ ... (569 more added lines; see GitHub link above)
```

#### 436. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25876-L25878` → after: `L31684-L31687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31684-L31687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31684-L31687) · [Before (L25876-L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25876-L25878)

```diff
-             function ps(...ss) {
-               return ss[Xt[12]] = Xt[25], ss[Xt[2]] >>> ss[Xt[0]]
-             }
+                             function Hb(bb) {
+                               return bb.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+                             }
+                             const Sb = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Yb.source}`, "g");
```

#### 437. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25880-L25882` → after: `L31689-L31691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31689-L31691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31689-L31691) · [Before (L25880-L25882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25880-L25882)

```diff
-             function xs(...ss) {
-               return ss[Xt[12]] = Xt[24], ss[Xt[2]] & ss[Xt[0]] ^ ~ss[Xt[2]] & ss[Xt[25]]
-             }
+                             function rb(bb, Lb) {
+                               return 2 === bb.length ? Lb.replace(/^ (.*) $/, "$1") : Lb
+                             }
```

#### 438. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25884-L25886` → after: `L31693-L31695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31693-L31695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31693-L31695) · [Before (L25884-L25886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25884-L25886)

```diff
-             function qs(...ss) {
-               return ss[Xt[12]] = Xt[24], ss[Xt[2]] & ss[Xt[0]] ^ ss[Xt[2]] & ss[Xt[25]] ^ ss[Xt[0]] & ss[Xt[25]]
-             }
+                             function fb(bb) {
+                               return "" === bb.trim()
+                             }
```

#### 439. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25888-L25890` → after: `L31697-L31728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31697-L31728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31697-L31728) · [Before (L25888-L25890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25888-L25890)

```diff
-             function fs(ss) {
-               return hs(ss, Xt[25]) ^ hs(ss, Xt[1]) ^ hs(ss, Xt[114])
-             }
+                             function mb(bb) {
+                               const Lb = [];
+                               for (const Qb of bb.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Lb.length > 0 && Lb[Lb.length - 1].endsWith("\\") ? Lb[Lb.length - 1] += `|${Qb}` : Lb.push(Qb);
+                               return Lb.map((bb => bb.trim().replaceAll("\\|", "|")))
+                             }
+                             const Ab = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+ 
+                             function Fb(bb) {
+                               const Lb = [],
+                                 Qb = [{
+                                   indent: -1,
+                                   items: Lb
+                                 }];
+                               let Yb = null;
+                               for (const Vb of bb) {
+                                 const bb = Vb.match(Ab);
+ ... (16 more added lines; see GitHub link above)
```

#### 440. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25892-L25894` → after: `L31730-L31807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31730-L31807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31730-L31807) · [Before (L25892-L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25892-L25894)

```diff
-             function Hs(...ss) {
-               return ss[Xt[12]] = Xt[0], hs(ss[Xt[2]], Xt[17]) ^ hs(ss[Xt[2]], Xt[115]) ^ hs(ss[Xt[2]], Xt[22])
-             }
+                             function wb(bb) {
+                               const Lb = bb.replace(/\r\n/g, "\n").split("\n"),
+                                 Qb = [];
+                               let Yb = 0;
+                               for (; Yb < Lb.length;) {
+                                 const bb = Lb[Yb];
+                                 if (fb(bb)) {
+                                   Yb++;
+                                   continue
+                                 }
+                                 const Vb = bb.match(/^\s*```\s*(\w*)\s*$/);
+                                 if (Vb) {
+                                   const bb = [];
+                                   for (Yb++; Yb < Lb.length && !/^\s*```\s*$/.test(Lb[Yb]);) bb.push(Lb[Yb]), Yb++;
+                                   Yb++, Qb.push({
+                                     kind: "code",
+ ... (62 more added lines; see GitHub link above)
```

#### 441. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25896-L25898` → after: `L31809-L31850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31809-L31850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31809-L31850) · [Before (L25896-L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25896-L25898)

```diff
-             function Ts(...ss) {
-               return ss[Xt[12]] = Xt[0], hs(ss[Xt[2]], Xt[19]) ^ hs(ss[Xt[2]], Xt[65]) ^ ps(ss[Xt[2]], Xt[24])
-             }
+                             function Xb(bb) {
+                               let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                               const Qb = wb(bb);
+                               let Yb = "";
+                               const Vb = [],
+                                 Hb = [],
+                                 Sb = new Map;
+                               for (const mb of Qb) {
+                                 if ("heading" === mb.kind) {
+                                   var rb;
+                                   const bb = (null !== (rb = Sb.get(mb.anchor)) && void 0 !== rb ? rb : 0) + 1;
+                                   Sb.set(mb.anchor, bb), bb > 1 && (mb.anchor = `${mb.anchor}-${bb}`)
+                                 }
+                                 if ("heading" === mb.kind && 1 === mb.level && !Yb) {
+                                   Yb = mb.text;
+                                   continue
+ ... (26 more added lines; see GitHub link above)
```

#### 442. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25900-L25902` → after: `L31852-L31860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31852-L31860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31852-L31860) · [Before (L25900-L25902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25900-L25902)

```diff
-             function Ms(...ss) {
-               return ss[Xt[12]] = Xt[0], hs(ss[Xt[2]], Xt[116]) ^ hs(ss[Xt[2]], Xt[70]) ^ ps(ss[Xt[2]], Xt[69])
-             }
+                             function Gb(bb) {
+                               return [{
+                                 heading: null,
+                                 blocks: bb.intro
+                               }, ...bb.sections.map((bb => ({
+                                 heading: bb.heading,
+                                 blocks: bb.blocks
+                               })))]
+                             }
```

#### 443. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25904-L25911` → after: `L31862-L31864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31862-L31864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31862-L31864) · [Before (L25904-L25911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25904-L25911)

```diff
-             function ws(...Cs) {
-               var ts, ks, os, Es, Ps, Os, zs, hs, ps, Ds, ws, As;
-               for (lt(Cs[Xt[12]] = Xt[25], Cs[Xt[26]] = new Array(Xt[187], -Xt[188], Xt[189], -Xt[190], Xt[191], -Xt[192], Xt[193], Xt[194]), Cs[Xt[24]] = new Array(Xt[71])), lt(Cs[Xt[2]][Cs[Xt[0]] >> Xt[38]] |= Xt[64] << Xt[68] - Cs[Xt[0]] % Xt[67], Cs[Xt[2]][(Cs[Xt[0]] + Xt[71] … [truncated]
-                 for (lt(ts = Cs[Xt[26]][Xt[2]], ks = Cs[Xt[26]][Xt[0]], os = Cs[Xt[26]][Xt[25]], Es = Cs[Xt[26]][Xt[24]], Ps = Cs[Xt[26]][Xt[9]], Os = Cs[Xt[26]][Xt[38]], zs = Cs[Xt[26]][Xt[17]], hs = Cs[Xt[26]][Xt[19]]), Ds = Xt[2]; Ds < Xt[71]; Ds++) lt(Ds < Xt[44] ? Cs[Xt[24]] … [truncated]
-                 lt(Cs[Xt[26]][Xt[2]] = Xs(ts, Cs[Xt[26]][Xt[2]]), Cs[Xt[26]][Xt[0]] = Xs(ks, Cs[Xt[26]][Xt[0]]), Cs[Xt[26]][Xt[25]] = Xs(os, Cs[Xt[26]][Xt[25]]), Cs[Xt[26]][Xt[24]] = Xs(Es, Cs[Xt[26]][Xt[24]]), Cs[Xt[26]][Xt[9]] = Xs(Ps, Cs[Xt[26]][Xt[9]]), Cs[Xt[26]][Xt[38]] = X … [truncated]
-               }
-               return Cs[Xt[26]]
-             }
+                             function Tb(bb) {
+                               return bb.flatMap((bb => "code" === bb.kind ? [bb] : "quote" === bb.kind ? Tb(bb.blocks) : []))
+                             }
```

#### 444. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25913-L25932` → after: `L31866-L31897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31866-L31897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31866-L31897) · [Before (L25913-L25932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25913-L25932)

```diff
-             function Xs(ss, Cs) {
-               var ts = (ss & Xt[72]) + (Cs & Xt[72]);
-               return (ss >> Xt[44]) + (Cs >> Xt[44]) + (ts >> Xt[44]) << Xt[44] | ts & Xt[72]
-             }
-             return lt(ss[Xt[12]] = Xt[2], ss[Xt[48]] = Xt[2], ss[-Xt[56]] = ""), ss[Xt[25]] = new Array(Xt[122], Xt[123], -Xt[124], -Xt[125], Xt[126], Xt[127], -Xt[128], -Xt[129], -Xt[130], Xt[131], Xt[132], Xt[133], Xt[134], -Xt[135], -Xt[136], -Xt[137], -Xt[138], -Xt[139], Xt[1 … [truncated]
-               hex: function(ss) {
-                 return os(function(...ss) {
-                   return ss[Xt[12]] = Xt[0], zs(ws(Os(ss[Xt[2]]), ss[Xt[2]].length * Xt[10]))
-                 }(Ps(ss)))
-               },
-               b64: Cs,
-               any: ts,
-               hex_hmac: function(...ss) {
-                 return ss[Xt[12]] = Xt[25], os(ks(Ps(ss[Xt[2]]), Ps(ss[Xt[0]])))
-               },
-               b64_hmac: Cs,
- ... (4 more removed lines; see GitHub link above)
+                             function kb(bb) {
+                               switch (bb.kind) {
+                                 case "heading":
+                                 case "paragraph":
+                                   return bb.text;
+                                 case "code":
+                                   return bb.code;
+                                 case "table":
+                                   return [bb.header, ...bb.rows].map((bb => bb.join(" "))).join(" ");
+                                 case "list": {
+                                   const Lb = bb => bb.map((bb => `${bb.text} ${Lb(bb.children)}`)).join(" ");
+                                   return Lb(bb.items)
+                                 }
+                                 case "quote":
+                                   return bb.blocks.map(kb).join(" ");
+                                 case "rule":
+ ... (16 more added lines; see GitHub link above)
```

#### 445. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25934-L25937` → after: `L31899-L31901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31899-L31901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31899-L31901) · [Before (L25934-L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25934-L25937)

```diff
-         function fs() {
-           var Cs;
-           return Ds(Xt[77]) + "B" in nt && function() {
-             var ss;
+                             function Hb(bb) {
+                               return bb.slice(Yb.length)
+                             }
```

#### 446. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L25939-L25998` → after: `L31903-L31905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31903-L31905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31903-L31905) · [Before (L25939-L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L25939-L25998)

```diff
-             function Cs() {}
-             lt(ss = function(...ss) {
-               for (lt(ss[Xt[12]] = Xt[25], ss[Xt[75]] = Xt[2], ss[Xt[24]] = Xt[2], ss[Xt[9]] = new Cs(Xt[2]), ss[Xt[38]] = ss[Xt[9]], ss[Xt[73]] = ss[Xt[2]], ss[Xt[74]] = ss[Xt[0]]); ss[Xt[73]] !== Xt[40] || ss[Xt[74]] !== Xt[40];) lt(ss[Xt[24]] = (ss[Xt[73]] ? ss[Xt[73]].val : X … [truncated]
-               return ss[Xt[75]] && (ss[Xt[38]].next = new Cs(ss[Xt[75]])), ss[Xt[9]].next
-             }, console.log(ss))
-           }(), lt(Cs = function(...Cs) {
-             return wt = Cs, Os[ss].apply(this)
-           }, ks[ss]), Cs
-         }
-         Ds(110) in nt && qs(), Ps = Mt[ss] || (Mt[ss] = fs())
-       } else {
-         function Hs(...ss) {
-           lt(ss[Xt[12]] = Xt[2], ss[Xt[23]] = function(...Cs) {
-             return Cs[Xt[12]] = Xt[25], ss[Xt[76]]({}, Cs[Xt[2]], Cs[Xt[0]])
-           }, ss[Xt[76]] = function(...Cs) {
-             if (lt(Cs[Xt[12]] = Xt[24], Cs[-Xt[78]] = {}), Cs[Xt[2]][Cs[Xt[0]] + Cs[Xt[25]]] !== Xt[50]) return Cs[Xt[2]][Cs[Xt[0]] + Cs[Xt[25]]];
- ... (44 more removed lines; see GitHub link above)
+                             function Sb(bb) {
+                               return bb.startsWith(Vb("game-server-"))
+                             }
```

#### 447. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26000-L26002` → after: `L31907-L31935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31907-L31935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31907-L31935) · [Before (L26000-L26002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26000-L26002)

```diff
-         function Xs(...ss) {
-           return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = ws(ht[ss[Xt[2]]]) : zt[ss[Xt[2]]]
-         }
+                             function rb(bb) {
+                               return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(bb)
+                             }
+                             const fb = "ipv6_unsupported"
+                           }, 8460: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               e: () => Fb,
+                               i: () => Vb,
+                               j: () => wb
+                             });
+                             var Yb = Qb(8465);
+ 
+                             function Vb(bb, Lb) {
+                               return bb && Lb === Yb.p.DEFAULT
+                             }
+                             const Hb = 150,
+ ... (13 more added lines; see GitHub link above)
```

#### 448. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26004-L26071` → after: `L31937-L31966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31937-L31966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31937-L31966) · [Before (L26004-L26071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26004-L26071)

```diff
-         function As(...ss) {
-           var Cs;
-           lt(ss[Xt[12]] = Xt[2], Cs = function(...ss) {
-             lt(ss[Xt[12]] = Xt[0], this.capacity = ss[Xt[2]], this.length = Xt[2], this.map = {}, this.head = Xt[40], this.tail = Xt[40])
-           }, Cs.prototype.get = function(...ss) {
-             var Cs;
-             return lt(ss[Xt[12]] = Xt[0], Cs = this.map[ss[Xt[2]]]), Cs ? (this.remove(Cs), this.insert(Cs.key, Cs.val), Cs.val) : -Xt[0]
-           }, Cs.prototype.put = function(...ss) {
-             lt(ss[Xt[12]] = Xt[25], this.map[ss[Xt[2]]] ? (this.remove(this.map[ss[Xt[2]]]), this.insert(ss[Xt[2]], ss[Xt[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss[Xt[2]], ss[Xt[0]])) : (this.insert(ss[Xt[2]], ss[Xt[0]]), this.length++))
-           }, Cs.prototype.remove = function(...ss) {
-             lt(ss[Xt[12]] = Xt[0], ss[-Xt[88]] = ss[Xt[2]].prev, ss[Xt[87]] = ss[Xt[2]].next), ss[Xt[87]] && (ss[Xt[87]].prev = ss[-Xt[88]]), ss[-Xt[88]] && (ss[-Xt[88]].next = ss[Xt[87]]), this.head === ss[Xt[2]] && (this.head = ss[Xt[87]]), this.tail === ss[Xt[2]] && (this.tail … [truncated]
-           }, Cs.prototype.insert = function(...ss) {
-             lt(ss[Xt[12]] = Xt[25], ss[Xt[26]] = new List(ss[Xt[2]], ss[Xt[0]]), this.tail ? (this.tail.next = ss[Xt[26]], ss[Xt[26]].prev = this.tail, this.tail = ss[Xt[26]]) : (this.tail = ss[Xt[26]], this.head = ss[Xt[26]]), this.map[ss[Xt[2]]] = ss[Xt[26]])
-           }, console.log(Cs))
-         }
-         return Xs(132) + "3" in nt && As(), Ps
- ... (52 more removed lines; see GitHub link above)
+                             function wb(bb, Lb, Qb, Yb) {
+                               let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                               bb.BY = Lb ? Math.min(bb.BY + Sb / Hb * Vb, Sb) : 0, 0 === Qb ? bb.hY = 0 : Yb ? bb.hY = Vb : bb.hY += Vb;
+                               const Fb = Math.min(bb.hY, Hb) / Hb,
+                                 wb = (rb + Fb * fb) * Qb;
+                               return bb.yVelocity *= Math.pow(mb, Vb), Math.abs(bb.yVelocity) < Ab && (bb.yVelocity = 0), wb
+                             }
+                           }, 6900: (bb, Lb, Qb) => {
+                             function Yb(bb) {
+                               return {
+                                 notAfter: bb
+                               }
+                             }
+                             Qb.d(Lb, {
+                               e: () => fb,
+                               i: () => mb,
+ ... (14 more added lines; see GitHub link above)
```

#### 449. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26073-L26075` → after: `L31968-L31970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31968-L31970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31968-L31970) · [Before (L26073-L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26073-L26075)

```diff
-           function ts(...ss) {
-             return ss[Xt[12]] = Xt[25], Os(Ps(ps(ss[Xt[2]]), ps(ss[Xt[0]])))
-           }
+                             function rb(bb) {
+                               return Lb => !bb.test(Lb.input.slice(0, Lb.index))
+                             }
```

#### 450. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26077-L26079` → after: `L31972-L31974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31972-L31974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31972-L31974) · [Before (L26077-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26077-L26079)

```diff
-           function ks(...ss) {
-             return ss[Xt[12]] = Xt[25], zs(Ps(ps(ss[Xt[2]]), ps(ss[Xt[0]])))
-           }
+                             function fb(bb, Lb) {
+                               return bb.index > 0 && new RegExp(`[${Lb}]`).test(bb.input[bb.index - 1])
+                             }
```

#### 451. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26081-L26083` → after: `L31976-L32008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR31976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L31976-L32008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L31976-L32008) · [Before (L26081-L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26081-L26083)

```diff
-           function os(...ss) {
-             return ss[Xt[12]] = Xt[24], hs(Ps(ps(ss[Xt[2]]), ps(ss[Xt[0]])), ss[Xt[25]])
-           }
+                             function mb(bb, Lb, Qb) {
+                               return function(bb) {
+                                 return void 0 !== bb && "function" !== typeof bb
+                               }(Qb) ? function(bb, Lb, Qb) {
+                                 const Yb = Lb.flags.replace(/[gy]/g, ""),
+                                   Vb = new RegExp(`[^${Qb}](?:${Lb.source})`, `${Yb}g`),
+                                   Hb = [],
+                                   Sb = Qb => {
+                                     const Yb = Qb.index + Qb[0].length;
+                                     return ("" === Qb[0] ? wb(bb, Lb, Yb) : Yb) - 1
+                                   },
+                                   rb = new RegExp(`(?:${Lb.source})`, `${Yb}y`).exec(bb);
+                                 if (rb) {
+                                   if (Hb.push(rb), !Lb.global) return Hb;
+                                   Vb.lastIndex = Sb(rb)
+                                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 452. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26085-L26087` → after: `L32010-L32015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32010-L32015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32010-L32015) · [Before (L26085-L26087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26085-L26087)

```diff
-           function Es(ss) {
-             return Ds(Ss(xs(ss), ss.length * Xt[10]))
-           }
+                             function Ab(bb, Lb, Qb, Yb) {
+                               let Vb = "",
+                                 Hb = 0;
+                               for (const Sb of mb(bb, Lb, Qb)) Vb += bb.slice(Hb, Sb.index) + Yb(Sb), Hb = Sb.index + Sb[0].length;
+                               return Vb + bb.slice(Hb)
+                             }
```

#### 453. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26089-L26101` → after: `L32017-L32022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32017-L32022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32017-L32022) · [Before (L26089-L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26089-L26101)

```diff
-           function Ps(...ss) {
-             function Cs(...ss) {
-               for (lt(ss[Xt[12]] = Xt[0], ss[Xt[26]] = '4eP0}X>W6^h+yNZA[o<xwTBLSCD9pkR;:{jcq|,dbs/?l!E3fFO_i8$z~%@`MGmH.Q]aVY)21*"IKU7g(#Jvnu5=&tr', ss[-Xt[83]] = "" + (ss[Xt[2]] || ""), ss[Xt[24]] = ss[-Xt[83]].length, ss[Xt[9]] = [], ss[Xt[38]] = Xt[2], ss[Xt[91]] = Xt[2], ss[ … [truncated]
-                 if (ss[Xt[35]] = ss[Xt[26]].indexOf(ss[-Xt[83]][ss[Xt[34]]]), ss[Xt[35]] !== -Xt[0])
-                   if (ss[-Xt[39]] < Xt[2]) ss[-Xt[39]] = ss[Xt[35]];
-                   else {
-                     lt(ss[-Xt[39]] += ss[Xt[35]] * Xt[28], ss[Xt[38]] |= ss[-Xt[39]] << ss[Xt[91]], ss[Xt[91]] += (ss[-Xt[39]] & Xt[30]) > Xt[31] ? Xt[1] : Xt[32]);
-                     do {
-                       lt(ss[Xt[9]].push(ss[Xt[38]] & Xt[11]), ss[Xt[38]] >>= Xt[10], ss[Xt[91]] -= Xt[10])
-                     } while (ss[Xt[91]] > Xt[19]);
-                     ss[-Xt[39]] = -Xt[0]
-                   } return ss[-Xt[39]] > -Xt[0] && ss[Xt[9]].push((ss[Xt[38]] | ss[-Xt[39]] << ss[Xt[91]]) & Xt[11]), St(ss[Xt[9]])
-             }
+                             function Fb(bb, Lb, Qb) {
+                               const Yb = [];
+                               let Vb = 0;
+                               for (const Hb of mb(bb, Lb, Qb)) Yb.push(bb.slice(Vb, Hb.index)), Vb = Hb.index + Hb[0].length;
+                               return [...Yb, bb.slice(Vb)]
+                             }
```

#### 454. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26103-L26111` → after: `L32024-L32044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32024-L32044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32024-L32044) · [Before (L26103-L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26103-L26111)

```diff
-             function ts(...ss) {
-               return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = Cs(ht[ss[Xt[2]]]) : zt[ss[Xt[2]]]
-             }
-             ss[Xt[12]] = Xt[25], ss[Xt[26]] = xs(ss[Xt[2]]), ss[Xt[26]].length > Xt[44] && (ss[Xt[26]] = Ss(ss[Xt[26]], ss[Xt[2]].length * Xt[10]));
-             var ks = Array(Xt[44]),
-               os = Array(Xt[44]);
-             for (ss[-Xt[74]] = Xt[2]; ss[-Xt[74]] < Xt[44]; ss[-Xt[74]]++) lt(ks[ss[-Xt[74]]] = ss[Xt[26]][ss[-Xt[74]]] ^ Xt[92], os[ss[-Xt[74]]] = ss[Xt[26]][ss[-Xt[74]]] ^ Xt[93]);
-             return ss[Xt[9]] = Ss(ks.concat(xs(ss[Xt[0]])), Xt[47] + ss[Xt[0]].length * Xt[10]), Ds(Ss(os.concat(ss[Xt[9]]), ut(ts(142) + Xt[46], Xt[47], Xt[94])))
-           }
+                             function wb(bb, Lb, Qb) {
+                               var Yb;
+                               return Qb + (Lb.unicode && (null !== (Yb = bb.codePointAt(Qb)) && void 0 !== Yb ? Yb : 0) > 65535 ? 2 : 1)
+                             }
+                           }, 8512: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               d: () => Yb,
+                               h: () => Hb,
+                               l: () => Vb,
+                               m: () => Sb,
+                               o: () => fb,
+                               s: () => rb
+                             });
+                             const Yb = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                               Vb = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                               Hb = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (5 more added lines; see GitHub link above)
```

#### 455. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26113-L26125` → after: `L32046-L32069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32046-L32069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32046-L32069) · [Before (L26113-L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26113-L26125)

```diff
-           function Os(...Cs) {
-             function ts(...ss) {
-               for (lt(ss[Xt[12]] = Xt[0], ss[Xt[26]] = '/z7}w>[6!:{vjCnWM5,VD9B])<pm3Tib2;@Z=PYJ0.+%"^x~HRdrF(E&guOqkaXo#ehcyL8`|*NS?Q4_1sAl$fKGtIU', ss[-Xt[95]] = "" + (ss[Xt[2]] || ""), ss[Xt[32]] = ss[-Xt[95]].length, ss[Xt[43]] = [], ss[Xt[13]] = Xt[2], ss[Xt[17]] = Xt[2], ss … [truncated]
-                 if (ss[Xt[35]] = ss[Xt[26]].indexOf(ss[-Xt[95]][ss[Xt[34]]]), ss[Xt[35]] !== -Xt[0])
-                   if (ss[Xt[96]] < Xt[2]) ss[Xt[96]] = ss[Xt[35]];
-                   else {
-                     lt(ss[Xt[96]] += ss[Xt[35]] * Xt[28], ss[Xt[13]] |= ss[Xt[96]] << ss[Xt[17]], ss[Xt[17]] += (ss[Xt[96]] & Xt[30]) > Xt[31] ? Xt[1] : Xt[32]);
-                     do {
-                       lt(ss[Xt[43]].push(ss[Xt[13]] & Xt[11]), ss[Xt[13]] >>= Xt[10], ss[Xt[17]] -= Xt[10])
-                     } while (ss[Xt[17]] > Xt[19]);
-                     ss[Xt[96]] = -Xt[0]
-                   } return ss[Xt[96]] > -Xt[0] && ss[Xt[43]].push((ss[Xt[13]] | ss[Xt[96]] << ss[Xt[17]]) & Xt[11]), St(ss[Xt[43]])
-             }
+                             function fb(bb, Lb) {
+                               return rb(Lb) > rb(bb) ? Lb : bb
+                             }
+                           }, 8518: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               d: () => Yb,
+                               f: () => Hb,
+                               j: () => rb,
+                               m: () => mb
+                             });
+                             const Yb = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((bb => `Key${bb}`)), ...Array.from({
+                                 length: 10
+                               }, ((bb, Lb) => `Digit${Lb}`)), ...Array.from({
+                                 length: 12
+                               }, ((bb, Lb) => `F${Lb+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown … [truncated]
+                                 length: 10
+ ... (8 more added lines; see GitHub link above)
```

#### 456. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26127-L26138` → after: `L32071-L32074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32071-L32074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32071-L32074) · [Before (L26127-L26138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26127-L26138)

```diff
-             function ks(...ss) {
-               return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = ts(ht[ss[Xt[2]]]) : zt[ss[Xt[2]]]
-             }
-             Cs[Xt[12]] = Xt[0];
-             try {
-               ss[Xt[26]]
-             } catch (os) {
-               ss[Xt[26]] = Xt[2]
-             }
-             for (lt(Cs[Xt[26]] = ss[Xt[26]] ? At(143) + ks(144) + ks(145) : ks(146) + ks(147) + ks(Xt[66]), Cs[Xt[25]] = "", Cs[Xt[97]] = Xt[50]), Cs[-Xt[66]] = Xt[2]; Cs[-Xt[66]] < Cs[Xt[2]].length; Cs[-Xt[66]]++) lt(Cs[Xt[97]] = Cs[Xt[2]].charCodeAt(Cs[-Xt[66]]), Cs[Xt[25]] +=  … [truncated]
-             return Cs[Xt[25]]
-           }
+                             function rb(bb) {
+                               return /^Key[A-Z]$/.test(bb) ? "letter" : /^(Digit|Numpad)\d$/.test(bb) ? "digit" : Sb.has(bb) ? "symbol" : null
+                             }
+                             const fb = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 457. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26140-L26152` → after: `L32076-L32171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32076-L32171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32076-L32171) · [Before (L26140-L26152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26140-L26152)

```diff
-           function zs(...Cs) {
-             function ts(...ss) {
-               for (lt(ss[Xt[12]] = Xt[0], ss[Xt[0]] = 'dM?(|8PEBL1[DvczbgGQ=3UK,j@>OS}sI7*qo.Wpr:A+tiw2;H_"<kFJZa]uC#!n04Rm^/~5`hN&6YV9y{ex)X$%flT', ss[Xt[24]] = "" + (ss[Xt[2]] || ""), ss[-Xt[83]] = ss[Xt[24]].length, ss[Xt[43]] = [], ss[-Xt[98]] = Xt[2], ss[Xt[8]] = Xt[2], ss[X … [truncated]
-                 if (ss[Xt[35]] = ss[Xt[0]].indexOf(ss[Xt[24]][ss[Xt[34]]]), ss[Xt[35]] !== -Xt[0])
-                   if (ss[Xt[27]] < Xt[2]) ss[Xt[27]] = ss[Xt[35]];
-                   else {
-                     lt(ss[Xt[27]] += ss[Xt[35]] * Xt[28], ss[-Xt[98]] |= ss[Xt[27]] << ss[Xt[8]], ss[Xt[8]] += (ss[Xt[27]] & Xt[30]) > Xt[31] ? Xt[1] : Xt[32]);
-                     do {
-                       lt(ss[Xt[43]].push(ss[-Xt[98]] & Xt[11]), ss[-Xt[98]] >>= Xt[10], ss[Xt[8]] -= Xt[10])
-                     } while (ss[Xt[8]] > Xt[19]);
-                     ss[Xt[27]] = -Xt[0]
-                   } return ss[Xt[27]] > -Xt[0] && ss[Xt[43]].push((ss[-Xt[98]] | ss[Xt[27]] << ss[Xt[8]]) & Xt[11]), St(ss[Xt[43]])
-             }
+                             function mb(bb) {
+                               return 1 << fb.indexOf(bb)
+                             }
+                           }, 7098: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               d: () => Vb,
+                               h: () => Yb,
+                               l: () => Hb
+                             });
+                             const Yb = "/index/studio/replay-segment-urls",
+                               Vb = 20,
+                               Hb = 50
+                           }, 8516: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               e: () => Jb,
+                               f: () => eb
+ ... (80 more added lines; see GitHub link above)
```

#### 458. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26154-L26166` → after: `L32173-L32342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32173-L32342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32173-L32342) · [Before (L26154-L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26154-L26166)

```diff
-             function ks(...ss) {
-               return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = ts(ht[ss[Xt[2]]]) : zt[ss[Xt[2]]]
-             }
-             Cs[Xt[12]] = Xt[0];
-             try {
-               ss[Xt[23]]
-             } catch (os) {
-               ss[Xt[23]] = ""
-             }
-             for (lt(Cs[Xt[100]] = ks(149) + ks(Xt[99]) + ks(151) + Xt[208], Cs[-Xt[99]] = "", Cs[Xt[15]] = Cs[Xt[2]].length), Cs[Xt[9]] = Xt[2]; Cs[Xt[9]] < Cs[Xt[15]]; Cs[Xt[9]] += Xt[24])
-               for (Cs[-Xt[101]] = Cs[Xt[2]].charCodeAt(Cs[Xt[9]]) << Xt[44] | (Cs[Xt[9]] + Xt[0] < Cs[Xt[15]] ? Cs[Xt[2]].charCodeAt(Cs[Xt[9]] + Xt[0]) << Xt[10] : Xt[2]) | (Cs[Xt[9]] + Xt[25] < Cs[Xt[15]] ? Cs[Xt[2]].charCodeAt(Cs[Xt[9]] + Xt[25]) : Xt[2]), Cs[Xt[17]] = Xt[2]; C … [truncated]
-             return Cs[-Xt[99]]
-           }
+                             function eb(bb) {
+                               const Lb = new DataView(bb),
+                                 Qb = bb.byteLength < rb ? 0 : Lb.getUint8(4);
+                               if (Qb < Sb || Qb > Hb || Lb.getUint32(0, !0) !== Vb) throw new Error(`Not a version ${Sb}-${Hb} replay telemetry chunk`);
+                               const gb = Lb.getFloat64(5, !0),
+                                 Jb = {
+                                   baseEpochMs: gb,
+                                   inputRecorded: Qb >= 2,
+                                   frames: [],
+                                   states: [],
+                                   events: [],
+                                   actions: [],
+                                   keys: []
+                                 },
+                                 eb = bb => gb + Lb.getUint32(bb, !0) / xb;
+                               let Kb = rb;
+ ... (154 more added lines; see GitHub link above)
```

#### 459. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26168-L26178` → after: `L32344-L32361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32344-L32361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32344-L32361) · [Before (L26168-L26178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26168-L26178)

```diff
-           function hs(...ss) {
-             var Cs, ts, ks, os;
-             for (lt(ss[Xt[12]] = Xt[25], ss[Xt[25]] = ss[Xt[0]].length, ss[Xt[24]] = Array()), ss[Xt[15]] = Array(Math.ceil(ss[Xt[2]].length / Xt[25])), Cs = Xt[2]; Cs < ss[Xt[15]].length; Cs++) ss[Xt[15]][Cs] = ss[Xt[2]].charCodeAt(Cs * Xt[25]) << Xt[10] | ss[Xt[2]].charCodeAt(C … [truncated]
-             for (; ss[Xt[15]].length > Xt[2];) {
-               for (lt(os = Array(), ks = Xt[2]), Cs = Xt[2]; Cs < ss[Xt[15]].length; Cs++) lt(ks = (ks << Xt[44]) + ss[Xt[15]][Cs], ts = Math.floor(ks / ss[Xt[25]]), ks -= ts * ss[Xt[25]]), (os.length > Xt[2] || ts > Xt[2]) && (os[os.length] = ts);
-               lt(ss[Xt[24]][ss[Xt[24]].length] = ks, ss[Xt[15]] = os)
-             }
-             for (ss[Xt[43]] = "", Cs = ss[Xt[24]].length - Xt[0]; Cs >= Xt[2]; Cs--) ss[Xt[43]] += ss[Xt[0]].charAt(ss[Xt[24]][Cs]);
-             for (ss[Xt[102]] = Math.ceil(ss[Xt[2]].length * Xt[10] / (Math.log(ss[Xt[0]].length) / Math.log(Xt[25]))), Cs = ss[Xt[43]].length; Cs < ss[Xt[102]]; Cs++) ss[Xt[43]] = ss[Xt[0]][Xt[2]] + ss[Xt[43]];
-             return ss[Xt[43]]
-           }
+                             function Sb(bb) {
+                               const Lb = [],
+                                 Qb = [];
+                               for (const [Vb, Hb] of Object.entries(bb.values))
+                                 for (const [bb, Yb] of Object.entries(Hb)) Yb > 0 && (Lb.push(Number(Vb), Number(bb)), Qb.push(Yb));
+                               const Yb = Hb(Lb, Qb, 2);
+                               return null === Yb ? {
+                                 minX: bb.minX,
+                                 maxX: bb.maxX,
+                                 minZ: bb.minZ,
+                                 maxZ: bb.maxZ
+                               } : {
+                                 minX: Yb.min[0],
+                                 maxX: Yb.max[0],
+                                 minZ: Yb.min[1],
+                                 maxZ: Yb.max[1]
+ ... (2 more added lines; see GitHub link above)
```

#### 460. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26180-L26184` → after: `L32363-L32447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32363-L32447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32363-L32447) · [Before (L26180-L26184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26180-L26184)

```diff
-           function ps(ss) {
-             var Cs, ts, ks, os = "";
-             for (Cs = -Xt[0]; ++Cs < ss.length;) lt(ts = ss.charCodeAt(Cs), ks = Cs + Xt[0] < ss.length ? ss.charCodeAt(Cs + Xt[0]) : Xt[2]), Xt[103] <= ts && ts <= Xt[104] && Xt[105] <= ks && ks <= Xt[106] && lt(ts = Xt[107] + ((ts & Xt[60]) << Xt[69]) + (ks & Xt[60]), Cs++), ts … [truncated]
-             return os
-           }
+                             function rb(bb) {
+                               const Lb = [],
+                                 Qb = [];
+                               for (const [Vb, Hb] of Object.entries(bb.frequencies))
+                                 for (const [bb, Yb] of Object.entries(Hb))
+                                   for (const [Hb, Sb] of Object.entries(Yb)) Sb > 0 && (Lb.push(Number(Vb), Number(bb), Number(Hb)), Qb.push(Sb));
+                               const Yb = Hb(Lb, Qb, 3);
+                               return null === Yb ? {
+                                 min: bb.min,
+                                 max: bb.max
+                               } : {
+                                 min: Yb.min,
+                                 max: Yb.max
+                               }
+                             }
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 461. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26186-L26190` → after: `L32449-L32451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32449-L32451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32449-L32451) · [Before (L26186-L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26186-L26190)

```diff
-           function xs(...ss) {
-             for (lt(ss[Xt[12]] = Xt[0], ss[-Xt[112]] = Array(ss[Xt[2]].length >> Xt[25])), ss[Xt[109]] = Xt[2]; ss[Xt[109]] < ss[-Xt[112]].length; ss[Xt[109]]++) ss[-Xt[112]][ss[Xt[109]]] = Xt[2];
-             for (ss[Xt[109]] = Xt[2]; ss[Xt[109]] < ss[Xt[2]].length * Xt[10]; ss[Xt[109]] += Xt[10]) ss[-Xt[112]][ss[Xt[109]] >> Xt[38]] |= (ss[Xt[2]].charCodeAt(ss[Xt[109]] / Xt[10]) & Xt[11]) << Xt[68] - ss[Xt[109]] % Xt[67];
-             return ss[-Xt[112]]
-           }
+                             function sb(bb) {
+                               return Object.values(bb.values).flatMap((bb => Object.values(bb)))
+                             }
```

#### 462. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26192-L26195` → after: `L32453-L32455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32453-L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32453-L32455) · [Before (L26192-L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26192-L26195)

```diff
-           function Ds(...ss) {
-             for (lt(ss[Xt[12]] = Xt[0], ss[Xt[26]] = ""), ss[Xt[113]] = Xt[2]; ss[Xt[113]] < ss[Xt[2]].length * Xt[67]; ss[Xt[113]] += Xt[10]) ss[Xt[26]] += String.fromCharCode(ss[Xt[2]][ss[Xt[113]] >> Xt[38]] >>> Xt[68] - ss[Xt[113]] % Xt[67] & Xt[11]);
-             return ss[Xt[26]]
-           }
+                             function xb(bb) {
+                               return Object.values(bb.frequencies).flatMap((bb => Object.values(bb).flatMap((bb => Object.values(bb)))))
+                             }
```

#### 463. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26197-L26199` → after: `L32457-L32465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32457-L32465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32457-L32465) · [Before (L26197-L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26197-L26199)

```diff
-           function qs(...ss) {
-             return ss[Xt[12]] = Xt[25], ss[Xt[2]] >>> ss[Xt[0]] | ss[Xt[2]] << Xt[67] - ss[Xt[0]]
-           }
+                             function zb(bb, Lb, Qb) {
+                               if (bb <= 0 || bb < Lb.hiddenBelow) return 0;
+                               if (Qb <= 0) return 1;
+                               const Yb = Math.min(1, Xb(bb, Lb) / Qb),
+                                 Vb = Yb * Yb;
+                               return Vb < Nb ? 0 : Vb
+                             }
+                             const Pb = [62, 82, 106],
+                               gb = [.16, .55];
```

#### 464. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26201-L26203` → after: `L32467-L32484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32467-L32484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32467-L32484) · [Before (L26201-L26203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26201-L26203)

```diff
-           function fs(...ss) {
-             return ss[Xt[12]] = Xt[25], ss[Xt[2]] >>> ss[Xt[0]]
-           }
+                             function Jb(bb, Lb) {
+                               if (bb <= 0 || bb < Lb.hiddenBelow) return 0;
+                               const [Qb, Yb] = gb;
+                               return Qb + (Yb - Qb) * Xb(bb, Lb)
+                             }
+                             const eb = 5;
+ 
+                             function Kb() {
+                               const [bb, Lb] = gb;
+                               return `linear-gradient(to right, ${Array.from({length:eb},((Qb,Yb)=>{var Vb;return`
+                               rgb($ {
+                                 (Vb = bb + (Lb - bb) * Yb / (eb - 1), [0, 1, 2].map((bb => Math.round(Tb[bb] + (Pb[bb] - Tb[bb]) * Vb)))).join(", ")
+                               }) $ {
+                                 Yb / eb * 100
+                               } % $ {
+                                 (Yb + 1) / eb * 100
+ ... (2 more added lines; see GitHub link above)
```

#### 465. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26205-L26207` → after: `L32486-L32516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32486-L32516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32486-L32516) · [Before (L26205-L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26205-L26207)

```diff
-           function Hs(...ss) {
-             return ss[Xt[12]] = Xt[24], ss[Xt[2]] & ss[Xt[0]] ^ ~ss[Xt[2]] & ss[Xt[25]]
-           }
+                             function pb() {
+                               return `linear-gradient(to right, ${Gb.map(((bb,Lb)=>`rgb(${bb[0]}, ${bb[1]}, ${bb[2]}) ${Lb/(Gb.length-1)*100}%`)).join(", ")})`
+                             }
+                           }, 7104: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               B: () => kb,
+                               C: () => Tb,
+                               G: () => rb,
+                               K: () => Mb,
+                               M: () => Ab,
+                               O: () => fb,
+                               Q: () => sb,
+                               R: () => Sb,
+                               e: () => mb,
+                               f: () => zb,
+                               h: () => gb,
+ ... (15 more added lines; see GitHub link above)
```

#### 466. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26209-L26211` → after: `L32518-L32534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32518-L32534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32518-L32534) · [Before (L26209-L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26209-L26211)

```diff
-           function Ts(...ss) {
-             return ss[Xt[12]] = Xt[24], ss[Xt[2]] & ss[Xt[0]] ^ ss[Xt[2]] & ss[Xt[25]] ^ ss[Xt[0]] & ss[Xt[25]]
-           }
+                             function Sb(bb) {
+                               const Lb = bb.plays.data.length,
+                                 Qb = Date.parse(`${bb.endDay}T00:00:00Z`);
+                               return bb.plays.data.map(((Yb, Sb) => {
+                                 const rb = bb.totalDurationMs.data[Sb],
+                                   fb = bb.playtimeSamples.data[Sb];
+                                 return {
+                                   dateMs: Qb - (Lb - 1 - Sb) * Vb,
+                                   plays: Yb,
+                                   uniquePlayers: bb.uniquePlayers.data[Sb],
+                                   avgSessionMs: Hb(rb, fb),
+                                   totalDurationMs: rb,
+                                   playtimeSamples: fb,
+                                   sessionsPerPlayer: bb.sessionsPerPlayer.data[Sb]
+                                 }
+                               }))
+ ... (1 more added lines; see GitHub link above)
```

#### 467. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26213-L26215` → after: `L32536-L32538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32536-L32538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32536-L32538) · [Before (L26213-L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26213-L26215)

```diff
-           function Ms(...ss) {
-             return ss[Xt[12]] = Xt[0], qs(ss[Xt[2]], Xt[25]) ^ qs(ss[Xt[2]], Xt[1]) ^ qs(ss[Xt[2]], Xt[114])
-           }
+                             function rb(bb, Lb) {
+                               return bb.slice(Math.max(0, bb.length - Lb))
+                             }
```

#### 468. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26217-L26219` → after: `L32540-L32545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32540-L32545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32540-L32545) · [Before (L26217-L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26217-L26219)

```diff
-           function ws(...ss) {
-             return ss[Xt[12]] = Xt[0], qs(ss[Xt[2]], Xt[17]) ^ qs(ss[Xt[2]], Xt[115]) ^ qs(ss[Xt[2]], Xt[22])
-           }
+                             function fb(bb, Lb) {
+                               return bb.map((bb => ({
+                                 dateMs: bb.dateMs,
+                                 value: bb[Lb]
+                               })))
+                             }
```

#### 469. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26221-L26223` → after: `L32547-L32553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32547-L32553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32547-L32553) · [Before (L26221-L26223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26221-L26223)

```diff
-           function Xs(...ss) {
-             return ss[Xt[12]] = Xt[0], qs(ss[Xt[2]], Xt[19]) ^ qs(ss[Xt[2]], Xt[65]) ^ fs(ss[Xt[2]], Xt[24])
-           }
+                             function mb(bb, Lb) {
+                               const Qb = Lb.bucketMinutes * Yb,
+                                 Vb = Lb.ccuEndBucketMs - (bb - 1) * Qb;
+                               return Array.from({
+                                 length: bb
+                               }, ((bb, Lb) => Vb + Lb * Qb))
+                             }
```

#### 470. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26225-L26227` → after: `L32555-L32581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32555-L32581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32555-L32581) · [Before (L26225-L26227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26225-L26227)

```diff
-           function As(...ss) {
-             return ss[Xt[12]] = Xt[0], qs(ss[Xt[2]], Xt[116]) ^ qs(ss[Xt[2]], Xt[70]) ^ fs(ss[Xt[2]], Xt[69])
-           }
+                             function Ab(bb, Lb) {
+                               const Qb = mb(bb.data.length, Lb);
+                               return bb.data.map(((bb, Lb) => ({
+                                 dateMs: Qb[Lb],
+                                 value: bb
+                               })))
+                             }
+                             const Fb = 7,
+                               wb = 12,
+                               Xb = 48,
+                               Gb = 8;
+ 
+                             function Tb(bb, Lb) {
+                               let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                               const Yb = bb.reduce(((bb, Lb) => {
+                                 var Qb, Yb, Vb, Hb;
+ ... (11 more added lines; see GitHub link above)
```

#### 471. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26229-L26236` → after: `L32583-L32585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32583-L32585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32583-L32585) · [Before (L26229-L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26229-L26236)

```diff
-           function Ss(...Cs) {
-             var ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs;
-             for (lt(Cs[Xt[12]] = Xt[25], Cs[-Xt[186]] = new Array(Xt[187], -Xt[188], Xt[189], -Xt[190], Xt[191], -Xt[192], Xt[193], Xt[194]), Cs[Xt[24]] = new Array(Xt[71])), lt(Cs[Xt[2]][Cs[Xt[0]] >> Xt[38]] |= Xt[64] << Xt[68] - Cs[Xt[0]] % Xt[67], Cs[Xt[2]][(Cs[Xt[0]] + Xt[71] … [truncated]
-               for (lt(ts = Cs[-Xt[186]][Xt[2]], ks = Cs[-Xt[186]][Xt[0]], os = Cs[-Xt[186]][Xt[25]], Es = Cs[-Xt[186]][Xt[24]], Ps = Cs[-Xt[186]][Xt[9]], Os = Cs[-Xt[186]][Xt[38]], zs = Cs[-Xt[186]][Xt[17]], hs = Cs[-Xt[186]][Xt[19]]), xs = Xt[2]; xs < Xt[71]; xs++) lt(xs < Xt[44 … [truncated]
-               lt(Cs[-Xt[186]][Xt[2]] = us(ts, Cs[-Xt[186]][Xt[2]]), Cs[-Xt[186]][Xt[0]] = us(ks, Cs[-Xt[186]][Xt[0]]), Cs[-Xt[186]][Xt[25]] = us(os, Cs[-Xt[186]][Xt[25]]), Cs[-Xt[186]][Xt[24]] = us(Es, Cs[-Xt[186]][Xt[24]]), Cs[-Xt[186]][Xt[9]] = us(Ps, Cs[-Xt[186]][Xt[9]]), Cs[- … [truncated]
-             }
-             return Cs[-Xt[186]]
-           }
+                             function kb(bb, Lb) {
+                               return ib(Math.max(0, ...bb.map((bb => Lb(bb).length))))
+                             }
```

#### 472. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26238-L26293` → after: `L32587-L32616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32587-L32616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32587-L32616) · [Before (L26238-L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26238-L26293)

```diff
-           function us(...ss) {
-             return lt(ss[Xt[12]] = Xt[25], ss[Xt[195]] = (ss[Xt[2]] & Xt[72]) + (ss[Xt[0]] & Xt[72]), ss[Xt[24]] = (ss[Xt[2]] >> Xt[44]) + (ss[Xt[0]] >> Xt[44]) + (ss[Xt[195]] >> Xt[44])), ss[Xt[24]] << Xt[44] | ss[Xt[195]] & Xt[72]
-           }
-           return lt(ss[Xt[12]] = Xt[2], ss[Xt[26]] = Xt[2], ss[Xt[23]] = ""), ss[Xt[25]] = new Array(Xt[122], Xt[123], -Xt[124], -Xt[125], Xt[126], Xt[127], -Xt[128], -Xt[129], -Xt[130], Xt[131], Xt[132], Xt[133], Xt[134], -Xt[135], -Xt[136], -Xt[137], -Xt[138], -Xt[139], Xt[140] … [truncated]
-             hex: Cs,
-             b64: ks,
-             any: os,
-             hex_hmac: ts,
-             b64_hmac: ks,
-             any_hmac: os
-           }
-         }(), console.log(ss[Xt[196]]))
-       }();
-       const ts = function(ss) {
-           var Cs;
-           return {
- ... (40 more removed lines; see GitHub link above)
+                             function ib(bb) {
+                               return Math.max(Xb, Math.ceil(bb * Fb) + wb)
+                             }
+                             const ab = [1, 2, 5],
+                               lb = 6;
+ 
+                             function Nb(bb, Lb) {
+                               if (!(bb > 0)) return;
+                               const Qb = 10 ** Math.floor(Math.log10(bb / lb)),
+                                 Yb = Lb ? Qb : Math.max(1, Qb);
+                               let Vb;
+                               for (const rb of [Yb, 10 * Yb])
+                                 for (const Qb of ab) {
+                                   const Yb = Qb * rb;
+                                   if (!Lb && !Number.isInteger(Yb)) continue;
+                                   const Hb = Math.ceil(bb / Yb - 1e-9);
+ ... (14 more added lines; see GitHub link above)
```

#### 473. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L26295-L27628` → after: `L32618-L32637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32618-L32637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32618-L32637) · [Before (L26295-L27628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L26295-L27628)

```diff
-         function ps(ss) {
-           return typeof zt[ss] === Xt[14] ? zt[ss] = hs(ht[ss]) : zt[ss]
-         }
-         throw lt(console[ps(154)](ts), ks[ps(Xt[51])](ts, {
-           [ps(Xt[36]) + ps(157)]: (...ss) => (wt = [ss, {}], vt(ps(Xt[206])))
-         })), Mt
-       }
-       const os = zC(KC[Xt[34]], ss[-Xt[118]]),
-         Ps = Es[Xt[201]][Cs(Xt[73])](Xt[9]);
-       return Ps[Cs(160) + Cs(161) + "E"](KC[Xt[34]]), Es[Xt[201]].concat([Ps, os])
-     }, Ot = (...ss) => {
-       function Cs(...ss) {
-         return ss[Xt[12]] = Xt[0], typeof zt[ss[Xt[2]]] === Xt[14] ? zt[ss[Xt[2]]] = function(...ss) {
-           for (lt(ss[Xt[12]] = Xt[0], ss[Xt[26]] = 'GWpBTSXoLg1wPOc%l@7[6t]9v<?#(MZ_+&J2es:Q=kUz!ux{y}A.a8NY>FIbD~n4C*EHifr;VKq)jh3dm0|"^$,5`/R', ss[Xt[25]] = "" + (ss[Xt[2]] || ""), ss[Xt[24]] = ss[Xt[25]].length, ss[Xt[43]] = [], ss[Xt[13]] = Xt[2], ss[-Xt[75]] = Xt[2], ss[Xt[1 … [truncated]
-             if (ss[Xt[5]] = ss[Xt[26]].indexOf(ss[Xt[25]][ss[Xt[10]]]), ss[Xt[5]] !== -Xt[0])
-               if (ss[Xt[19]] < Xt[2]) ss[Xt[19]] = ss[Xt[5]];
- ... (1318 more removed lines; see GitHub link above)
+                             function sb(bb, Lb) {
+                               const Qb = bb.reduce(((bb, Lb) => bb + Lb), 0);
+                               if (0 === Qb) return null;
+                               let Yb = Qb;
+                               const Vb = bb.map(((bb, Lb) => {
+                                 const Vb = {
+                                   minute: Lb,
+                                   percent: Yb / Qb * 100,
+                                   sessions: Yb
+                                 };
+                                 return Yb -= bb, Vb
+                               }));
+                               return {
+                                 totalSessions: Qb,
+                                 maxBucketMinute: Lb,
+                                 points: Vb
+ ... (4 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L27630-L27633` → after: `L32639-L32642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32639-L32642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32639-L32642) · [Before (L27630-L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L27630-L27633)

```diff
-     function as(ss) {
-       var Cs;
-       return "string" === typeof ss && ls && null !== (Cs = vs.get(ss.toLowerCase())) && void 0 !== Cs ? Cs : null
-     }
+                             function Pb(bb, Lb) {
+                               var Qb, Yb;
+                               return null !== (Qb = null === (Yb = bb[Lb]) || void 0 === Yb ? void 0 : Yb.percent) && void 0 !== Qb ? Qb : null
+                             }
```

#### 475. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L27635-L27858` → after: `L32644-L32651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32644-L32651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32644-L32651) · [Before (L27635-L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L27635-L27858)

```diff
-     function Fs(ss) {
-       return Vs.add(ss), () => {
-         Vs.delete(ss)
-       }
-     }
-   },
-   39664: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       for (let ts = 0; ts < ss.length; ts++)
-         if (ss[ts].identifier === Cs) return ss[ts];
-       return null
-     }
- 
-     function os(ss, Cs) {
-       return null !== ks(ss, Cs)
-     }
- ... (208 more removed lines; see GitHub link above)
+                             function gb(bb) {
+                               const Lb = bb.points.findIndex((bb => bb.percent <= 50));
+                               return {
+                                 percentStayedSessions: Pb(bb.points, xb),
+                                 percentLongSessions: Pb(bb.points, zb),
+                                 medianMinute: -1 === Lb ? bb.maxBucketMinute : Lb
+                               }
+                             }
```

#### 476. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L27860-L27862` → after: `L32653-L32655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32653-L32655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32653-L32655) · [Before (L27860-L27862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L27860-L27862)

```diff
-     function qs() {
-       return document.documentElement.classList.contains(Os.m)
-     }
+                             function Jb(bb) {
+                               return `${Math.round(bb)}%`
+                             }
```

#### 477. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L27864-L27991` → after: `L32657-L32659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32657-L32659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32657-L32659) · [Before (L27864-L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L27864-L27991)

```diff
-     function fs(ss) {
-       return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
-         width: ss.offsetWidth,
-         height: ss.offsetHeight
-       }
-     }
- 
-     function Hs(ss, Cs) {
-       const ts = ss => Math.min(65535, Math.round(4 * ss));
-       return (ts(ss) | ts(Cs) << 16) >>> 0
-     }
- 
-     function Ts(ss) {
-       return {
-         x: ss.left + ss.width / 2,
-         y: ss.top + ss.height / 2,
- ... (112 more removed lines; see GitHub link above)
+                             function eb(bb) {
+                               return `${bb.toFixed(1)}%`
+                             }
```

#### 478. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L27993-L28190` → after: `L32661-L32663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32661-L32663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32661-L32663) · [Before (L27993-L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L27993-L28190)

```diff
-     function Ps(ss, Cs) {
-       return {
-         ...Es(ss, Cs),
-         help: Cs ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
-       }
-     }
- 
-     function Os(ss) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ss}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (182 more removed lines; see GitHub link above)
+                             function Kb(bb, Lb) {
+                               return bb >= Lb ? `${bb}m+` : `${bb}m`
+                             }
```

#### 479. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L28192-L28437` → after: `L32665-L32667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32665-L32667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32665-L32667) · [Before (L28192-L28437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L28192-L28437)

```diff
-     function zs(ss) {
-       const Cs = [],
-         ts = new Set,
-         ks = ss => {
-           if (ts.has(ss)) return;
-           const os = Os[ss];
-           if (os) {
-             ts.add(ss);
-             for (const ss of os.dependencies) ks(ss);
-             Cs.push(ss)
-           }
-         };
-       for (const os of ss) ks(os);
-       return Cs
-     }
-   },
- ... (230 more removed lines; see GitHub link above)
+                             function pb(bb) {
+                               return Math.round(bb).toLocaleString("en-US")
+                             }
```

#### 480. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L28439-L28441` → after: `L32669-L32675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32669-L32675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32669-L32675) · [Before (L28439-L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L28439-L28441)

```diff
-     function Ps(ss) {
-       return "string" !== typeof ss ? ss : Object.hasOwn(Es, ss) ? Es[ss] : null
-     }
+                             function Mb(bb) {
+                               return {
+                                 avgDailyPlays: 0 === bb.activeDays ? null : bb.plays / bb.activeDays,
+                                 avgSessionMs: Hb(bb.totalDurationMs, bb.playtimeSamples),
+                                 sessionsPerPlayer: 0 === bb.uniquePlayers ? null : bb.plays / bb.uniquePlayers
+                               }
+                             }
```

#### 481. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L28443-L28445` → after: `L32677-L32687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32677-L32687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32677-L32687) · [Before (L28443-L28445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L28443-L28445)

```diff
-     function Os(ss, Cs, ts) {
-       return Math.min(ts, Math.max(Cs, ss))
-     }
+                             function ob(bb, Lb) {
+                               if (null === bb || null === Lb || 0 === Lb) return null;
+                               const Qb = Math.round((bb - Lb) / Lb * 100);
+                               return 0 === Qb ? {
+                                 direction: "unchanged",
+                                 percent: 0
+                               } : {
+                                 direction: Qb > 0 ? "up" : "down",
+                                 percent: Math.abs(Qb)
+                               }
+                             }
```

#### 482. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L28447-L28496` → after: `L32689-L32736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32689-L32736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L32689-L32736) · [Before (L28447-L28496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L28447-L28496)

```diff
-     function zs(ss) {
-       const Cs = Os(ss.durationMs, 10, 500),
-         ts = Os(ss.attackMs, 0, Cs),
-         {
-           intonation: os
-         } = ss;
-       return {
-         waveform: ks.includes(ss.waveform) ? ss.waveform : "sine",
-         pitchHz: Os(ss.pitchHz, 20, 4e3),
-         glideSemitones: Os(ss.glideSemitones, -24, 24),
-         durationMs: Cs,
-         attackMs: ts,
-         releaseMs: Os(ss.releaseMs, 0, Cs - ts),
-         lowpassHz: null === ss.lowpassHz ? null : Os(ss.lowpassHz, 20, 2e4),
-         volume: Os(ss.volume, 0, 2),
-         intonation: {
- ... (34 more removed lines; see GitHub link above)
+                             function jb(bb) {
+                               const Lb = Math.round(bb / 1e3);
+                               if (Lb < 60) return `${Lb}s`;
+                               const Qb = Math.floor(Lb / 60);
+                               if (Qb < 60) return `${Qb}m ${Lb%60}s`;
+                               return `${Math.floor(Qb/60)}h ${Qb%60}m`
+                             }
+                           }, 8465: (bb, Lb, Qb) => {
+                             Qb.d(Lb, {
+                               d: () => Sb,
+                               e: () => Vb,
+                               g: () => fb,
+                               h: () => Hb,
+                               l: () => mb,
+                               p: () => Yb,
+                               r: () => rb
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/113.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/113.js#L4-L7)

```diff
-   6638: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => As,
-       d: () => Ms
+   6786: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Yb
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L9-L871` → after: `L8-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L8-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/113.js#L8-L4572) · [Before (L9-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/113.js#L9-L871)

```diff
-     var ks = ts(1605),
-       os = ts(14);
-     var Es = ts(404);
-     var Ps = ts(707);
-     var Os = ts(3811),
-       zs = ts(6644),
-       hs = ts(6674),
-       ps = ts(6691);
-     class xs {
-       constructor(ss, Cs, ts, ks, os, Es) {
-         this.id = ss, this.type = Cs, this.parameters = ts, this.tearDownNotification = ks, this.onDonePromise = os, this.resolveRequest = Es
-       }
-     }
-     const Ds = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class qs {
-       constructor(ss, Cs, ts, ks, os, Es) {
- ... (847 more removed lines; see GitHub link above)
+     const Yb = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4549 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (119 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L4)

```diff
-   44278: (ss, Cs, ts) => {
+   40007: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L6` → after: `L6-L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L6-L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L6-L23303) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L6)

```diff
-       C: () => Rs,
+       b: () => kL
+     });
+     var Yb = Qb(73),
+       Vb = Qb(2415),
+       Hb = Qb(40009),
+       Sb = Qb.n(Hb),
+       rb = Qb(6116),
+       fb = Qb(2367),
+       mb = Qb(1804),
+       Ab = Qb(111),
+       Fb = Qb(787),
+       wb = Qb(445),
+       Xb = Qb(1385),
+       Gb = Qb.n(Xb),
+       Tb = Qb(23),
+       kb = Qb(1729),
+ ... (23282 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L15` → after: `L23305-L26719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R23305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L23305-L26719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L23305-L26719) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L8-L15)

```diff
-       H: () => Ns,
-       K: () => gs,
-       O: () => Bs,
-       R: () => Ls,
-       V: () => Fs,
-       Y: () => Qs,
-       ab: () => Zs,
-       bb: () => cs,
+       c: () => Hb,
+       e: () => rb,
+       h: () => mb,
+       k: () => fb,
+       m: () => Sb,
+       n: () => Vb,
+       p: () => Yb,
+       s: () => Gb,
+       v: () => Fb,
+       w: () => Ab
+     });
+     const Yb = 14,
+       Vb = 6,
+       Hb = (Yb + Vb) / 2,
+       Sb = 200,
+       rb = Sb / 2,
+ ... (3399 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L17` → after: `L26721-L26722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26721-L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26721-L26722) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L17)

```diff
-       g: () => ys,
+       i: () => Hb,
+       j: () => Fb,
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L20` → after: `L26726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26726) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L20)

```diff
-       r: () => as,
+       r: () => fb,
```

#### 6. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L22-L23` → after: `L26728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26728) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L22-L23)

```diff
-       w: () => Us,
-       z: () => bs
+       v: () => rb
```

#### 7. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L25-L46` → after: `L26730-L26756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26730-L26756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26730-L26756) · [Before (L25-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L25-L46)

```diff
-     var ks = ts(1705),
-       os = ts(14),
-       Es = ts(1528),
-       Ps = ts(3811),
-       Os = ts(6691),
-       zs = ts(6644),
-       hs = ts(5375);
-     let ps, xs = !1,
-       Ds = !1,
-       qs = !1,
-       fs = !1;
-     const Hs = 1300,
-       Ts = 3e3;
-     let Ms = 0,
-       ws = !1,
-       Xs = !1,
- ... (6 more removed lines; see GitHub link above)
+     var Yb = Qb(40485);
+     const Vb = 9;
+     class Hb extends Error {
+       constructor(bb) {
+         super(`Unsupported recording format: header ${null!==bb&&void 0!==bb?bb:"missing"}, reading v${Yb.d.join(", v")}`), this.older = void 0, this.older = (0, Yb.g)(bb)
+       }
+     }
+     const Sb = 100,
+       rb = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
+       fb = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
+       mb = ["itemName", "amount", "position", "size", "attributes"],
+       Ab = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
+       Fb = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading … [truncated]
+       wb = ["selectedSlotIndex", "slots"],
+       Xb = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"]
+   },
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L48` → after: `L26758-L26775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26758-L26775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26758-L26775) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L48)

```diff
-     function Vs() {
+     function Hb(bb) {
+       return null === bb || void 0 === bb ? null : "string" === typeof bb ? bb : null
+     }
+ 
+     function Sb(bb, Lb) {
+       return JSON.stringify(bb) === JSON.stringify(Lb)
+     }
+ 
+     function rb(bb) {
+       const Lb = [];
+       for (const Qb of Object.keys(bb)) {
+         const Yb = bb[Qb];
+         for (const bb of Object.keys(Yb)) Lb.push({
+           OL: Qb,
+           name: bb,
+           ...Yb[bb]
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L52` → after: `L26779-L26790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26779-L26790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26779-L26790) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L52)

```diff
-     function Gs() {
+     function fb(bb) {
+       const Lb = {};
+       for (const Hb of bb) {
+         var Qb, Yb, Vb;
+         Lb[Hb.OL] || (Lb[Hb.OL] = {}), Lb[Hb.OL][Hb.name] = {
+           icon: Hb.icon,
+           level: Hb.level,
+           displayName: null !== (Qb = Hb.displayName) && void 0 !== Qb ? Qb : null,
+           endTick: null !== (Yb = Hb.endTick) && void 0 !== Yb ? Yb : null,
+           showInNametag: null === (Vb = Hb.showInNametag) || void 0 === Vb || Vb
+         }
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L56` → after: `L26794-L26805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26794-L26805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26794-L26805) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L56)

```diff
-     function as() {
+     function mb(bb, Lb) {
+       const Qb = {};
+       for (const Vb of Object.keys(bb)) {
+         const Hb = {};
+         for (const Qb of Object.keys(bb[Vb])) {
+           const Yb = bb[Vb][Qb];
+           null !== Yb.endTick && Yb.endTick < Lb || (Hb[Qb] = {
+             ...Yb,
+             endTick: null === Yb.endTick ? null : Yb.endTick - Lb
+           })
+         }(0, Yb.Fc)(Hb) || (Qb[Vb] = Hb)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L61` → after: `L26960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26960) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L61)

```diff
-       return (0, Es.w)() && !ns
+       return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, Hb.b)()
```

#### 12. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L65-L69` → after: `L26964-L26995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26964-L26995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L26964-L26995) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L65-L69)

```diff
-       let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (ss !== ns) {
-         ns = ss;
-         for (const ss of [...ls]) ss(ns);
-         Cs && Zs()
+       return bb instanceof DOMException && "AbortError" === bb.name
+     }
+     async function mb() {
+       try {
+         const [bb] = await window.showOpenFilePicker({
+           multiple: !1,
+           types: [Sb]
+         }), Lb = await bb.getFile();
+         return {
+           handle: bb,
+           bytes: new Uint8Array(await Lb.arrayBuffer())
+         }
+       } catch (bb) {
+         if (fb(bb)) return null;
+         throw bb
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L74-L76` → after: `L27006-L27158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27006-L27158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27006-L27158) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L74-L76)

```diff
-       return ls.add(ss), () => {
-         ls.delete(ss)
-       }
+       return (0, Yb.j)((0, Vb.f)(bb))
+     }
+   },
+   39906: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Fb
+     });
+     var Yb = Qb(6297),
+       Vb = Qb(39910),
+       Hb = Qb(1005),
+       Sb = Qb(5622),
+       rb = Qb(4862),
+       fb = Qb(4884),
+       mb = Qb(4848),
+       Ab = Qb(4892);
+ 
+ ... (137 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L80` → after: `L27162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27162) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L80)

```diff
-       (0, Os.j)(Ps.v.Menu, (0, Es.w)() ? 0 : Ps.v.Menu)
+       return Vb(navigator.connection)
```

#### 15. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L84` → after: `L27166-L27511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27166-L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27166-L27511) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L84)

```diff
-       Xs = !1, As = 0, cs(), Zs()
+       return bb = navigator.connection, Lb = navigator.hardwareConcurrency, void 0 !== bb && Vb(bb) && "cellular" !== bb.type && void 0 !== Lb && Lb > 0 && Lb <= Yb;
+       var bb, Lb
+     }
+   },
+   8479: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Fb,
+       d: () => Gb
+     });
+     var Yb = Qb(8489),
+       Vb = Qb(40),
+       Hb = Qb(810),
+       Sb = Qb(1497),
+       rb = Qb(2288),
+       fb = Qb(8486),
+       mb = Qb(2250);
+ ... (330 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L86-L90` → after: `L27513-L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27513-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27513-L27553) · [Before (L86-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L86-L90)

```diff
- 
-     function Rs(ss) {
-       return vs.add(ss), () => {
-         vs.delete(ss)
-       }
+     const Bb = {
+       readFlag: () => (0, ob.g)(pb.e, {
+         timeoutMs: 2e3,
+         maxAgeMs: 3e4
+       }),
+       pageHidden: () => "hidden" === document.visibilityState,
+       route: sb.d,
+       reportFailure: Mb.f,
+       reportOutcome: wb.u,
+       now: () => performance.now()
+     };
+     async function hb(bb, Lb, Qb) {
+       var Yb;
+       let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bb;
+       const Hb = await bb(!1),
+         Sb = Ob(Hb, Lb);
+ ... (25 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L94` → after: `L27557-L27719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27557-L27719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27557-L27719) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L94)

```diff
-       Ds = !1, ss !== xs && (xs = ss, fs = !1, clearTimeout(ps), qs = !xs && us, xs ? (ws = !1, Xs = !1, As = 0) : Fs() && !us && (Xs = !0), us = !1, xs && !Fs() && es(), ms(), qs && Zs())
+       const Lb = function(bb) {
+         return async function(Lb, Qb, fb, mb, Xb, ab, lb) {
+           let {
+             retrying: Nb,
+             state: Jb
+           } = Lb;
+           const Kb = Nb ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
+           let pb, Mb = performance.now();
+           ab.addEventListener("abort", (() => {
+             (0, Pb.c)()
+           }), {
+             once: !0
+           });
+           const {
+             serverWait: ob
+           } = Jb, jb = function() {
+ ... (147 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L98-L102` → after: `L27723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27723) · [Before (L98-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L98-L102)

```diff
-       ss !== ws && (ws = ss, ss || Zs())
-     }
- 
-     function Us() {
-       Ds = !1, fs || !0 !== (0, hs.e)() || (fs = !0, clearTimeout(ps), ps = setTimeout(Ws, Hs))
+       null !== bb && sb.d.afterAliasJoinLeft(performance.now() - bb)
```

#### 19. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L106` → after: `L27727-L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27727-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27727-L27730) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L106)

```diff
-       return (!Ds || performance.now() - Ms > Ts) && (Ds = (0, zs.L)().lockPointer(), Ms = performance.now()), Ds
+       return rb.d.errorWithCode("Left the game while it loaded", Hb.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         Hb: !0
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L109-L110` → after: `L27733-L27739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27733-L27739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27733-L27739) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L109-L110)

```diff
-     function Ws() {
-       is() && rs() && ys()
+     function ub(bb, Lb, Qb, Vb, Hb) {
+       const Sb = cb(bb);
+       !(0, Yb.I)(Sb) && (0, Pb.h)() && ab.c.getLobbyKnownPlayers(Qb, Lb, Sb).then((bb => {
+         !0 !== (null === Vb || void 0 === Vb ? void 0 : Vb.aborted) && (0, Pb.i)(bb.knownPlayers, Hb)
+       })).catch((bb => {
+         console.warn("Couldn't read the lobby's friends and network players", bb), !0 !== (null === Vb || void 0 === Vb ? void 0 : Vb.aborted) && (0, Pb.i)([], Hb)
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L113-L114` → after: `L27742-L27743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27742-L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27742-L27743) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L113-L114)

```diff
-     function is() {
-       return Fs() && !xs && !ws && !(0, ks.m)()
+     function cb(bb) {
+       return bb instanceof Vb.h ? bb.getLobbyName() : bb
```

#### 22. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L117-L118` → after: `L27750-L27794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27750-L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27750-L27794) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L117-L118)

```diff
-     function rs() {
-       return qs && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, hs.c)()
+     function Wb(bb, Lb, Qb, Sb) {
+       let Ab = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ab,
+         wb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         Gb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, Xb.l)();
+       const Tb = performance.now();
+       return (0, Jb.b)(async function(bb, Lb, Qb, Sb) {
+         let Ab = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Fb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           wb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           Xb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         if (!(0, Yb.I)(bb) && !(bb instanceof Vb.h) && bb.length > fb.J) return console.error("Invalid lobby ID:", bb), rb.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", Hb.m.REQUEST_TO_MATCHMAKING, {
+           severity: "low"
+         });
+         let Gb = (0, Pb.c)(Ab);
+ ... (29 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L121-L122` → after: `L27797-L27801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27797-L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27797-L27801) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L121-L122)

```diff
-     function Zs() {
-       Fs() ? is() && !Xs && rs() && ys() : xs && !us && es()
+     function Db(bb) {
+       const Lb = lb.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(bb);
+       return Lb.isError() ? rb.d.errorWithCode(Lb.asError().message, Hb.m.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : rb.d.value(Lb.getValue())
```

#### 24. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L124-L126` → after: `L27803-L27804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27803-L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27803-L27804) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L124-L126)

```diff
- 
-     function Qs() {
-       Xs ? (0, hs.d)() ? ds() : As = Ss : Zs()
+     window.leaveGame = () => {
+       (0, ib.m)("/")
```

#### 25. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L129-L130` → after: `L27820-L27821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27820-L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27820-L27821) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L129-L130)

```diff
-     function Is() {
-       As > 0 && 0 === --As && ds()
+     function rb(bb) {
+       return bb.code !== Yb.m.REQUEST_TO_MATCHMAKING || !0 === bb.debugResult.Hb ? null : void 0 !== bb.debugResult.error ? (0, Hb.h)(bb.debugResult.error) ? "unreachable" : null : bb.message === Yb.n || bb.message === Yb.l ? "noServer" : null
```

#### 26. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L133-L134` → after: `L27824-L27830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27824-L27830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27824-L27830) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L133-L134)

```diff
-     function Ys() {
-       As = 0
+     function fb(bb, Lb) {
+       return Vb.d.errorWithCode(bb, Yb.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== Lb && Number.isFinite(Lb) ? {
+           retryAfterMs: Lb
+         } : {}
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L137-L138` → after: `L27833-L27837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27833-L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27833-L27837) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L137-L138)

```diff
-     function ds() {
-       is() && !0 === (0, hs.e)() && ys()
+     function mb(bb) {
+       return Vb.d.errorWithCode(String(bb), Yb.m.REQUEST_TO_MATCHMAKING, {
+         error: bb,
+         severity: "medium"
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L141-L142` → after: `L27841-L27842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27841-L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27841-L27842) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L141-L142)

```diff
-     function es() {
-       us = !0, (0, zs.L)().unlockPointer()
+     function Fb(bb) {
+       Ab.add(bb)
```

#### 29. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L144-L148` → after: `L27844-L27876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27844-L27876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27844-L27876) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L144-L148)

```diff
- 
-     function Ns() {
-       Ds = !1, qs = !1, fs = !1, clearTimeout(ps), ws = !1, Xs = !1, As = 0, us = !1;
-       const ss = xs;
-       xs = !1, ss && ms()
+     class wb {
+       constructor(bb, Lb) {
+         this.joinSignal = bb, this.onWaiting = Lb, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ab.has(bb) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+       async waitToAskAgain(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (this.joinSignal.aborted) return "left";
+         const Qb = function(bb, Lb) {
+             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+             const Yb = Math.min(Math.max(bb * 2 ** Lb, 2e3), 15e3);
+             return Math.round(Yb * (.75 + .5 * Qb()))
+           }(bb, null === Lb ? this.restartWaits : this.transientWaits),
+           Yb = performance.now();
+         let Vb;
+         return null === Lb ? (this.deadline ??= Yb + 18e4, Vb = this.deadline) : (this.transientDeadline ??= Lb + 6e4, Vb = this.transientDeadline), Yb + Qb > Vb ? "over" : (null === Lb ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
+           function(bb, Lb) {
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L150-L153` → after: `L27878-L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27878-L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27878-L27905) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L150-L153)

```diff
- 
-     function ms() {
-       for (const ss of [...vs]) ss(xs);
-       os.j.vx("pointerLockUpdate", xs)
+     async function Xb(bb, Lb, Qb) {
+       let Yb = bb,
+         Hb = !1;
+       for (;;) {
+         var fb;
+         if (!Yb.result.isError()) return Qb.placed(), Yb;
+         const bb = Yb.result.asError(),
+           {
+             retryAfterMs: mb,
+             ...Ab
+           } = bb.debugResult,
+           Fb = void 0 === mb ? rb(bb) : null;
+         if (void 0 === mb && null === Fb) return Yb;
+         const wb = await Qb.waitToAskAgain(null !== mb && void 0 !== mb ? mb : Sb, null === Fb ? null : null !== (fb = Yb.askedAt) && void 0 !== fb ? fb : Yb.at);
+         if ("left" === wb) return null;
+         if ("over" === wb) {
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L156` → after: `L27908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27908) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L156)

```diff
-   44314: (ss, Cs, ts) => {
+   10951: (bb, Lb, Qb) => {
```

#### 32. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L158-L159` → after: `L27910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27910) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L158-L159)

```diff
-       b: () => os,
-       e: () => Es
+       c: () => Sb
```

#### 33. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L161-L165` → after: `L27912-L27914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27912-L27914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27912-L27914) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L161-L165)

```diff
-     let ks = Number.NEGATIVE_INFINITY;
- 
-     function os() {
-       ks = performance.now()
-     }
+     var Yb = Qb(10957),
+       Vb = Qb(745),
+       Hb = Qb(810);
```

#### 34. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L167-L168` → after: `L27916-L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27916-L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27916-L27926) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L167-L168)

```diff
-     function Es(ss, Cs) {
-       return Cs - ks <= ss
+     function Sb(bb) {
+       var Lb, Qb;
+       if ((0, Vb.I)(bb)) return !0;
+       const Sb = null !== (Lb = null === (Qb = Hb.siteUsedData[Hb.siteUsed]) || void 0 === Qb ? void 0 : Qb.adConfig.showRewardedAds) && void 0 !== Lb && Lb;
+       for (const Vb in bb) {
+         const Lb = bb[Vb];
+         if (null !== Lb && void 0 !== Lb && Lb.items)
+           for (const bb in Lb.items)
+             if ((0, Yb.j)(Lb.items[bb], Sb)) return !1
+       }
+       return !0
```

#### 35. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L171` → after: `L27929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27929) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L171)

```diff
-   44260: (ss, Cs, ts) => {
+   39218: (bb, Lb, Qb) => {
```

#### 36. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L174` → after: `L27932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27932) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L174)

```diff
-       c: () => Os,
+       f: () => eb,
```

#### 37. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L176-L179` → after: `L27934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27934) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L176-L179)

```diff
-       j: () => hs,
-       m: () => Ps,
-       o: () => ps,
-       r: () => zs
+       i: () => pb
```

#### 38. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L181-L183` → after: `L27936-L27973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27936-L27973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27936-L27973) · [Before (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L181-L183)

```diff
-     let ks = null,
-       os = null,
-       Es = null;
+     var Yb = Qb(39226),
+       Vb = Qb(8962),
+       Hb = Qb(9065),
+       Sb = Qb(39231),
+       rb = Qb(39238),
+       fb = Qb(39242),
+       mb = Qb(9416),
+       Ab = Qb(9551),
+       Fb = Qb(39251),
+       wb = Qb(9768),
+       Xb = Qb(8813),
+       Gb = Qb(9975),
+       Tb = Qb(39253),
+       kb = Qb(39255),
+       ib = Qb(10004),
+       ab = Qb(39261),
+ ... (22 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L186` → after: `L27976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27976) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L186)

```diff
-       ks = ss
+       return `team-${bb.iconName}`
```

#### 40. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L188-L190` → after: `L27978-L27991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27978-L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27978-L27991) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L188-L190)

```diff
- 
-     function Os() {
-       return ks
+     const Pb = new Map;
+     for (const [Mb, ob] of Object.entries(sb)) {
+       const bb = zb(ob),
+         Lb = Nb.G[Mb];
+       Lb && Pb.set(Lb.toLowerCase(), {
+         icon: bb,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L194` → after: `L27997-L28000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R27997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L27997-L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L27997-L28000) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L194)

```diff
-       os = ss
+       if (bb !== gb) {
+         gb = bb;
+         for (const bb of Jb) bb()
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L197-L198` → after: `L28003-L28005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28003-L28005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28003-L28005) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L197-L198)

```diff
-     function hs() {
-       return os
+     function Kb(bb) {
+       var Lb;
+       return "string" === typeof bb && gb && null !== (Lb = Pb.get(bb.toLowerCase())) && void 0 !== Lb ? Lb : null
```

#### 43. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L202` → after: `L28009-L28011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28009-L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28009-L28011) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L202)

```diff
-       Es = ss
+       return Jb.add(bb), () => {
+         Jb.delete(bb)
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L204-L206` → after: `L28013-L28018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28013-L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28013-L28018) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L204-L206)

```diff
- 
-     function xs() {
-       return Es
+   },
+   40035: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       for (let Qb = 0; Qb < bb.length; Qb++)
+         if (bb[Qb].identifier === Lb) return bb[Qb];
+       return null
```

#### 45. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L209-L211` → after: `L28021-L28022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28021-L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28021-L28022) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L209-L211)

```diff
-     function Ds() {
-       var ss, Cs;
-       return !0 === (null === (ss = os) || void 0 === ss || null === (Cs = ss.currentViewer) || void 0 === Cs ? void 0 : Cs.inPlayback)
+     function Vb(bb, Lb) {
+       return null !== Yb(bb, Lb)
```

#### 46. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L214` → after: `L28029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28029) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L214)

```diff
-   6644: (ss, Cs, ts) => {
+   40417: (bb, Lb, Qb) => {
```

#### 47. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L216-L218` → after: `L28031-L28032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28031-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28031-L28032) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L216-L218)

```diff
-       D: () => Gs,
-       H: () => as,
-       J: () => ws,
+       C: () => Eb,
+       G: () => Ob,
```

#### 48. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L223` → after: `L28037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28037) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L223)

```diff
-       i: () => As,
+       h: () => Kb,
```

#### 49. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L226-L227` → after: `L28040-L28041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28040-L28041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28040-L28041) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L226-L227)

```diff
-       p: () => Ms,
-       s: () => us,
+       o: () => Jb,
+       q: () => xb,
```

#### 50. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L229` → after: `L28043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28043) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L229)

```diff
-       y: () => Ss,
+       w: () => Mb,
```

#### 51. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L232` → after: `L28046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28046) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L232)

```diff
-     var ks = ts(6651);
+     var Yb = Qb(40);
```

#### 52. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L234-L249` → after: `L28048-L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28048-L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28048-L28066) · [Before (L234-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L234-L249)

```diff
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
-     };
-     let Es = os;
- 
-     function Ps(ss) {
-       Es = null !== ss && void 0 !== ss ? ss : os
-     }
- 
-     function Os() {
-       return Es
-     }
-     const zs = new Set,
-       hs = new Set;
-     let ps = -1;
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       Hb = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       Sb = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       rb = Hb.filter((bb => "docsButton" !== bb)),
+       fb = Sb.filter((bb => "aiHelperButton" !== bb)),
+       mb = "codeEditorTutorials",
+       Ab = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       Fb = {
+         welcome: "welcomeComplete",
+         docsOverview: "docsOverviewComplete",
+         aiHelperOverview: "aiHelperOverviewComplete"
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L252-L253` → after: `L28069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28069) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L252-L253)

```diff
-     let qs = 0,
-       fs = 0;
+     let kb = null;
```

#### 54. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L257-L260` → after: `L28073-L28076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28073-L28076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28073-L28076) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L257-L260)

```diff
-     function Ms(ss) {
-       return zs.add(ss), () => {
-         zs.delete(ss)
-       }
+     function lb() {
+       ab.forEach((bb => {
+         bb()
+       }))
```

#### 55. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L263-L267` → after: `L28079-L28089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28079-L28089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28079-L28089) · [Before (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L263-L267)

```diff
-     function ws(ss, Cs) {
-       for (const ks of zs) try {
-         ks(ss)
-       } catch (ts) {
-         Cs(ts)
+     function Nb() {
+       if (!wb) {
+         const bb = Yb.j.getItem(mb);
+         wb = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof bb && null !== bb ? bb : {}
+         }
```

#### 56. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L272-L284` → after: `L28095-L28099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28095-L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28095-L28099) · [Before (L272-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L272-L284)

```diff
-       return hs.add(ss), () => {
-         hs.delete(ss)
-       }
-     }
- 
-     function As(ss, Cs) {
-       const ts = ps < 0 ? 0 : ss - ps;
-       ps = ss;
-       for (const os of hs) try {
-         os(ts)
-       } catch (ks) {
-         Cs(ks)
-       }
+       const Lb = Nb();
+       Lb[bb] || (wb = {
+         ...Lb,
+         [bb]: !0
+       }, Yb.j.setItem(mb, wb))
```

#### 57. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L288-L290` → after: `L28103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28103) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L288-L290)

```diff
-       return xs.add(ss), () => {
-         xs.delete(ss)
-       }
+       return "docsOverview" === bb ? Hb : "aiHelperOverview" === bb ? Sb : Xb ? Vb[Xb] : []
```

#### 58. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L294-L296` → after: `L28107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28107) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L294-L296)

```diff
-       return Ds.add(ss), () => {
-         Ds.delete(ss)
-       }
+       return ("worldCodeButton" !== bb || !Nb().worldCodeIntroShown) && !ib.has(bb)
```

#### 59. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L301` → after: `L28111-L28112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28111-L28112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28111-L28112) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L301)

```diff
-       ns += ss
+       var Lb;
+       return (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb ? kb.stepsDone : Gb
```

#### 60. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L304-L306` → after: `L28115-L28121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28115-L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28115-L28121) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L304-L306)

```diff
-     function ls() {
-       const ss = ns;
-       return ns = 0, ss
+     function gb(bb, Lb) {
+       if (! function(bb) {
+           return kb ? kb.name === bb : "welcome" === bb
+         }(bb) || !zb(Lb) || Pb(bb).has(Lb)) return !1;
+       if (kb) return !0;
+       const Qb = Ab[Lb];
+       return Qb ? !Nb()[Qb] || Tb.has(Lb) : !Nb()[Fb[bb]]
```

#### 61. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L310-L312` → after: `L28125-L28126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28125-L28126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28125-L28126) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L310-L312)

```diff
-       return Hs.add(ss), () => {
-         Hs.delete(ss)
-       }
+       var Lb;
+       return null !== (Lb = xb(bb).find((Lb => gb(bb, Lb)))) && void 0 !== Lb ? Lb : null
```

#### 62. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L316-L318` → after: `L28130-L28131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28130-L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28130-L28131) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L316-L318)

```diff
-       return Ts.add(ss), () => {
-         Ts.delete(ss)
-       }
+       var Lb;
+       sb(Fb[bb]), (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb && (kb = null)
```

#### 63. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L321-L322` → after: `L28134-L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28134-L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28134-L28139) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L321-L322)

```diff
-     function as() {
-       qs = 0, fs = 0, ps = -1
+     function Kb(bb) {
+       const Lb = (kb ? [kb.name] : ["welcome", "docsOverview"]).find((Lb => Jb(Lb) === bb));
+       if (!Lb) return;
+       Pb(Lb).add(bb);
+       const Qb = Ab[bb];
+       Qb && (sb(Qb), kb || Tb.add(bb)), null === Jb(Lb) && eb(Lb), lb()
```

#### 64. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L326-L329` → after: `L28143-L28147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28143-L28147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28143-L28147) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L326-L329)

```diff
-       if ("paced" === ss) return fs += Cs, null;
-       if ("drawn" !== ss && "skipped" !== ss) return null;
-       const ts = Cs + fs;
-       return fs = 0, ts
+       const Qb = xb(bb),
+         Yb = Pb(bb);
+       for (let Vb = Qb.indexOf(Lb) - 1; Vb >= 0; Vb--)
+         if (Yb.has(Qb[Vb]) && zb(Qb[Vb])) return Qb[Vb];
+       return null
```

#### 65. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L332-L362` → after: `L28150-L28151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28150-L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28150-L28151) · [Before (L332-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L332-L362)

```diff
-     function Bs(ss, Cs, ts, os) {
-       const Es = (0, ks.f)(Cs),
-         Ps = ss > 0 ? performance.now() : 0;
-       for (let ks = 0; ks < ss; ks++)
-         for (const ss of Hs) try {
-           ss()
-         } catch (Os) {
-           os(Os)
-         }
-       if (ss > 0 && vs(performance.now() - Ps), null !== ts) {
-         for (const ss of xs) try {
-           ss(ts)
-         } catch (Os) {
-           os(Os)
-         }
-         qs += ts
- ... (15 more removed lines; see GitHub link above)
+     function Mb(bb, Lb) {
+       return null !== pb(bb, Lb)
```

#### 66. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L364-L378` → after: `L28153-L28156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28153-L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28153-L28156) · [Before (L364-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L364-L378)

```diff
-   },
-   44294: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ks
-     });
-     const ks = {
-       stop: () => ks,
-       fade: () => ks,
-       rate: () => ks,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ks,
-       setPannerAttr: () => ks,
-       setPosition: () => ks,
-       setMuffle: () => ks
+ 
+     function ob(bb, Lb) {
+       const Qb = pb(bb, Lb);
+       Qb && (Pb(bb).delete(Qb), lb())
```

#### 67. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L391-L395` → after: `L28160-L28163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28160-L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28160-L28163) · [Before (L391-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L391-L395)

```diff
-       let {
-         action: Cs,
-         flags: ts
-       } = ss;
-       return "mid-fire" === Cs && 0 !== (ts & ks.b.AltLeftClick)
+       eb(bb), "welcome" === bb && xb("welcome").forEach((bb => {
+         const Lb = Ab[bb];
+         Lb && sb(Lb)
+       })), lb()
```

#### 68. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L400-L402` → after: `L28167-L28170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28167-L28170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28167-L28170) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L400-L402)

```diff
-       return Ps.add(ss), () => {
-         Ps.delete(ss)
-       }
+       kb = {
+         name: bb,
+         stepsDone: new Set
+       }, lb()
```

#### 69. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L405-L415` → after: `L28173-L28174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28173-L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28173-L28174) · [Before (L405-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L405-L415)

```diff
-     function zs(ss) {
-       const Cs = os.e[255 & ss];
-       if (void 0 === Cs) return;
-       const ts = ss >>> 8 & 255,
-         Es = {
-           action: Cs,
-           down: 0 !== (ts & ks.b.Down),
-           flags: ts,
-           press: ss >>> 16
-         };
-       for (const ks of Ps) ks(Es)
+     function Eb() {
+       (kb || 0 !== Gb.size || 0 !== Tb.size) && (kb = null, Gb.clear(), Tb.clear(), lb())
```

#### 70. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L710-L716` → after: `L28177-L28179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28177-L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28177-L28179) · [Before (L710-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L710-L716)

```diff
-     function zs(ss) {
-       Ps = !0;
-       try {
-         ss()
-       } finally {
-         Ps = !1
-       }
+     function Ob(bb, Lb) {
+       const Qb = Lb ? bb : Xb === bb ? null : Xb;
+       Qb !== Xb && (Xb = Qb, lb())
```

#### 71. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L720-L734` → after: `L28183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28183) · [Before (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L720-L734)

```diff
-       if (Ps) return !1;
-       switch (ss) {
-         case ks.J.MouseDown:
-         case ks.J.MouseUp:
-         case ks.J.TouchStart:
-         case ks.J.TouchEnd:
-         case ks.J.TouchCancel:
-         case ks.J.TouchButton:
-           return !0;
-         case ks.J.KeyDown:
-         case ks.J.KeyUp:
-           return 0 === (Cs & os.c.Repeat) && !(0, Es.f)(document.activeElement);
-         default:
-           return !1
-       }
+       ib.has(bb) === Lb && (Lb ? ib.delete(bb) : ib.add(bb), lb())
```

#### 72. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L738-L740` → after: `L28187-L28189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28187-L28189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28187-L28189) · [Before (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L738-L740)

```diff
-       Os || (Os = !0, queueMicrotask((() => {
-         Os = !1, ss()
-       })))
+       return ab.add(bb), () => {
+         ab.delete(bb)
+       }
```

#### 73. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L743` → after: `L28192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28192) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L743)

```diff
-   6691: (ss, Cs, ts) => {
+   40156: (bb, Lb, Qb) => {
```

#### 74. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L745` → after: `L28194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28194) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L745)

```diff
-       b: () => Os,
+       d: () => Ab,
```

#### 75. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L747` → after: `L28196-L28197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28196-L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28196-L28197) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L747)

```diff
-       j: () => hs
+       g: () => ib,
+       k: () => mb
```

#### 76. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L749-L751` → after: `L28199-L28217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28199-L28217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28199-L28217) · [Before (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L749-L751)

```diff
-     var ks = ts(3811),
-       os = ts(3816);
-     const Es = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var Yb = Qb(23),
+       Vb = Qb(3789),
+       Hb = Qb(3796),
+       Sb = Qb(3798),
+       rb = Qb(3961),
+       fb = Qb(30);
+ 
+     function mb(bb, Lb) {
+       return (!(0, Sb.e)() || 0 === bb && 0 === Lb) && (0, Hb.s)(Vb.f.Joystick, 0, bb, Lb, 0)
+     }
+     const Ab = {
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+ ... (3 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L754` → after: `L28220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28220) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L754)

```diff
-       return ss instanceof HTMLElement && (!!(ss.isContentEditable || ss instanceof HTMLTextAreaElement || ss instanceof HTMLSelectElement) || ss instanceof HTMLInputElement && !Es.has(ss.type))
+       return bb.classList.contains("TouchKeyHit") && Xb() ? null : bb.firstElementChild
```

#### 78. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L758-L777` → after: `L28224-L28240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28224-L28240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28224-L28240) · [Before (L758-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L758-L777)

```diff
-       let Cs = null;
-       const ts = ts => {
-           const os = Ps(ts);
-           os !== Cs && (Cs = os, ss(ks.e.UiCapture, ks.v.Keyboard, 0, 0, os ? ks.v.Keyboard : 0))
-         },
-         os = ss => {
-           ts(ss.target)
-         },
-         Es = ss => {
-           ts(ss.relatedTarget)
-         },
-         Os = () => {
-           ts(document.activeElement)
-         },
-         zs = {
-           capture: !0,
- ... (4 more removed lines; see GitHub link above)
+       return bb.classList.contains("TouchKeyHit") && !bb.classList.contains("CanvasZone") ? {
+         whole: !Xb(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: Gb(Fb(bb))
+       }
+     }
+ 
+     function Xb() {
+       return document.documentElement.classList.contains(rb.h)
+     }
+ 
+     function Gb(bb) {
+       return !(bb instanceof HTMLElement) || bb.offsetWidth <= 0 || bb.offsetHeight <= 0 ? null : {
+         width: bb.offsetWidth,
+ ... (1 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L783-L788` → after: `L28245-L28246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28245-L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28245-L28246) · [Before (L783-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L783-L788)

```diff
-       var ts;
-       let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       zs.set(ks, (null !== (ts = zs.get(ks)) && void 0 !== ts ? ts : 0) & ~ss | Cs & ss);
-       let Es = 0;
-       for (const os of zs.values()) Es |= os;
-       return (0, os.H)(ss, Es & ss)
+       const Qb = bb => Math.min(65535, Math.round(4 * bb));
+       return (Qb(bb) | Qb(Lb) << 16) >>> 0
```

#### 80. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L791-L797` → after: `L28322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28322) · [Before (L791-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L791-L797)

```diff
-   44391: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => ks
-     });
-     const ks = 2e3
-   },
-   44149: (ss, Cs, ts) => {
+   39147: (bb, Lb, Qb) => {
```

#### 81. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L799-L809` → after: `L28324-L28325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28324-L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28324-L28325) · [Before (L799-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L799-L809)

```diff
-       B: () => As,
-       E: () => Ss,
-       H: () => Ts,
-       K: () => Vs,
-       L: () => bs,
-       M: () => fs,
-       N: () => Ls,
-       Q: () => ws,
-       R: () => Ms,
-       T: () => Xs,
-       X: () => us,
+       b: () => ab,
+       d: () => Fb,
```

#### 82. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L813` → after: `L28328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28328) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L813)

```diff
-       k: () => Bs,
+       j: () => wb,
```

#### 83. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L815-L822` → after: `L28330-L28332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28330-L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28330-L28332) · [Before (L815-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L815-L822)

```diff
-       o: () => Hs,
-       q: () => as,
-       r: () => vs,
-       t: () => Rs,
-       u: () => Gs,
-       v: () => ls,
-       y: () => ns,
-       z: () => Fs
+       p: () => kb,
+       q: () => ib,
+       s: () => Gb
```

#### 84. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L824-L854` → after: `L28334-L28341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28334-L28341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28334-L28341) · [Before (L824-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L824-L854)

```diff
-     var ks = ts(3369);
-     const os = {
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
- ... (15 more removed lines; see GitHub link above)
+     const Yb = 30,
+       Vb = 4;
+     let Hb = 0,
+       Sb = [],
+       rb = !1,
+       fb = !1,
+       mb = Number.NEGATIVE_INFINITY,
+       Ab = [];
```

#### 85. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L856-L857` → after: `L28343-L28348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28343-L28348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28343-L28348) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L856-L857)

```diff
-     function Es(ss, Cs) {
-       return !ArrayBuffer.isView(ss) || ss instanceof DataView ? Array.isArray(ss) ? ss.map((ss => Cs(ss))) : ss : Array.from(ss, (ss => Cs(ss)))
+     function Fb() {
+       0 === Hb && (rb = !1, fb = !1), Hb++;
+       let bb = !1;
+       return () => {
+         bb || (bb = !0, Hb--)
+       }
```

#### 86. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L860-L864` → after: `L28351-L28359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28351-L28359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28351-L28359) · [Before (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L860-L864)

```diff
-     function Ps(ss) {
-       if ("string" !== typeof ss) return ss;
-       for (let Cs = 0; Cs < ss.length; Cs++) {
-         const ts = ss.charCodeAt(Cs);
-         if (ts >= 55296 && ts <= 57343) return zs.decode(Os.encode(ss))
+     function wb() {
+       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb;
+       Hb + Sb.length === 0 && (rb = !1);
+       const Lb = {
+         fps: bb
+       };
+       return Sb.push(Lb), () => {
+         const bb = Sb.indexOf(Lb);
+         bb >= 0 && Sb.splice(bb, 1)
```

#### 87. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L877` → after: `L28372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28372) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L877)

```diff
-       return null === ss || "object" !== typeof ss ? ss : [Ps(ss.policy), Ps(ss.az)]
+       rb = bb
```

#### 88. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L880-L881` → after: `L28375-L28376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28375-L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28375-L28376) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L880-L881)

```diff
-     function Ds(ss) {
-       return null === ss || "object" !== typeof ss ? ss : [Es(ss.UC, hs), Es(ss.gP, hs)]
+     function kb() {
+       return Hb > 0
```

#### 89. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L885-L886` → after: `L28380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28380) · [Before (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L885-L886)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.zx), Ps(Cs.hx)];
-       var Cs
+       return !(Hb + Sb.length > 0 && (rb || bb - mb < 1e3 / Math.min(Hb > 0 ? Yb : 1 / 0, ...Sb.map((bb => bb.fps))) - Vb)) && (mb = bb, !0)
```

#### 90. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L890-L891` → after: `L28384-L28386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28384-L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28384-L28386) · [Before (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L890-L891)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Cs.id, Cs.wz];
-       var Cs
+       return Ab.push(bb), () => {
+         Ab = Ab.filter((Lb => Lb !== bb))
+       }
```

#### 91. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L895-L896` → after: `L28402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28402) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L895-L896)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Cs.GE, Ps(Cs.aE), Cs.FE, Ps(Cs.KE), Cs.UE, Cs.yE, Cs.Zp, Ps(Cs.Qp), Ps(Cs.Jp)];
-       var Cs
+       return "fetch" === bb || "timeout" === bb || "integrity" === bb ? "download" : "browser"
```

#### 92. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L899-L901` → after: `L28416-L28441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28416-L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28416-L28441) · [Before (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L899-L901)

```diff
-     function Ts(ss) {
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Es(Cs.Ip, hs), Cs.Yp];
-       var Cs
+     function Hb(bb, Lb) {
+       return "download" === bb ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === bb || "noContext" === bb || "graphicsLost" === bb ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${bb}Title`,
+         help: `wasmUnsupported:${bb}Help${Lb?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (10 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L904-L906` → after: `L28444-L28448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28444-L28448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28444-L28448) · [Before (L904-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L904-L906)

```diff
-     function Ms(ss) {
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Es(Cs.nO, (ss => Ps(ss))), Ps(Cs.vO), Cs.lO];
-       var Cs
+     function Sb(bb, Lb) {
+       return {
+         ...Hb(bb, Lb),
+         help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
+       }
```

#### 94. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L910-L911` → after: `L28452-L28460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28452-L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28452-L28460) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L910-L911)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Es(Cs.zz, hs), Ps(Cs.hz), Ps(Cs.pz), Cs.xz];
-       var Cs
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${bb}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 95. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L914-L916` → after: `L28463-L28505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28463-L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28463-L28505) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L914-L916)

```diff
-     function Xs(ss) {
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.sk), Ps(Cs.Ck)];
-       var Cs
+     function fb(bb, Lb) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Lb ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: bb.code
+         },
+         discordLink: Lb,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
+     }
+ 
+     function mb() {
+       return {
+ ... (27 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L920-L921` → after: `L28509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28509) · [Before (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L920-L921)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.iO)];
-       var Cs
+       return [bb[0] + .5, bb[1] + .5, bb[2] + .5]
```

#### 97. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L925` → after: `L28527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28527) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L925)

```diff
-       return Ps(ss)
+       return `${Yb}${bb}`
```

#### 98. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L929-L930` → after: `L28531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28531) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L929-L930)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Sx), Ps(Cs.ux), Ps(Cs.policy), Ps(Cs.az), Es(Cs.nx, (ss => Ps(ss)))];
-       var Cs
+       return bb.slice(Yb.length)
```

#### 99. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L934` → after: `L28535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28535) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L934)

```diff
-       return xs(ss)
+       return bb.startsWith(Vb("game-server-"))
```

#### 100. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L938` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28539) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L938)

```diff
-       return xs(ss)
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(bb)
```

#### 101. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L942-L943` → after: `L28550-L28551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28550-L28551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28550-L28551) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L942-L943)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Mz)];
-       var Cs
+       var Lb, Qb;
+       return null !== (Lb = null === (Qb = (0, Yb.n)(bb)) || void 0 === Qb ? void 0 : Qb.defaultListedVariation) && void 0 !== Lb ? Lb : bb
```

#### 102. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L951-L952` → after: `L28675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28675) · [Before (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L951-L952)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Mx), Ps(Cs.wx)];
-       var Cs
+       return Vb.includes(bb)
```

#### 103. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L955-L956` → after: `L28678-L28679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28678-L28679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28678-L28679) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L955-L956)

```diff
-     function as(ss) {
-       return Ps(ss)
+     function Sb(bb) {
+       return bb === Yb.g || bb === Yb.j
```

#### 104. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L959-L960` → after: `L28682-L28683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28682-L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28682-L28683) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L959-L960)

```diff
-     function Fs(ss) {
-       return Ds(ss)
+     function rb(bb, Lb) {
+       return bb === Yb.g && Lb === Yb.j || bb === Yb.j && Lb === Yb.g
```

#### 105. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L964` → after: `L28687-L28689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28687-L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28687-L28689) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L964)

```diff
-       return Ds(ss)
+       const Lb = Yb.j in bb,
+         Qb = Yb.g in bb;
+       return Lb && Qb ? null : Lb ? Yb.j : Qb ? Yb.g : null
```

#### 106. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L967-L969` → after: `L28692-L28694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28692-L28694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28692-L28694) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L967-L969)

```diff
-     function bs(ss) {
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Xz)];
-       var Cs
+     function mb(bb, Lb, Qb) {
+       const Yb = `${Lb}/`;
+       return bb.filter((bb => bb.startsWith(Yb))).map((bb => [bb, `${Qb}/${bb.slice(Yb.length)}`]))
```

#### 107. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L972-L976` → after: `L28697-L28700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28697-L28700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28697-L28700) · [Before (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L972-L976)

```diff
-     function cs(ss) {
-       return (ps ??= (0, ks.d)().map((ss => ss.name)), ps).map((Cs => {
-         return "string" === typeof(ts = ss[Cs]) ? Ps(ts) : Es(ts, hs);
-         var ts
-       }))
+     function Ab(bb, Lb) {
+       let Qb = 0;
+       for (const [Yb, Vb] of Object.entries(bb)) Yb !== Lb && (Qb += Vb.length);
+       return Qb
```

#### 108. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L980` → after: `L28705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28705) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L980)

```diff
-       return Ps(ss)
+       return `${Fb}${bb}`
```

#### 109. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L983-L985` → after: `L28708-L28709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28708-L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28708-L28709) · [Before (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L983-L985)

```diff
-     function Rs(ss) {
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Ps(Cs.Rz), Ps(Cs.Lz)];
-       var Cs
+     function Xb(bb, Lb) {
+       return `/node_modules/@plugins/${bb}/${Lb}`
```

#### 110. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L989-L990` → after: `L28713-L28717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28713-L28717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28713-L28717) · [Before (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L989-L990)

```diff
-       return null === (Cs = ss) || "object" !== typeof Cs ? Cs : [Cs.uz, Cs.nz, Cs.vz];
-       var Cs
+       if (!bb.startsWith(Fb)) return null;
+       const Lb = bb.slice(Fb.length);
+       return function(bb) {
+         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(bb)
+       }(Lb) ? Lb : null
```

#### 111. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L993` → after: `L28720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28720) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L993)

```diff
-   44399: (ss, Cs, ts) => {
+   40371: (bb, Lb, Qb) => {
```

#### 112. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L995-L997` → after: `L28722-L28726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28722-L28726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28722-L28726) · [Before (L995-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L995-L997)

```diff
-       d: () => Ps,
-       h: () => Es,
-       i: () => os
+       b: () => rb,
+       f: () => Vb,
+       g: () => Sb,
+       j: () => fb,
+       k: () => Hb
```

#### 113. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L999` → after: `L28728-L28731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28728-L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28728-L28731) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L999)

```diff
-     let ks = null;
+     var Yb = Qb(3808);
+     const Vb = 5,
+       Hb = "[SCHEMATIC]",
+       Sb = 1024e4;
```

#### 114. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1002` → after: `L28734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28734) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L1002)

```diff
-       ks = ss
+       return bb.endsWith(".bloxdschem") && (0, Yb.p)(bb.slice(0, -11) + ".ts") && bb.length <= 64
```

#### 115. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1006-L1017` → after: `L28738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28738) · [Before (L1006-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L1006-L1017)

```diff
-       ks === ss && (ks = null)
-     }
- 
-     function Ps() {
-       var ss;
-       null === (ss = ks) || void 0 === ss || ss()
-     }
-   },
-   44297: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       if (!Object.prototype.hasOwnProperty.call(ss, Cs)) throw new TypeError("attempted to use private field on non-instance");
-       return ss
+       return Object.fromEntries(Object.keys(bb).map((bb => [bb, Hb])))
```

#### 116. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1023` → after: `L28741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28741) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L1023)

```diff
-   44300: (ss, Cs, ts) => {
+   6878: (bb, Lb, Qb) => {
```

#### 117. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1025` → after: `L28743-L28747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28743-L28747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28743-L28747) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L1025)

```diff
-       c: () => os
+       e: () => Vb,
+       g: () => Yb,
+       k: () => Hb,
+       l: () => fb,
+       o: () => Sb
```

#### 118. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1027` → after: `L28749-L28896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28749-L28896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28749-L28896) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L1027)

```diff
-     var ks = 0;
+     const Yb = ["sine", "triangle", "square", "sawtooth"],
+       Vb = 55,
+       Hb = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (132 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L1030` → after: `L28899-L28920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R28899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L28899-L28920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/114.js#L28899-L28920) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/114.js#L1030)

```diff
-       return "__private_" + ks++ + "_" + ss
+       const Lb = rb(bb.durationMs, 10, 500),
+         Qb = rb(bb.attackMs, 0, Lb),
+         {
+           intonation: Vb
+         } = bb;
+       return {
+         waveform: Yb.includes(bb.waveform) ? bb.waveform : "sine",
+         pitchHz: rb(bb.pitchHz, 20, 4e3),
+         glideSemitones: rb(bb.glideSemitones, -24, 24),
+         durationMs: Lb,
+         attackMs: Qb,
+         releaseMs: rb(bb.releaseMs, 0, Lb - Qb),
+         lowpassHz: null === bb.lowpassHz ? null : rb(bb.lowpassHz, 20, 2e4),
+         volume: rb(bb.volume, 0, 2),
+         intonation: {
+           variationSemitones: rb(Vb.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L4-L6)

```diff
-   44101: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       startWasmPadGameplay: () => ys
+   6799: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Nb,
+       e: () => ib
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L8-L51` → after: `L9-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L9-L98) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L8-L51)

```diff
-     ts(44103);
-     var ks = ts(44109),
-       os = ts(44124),
-       Es = ts(2380),
-       Ps = ts(44137),
-       Os = ts(6665),
-       zs = ts(6644),
-       hs = ts(44144),
-       ps = ts(39159),
-       xs = ts(6683),
-       Ds = ts(44213),
-       qs = ts(3816),
-       fs = ts(11046),
-       Hs = ts(44112),
-       Ts = ts(11018),
-       Ms = ts(42268);
- ... (28 more removed lines; see GitHub link above)
+     var Yb = Qb(1660),
+       Vb = Qb(30);
+     var Hb = Qb(445);
+     var Sb = Qb(745);
+     var rb = Qb(3789),
+       fb = Qb(6805),
+       mb = Qb(6824),
+       Ab = Qb(6832);
+     class Fb {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
+         this.id = bb, this.type = Lb, this.parameters = Qb, this.tearDownNotification = Yb, this.onDonePromise = Vb, this.resolveRequest = Hb
+       }
+     }
+     const wb = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class Xb {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L53-L55` → after: `L100-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L100-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L100-L131) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L53-L55)

```diff
-       cs = () => {
-         const ss = (0, ps.h)();
-         return null !== ss && void 0 !== ss && ss.isCoreRunning ? ss : null
+       timedClick: class {
+         constructor(bb, Lb, Qb) {
+           var Yb;
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = bb, this.timeWindowMs = null !== (Yb = this.parameters.AQ) && void … [truncated]
+         }
+         handleMouseInput(bb) {
+           if (!bb || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(bb) {
+           this.isCompleted = !0, this.resolveRequest(bb)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L57-L78` → after: `L133-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L133-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L133-L193) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L57-L78)

```diff
-       Ks = ss => Ps.z.playerFlags(ss.api.apiView, 0),
-       Rs = ss => null !== ss && Ps.z.targetBlockId(ss.api.apiView, 0) !== Ps.Uc,
-       Ls = () => {
-         const ss = (0, fs.e)(),
-           Cs = new Hs.b;
-         let ts = !1;
-         const ks = (ss, Cs) => {
-             (0, qs.w)(Os.J.PadLook, Ps.ud.Rate, ss, Cs, 0)
-           },
-           os = () => {
-             ts = !1, Cs.reset(), ks(0, 0)
-           };
-         return {
-           update: (os, Es, zs) => {
-             ts || (ss.discardPending(), ts = !0);
-             const hs = (0, Hs.p)(Cs, os, Es, zs, performance.now());
- ... (6 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(bb, Lb, Qb) {
+           var Yb;
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Vb = bb;
+           this.parameters = {
+             ...Vb,
+             TQ: Hb.b.clamp(Vb.TQ, .05, 1)
+           }, this.progress = null !== (Yb = Vb.YQ) && void 0 !== Yb ? Yb : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(bb) {
+           this.isMouseDown = bb
+         }
+         handleTick(bb) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(bb))
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L81-L83` → after: `L196-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L196-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L196-L242) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L81-L83)

```diff
-       gs = () => {
-         const ss = cs();
-         return null !== ss && 0 !== (Ks(ss) & Ps.zd.PadSneakToggled)
+       precisionBar: class {
+         constructor(bb, Lb, Qb) {
+           var Yb, Vb, Sb, rb, fb;
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.speed = void 0, this.xQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const mb = bb;
+           this.parameters = {
+             ...mb,
+             speed: null !== (Yb = mb.speed) && void 0 !== Yb ? Yb : .5,
+             xQ: Hb.b.clamp(mb.xQ, .05, 1),
+             label: null !== (Vb = mb.label) && void 0 !== Vb ? Vb : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (Sb = mb.icon) && void 0 !== Sb ? Sb : null,
+             scale: null !== (rb = mb.scale) && void 0 !== rb ? rb : 1,
+             rotation: null !== (fb = mb.rotation) && void 0 !== fb ? fb : 0
+           }, this.speed = this.parameters.speed, this.xQ = this.parameters.xQ, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L85-L89` → after: `L244-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L244-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L244-L269) · [Before (L85-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L85-L89)

```diff
-       Us = () => {
-         const ss = (ss => {
-           const Cs = ss => function() {
-             return (0, Ds.c)(), ss(...arguments)
-           };
+       rhythmClick: class {
+         constructor(bb, Lb, Qb) {
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = bb, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(bb) {
+           if (!bb || this.isCompleted) return;
+           const Lb = this.getOuterCircleProgress();
+           if (Lb <= this.parameters.eQ && Lb >= -this.parameters.eQ) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.gQ) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, Sb.I)(this.parameters.KQ) && this.misses > this.parameters.KQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L91-L120` → after: `L271-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L271-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L271-L280) · [Before (L91-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L91-L120)

```diff
-             primaryFireDown: Cs((ss => (as(Xs, Ps.ld.Down | (ss ? Ps.ld.Repeat : 0)), 0))),
-             primaryFireUp: Cs((() => {
-               Bs(Xs)
-             })),
-             altFireDown: Cs((() => (Fs(As), 0))),
-             altFireUp: Cs((() => {
-               Bs(As)
-             })),
-             jumpDown: Cs((() => {
-               bs(us)
-             })),
-             specialActionDown: Cs((ss => {
-               Fs(Gs[ss])
-             })),
-             specialActionUp: Cs((ss => {
-               Bs(Gs[ss])
- ... (14 more removed lines; see GitHub link above)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               gQ: this.parameters.gQ,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L122-L199` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L282-L316) · [Before (L122-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L122-L199)

```diff
-         })(cs);
-         let Cs = !1,
-           ts = null;
-         const ks = () => {
-           var ss;
-           null === (ss = ts) || void 0 === ss || ss(), ts = null
-         };
-         return {
-           bodies: () => ss,
-           look: Ls(),
-           move: (ss, ts) => {
-             var os;
-             ks();
-             const {
-               bits: Es,
-               flips: Os
- ... (62 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function ab() {
+       (0, Ab.i)(rb.t.Qte, kb ? rb.t.Qte : 0), kb ? Vb.i.YF("qteStateUpdated", kb.getState()) : Vb.i.YF("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class lb {
+       constructor(bb, Lb) {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L201-L204` → after: `L318-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L318-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L318-L333) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L201-L204)

```diff
-           },
-           pressTouchButton: ss => {
-             ss ? Fs(Vs) : Bs(Vs)
-           }
+           })),
+           rb = Promise.race([Hb, Sb]).then((() => {})),
+           fb = new Fb(bb, Lb, Qb, Vb, rb, Yb);
+         return Tb.set(bb, fb), Gb.enqueue(fb), kb || this.processNextQTE(), lb.create(Hb, Sb, Vb)
+       }
+       static async processNextQTE() {
+         if (kb || Gb.sF()) return void(Gb.sF() && kb && (kb = null, ab()));
+         const bb = await Gb.dequeue();
+         if (!Tb.has(bb.id)) return void await this.processNextQTE();
+         Tb.delete(bb.id);
+         const Lb = new Xb(bb.id, bb.type, bb.parameters, bb.resolveRequest, bb.onDonePromise, bb.tearDownNotification);
+         kb = Lb, ab();
+         try {
+           await Lb.waitUntilDone()
+         } catch (Qb) {
+           console.error("Error while waiting for QTE to resolve:", Qb.stack)
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L206-L212` → after: `L335-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L335-L347) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L206-L212)

```diff
-       },
-       ys = () => {
-         const ss = (0, os.e)(Us()),
-           Cs = (0, ks.c)(),
-           ts = null;
-         return () => {
-           ss(), Cs(), null === ts || void 0 === ts || ts()
+         kb === Lb && (kb.cleanup(), kb = null, ab()), await this.processNextQTE()
+       }
+       static cancelQTE(bb) {
+         if (kb && kb.id === bb) return kb.tearDown(), kb = null, ab(), void this.processNextQTE();
+         const Lb = Tb.get(bb);
+         Lb && (Tb.delete(bb), Lb.tearDownNotification())
+       }
+       static getCurrentState() {
+         return kb ? kb.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L216` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L357) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L216)

```diff
-   6644: (ss, Cs, ts) => {
+   6805: (bb, Lb, Qb) => {
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L218-L220` → after: `L359-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L359-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L359-L362) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L218-L220)

```diff
-       D: () => Gs,
-       H: () => as,
-       J: () => ws,
+       A: () => eb,
+       B: () => Kb,
+       E: () => ab,
+       G: () => Sb,
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L224-L226` → after: `L365-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L365-L369) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L224-L226)

```diff
-       e: () => vs,
-       i: () => As,
-       l: () => Bs,
+       c: () => Pb,
+       f: () => Nb,
+       g: () => Mb,
+       j: () => pb,
+       k: () => ib,
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L228` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L371) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L228)

```diff
-       p: () => Ms,
+       o: () => lb,
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L230-L232` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L373) · [Before (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L230-L232)

```diff
-       u: () => Xs,
-       y: () => Ss,
-       z: () => Vs
+       w: () => Jb
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L234` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L375) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L234)

```diff
-     var ks = ts(6651);
+     var Yb = Qb(6811);
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L243` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L384) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L243)

```diff
-       Es = null !== ss && void 0 !== ss ? ss : os
+       Hb = null !== bb && void 0 !== bb ? bb : Vb
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L323` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L464) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L323)

```diff
-     function as() {
+     function Kb() {
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L335` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L476) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L335)

```diff
-       const Es = (0, ks.f)(Cs),
+       const Hb = (0, Yb.j)(Lb),
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L367` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L508) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L367)

```diff
-   6683: (ss, Cs, ts) => {
+   6824: (bb, Lb, Qb) => {
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L370` → after: `L511-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L511-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L511-L549) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L370)

```diff
-       g: () => Es,
+       i: () => Hb,
+       k: () => rb
+     });
+     var Yb = Qb(3789),
+       Vb = Qb(6830);
+ 
+     function Hb(bb) {
+       let {
+         action: Lb,
+         flags: Qb
+       } = bb;
+       return "mid-fire" === Lb && 0 !== (Qb & Yb.b.AltLeftClick)
+     }
+     const Sb = new Set;
+ 
+     function rb(bb) {
+ ... (23 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L372-L373` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L551) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L372-L373)

```diff
-       l: () => ks,
-       p: () => Os
+       n: () => rb
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L647-L668` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L825) · [Before (L647-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L647-L668)

```diff
-   44213: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps,
-       e: () => Es,
-       h: () => os
-     });
-     let ks = null;
- 
-     function os(ss) {
-       ks = ss
-     }
- 
-     function Es(ss) {
-       ks === ss && (ks = null)
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+   6832: (bb, Lb, Qb) => {
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L671-L672` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L828-L829) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L671-L672)

```diff
-       f: () => Ps,
-       j: () => hs
+       e: () => Sb,
+       i: () => mb
```

#### 25. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L674-L675` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L831-L832) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L674-L675)

```diff
-     var ks = ts(3811),
-       os = ts(3816);
+     var Yb = Qb(3789),
+       Vb = Qb(3796);
```

#### 26. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L686` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L843) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L686)

```diff
-           os !== Cs && (Cs = os, ss(ks.e.UiCapture, ks.v.Keyboard, 0, 0, os ? ks.v.Keyboard : 0))
+           Vb !== Lb && (Lb = Vb, bb(Yb.f.UiCapture, Yb.t.Keyboard, 0, 0, Vb ? Yb.t.Keyboard : 0))
```

#### 27. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L710` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L867) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L710)

```diff
-       zs.set(ks, (null !== (ts = zs.get(ks)) && void 0 !== ts ? ts : 0) & ~ss | Cs & ss);
+       fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
```

#### 28. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L713-L726` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/115.js#L870) · [Before (L713-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/115.js#L713-L726)

```diff
-       return (0, os.H)(ss, Es & ss)
-     }
-   },
-   40022: (ss, Cs, ts) => {
-     function ks(ss) {
-       return ss.includes("Leaf Bed")
-     }
- 
-     function os(ss) {
-       return / Bed(?: Head)?(?:\||$)/.test(ss) && !ks(ss)
-     }
- 
-     function Es(ss) {
-       return ss.includes(" Strongbed")
+       return (0, Vb.x)(bb, Hb & bb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L2)

```diff
- export const ids = [116];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 116];
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4` → after: `L5-L28517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L5-L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L5-L28517) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L4)

```diff
-   6665: (ss, Cs, ts) => {
+   42939: (bb, Lb, Qb) => {
+     var Yb = {
+       "./bedwars/bedwarsClient": 42947,
+       "./bridgeBattle/bridgeBattleClient": 43055,
+       "./buildAFactory2/buildAFactory2Client": 42076,
+       "./carDash/carDashClient": 43059,
+       "./classic/classicClient": 43068,
+       "./classic/smp2/smp2Client": 43070,
+       "./clutch/clutchClient": 43091,
+       "./containmentBreach/containmentBreachClient": 43096,
+       "./cooking/cookingClient": 43228,
+       "./defusal/defusalClient": 43233,
+       "./frontline/frontlineClient": 43236,
+       "./goalRush/goalRushClient": 43251,
+       "./greenville/greenvilleClient": 43254,
+       "./hideseek/hideseekClient": 43305,
+ ... (28497 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6-L35` → after: `L28519-L28680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28519-L28680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28519-L28680) · [Before (L6-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L6-L35)

```diff
-       $: () => Ts,
-       C: () => Os,
-       Cb: () => ys,
-       D: () => ks,
-       F: () => Es,
-       Gb: () => gs,
-       J: () => Ss,
-       K: () => CC,
-       Kb: () => Ms,
-       M: () => Ds,
-       N: () => qs,
-       O: () => xs,
-       Ob: () => Fs,
-       Pb: () => as,
-       Q: () => ps,
-       Rb: () => Us,
- ... (14 more removed lines; see GitHub link above)
+       e: () => Sb
+     });
+     var Yb = Qb(430),
+       Vb = Qb(810),
+       Hb = Qb(40);
+ 
+     function Sb() {
+       Hb.j.setItem(Yb.Ob, Hb.j.getItem(Yb.Ob) + 1), (0, Vb.is99NightsCrazyGamesBundle)() && Hb.j.setItem(Yb.Mb, Hb.j.getItem(Yb.Mb) + 1)
+     }
+   },
+   42876: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(30),
+       Vb = Qb(2383);
+ ... (146 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L39-L43` → after: `L28683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28683) · [Before (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L39-L43)

```diff
-       jb: () => Ks,
-       jc: () => os,
-       l: () => Ns,
-       lb: () => bs,
-       lc: () => sC,
+       m: () => Vb,
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L45-L46` → after: `L28685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28685) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L45-L46)

```diff
-       nb: () => Rs,
-       pb: () => Ys,
+       p: () => mb,
```

#### 6. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L48-L149` → after: `L28687-L28690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28687-L28690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28687-L28690) · [Before (L48-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L48-L149)

```diff
-       r: () => es,
-       sb: () => Qs,
-       v: () => vs,
-       wb: () => is,
-       y: () => ns,
-       z: () => Ps,
-       zb: () => Ls
-     });
-     const ks = 32,
-       os = 33.333333333333336,
-       Es = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
- ... (86 more removed lines; see GitHub link above)
+       r: () => fb
+     });
+     const Yb = 16,
+       Vb = 256,
```

#### 7. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L151-L157` → after: `L28692-L28698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28692-L28698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28692-L28698) · [Before (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L151-L157)

```diff
-         Edit: 0,
-         Sent: 1,
-         Done: 2,
-         Failed: 3,
-         Shown: 4,
-         Replaced: 5,
-         Emptied: 6
+         position: 0,
+         time: 3,
+         direction: 4,
+         lifeTime: 7,
+         size: 8,
+         seed: 9,
+         colour: 12
```

#### 8. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L159-L160` → after: `L28700-L28701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28700-L28701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28700-L28701) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L159-L160)

```diff
-       ws = 6,
-       Xs = 1,
+       Sb = 16,
+       rb = 256,
```

#### 9. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L162-L351` → after: `L28703-L28713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28703-L28713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28703-L28713) · [Before (L162-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L162-L351)

```diff
-         SetCamDir: 0,
-         Forced: 1,
-         ScriptedTake: 2,
-         ScriptedPose: 3,
-         ScriptedRelease: 4
-       },
-       Ss = {
-         KeyDown: 1,
-         KeyUp: 2,
-         MouseMove: 3,
-         MouseDown: 4,
-         MouseUp: 5,
-         Wheel: 6,
-         TouchStart: 7,
-         TouchMove: 8,
-         TouchEnd: 9,
- ... (174 more removed lines; see GitHub link above)
+         gravity: 0,
+         colorCount: 3,
+         colorDead: 4,
+         velocityCount: 8,
+         remapCount: 9,
+         ramp: 10,
+         colorPositions: 12,
+         color1: 12 + Yb,
+         color2: 12 + 5 * Yb,
+         Xk: 12 + 9 * Yb,
+         remap: 12 + 13 * Yb
```

#### 10. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L353-L595` → after: `L28715-L28981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28715-L28981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28715-L28981) · [Before (L353-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L353-L595)

```diff
-       Qs = 2,
-       Is = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
-       },
-       Ys = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       ds = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
- ... (227 more removed lines; see GitHub link above)
+       mb = 12 + 17 * Yb,
+       Ab = [fb.colorCount, fb.velocityCount, fb.remapCount, fb.ramp]
+   },
+   42378: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => kb,
+       e: () => lb
+     });
+     var Yb = Qb(40659),
+       Vb = Qb(40620),
+       Hb = Qb(40811),
+       Sb = Qb(42385);
+     class rb {
+       constructor(bb) {
+         this.capacity = bb, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
+         const Lb = Math.max(1, bb);
+ ... (251 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L597-L645` → after: `L28983-L28984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28983-L28984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28983-L28984) · [Before (L597-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L597-L645)

```diff
-       Cb: () => ps,
-       Ce: () => gs,
-       D: () => Fs,
-       Db: () => ks.J,
-       Dd: () => Gs,
-       E: () => Ps,
-       Fc: () => OC,
-       Fe: () => AC,
-       Gb: () => Qs,
-       Gd: () => ks.cc,
-       H: () => cs,
-       Hd: () => ks.ec,
-       Ib: () => kC,
-       Ic: () => ks.bb,
-       Id: () => ks.jc,
-       J: () => MC,
- ... (33 more removed lines; see GitHub link above)
+       F: () => Nb,
+       b: () => Vb,
```

#### 12. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L647-L650` → after: `L28986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28986) · [Before (L647-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L647-L650)

```diff
-       ec: () => as,
-       ed: () => ks.zb,
-       ee: () => ds,
-       fb: () => ks.y,
+       f: () => ab,
```

#### 13. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L652-L658` → after: `L28988-L28989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28988-L28989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28988-L28989) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L652-L658)

```diff
-       hc: () => ks.V,
-       hd: () => ks.Cb,
-       he: () => Ys,
-       ib: () => ks.z,
-       ie: () => xC,
-       jb: () => ks.C,
-       jd: () => ks.Gb,
+       i: () => Tb,
+       j: () => mb,
```

#### 14. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L660-L669` → after: `L28991-L28993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28991-L28993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28991-L28993) · [Before (L660-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L660-L669)

```diff
-       lc: () => bs,
-       ld: () => CC,
-       le: () => XC,
-       md: () => ks.Ob,
-       n: () => qC,
-       nb: () => xs,
-       pb: () => Xs,
-       pc: () => us,
-       pd: () => ks.Pb,
-       pe: () => Ss,
+       m: () => Fb,
+       p: () => lb,
+       q: () => gb,
```

#### 15. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L678-L693` → after: `L28996-L29003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R28996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L28996-L29003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L28996-L29003) · [Before (L678-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L678-L693)

```diff
-       uc: () => As,
-       vb: () => ks.F,
-       ve: () => Rs,
-       wb: () => is,
-       wc: () => HC,
-       xd: () => ks._b,
-       xe: () => Ks,
-       y: () => ks.g,
-       zd: () => ks.bc,
-       ze: () => zs
-     });
-     var ks = ts(6665),
-       os = ts(3811);
-     const Es = Math.round(1e3 / ks.jc),
-       Ps = 4,
-       Os = 2;
+       y: () => Ab
+     });
+     var Yb = Qb(43488);
+     const Vb = 6144,
+       Hb = 64;
+     let Sb = !0;
+     const rb = new WeakMap;
+     let fb = !0;
```

#### 16. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L696` → after: `L29006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29006) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L696)

```diff
-       return crypto.getRandomValues(new Uint32Array(Os))
+       return fb
```

#### 17. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L719` → after: `L29010-L29177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29010-L29177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29010-L29177) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L719)

```diff
-       return (ss.nametagsHidden ? ns.NametagsHidden : 0) | (ss.crouchToggle ? ns.CrouchToggle : 0) | (ss.bhopDisabled ? ns.BhopDisabled : 0) | (ss.disableBobbing ? ns.DisableBobbing : 0) | (ss.hitFreezeOff ? ns.HitFreezeOff : 0) | (ss.hitFreezeFull ? ns.HitFreezeFull : 0) | (null … [truncated]
+       fb = bb
+     }
+ 
+     function Fb(bb) {
+       return rb.get(bb)
+     }
+ 
+     function wb(bb, Lb) {
+       Lb ? rb.set(bb, Lb) : rb.delete(bb)
+     }
+     const Xb = new WeakMap;
+     let Gb = 0;
+ 
+     function Tb(bb) {
+       return Xb.get(bb)
+     }
+ ... (152 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L759-L763` → after: `L29185-L29203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29185-L29203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29185-L29203) · [Before (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L759-L763)

```diff
-         off: 0,
-         lit: qs.CellLight,
-         all: qs.CellLight | qs.CellLightUnlit
-       } [ss.cellLight];
-       return (ss.showFog ? qs.ShowFog : 0) | (ss.lighting ? qs.Lighting : 0) | (ss.chunkFade ? qs.ChunkFade : 0) | Cs
+           x: 1 / 0,
+           y: 1 / 0,
+           z: 1 / 0
+         },
+         Yb = {
+           x: -1 / 0,
+           y: -1 / 0,
+           z: -1 / 0
+         };
+       for (let Vb = 0; Vb + 2 < Lb.length; Vb += 3) {
+         const bb = Lb[Vb],
+           Hb = Lb[Vb + 1],
+           Sb = Lb[Vb + 2];
+         Qb.x = Math.min(Qb.x, bb), Qb.y = Math.min(Qb.y, Hb), Qb.z = Math.min(Qb.z, Sb), Yb.x = Math.max(Yb.x, bb), Yb.y = Math.max(Yb.y, Hb), Yb.z = Math.max(Yb.z, Sb)
+       }
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L765-L802` → after: `L29205-L29215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29205-L29215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29205-L29215) · [Before (L765-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L765-L802)

```diff
-     const us = {
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
-       },
-       ns = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
-         BhopDisabled: 4,
-         DisableBobbing: 8,
-         EzTowering: 16,
-         EzBridging: 32,
-         ShowChunkBorders: 64,
-         TouchWalk: 128,
- ... (22 more removed lines; see GitHub link above)
+   },
+   42398: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Vb,
+       j: () => fb,
+       n: () => Fb
+     });
+     var Yb = Qb(40736);
+     const Vb = 0,
+       Hb = 3,
```

#### 20. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L804-L809` → after: `L29217-L29223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29217-L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29217-L29223) · [Before (L804-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L804-L809)

```diff
-       bs = {
-         Resume: 1
-       },
-       cs = {
-         Held: 1
-       };
+       rb = new Map([
+         [Vb, Yb.b.ALPHA_ONEONE],
+         [1, Yb.b.ALPHA_COMBINE],
+         [2, Yb.b.ALPHA_ADD],
+         [Hb, Yb.b.ALPHA_MULTIPLY],
+         [-1, Yb.b.ALPHA_SUBTRACT]
+       ]);
```

#### 21. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L811-L812` → after: `L29225-L29227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29225-L29227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29225-L29227) · [Before (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L811-L812)

```diff
-     function Ks(ss, Cs) {
-       return (ss | Cs << 8) >>> 0
+     function fb(bb) {
+       var Lb;
+       return null !== (Lb = rb.get(bb)) && void 0 !== Lb ? Lb : bb
```

#### 22. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L816` → after: `L29233-L29235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29233-L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29233-L29235) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L816)

```diff
-       return 255 & ss
+       if (bb === Sb) return mb;
+       let Lb = Ab.get(bb);
+       return Lb || (Lb = [bb], Ab.set(bb, Lb)), Lb
```

#### 23. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L820` → after: `L29251-L29255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29251-L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29251-L29255) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L820)

```diff
-       return ss >>> 8
+       const Lb = JSON.stringify(bb),
+         Qb = Hb.get(Lb);
+       if (void 0 !== Qb) return Qb;
+       const Yb = Hb.size + 1;
+       return Hb.set(Lb, Yb), Sb.set(Yb, bb), Yb
```

#### 24. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L824` → after: `L29259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29259) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L824)

```diff
-       return ss + 3 & -4
+       return void 0 === bb ? void 0 : Sb.get(bb)
```

#### 25. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L826-L845` → after: `L29261-L29317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29261-L29317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29261-L29317) · [Before (L826-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L826-L845)

```diff
-     const Us = 16777216,
-       ys = 20;
-     const Ws = 8,
-       is = 8,
-       rs = 16777216,
-       Zs = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
-       Qs = {
-         Ok: 0,
-         Refused: 1,
- ... (4 more removed lines; see GitHub link above)
+ 
+     function mb(bb, Lb) {
+       const Qb = fb(bb);
+       if (!Qb) throw new Error(`No shader pack code ${bb} for a ${Lb} program`);
+       if (Qb.program !== Lb) throw new Error(`Shader pack code ${bb} is ${Qb.program} code, for a ${Lb} program`);
+       if (Qb.strict && Qb.hooks.vertex) throw new Error(`Shader pack code ${bb} is strict and has a vertex hook, which strict mode never runs`);
+       return Qb
+     }
+ 
+     function Ab(bb) {
+       if (!bb.skyCells) return bb.moduleCode;
+       const Lb = bb.skyCellReach ? `${Vb.e.reach.declaration}\n` : "";
+       return `${Vb.e.declaration}\n${Lb}${bb.moduleCode}`
+     }
+ 
+     function Fb(bb, Lb, Qb) {
+ ... (41 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L847-L849` → after: `L29319-L29442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29319-L29442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29319-L29442) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L847-L849)

```diff
-       Ys = {
-         Lost: 0,
-         Gone: 1
+       Sb = 128,
+       rb = 64,
+       fb = 5,
+       mb = 16 + 32 * fb;
+ 
+     function Ab(bb) {
+       return [Math.floor(bb[0]) - Vb[0], Math.floor(bb[1]) - Vb[1], Math.floor(bb[2]) - Vb[2]]
+     }
+ 
+     function Fb(bb, Lb) {
+       const Qb = Yb,
+         Vb = {
+           lo: [0, 0, 0],
+           size: [Qb[0], Qb[1], Qb[2]]
+         };
+       if (!bb) return [Vb];
+ ... (108 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L852-L856` → after: `L29489-L29535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29489-L29535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29489-L29535) · [Before (L852-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L852-L856)

```diff
-         Init: 1,
-         Mesh: 2,
-         WorldgenSeed: 3,
-         Generate: 4,
-         Retire: 5
+         starter_path: {
+           title: "Starter Path",
+           steps: [{
+             key: "sell",
+             goal: "sell",
+             text: "Sell your dirt at Instant Sell",
+             icon: "Dirt"
+           }, {
+             key: "portal",
+             goal: "portal",
+             text: "Jump into the portal to go out into the world",
+             icon: "Compass"
+           }, {
+             key: "logs",
+             goal: "logs",
+             amount: 4,
+ ... (31 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L860` → after: `L29539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29539) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L860)

```diff
-       return ss === ds.WorldgenSeed || ss === ds.Generate
+       return "logs" === bb.goal ? bb.amount : 1
```

#### 29. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L862-L939` → after: `L29541-L29568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29541-L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29541-L29568) · [Before (L862-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L862-L939)

```diff
-     const Ns = 4,
-       ms = 99,
-       sC = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       CC = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (62 more removed lines; see GitHub link above)
+     const rb = [{
+       title: "Starter Path done!",
+       text: "+100 gold. The world is yours.",
+       icon: "Gold Coin"
+     }, {
+       title: "Starter kit",
+       text: "A pickaxe, an axe and food to get you going",
+       icon: "Wood Pickaxe"
+     }, {
+       title: "Come back tomorrow",
+       text: `A free ${Vb} is waiting for you`,
+       icon: Vb
+     }, {
+       title: "Welcome back!",
+       text: `Here's your ${Vb}`,
+       icon: Vb
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L942-L944` → after: `L29571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29571) · [Before (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L942-L944)

```diff
-       for (const [Cs, ts] of Object.entries(ks.l))
-         if (ts === ss) return Cs;
-       return `Unknown${ss}`
+       return Yb && Hb(bb), bb
```

#### 31. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L948-L957` → after: `L29575-L29577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29575-L29577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29575-L29577) · [Before (L948-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L948-L957)

```diff
-       return {
-         status: ss[ks.F.Status],
-         lastError: ss[ks.F.LastError],
-         lastErrorDetail: ss[ks.F.LastErrorDetail],
-         errorCount: ss[ks.F.ErrorCount],
-         frameIndex: ss[ks.F.FrameIndex],
-         tickIndex: ss[ks.F.TickIndex],
-         renderPending: ss[ks.F.RenderPending],
-         firstView: ss[ks.F.FirstView],
-         chunksCancelled: ss[ks.F.ChunksCancelled]
+       if ("object" === typeof bb && null !== bb && !Object.isFrozen(bb)) {
+         Object.freeze(bb);
+         for (const Lb of Object.keys(bb)) Hb(bb[Lb])
```

#### 32. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L961` → after: `L29581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29581) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L961)

```diff
-   6651: (ss, Cs, ts) => {
+   42919: (bb, Lb, Qb) => {
```

#### 33. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L964` → after: `L29584-L39004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R29584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L29584-L39004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L29584-L39004) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L964)

```diff
-       e: () => Es,
+       d: () => Sb
+     });
+     var Yb = Qb(445),
+       Vb = Qb(42927);
+     const Hb = {
+       "Maple Wood Planks": [{
+         requires: [{
+           items: Yb.hd,
+           amt: 1
+         }],
+         produces: 4,
+         isStarterRecipe: !0
+       }],
+       "Aspen Wood Planks": [{
+         requires: [{
+           items: Yb.q,
+ ... (9405 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L967` → after: `L39007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R39007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L39007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L39007) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L967)

```diff
-     var ks = ts(6656);
+     const Yb = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((bb => [bb, `${bb}_block`])));
```

#### 35. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L970` → after: `L39010-L39011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R39010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L39010-L39011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L39010-L39011) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L970)

```diff
-       return "none" !== ss
+       var Lb;
+       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : bb
```

#### 36. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L973-L981` → after: `L39021-L39055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R39021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L39021-L39055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L39021-L39055) · [Before (L973-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L973-L981)

```diff
-     function Es(ss, Cs) {
-       if (!ss) return "none";
-       switch (Cs) {
-         case ks.jb.Drawn:
-           return "drawn";
-         case ks.jb.Paced:
-           return "paced";
-         default:
-           return "skipped"
+     function Hb() {
+       const bb = () => (0, Yb.D)();
+       return {
+         memoryBytes: () => (0, Yb.w)().buffer.byteLength,
+         reserveUpFront: Lb => bb().EF(Lb),
+         reserveAhead: Lb => bb().fA(Lb),
+         setCeiling: Lb => {
+           bb().OF(Lb)
+         },
+         lowWater: () => Vb[bb().xf()] ?? "none",
+         stats: () => function(bb) {
+           const Lb = new Uint32Array((0, Yb.w)().buffer, bb, 17),
+             Qb = bb => Lb[bb] ?? 0,
+             Vb = bb => ({
+               upFront: Qb(bb),
+               ahead: Qb(bb + 1),
+ ... (19 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L986` → after: `L39090-L39094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R39090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L39090-L39094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/116.js#L39090-L39094) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/116.js#L986)

```diff
-       return "drawn" === ss
+       return !bb.hooks.vertex && !bb.hooks.surface && !bb.hooks.light
+     }
+ 
+     function Ab(bb, Lb) {
+       return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L4-L110) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L4)

```diff
-   39346: (ss, Cs, ts) => {
+   42812: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       h: () => Vb
+     });
+     var Yb = Qb(42085);
+     const Vb = {
+         now: () => performance.now(),
+         after: (bb, Lb) => {
+           const Qb = setTimeout(Lb, bb);
+           return () => {
+             clearTimeout(Qb)
+           }
+         }
+       },
+       Hb = Yb.f / Yb.k * 1e3 + 200;
+ ... (91 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L10` → after: `L114-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L114-L122) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L10)

```diff
-       k: () => Xs
+       l: () => Yb
+     });
+     const Vb = 4,
+       Hb = 3
+   },
+   42859: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       h: () => Hb
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L12-L14` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L124-L125) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L12-L14)

```diff
-     var ks = ts(715),
-       os = ts(2097),
-       Es = ts(6665);
+     var Yb = Qb(445);
+     const Vb = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", " … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L16-L35` → after: `L127-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L127-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L127-L140) · [Before (L16-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L16-L35)

```diff
-       constructor(ss, Cs) {
-         this.width = ss, this.capacity = Cs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Cs)
-       }
-       push(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const ts = this.data,
-           ks = this.next * this.width;
-         for (let os = 0; os < this.width; os++) ts[ks + os] = ss[Cs + os];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const ts = [],
-           ks = (this.next - this.size + this.capacity) % this.capacity;
-         for (let os = 0; os < this.size; os++) {
- ... (4 more removed lines; see GitHub link above)
+       constructor(bb) {
+         this.importGame = bb, this.loads = new Map, this.loaded = new Map
+       }
+       load(bb) {
+         const Lb = (0, Yb.dc)(bb);
+         if (!Vb.has(Lb)) return Promise.resolve(void 0);
+         let Qb = this.loads.get(Lb);
+         return Qb || (Qb = this.importGame(Lb).then((bb => {
+           const Qb = bb.default;
+           if ("function" !== typeof Qb) throw new Error(`${Lb}'s client code has no default-exported factory`);
+           return this.loaded.set(Lb, Qb), Qb
+         })).catch((bb => {
+           throw this.loads.delete(Lb), bb
+         })), this.loads.set(Lb, Qb)), Qb
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L37-L38` → after: `L142-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/117.js#L142-L147) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/117.js#L37-L38)

```diff
-       lines() {
-         return this.rows().map((ss => ss.join(",")))
+       loadedFactory(bb) {
+         const Lb = (0, Yb.dc)(bb);
+         if (!Vb.has(Lb)) return;
+         const Qb = this.loaded.get(Lb);
+         if (!Qb) throw new Error(`${Lb}'s client code started before it loaded`);
+         return Qb
```
