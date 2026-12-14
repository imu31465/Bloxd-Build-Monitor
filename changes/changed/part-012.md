# Changed — Bundle Modifications Report (Part 012 / 144)

- **Updated at**: `2026-12-15T07:40 JST`
- **Part**: `12 / 144` (**390** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (wzxp2c.0107583b → v5qzeo.0542a4bb · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (2757 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 2179. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24781` → after: `L24781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24781) · [Before (L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24781)

```diff
-                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(op=arguments.length<=2?void 0:arguments[2])&&void 0!==op?op:""}${gp}${arguments.length<=4?void 0:arguments[4]}${Zp}${arguments.length<=6?void 0:arguments[6]}${Tp}${arguments.length<=8?vo … [truncated]
+                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(QY=arguments.length<=2?void 0:arguments[2])&&void 0!==QY?QY:""}${bY}${arguments.length<=4?void 0:arguments[4]}${lY}${arguments.length<=6?void 0:arguments[6]}${HY}${arguments.length<=8?vo … [truncated]
```

#### 2180. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24802` → after: `L24802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24802) · [Before (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24802)

```diff
-                                 const pp = [...op.playerText, ...(null !== (Up = op.messages) && void 0 !== Up ? Up : []).map((pp => {
+                                 const YY = [...QY.playerText, ...(null !== (KY = QY.messages) && void 0 !== KY ? KY : []).map((YY => {
```

#### 2181. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24807-L24808` → after: `L24807-L24808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24807-L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24807-L24808) · [Before (L24807-L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24807-L24808)

```diff
-                                   })), null !== (rp = null === gp || void 0 === gp ? void 0 : gp.gameText) && void 0 !== rp ? rp : ""].join("\n"),
-                                   Zp = ["exit", "finish line", "finish"].filter((op => !new RegExp(`\\b${op.split(" ")[0]}`, "i").test(pp)));
+                                   })), null !== (eY = null === bY || void 0 === bY ? void 0 : bY.gameText) && void 0 !== eY ? eY : ""].join("\n"),
+                                   lY = ["exit", "finish line", "finish"].filter((QY => !new RegExp(`\\b${QY.split(" ")[0]}`, "i").test(YY)));
```

#### 2182. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24818)

```diff
-                               return 0 === qp.length ? Op : {
+                               return 0 === oY.length ? qY : {
```

#### 2183. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24823` → after: `L24823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24823) · [Before (L24823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24823)

```diff
-                             const uH = (0, fz.h)("\\w");
+                             const EN = (0, Xv.k)("\\w");
```

#### 2184. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24839` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24839) · [Before (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24839)

```diff
-                                 Dp = null !== Op && Op.length >= 3 && !/^-?\d+$/.test(Op) ? Op : null,
+                                 BY = null !== qY && qY.length >= 3 && !/^-?\d+$/.test(qY) ? qY : null,
```

#### 2185. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24841-L24843` → after: `L24841-L24843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24841-L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24841-L24843) · [Before (L24841-L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24841-L24843)

```diff
-                                 Bp = null !== (op = null === (gp = /(?:^|\s|:)(-?\d+)$/.exec(pp)) || void 0 === gp ? void 0 : gp[1]) && void 0 !== op ? op : null,
-                                 Ip = null === Bp ? "" : `|([A-Za-z][\\w-]*)\\s+${pO(Bp)}(?![\\w]|\\.\\d)`,
-                                 lp = `(${ap.join("|")})(?![\\w])${Ip}`,
+                                 yY = null !== (QY = null === (bY = /(?:^|\s|:)(-?\d+)$/.exec(YY)) || void 0 === bY ? void 0 : bY[1]) && void 0 !== QY ? QY : null,
+                                 pY = null === yY ? "" : `|([A-Za-z][\\w-]*)\\s+${Sv(yY)}(?![\\w]|\\.\\d)`,
+                                 ZY = `(${VY.join("|")})(?![\\w])${pY}`,
```

#### 2186. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24849-L24850` → after: `L24849-L24850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24849-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24849-L24850) · [Before (L24849-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24849-L24850)

```diff
-                                   atStart: new RegExp(`^(?:${lp})`, "i"),
-                                   anywhere: new RegExp(`(?:${lp})`, "gi")
+                                   atStart: new RegExp(`^(?:${ZY})`, "i"),
+                                   anywhere: new RegExp(`(?:${ZY})`, "gi")
```

#### 2187. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24913` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24913) · [Before (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24913)

```diff
-                               for (const gp of (0, fz.f)(pp, ou, (0, fz.h)("\\w.,"))) {
+                               for (const bY of (0, Xv.f)(YY, JN, (0, Xv.k)("\\w.,"))) {
```

#### 2188. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24950` → after: `L24950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24950) · [Before (L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24950)

```diff
-                               }(op, pp)))))) && void 0 !== Tp ? Tp : null : 1 === gp.length && au.test(op) ? gp[0] : null
+                               }(QY, YY)))))) && void 0 !== HY ? HY : null : 1 === bY.length && vI.test(QY) ? bY[0] : null
```

#### 2189. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24983` → after: `L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24983) · [Before (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24983)

```diff
-                               return null !== op.word && null !== pp.number && tH(op.word, pp) ? `${op.word} ${pp.number}` : op.isValue && null !== pp.value ? pp.value : pp.plain
+                               return null !== QY.word && null !== YY.number && MN(QY.word, YY) ? `${QY.word} ${YY.number}` : QY.isValue && null !== YY.value ? YY.value : YY.plain
```

#### 2190. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24996` → after: `L24996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L24996) · [Before (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L24996)

```diff
-                               const Op = null === op.to.number ? null : new RegExp(`^${pO(op.to.number)}(?![\\w]|\\.\\d)`).exec(Tp);
+                               const qY = null === QY.to.number ? null : new RegExp(`^${Sv(QY.to.number)}(?![\\w]|\\.\\d)`).exec(HY);
```

#### 2191. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25050` → after: `L25050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25050) · [Before (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25050)

```diff
-                                   Mp = null !== (ap = null !== (Bp = Bu(kp, Vp, Lp)) && void 0 !== Bp ? Bp : Bu(kp, Vp, Ru(Lp, yp))) && void 0 !== ap ? ap : sp && 1 === Lp.length && 0 === zu(kp).length ? Lp[0] : null;
+                                   gY = null !== (VY = null !== (yY = qI(dY, GY, wY)) && void 0 !== yY ? yY : qI(dY, GY, GI(wY, jY))) && void 0 !== VY ? VY : cY && 1 === wY.length && 0 === bI(dY).length ? wY[0] : null;
```

#### 2192. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25060-L25061` → after: `L25060-L25061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25060-L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25060-L25061) · [Before (L25060-L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25060-L25061)

```diff
-                                 })), mp = du(ru(null === qp || void 0 === qp ? void 0 : qp.toLowerCase(), Cp, ip), Zp), Wp = rp + jp.indexOf(ip) - (null !== (Ip = null === Sp || void 0 === Sp || null === (lp = Sp[1]) || void 0 === lp ? void 0 : lp.length) && void 0 !== Ip ? Ip :  … [truncated]
-                                 let cp = `${mp} `,
+                                 })), uY = xI(FI(null === oY || void 0 === oY ? void 0 : oY.toLowerCase(), FY, xY), lY), OY = eY + CY.indexOf(xY) - (null !== (pY = null === LY || void 0 === LY || null === (ZY = LY[1]) || void 0 === ZY ? void 0 : ZY.length) && void 0 !== pY ? pY :  … [truncated]
+                                 let WY = `${uY} `,
```

#### 2193. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25064` → after: `L25064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25064) · [Before (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25064)

```diff
-                                 if (null !== Xp) cp = `${mp} ${Xp.text} after ${Ap.slice(0,np.length)}`, Gp = dp + Fp.length + np.length + Xp.length, wp = Gp;
+                                 if (null !== iY) WY = `${uY} ${iY.text} after ${rY.slice(0,zY.length)}`, tY = DY + PY.length + zY.length + iY.length, EY = tY;
```

#### 2194. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25071` → after: `L25071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25071) · [Before (L25071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25071)

```diff
-                                     cp = `${mp} ${op.slice(gp[0].length,gp[0].length+Zp.length)} after ${pp}`, Gp = dp + pp.length + gp[0].length + Zp.length, wp = Gp
+                                     WY = `${uY} ${QY.slice(bY[0].length,bY[0].length+lY.length)} after ${YY}`, tY = DY + YY.length + bY[0].length + lY.length, EY = tY
```

#### 2195. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25074` → after: `L25074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25074) · [Before (L25074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25074)

```diff
-                                     cp = `${mp} ${/^[a-z][a-z_]*$/.test(pp)&&new RegExp(`\\bthe\\s+${pO(pp)}\\b`,"i").test(kp)?"the ":""}${pp} after `, Gp = dp
+                                     WY = `${uY} ${/^[a-z][a-z_]*$/.test(YY)&&new RegExp(`\\bthe\\s+${Sv(YY)}\\b`,"i").test(dY)?"the ":""}${YY} after `, tY = DY
```

#### 2196. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25100` → after: `L25100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25100) · [Before (L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25100)

```diff
-                                     Sp = null === dp ? Bu(ip, rp, Vp) : null !== (ap = op.find((pp => vp.some((op => Du(op, pp)))))) && void 0 !== ap ? ap : null;
+                                     LY = null === DY ? qI(xY, eY, GY) : null !== (VY = QY.find((YY => AY.some((QY => HI(QY, YY)))))) && void 0 !== VY ? VY : null;
```

#### 2197. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25103-L25105` → after: `L25103-L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25103-L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25103-L25105) · [Before (L25103-L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25103-L25105)

```diff
-                                     Fp = /[_:]/.test(Sp.to.plain) ? `\`${Sp.step.to}\`` : Sp.to.plain,
-                                     Ap = `${du(ru(void 0,void 0,jp),Zp)} ${null===Rp?Fp:Vu(Sp.to,Rp)}`,
-                                     yp = qp - (null !== (Bp = null === dp || void 0 === dp || null === (Ip = dp[1]) || void 0 === Ip ? void 0 : Ip.length) && void 0 !== Bp ? Bp : 0);
+                                     PY = /[_:]/.test(LY.to.plain) ? `\`${LY.step.to}\`` : LY.to.plain,
+                                     rY = `${xI(FI(void 0,void 0,CY),lY)} ${null===mY?PY:KI(LY.to,mY)}`,
+                                     jY = oY - (null !== (yY = null === DY || void 0 === DY || null === (pY = DY[1]) || void 0 === pY ? void 0 : pY.length) && void 0 !== yY ? yY : 0);
```

#### 2198. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25142` → after: `L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25142) · [Before (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25142)

```diff
-                                     lp = su.test((0, fz.t)((0, fz.t)(ap, Tp.to.anywhere, uH, YH), Tp.from.anywhere, uH, YH));
+                                     ZY = PI.test((0, Xv.s)((0, Xv.s)(VY, HY.to.anywhere, EN, UN), HY.from.anywhere, EN, UN));
```

#### 2199. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25169` → after: `L25169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25169) · [Before (L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25169)

```diff
-                               return `${(gp>Mu/2?op.slice(0,gp):op).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                               return `${(bY>hI/2?QY.slice(0,bY):QY).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2200. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25193` → after: `L25193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25193) · [Before (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25193)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${mu}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${gI}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
```

#### 2201. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25205` → after: `L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25205) · [Before (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25205)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Xu}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${mu}(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${dI}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${gI}(?!\w)\s*`, "i"),
```

#### 2202. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25217` → after: `L25217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25217) · [Before (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25217)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Xu}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Xu}dies?)(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${dI}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${dI}dies?)(?!\w)\s*`, "i"),
```

#### 2203. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25230` → after: `L25230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25230) · [Before (L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25230)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Xu}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${dI}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2204. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25242` → after: `L25242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25242) · [Before (L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25242)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Xu}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${dI}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2205. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25254` → after: `L25254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25254) · [Before (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25254)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Xu}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${dI}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2206. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25264` → after: `L25264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25264) · [Before (L25264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25264)

```diff
-                               return /[|&?=<>!,]/.test(op) ? `(${op})` : op
+                               return /[|&?=<>!,]/.test(QY) ? `(${QY})` : QY
```

#### 2207. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25270` → after: `L25270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25270) · [Before (L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25270)

```diff
-                               return null !== (op = null !== (gp = null === (Zp = /^(.+)\.toString\(\)$/.exec(zp)) || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== gp ? gp : null === (Tp = /^String\((.+)\)$/.exec(zp)) || void 0 === Tp ? void 0 : Tp[1]) && void 0 !== op ? op : pp
+                               return null !== (QY = null !== (bY = null === (lY = /^(.+)\.toString\(\)$/.exec(vY)) || void 0 === lY ? void 0 : lY[1]) && void 0 !== bY ? bY : null === (HY = /^String\((.+)\)$/.exec(vY)) || void 0 === HY ? void 0 : HY[1]) && void 0 !== QY ? QY : YY
```

#### 2208. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25280` → after: `L25280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25280) · [Before (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25280)

```diff
-                                 return "literal" in gp && new RegExp(String.raw`\b${op}\s*[:#]?\s*$`, "i").test(gp.literal) && void 0 !== Tp && "code" in Tp
+                                 return "literal" in bY && new RegExp(String.raw`\b${QY}\s*[:#]?\s*$`, "i").test(bY.literal) && void 0 !== HY && "code" in HY
```

#### 2209. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25305` → after: `L25305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25305) · [Before (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25305)

```diff
-                               if (QG(Tp) && /\p{L}{2}/u.test(Tp)) return `"${Wu(Tp)}"`;
+                               if (It(HY) && /\p{L}{2}/u.test(HY)) return `"${zI(HY)}"`;
```

#### 2210. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25309` → after: `L25309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25309) · [Before (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25309)

```diff
-                               }(zp) ? `\`${zp}\`` : null
+                               }(vY) ? `\`${vY}\`` : null
```

#### 2211. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25314` → after: `L25314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25314) · [Before (L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25314)

```diff
-                               const Tp = (null !== (Zp = pp.messages) && void 0 !== Zp ? Zp : []).filter((pp => op.isMessage(pp) && (null === gp || cu(pp.where).includes(gp)))),
+                               const HY = (null !== (lY = YY.messages) && void 0 !== lY ? lY : []).filter((YY => QY.isMessage(YY) && (null === bY || iI(YY.where).includes(bY)))),
```

#### 2212. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25336` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25336) · [Before (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25336)

```diff
-                                               '"' === Op || "'" === Op ? Zp = Op : "([{".includes(Op) ? gp++ : ")]}".includes(Op) ? gp-- : "+" === Op && 0 === gp && (op.push(pp.slice(Tp, zp).trim()), Tp = zp + 1)
+                                               '"' === qY || "'" === qY ? lY = qY : "([{".includes(qY) ? bY++ : ")]}".includes(qY) ? bY-- : "+" === qY && 0 === bY && (QY.push(YY.slice(HY, vY).trim()), HY = vY + 1)
```

#### 2213. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25339` → after: `L25339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25339) · [Before (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25339)

```diff
-                                           return op.push(pp.slice(Tp).trim()), op.every((pp => "" !== pp)) ? op : null
+                                           return QY.push(YY.slice(HY).trim()), QY.every((YY => "" !== YY)) ? QY : null
```

#### 2214. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25347-L25348` → after: `L25347-L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25347-L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25347-L25348) · [Before (L25347-L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25347-L25348)

```diff
-                                         }))) && void 0 !== op ? op : null
-                                       }(null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== gp ? gp : op);
+                                         }))) && void 0 !== QY ? QY : null
+                                       }(null !== (bY = null === lY || void 0 === lY ? void 0 : lY[1]) && void 0 !== bY ? bY : QY);
```

#### 2215. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25360` → after: `L25360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25360) · [Before (L25360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25360)

```diff
-                                   } = Op[0], Ip = Zp.indexOf(Dp, Tp[0].length), lp = null !== (op = null === (gp = /["']/.exec(Dp)) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : '"';
+                                   } = qY[0], pY = lY.indexOf(BY, HY[0].length), ZY = null !== (QY = null === (bY = /["']/.exec(BY)) || void 0 === bY ? void 0 : bY[0]) && void 0 !== QY ? QY : '"';
```

#### 2216. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25379` → after: `L25379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25379) · [Before (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25379)

```diff
-                               return new Set([...pp.callbacks, ...null !== (op = pp.functions) && void 0 !== op ? op : []].map((pp => {
+                               return new Set([...YY.callbacks, ...null !== (QY = YY.functions) && void 0 !== QY ? QY : []].map((YY => {
```

#### 2217. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25394` → after: `L25394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25394) · [Before (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25394)

```diff
-                               if (null === Zp || null === Tp || mw.test(null !== (gp = Tp[1]) && void 0 !== gp ? gp : "") || fu.test(Zp.text)) return null;
+                               if (null === lY || null === HY || zE.test(null !== (bY = HY[1]) && void 0 !== bY ? bY : "") || XI.test(lY.text)) return null;
```

#### 2218. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25409` → after: `L25409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25409) · [Before (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25409)

```diff
-                                   const Tp = null !== (op = null === (gp = pp.ideaPlace) || void 0 === gp ? void 0 : gp.exec(Op)) && void 0 !== op ? op : null;
+                                   const HY = null !== (QY = null === (bY = YY.ideaPlace) || void 0 === bY ? void 0 : bY.exec(qY)) && void 0 !== QY ? QY : null;
```

#### 2219. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25412` → after: `L25412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25412) · [Before (L25412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25412)

```diff
-                                     number: null !== (Zp = Tp[1]) && void 0 !== Zp ? Zp : null,
+                                     number: null !== (lY = HY[1]) && void 0 !== lY ? lY : null,
```

#### 2220. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25430-L25432` → after: `L25430-L25432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25430-L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25430-L25432) · [Before (L25430-L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25430-L25432)

```diff
-                               const Cp = null === bp ? "" : `at ${lp.numberWord} ${bp} `,
-                                 ip = `hange your ${lp.noun} message (${qp}) so ${Cp}it also ${Bp.verb} ${Bp.after}`;
-                               return `${Zp.head}${/^[A-Z]/.test(Zp.text)?"C":"c"}${ip}`
+                               const FY = null === fY ? "" : `at ${ZY.numberWord} ${fY} `,
+                                 xY = `hange your ${ZY.noun} message (${oY}) so ${FY}it also ${yY.verb} ${yY.after}`;
+                               return `${lY.head}${/^[A-Z]/.test(lY.text)?"C":"c"}${xY}`
```

#### 2221. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25492` → after: `L25492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25492) · [Before (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25492)

```diff
-                                     player: "broadcastMessage" === zp[3] ? null : null !== (op = Op[0]) && void 0 !== op ? op : null,
+                                     player: "broadcastMessage" === vY[3] ? null : null !== (QY = qY[0]) && void 0 !== QY ? QY : null,
```

#### 2222. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25494` → after: `L25494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25494) · [Before (L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25494)

```diff
-                                     condition: null !== (gp = zp[2]) && void 0 !== gp ? gp : null,
+                                     condition: null !== (bY = vY[2]) && void 0 !== bY ? bY : null,
```

#### 2223. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25503-L25504` → after: `L25503-L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25503-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25503-L25504) · [Before (L25503-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25503-L25504)

```diff
-                                   const Zp = null === pp.mention ? "join" === pp.kind && "onPlayerJoin" === Cp : pp.mention.test(ip),
-                                     Tp = (null !== (gp = op.messages) && void 0 !== gp ? gp : []).filter((op => pp.isMessage(op) && cu(op.where).includes(Cp)));
+                                   const lY = null === YY.mention ? "join" === YY.kind && "onPlayerJoin" === FY : YY.mention.test(xY),
+                                     HY = (null !== (bY = QY.messages) && void 0 !== bY ? bY : []).filter((QY => YY.isMessage(QY) && iI(QY.where).includes(FY)));
```

#### 2224. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25528-L25529` → after: `L25528-L25529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25528-L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25528-L25529) · [Before (L25528-L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25528-L25529)

```diff
-                                 Ap = null !== dp.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${dp.numberWord}s?\b`, "i").test(ip),
-                                 yp = null === dp.numberWord || Ap ? new Set : new Set(TO(ip).filter((pp => !/\d\s*%/.test(pp))).flatMap((pp => [...pp.matchAll(new RegExp(String.raw`\b${dp.numberWord}\s*:?\s*(\d{1,3})\b${mu}`, "gi"))].map((pp => pp[1])))));
+                                 rY = null !== DY.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${DY.numberWord}s?\b`, "i").test(xY),
+                                 jY = null === DY.numberWord || rY ? new Set : new Set(Qq(xY).filter((YY => !/\d\s*%/.test(YY))).flatMap((YY => [...YY.matchAll(new RegExp(String.raw`\b${DY.numberWord}\s*:?\s*(\d{1,3})\b${gI}`, "gi"))].map((YY => YY[1])))));
```

#### 2225. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25531` → after: `L25531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25531) · [Before (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25531)

```diff
-                               const sp = null !== (gp = null === Fp || void 0 === Fp ? void 0 : Fp[2]) && void 0 !== gp ? gp : 1 === yp.size ? [...yp][0] : null;
+                               const cY = null !== (bY = null === PY || void 0 === PY ? void 0 : PY[2]) && void 0 !== bY ? bY : 1 === jY.size ? [...jY][0] : null;
```

#### 2226. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25540` → after: `L25540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25540) · [Before (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25540)

```diff
-                               })) && gY.test(pp), np = null !== (Zp = dp.mention) && void 0 !== Zp ? Zp : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                               })) && kI.test(YY), zY = null !== (lY = DY.mention) && void 0 !== lY ? lY : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2227. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25544-L25546` → after: `L25544-L25546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25544-L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25544-L25546) · [Before (L25544-L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25544-L25546)

```diff
-                                     gp = null === op ? pp : pp.slice(op[0].length),
-                                     Zp = (null === op ? (0, fz.v)(gp, /\s+(?=[A-Z`"])/g, (0, fz.q)(".!?")) : [gp]).some((pp => {
-                                       const op = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(pp) ? `${Xp} ${pp}` : pp;
+                                     bY = null === QY ? YY : YY.slice(QY[0].length),
+                                     lY = (null === QY ? (0, Xv.u)(bY, /\s+(?=[A-Z`"])/g, (0, Xv.o)(".!?")) : [bY]).some((YY => {
+                                       const QY = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(YY) ? `${iY} ${YY}` : YY;
```

#### 2228. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25560` → after: `L25560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25560) · [Before (L25560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25560)

```diff
-                                       literal: `${Zp}${/[.!?]$/.test(Zp)||""===Zp?" ":". "}${op}`
+                                       literal: `${lY}${/[.!?]$/.test(lY)||""===lY?" ":". "}${QY}`
```

#### 2229. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25564` → after: `L25564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25564) · [Before (L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25564)

```diff
-                                     literal: `. ${op}`
+                                     literal: `. ${QY}`
```

#### 2230. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25577-L25578` → after: `L25577-L25578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25577-L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25577-L25578) · [Before (L25577-L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25577-L25578)

```diff
-                                 wp = `${Lp.line.slice(0,Lp.start)}${Lp.isList?`[${Gp}]`:Gp}${Lp.line.slice(Lp.end)}`,
-                                 Pp = null === sp ? jp.map((pp => pp === qp.line ? `${qp.indent}${wp}` : pp)) : [`${qp.indent}if (${null!==(Tp=null===(zp=qp.condition)||void 0===zp?void 0:zp.trim())&&void 0!==Tp?Tp:`${Pu(Hu(Rp))} === ${sp}`}) ${wp}`, `${qp.indent}else ${Lp.line}`] … [truncated]
+                                 EY = `${wY.line.slice(0,wY.start)}${wY.isList?`[${tY}]`:tY}${wY.line.slice(wY.end)}`,
+                                 UY = null === cY ? CY.map((YY => YY === oY.line ? `${oY.indent}${EY}` : YY)) : [`${oY.indent}if (${null!==(HY=null===(vY=oY.condition)||void 0===vY?void 0:vY.trim())&&void 0!==HY?HY:`${WI(tI(mY))} === ${cY}`}) ${EY}`, `${oY.indent}else ${wY.line}`] … [truncated]
```

#### 2231. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25580` → after: `L25580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25580) · [Before (L25580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25580)

```diff
-                                 Yp = mp ? `Change your ${dp.noun} message (${Jp}) to "${qp.words}"${Hp}` : `Change your ${dp.noun} message (${Jp}) so ${null===sp?"":`at ${dp.numberWord} ${sp} `}it also says "${qp.words}"${Hp}`,
+                                 IY = uY ? `Change your ${DY.noun} message (${hY}) to "${oY.words}"${NY}` : `Change your ${DY.noun} message (${hY}) so ${null===cY?"":`at ${DY.numberWord} ${cY} `}it also says "${oY.words}"${NY}`,
```

#### 2232. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25599` → after: `L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25599) · [Before (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25599)

```diff
-                               const Zp = null !== (gp = null === op || void 0 === op ? void 0 : op.messages) && void 0 !== gp ? gp : [];
+                               const lY = null !== (bY = null === QY || void 0 === QY ? void 0 : QY.messages) && void 0 !== bY ? bY : [];
```

#### 2233. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25624` → after: `L25624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25624) · [Before (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25624)

```diff
-                                 return aY(null !== Tp && void 0 !== Tp ? Tp : zp, void 0 === Op ? ap ? "players coming back" : "keeping players" : ap ? "how many players come back" : "how many players stay")
+                                 return vs(null !== HY && void 0 !== HY ? HY : vY, void 0 === qY ? VY ? "players coming back" : "keeping players" : VY ? "how many players come back" : "how many players stay")
```

#### 2234. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25638-L25639` → after: `L25638-L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25638-L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25638-L25639) · [Before (L25638-L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25638-L25639)

```diff
-                                   const Tp = null !== (gp = pp.match(bY)) && void 0 !== gp ? gp : [],
-                                     zp = null !== (Zp = op.match(bY)) && void 0 !== Zp ? Zp : [],
+                                   const HY = null !== (bY = YY.match(ys)) && void 0 !== bY ? bY : [],
+                                     vY = null !== (lY = QY.match(ys)) && void 0 !== lY ? lY : [],
```

#### 2235. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25652` → after: `L25652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25652) · [Before (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25652)

```diff
-                                   return "" === ap ? Dp : [...Dp, ap]
+                                   return "" === VY ? BY : [...BY, VY]
```

#### 2236. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25677` → after: `L25677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25677) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25677)

```diff
-                                   Tp.set(Ip.name, (null !== (zp = Tp.get(Ip.name)) && void 0 !== zp ? zp : 0) + 1)
+                                   HY.set(pY.name, (null !== (vY = HY.get(pY.name)) && void 0 !== vY ? vY : 0) + 1)
```

#### 2237. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25685-L25686` → after: `L25685-L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25685-L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25685-L25686) · [Before (L25685-L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25685-L25686)

```diff
-                                     bp = null !== (Op = Ip.usedIn) && void 0 !== Op ? Op : "",
-                                     jp = void 0 === zp ? null : null !== (Dp = Pb(zp)) && void 0 !== Dp ? Dp : null;
+                                     fY = null !== (qY = pY.usedIn) && void 0 !== qY ? qY : "",
+                                     CY = void 0 === vY ? null : null !== (BY = Uf(vY)) && void 0 !== BY ? BY : null;
```

#### 2238. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25693` → after: `L25693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25693) · [Before (L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25693)

```diff
-                                     value: null !== (ap = null === zp || void 0 === zp ? void 0 : zp.value) && void 0 !== ap ? ap : pp,
+                                     value: null !== (VY = null === vY || void 0 === vY ? void 0 : vY.value) && void 0 !== VY ? VY : YY,
```

#### 2239. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25695` → after: `L25695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25695) · [Before (L25695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25695)

```diff
-                                     codeKind: null === Cp ? jp : null,
+                                     codeKind: null === FY ? CY : null,
```

#### 2240. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25697` → after: `L25697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25697) · [Before (L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25697)

```diff
-                                     hazard: null !== (Bp = null === Cp || void 0 === Cp ? void 0 : Cp.hazard) && void 0 !== Bp ? Bp : null,
+                                     hazard: null !== (yY = null === FY || void 0 === FY ? void 0 : FY.hazard) && void 0 !== yY ? yY : null,
```

#### 2241. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25705` → after: `L25705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25705) · [Before (L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25705)

```diff
-                               }(zp), Cp), rp = Uj(lJ(zp), Cp), dp = null !== (gp = null === Op || void 0 === Op ? void 0 : Op.places) && void 0 !== gp ? gp : lY, Vp = null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.grounds) && void 0 !== Zp ? Zp : null, vp = (() => {
+                               }(vY), FY), eY = KC(Vh(vY), FY), DY = null !== (bY = null === qY || void 0 === qY ? void 0 : qY.places) && void 0 !== bY ? bY : Vs, GY = null !== (lY = null === VY || void 0 === VY ? void 0 : VY.grounds) && void 0 !== lY ? lY : null, AY = (() => {
```

#### 2242. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25726` → after: `L25726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25726) · [Before (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25726)

```diff
-                                         const op = (null !== (Tp = Zp.get(pp.name)) && void 0 !== Tp ? Tp : []).filter((pp => JSON.stringify(pp.selection) !== JSON.stringify(ip.selection)));
+                                         const QY = (null !== (HY = lY.get(YY.name)) && void 0 !== HY ? HY : []).filter((YY => JSON.stringify(YY.selection) !== JSON.stringify(xY.selection)));
```

#### 2243. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25738` → after: `L25738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25738) · [Before (L25738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25738)

```diff
-                                     const [Op, [Dp]] = zp[0], ap = new RegExp(`${pO(Op)}(?![\\w$])`);
+                                     const [qY, [BY]] = vY[0], VY = new RegExp(`${Sv(qY)}(?![\\w$])`);
```

#### 2244. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25752` → after: `L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25752) · [Before (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25752)

```diff
-                                       if (Bp || !Ip || /^\s*[#|]/.test(Up) || hr.test(Up) || 0 === (0, fz.f)(Up.replace(/\[\[[^\]\n]+\]\]/g, " "), ap, fz.l).length) continue;
+                                       if (yY || !pY || /^\s*[#|]/.test(KY) || Xe.test(KY) || 0 === (0, Xv.f)(KY.replace(/\[\[[^\]\n]+\]\]/g, " "), VY, Xv.m).length) continue;
```

#### 2245. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25757` → after: `L25757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25757) · [Before (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25757)

```diff
-                                       const op = null !== (bp = null === (jp = Er.exec(Up)) || void 0 === jp ? void 0 : jp[0].length) && void 0 !== bp ? bp : 0,
+                                       const QY = null !== (fY = null === (CY = ae.exec(KY)) || void 0 === CY ? void 0 : CY[0].length) && void 0 !== fY ? fY : 0,
```

#### 2246. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25765` → after: `L25765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25765) · [Before (L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25765)

```diff
-                                         zp = Tp + (null !== (qp = null === (Cp = ys.exec(Up.slice(Tp))) || void 0 === Cp ? void 0 : Cp[0].length) && void 0 !== qp ? qp : 0),
+                                         vY = HY + (null !== (oY = null === (FY = Pc.exec(KY.slice(HY))) || void 0 === FY ? void 0 : FY[0].length) && void 0 !== oY ? oY : 0),
```

#### 2247. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25767-L25768` → after: `L25767-L25768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25767-L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25767-L25768) · [Before (L25767-L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25767-L25768)

```diff
-                                         rp = `${ss(Dp)} [[Heatmap]].`;
-                                       return lp[ip] = `${Up.slice(0,zp)}${Op} ${rp}${Up.slice(zp)}`, {
+                                         eY = `${rc(BY)} [[Heatmap]].`;
+                                       return ZY[xY] = `${KY.slice(0,vY)}${qY} ${eY}${KY.slice(vY)}`, {
```

#### 2248. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25784` → after: `L25784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25784) · [Before (L25784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25784)

```diff
-                                   }(ap.markdown, [...null !== bp && void 0 !== bp ? bp : [], ...null !== jp && void 0 !== jp ? jp : []], zp);
+                                   }(VY.markdown, [...null !== fY && void 0 !== fY ? fY : [], ...null !== CY && void 0 !== CY ? CY : []], vY);
```

#### 2249. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25792-L25794` → after: `L25792-L25794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25792-L25794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25792-L25794) · [Before (L25792-L25794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25792-L25794)

```diff
-                                 const pp = [...(null !== lp && void 0 !== lp ? lp : []).flatMap((pp => [pp.reason, pp.typical])), ...vp.repairs.map((pp => pp.to))];
-                                 return br(Bp, null === Ip ? pp : [Ip.change, ...pp])
-                               })(), Rp = new Set((null !== lp && void 0 !== lp ? lp : []).flatMap((pp => "good" === pp.verdict ? [pp.key] : []))), Fp = xi(Dp), Ap = function(pp, op) {
+                                 const YY = [...(null !== ZY && void 0 !== ZY ? ZY : []).flatMap((YY => [YY.reason, YY.typical])), ...AY.repairs.map((YY => YY.to))];
+                                 return fe(yY, null === pY ? YY : [pY.change, ...YY])
+                               })(), mY = new Set((null !== ZY && void 0 !== ZY ? ZY : []).flatMap((YY => "good" === YY.verdict ? [YY.key] : []))), PY = Mx(BY), rY = function(YY, QY) {
```

#### 2250. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25802-L25803` → after: `L25802-L25803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25802-L25803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25802-L25803) · [Before (L25802-L25803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25802-L25803)

```diff
-                                     return `${op} ${gp}`
-                                   })), ...(null !== (gp = op.calls) && void 0 !== gp ? gp : []).flatMap((pp => {
+                                     return `${QY} ${bY}`
+                                   })), ...(null !== (bY = QY.calls) && void 0 !== bY ? bY : []).flatMap((YY => {
```

#### 2251. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25808` → after: `L25808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25808) · [Before (L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25808)

```diff
-                                   })), ...(null !== (Zp = op.messages) && void 0 !== Zp ? Zp : []).map((pp => {
+                                   })), ...(null !== (lY = QY.messages) && void 0 !== lY ? lY : []).map((YY => {
```

#### 2252. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25819-L25820` → after: `L25819-L25820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25819-L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25819-L25820) · [Before (L25819-L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25819-L25820)

```diff
-                                     return [op, ...gp, null !== Zp && void 0 !== Zp ? Zp : ""]
-                                   })), ...(null !== (Tp = op.functions) && void 0 !== Tp ? Tp : []).map((pp => {
+                                     return [QY, ...bY, null !== lY && void 0 !== lY ? lY : ""]
+                                   })), ...(null !== (HY = QY.functions) && void 0 !== HY ? HY : []).map((YY => {
```

#### 2253. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25828` → after: `L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25828) · [Before (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25828)

```diff
-                                   text: `${pp.gameText}\n${zp.toLowerCase()}${Op===zp?"":`\n${Op.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                                   text: `${YY.gameText}\n${vY.toLowerCase()}${qY===vY?"":`\n${qY.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2254. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25831` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25831) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25831)

```diff
-                               }(Vp, zp), yp = vp.markdown, sp = null === ap ? yp : GW(yp, ap, Rp, "young" === Dp, Sp).markdown, Jp = Fp ? fy(sp, (Lp = Op, null === Lp ? [] : [...Lp.flowSteps, ...Lp.progressSteps].flatMap((pp => {
+                               }(GY, vY), jY = AY.markdown, cY = null === VY ? jY : uO(jY, VY, mY, "young" === BY, LY).markdown, hY = PY ? Rj(cY, (wY = qY, null === wY ? [] : [...wY.flowSteps, ...wY.progressSteps].flatMap((YY => {
```

#### 2255. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25850` → after: `L25850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25850) · [Before (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25850)

```diff
-                                     markdown: 0 === Tp.length ? pp : zp,
+                                     markdown: 0 === HY.length ? YY : vY,
```

#### 2256. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25879` → after: `L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25879) · [Before (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25879)

```diff
-                                     return `${pp.slice(0,Tp.end)}${Op}${pp.slice(zp)}`
+                                     return `${YY.slice(0,HY.end)}${qY}${YY.slice(vY)}`
```

#### 2257. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25917` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25917) · [Before (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25917)

```diff
-                                     markdown: 0 === op.length ? pp : gp,
+                                     markdown: 0 === QY.length ? YY : bY,
```

#### 2258. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25934` → after: `L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25934) · [Before (L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25934)

```diff
-                                       const op = `the ${pp}`;
+                                       const QY = `the ${YY}`;
```

#### 2259. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25945` → after: `L25945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25945) · [Before (L25945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25945)

```diff
-                                     of gp) Tp = (0, fz.t)(Tp, new RegExp(`(${pO(zp)})(?![\\w-])`, "gi"), (0, fz.h)("\\w-"), (pp => {
+                                     of bY) HY = (0, Xv.s)(HY, new RegExp(`(${Sv(vY)})(?![\\w-])`, "gi"), (0, Xv.k)("\\w-"), (YY => {
```

#### 2260. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25947` → after: `L25947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25947) · [Before (L25947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25947)

```diff
-                                     return /^T/.test(op) ? `T${Op.slice(1)}` : Op
+                                     return /^T/.test(QY) ? `T${qY.slice(1)}` : qY
```

#### 2261. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25954` → after: `L25954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25954) · [Before (L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25954)

```diff
-                                 Wp = [...null !== bp && void 0 !== bp ? bp : [], ...null !== jp && void 0 !== jp ? jp : []].flatMap((pp => "deaths" === pp.kind ? [pp.square] : [])),
+                                 OY = [...null !== fY && void 0 !== fY ? fY : [], ...null !== CY && void 0 !== CY ? CY : []].flatMap((YY => "deaths" === YY.kind ? [YY.square] : [])),
```

#### 2262. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25959` → after: `L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25959) · [Before (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25959)

```diff
-                                     Ol: []
+                                     kp: []
```

#### 2263. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25985` → after: `L25985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25985) · [Before (L25985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25985)

```diff
-                                     Ol: []
+                                     kp: []
```

#### 2264. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25988` → after: `L25988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L25988) · [Before (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L25988)

```diff
-                                     Ol: Zp
+                                     kp: lY
```

#### 2265. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26012` → after: `L26012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26012) · [Before (L26012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26012)

```diff
-                                     Dp = `${null!==gp&&void 0!==gp?gp:""}\n${Op}\n${Op.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                                     BY = `${null!==bY&&void 0!==bY?bY:""}\n${qY}\n${qY.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2266. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26021` → after: `L26021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26021) · [Before (L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26021)

```diff
-                                 }(Gp, zp, null !== (Tp = null === Ap || void 0 === Ap ? void 0 : Ap.text) && void 0 !== Tp ? Tp : null, wp).markdown,
+                                 }(tY, vY, null !== (HY = null === rY || void 0 === rY ? void 0 : rY.text) && void 0 !== HY ? HY : null, EY).markdown,
```

#### 2267. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26025` → after: `L26025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26025) · [Before (L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26025)

```diff
-                                       if (null === op || void 0 === op || pp.length > Nz || 0 === (null !== (gp = op.messages) && void 0 !== gp ? gp : []).length) return {
+                                       if (null === QY || void 0 === QY || YY.length > Rv || 0 === (null !== (bY = QY.messages) && void 0 !== bY ? bY : []).length) return {
```

#### 2268. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26075` → after: `L26075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26075) · [Before (L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26075)

```diff
-                                         if (null !== pp && sa(pp.text)) Tp = null !== (ap = gp.get("fixFirst")) && void 0 !== ap ? ap : [], gp.set("fixFirst", Tp), Tp.push(lp);
+                                         if (null !== YY && PV(YY.text)) HY = null !== (VY = bY.get("fixFirst")) && void 0 !== VY ? VY : [], bY.set("fixFirst", HY), HY.push(ZY);
```

#### 2269. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26078` → after: `L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26078) · [Before (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26078)

```diff
-                                           zp ??= pp.style, Wa(pp.text) === Ja(jp, !0).toLowerCase() && Zp.add(jp), Tp = null !== (Bp = gp.get(jp)) && void 0 !== Bp ? Bp : [], gp.set(jp, Tp), Tp.length > 0 && Tp.push(wa)
+                                           vY ??= YY.style, zV(YY.text) === rV(CY, !0).toLowerCase() && lY.add(CY), HY = null !== (yY = bY.get(CY)) && void 0 !== yY ? yY : [], bY.set(CY, HY), HY.length > 0 && HY.push(OV)
```

#### 2270. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26097` → after: `L26097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26097) · [Before (L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26097)

```diff
-                                     Tp = null === Zp || null === zp ? Zp : {
+                                     HY = null === lY || null === vY ? lY : {
```

#### 2271. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26160` → after: `L26160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26160) · [Before (L26160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26160)

```diff
-                                       return null === pp || 0 === gp.length ? pp : {
+                                       return null === YY || 0 === bY.length ? YY : {
```

#### 2272. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26164` → after: `L26164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26164) · [Before (L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26164)

```diff
-                                     }(null !== (pp = null === ap || void 0 === ap ? void 0 : ap.grounds) && void 0 !== pp ? pp : null, vp.repairs),
+                                     }(null !== (YY = null === VY || void 0 === VY ? void 0 : VY.grounds) && void 0 !== YY ? YY : null, AY.repairs),
```

#### 2273. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26198` → after: `L26198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26198) · [Before (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26198)

```diff
-                                         gp = null === Op ? op : nd(op, Op, Sp).markdown;
+                                         bY = null === qY ? QY : dD(QY, qY, LY).markdown;
```

#### 2274. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26255` → after: `L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26255) · [Before (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26255)

```diff
-                                         markdown: 0 === Zp.length ? pp : Tp.join("\n"),
+                                         markdown: 0 === lY.length ? YY : HY.join("\n"),
```

#### 2275. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26265` → after: `L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26265) · [Before (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26265)

```diff
-                                     layout: 0 === op ? Hp : {
+                                     layout: 0 === QY ? NY : {
```

#### 2276. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26300` → after: `L26300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26300) · [Before (L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26300)

```diff
-                                 Np = null === Sp || null === Ep || null === fp || fp === Ep ? Sp : br(Sp, jY(Ep, fp));
+                                 JY = null === LY || null === MY || null === RY || RY === MY ? LY : fe(LY, ps(MY, RY));
```

#### 2277. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26344` → after: `L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26344) · [Before (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26344)

```diff
-                               return new RegExp(`(?:^|[^\\w$])${pO(op)}(?![\\w$])`, "i").test(pp)
+                               return new RegExp(`(?:^|[^\\w$])${Sv(QY)}(?![\\w$])`, "i").test(YY)
```

#### 2278. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26352` → after: `L26352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26352) · [Before (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26352)

```diff
-                               return (0, fz.f)(pp, /[A-Za-z_$][\w$]*(?![\w$])/g, fz.l).map((pp => {
+                               return (0, Xv.f)(YY, /[A-Za-z_$][\w$]*(?![\w$])/g, Xv.m).map((YY => {
```

#### 2279. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26361` → after: `L26361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26361) · [Before (L26361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26361)

```diff
-                                 Zp = null !== (op = new RegExp(String.raw`^\s*${gp}\s*===?\s*(-?\d+)\s*$`).exec(pp)) && void 0 !== op ? op : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${gp}\s*$`).exec(pp);
+                                 lY = null !== (QY = new RegExp(String.raw`^\s*${bY}\s*===?\s*(-?\d+)\s*$`).exec(YY)) && void 0 !== QY ? QY : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${bY}\s*$`).exec(YY);
```

#### 2280. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26372` → after: `L26372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26372) · [Before (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26372)

```diff
-                               const Zp = new Set([...op.callbacks, ...null !== (gp = op.functions) && void 0 !== gp ? gp : []].map((pp => {
+                               const lY = new Set([...QY.callbacks, ...null !== (bY = QY.functions) && void 0 !== bY ? bY : []].map((YY => {
```

#### 2281. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26390` → after: `L26390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26390) · [Before (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26390)

```diff
-                                     const zp = new RegExp(`^${pO(op)} (\\d{1,4})$`).exec(pp);
+                                     const vY = new RegExp(`^${Sv(QY)} (\\d{1,4})$`).exec(YY);
```

#### 2282. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26397` → after: `L26397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26397) · [Before (L26397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26397)

```diff
-                                     else if (pp.startsWith(`${op}: `) && pp.length > op.length + 2) {
+                                     else if (YY.startsWith(`${QY}: `) && YY.length > QY.length + 2) {
```

#### 2283. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26429` → after: `L26429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26429) · [Before (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26429)

```diff
-                               const Op = cY(Tp, `${gp}\n${op}`, Zp)[0],
+                               const qY = us(HY, `${bY}\n${QY}`, lY)[0],
```

#### 2284. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26437` → after: `L26437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26437) · [Before (L26437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26437)

```diff
-                                   const Zp = [...op.callbacks, ...null !== (gp = op.functions) && void 0 !== gp ? gp : []].filter((op => op.name === pp));
+                                   const lY = [...QY.callbacks, ...null !== (bY = QY.functions) && void 0 !== bY ? bY : []].filter((QY => QY.name === YY));
```

#### 2285. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26465` → after: `L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26465) · [Before (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26465)

```diff
-                                   const Bp = null !== (Zp = null === (Tp = pp.valueExpression) || void 0 === Tp ? void 0 : Tp.trim()) && void 0 !== Zp ? Zp : null;
+                                   const yY = null !== (lY = null === (HY = YY.valueExpression) || void 0 === HY ? void 0 : HY.trim()) && void 0 !== lY ? lY : null;
```

#### 2286. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26471` → after: `L26471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26471) · [Before (L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26471)

```diff
-                                         Tp = ip === SY[0] || ip === SY[3] || Zp !== gp || /^[A-Za-z_$][\w$.]*$/.test(null !== gp && void 0 !== gp ? gp : "");
+                                         HY = xY === Ds[0] || xY === Ds[3] || lY !== bY || /^[A-Za-z_$][\w$.]*$/.test(null !== bY && void 0 !== bY ? bY : "");
```

#### 2287. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26473` → after: `L26473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26473) · [Before (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26473)

```diff
-                                         ap = `${Zp} === ${Number(op)}`;
+                                         VY = `${lY} === ${Number(QY)}`;
```

#### 2288. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26478-L26479` → after: `L26478-L26479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26478-L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26478-L26479) · [Before (L26478-L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26478-L26479)

```diff
-                                     lp = null === Ip ? null : null !== (zp = null !== (Op = null !== (Dp = Ip[1]) && void 0 !== Dp ? Dp : Ip[2]) && void 0 !== Op ? Op : Ip[3]) && void 0 !== zp ? zp : null,
-                                     bp = null !== lp && void 0 !== lp ? lp : pp.numberExpression,
+                                     ZY = null === pY ? null : null !== (vY = null !== (qY = null !== (BY = pY[1]) && void 0 !== BY ? BY : pY[2]) && void 0 !== qY ? qY : pY[3]) && void 0 !== vY ? vY : null,
+                                     fY = null !== ZY && void 0 !== ZY ? ZY : YY.numberExpression,
```

#### 2289. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26486-L26487` → after: `L26486-L26487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26486-L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26486-L26487) · [Before (L26486-L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26486-L26487)

```diff
-                                       Zp = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${pO(pp)}(?![\\w$])`).test(Bp);
-                                     XY(Bp).includes(pp) && gp >= 0 && (null !== lp || !Zp) && (ap = `${pp} === ${gp}`)
+                                       lY = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${Sv(YY)}(?![\\w$])`).test(yY);
+                                     gs(yY).includes(YY) && bY >= 0 && (null !== ZY || !lY) && (VY = `${YY} === ${bY}`)
```

#### 2290. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26490` → after: `L26490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26490) · [Before (L26490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26490)

```diff
-                                   return null !== ap && XY(ap).every((pp => Cp.has(pp))) ? ap : null
+                                   return null !== VY && gs(VY).every((YY => FY.has(YY))) ? VY : null
```

#### 2291. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26505` → after: `L26505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26505) · [Before (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26505)

```diff
-                               const Rp = (null !== (zp = Zp.messages) && void 0 !== zp ? zp : []).filter((pp => {
+                               const mY = (null !== (vY = lY.messages) && void 0 !== vY ? vY : []).filter((YY => {
```

#### 2292. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26509` → after: `L26509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26509) · [Before (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26509)

```diff
-                                 Fp = 1 !== Rp.length || iY.test(`${gp}\n${op}`) ? Dp : Rp[0].at;
+                                 PY = 1 !== mY.length || Cs.test(`${bY}\n${QY}`) ? BY : mY[0].at;
```

#### 2293. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26541` → after: `L26541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26541) · [Before (L26541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26541)

```diff
-                                 for (const Dp of (0, fz.f)(pp, YU, fz.l)) eU(Dp[0], op, gp, Zp) || (Dp.index > Op && zp.push({
+                                 for (const BY of (0, Xv.f)(YY, sK, Xv.m)) RK(BY[0], QY, bY, lY) || (BY.index > qY && vY.push({
```

#### 2294. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26551` → after: `L26551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26551) · [Before (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26551)

```diff
-                                 title: !0 === pp.isApiCall ? Dp : Op("Not found in your code"),
+                                 title: !0 === YY.isApiCall ? BY : qY("Not found in your code"),
```

#### 2295. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26553` → after: `L26553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26553) · [Before (L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26553)

```diff
-                               }, `${op}-name-${gp}`) : pp.text))
+                               }, `${QY}-name-${bY}`) : YY.text))
```

#### 2296. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26580` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26580) · [Before (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26580)

```diff
-                               }, `${gp}-number-${op}`)] : HY(pp.text, `${gp}-${op}`, Zp)))
+                               }, `${bY}-number-${QY}`)] : Es(YY.text, `${bY}-${QY}`, lY)))
```

#### 2297. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26584` → after: `L26584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26584) · [Before (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26584)

```diff
-                               return null === pp.suggestion ? op("Not a Bloxd item") : `${op("Not a Bloxd item")}: ${op("Bloxd writes it")} "${pp.suggestion}"`
+                               return null === YY.suggestion ? QY("Not a Bloxd item") : `${QY("Not a Bloxd item")}: ${QY("Bloxd writes it")} "${YY.suggestion}"`
```

#### 2298. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26595` → after: `L26595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26595) · [Before (L26595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26595)

```diff
-                               for (const Bp of Op) Dp.push(...HY(pp.slice(ap, Bp.start), `${op}-${ap}`, gp, Zp)), Dp.push((0, Lp.jsx)("span", {
+                               for (const yY of qY) BY.push(...Es(YY.slice(VY, yY.start), `${QY}-${VY}`, bY, lY)), BY.push((0, wY.jsx)("span", {
```

#### 2299. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26599-L26600` → after: `L26599-L26600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26599-L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26599-L26600) · [Before (L26599-L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26599-L26600)

```diff
-                               }, `${op}-item-${Bp.start}`)), ap = Bp.end;
-                               return Dp.push(...HY(pp.slice(ap), `${op}-${ap}`, gp, Zp)), Dp
+                               }, `${QY}-item-${yY.start}`)), VY = yY.end;
+                               return BY.push(...Es(YY.slice(VY), `${QY}-${VY}`, bY, lY)), BY
```

#### 2300. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26615` → after: `L26615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26615) · [Before (L26615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26615)

```diff
-                                 bp <= zp || (zp > Dp && Op.push(...uY(pp.slice(Dp, zp), op + pp.slice(0, Dp), `${Zp}-${Dp}`, Tp)), Op.push((0, Lp.jsx)("span", {
+                                 fY <= vY || (vY > BY && qY.push(...Us(YY.slice(BY, vY), QY + YY.slice(0, BY), `${lY}-${BY}`, HY)), qY.push((0, wY.jsx)("span", {
```

#### 2301. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26619` → after: `L26619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26619) · [Before (L26619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26619)

```diff
-                                 }, `${Zp}-marked-${zp}`)), Dp = bp)
+                                 }, `${lY}-marked-${vY}`)), BY = fY)
```

#### 2302. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26621` → after: `L26621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26621) · [Before (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26621)

```diff
-                               return 0 === Dp ? uY(pp, op, Zp, Tp) : (Dp < pp.length && Op.push(...uY(pp.slice(Dp), op + pp.slice(0, Dp), `${Zp}-${Dp}`, Tp)), Op)
+                               return 0 === BY ? Us(YY, QY, lY, HY) : (BY < YY.length && qY.push(...Us(YY.slice(BY), QY + YY.slice(0, BY), `${lY}-${BY}`, HY)), qY)
```

#### 2303. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26632` → after: `L26632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26632) · [Before (L26632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26632)

```diff
-                                 title: `${gp("What your code says")}: ${op.hint}`,
+                                 title: `${bY("What your code says")}: ${QY.hint}`,
```

#### 2304. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26646` → after: `L26646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26646) · [Before (L26646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26646)

```diff
-                                 title: `${gp("Worked out by Studio from your code")}:\n${op.hint}`,
+                                 title: `${bY("Worked out by Studio from your code")}:\n${QY.hint}`,
```

#### 2305. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26651` → after: `L26651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26651) · [Before (L26651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26651)

```diff
-                             function tY(pp, op, gp) {
+                             function as(YY, QY, bY) {
```

#### 2306. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26686` → after: `L26686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26686) · [Before (L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26686)

```diff
-                                   }, `${op}-note-${Op}`))
+                                   }, `${QY}-note-${qY}`))
```

#### 2307. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26692-L26693` → after: `L26692-L26693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26692-L26693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26692-L26693) · [Before (L26692-L26693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26692-L26693)

```diff
-                                     const ap = Math.min(Bp, Math.max(Ip, null !== (lp = null === (bp = zp[Op]) || void 0 === bp ? void 0 : bp.end) && void 0 !== lp ? lp : Bp));
-                                     ap > Ip && Zp.push(...QY(pp.slice(Ip, ap), pp.slice(0, Ip), Ip, `${op}-${Ip}`, gp, Tp)), Ip = ap, Dp(Ip)
+                                     const VY = Math.min(yY, Math.max(pY, null !== (ZY = null === (fY = vY[qY]) || void 0 === fY ? void 0 : fY.end) && void 0 !== ZY ? ZY : yY));
+                                     VY > pY && lY.push(...ss(YY.slice(pY, VY), YY.slice(0, pY), pY, `${QY}-${pY}`, bY, HY)), pY = VY, BY(pY)
```

#### 2308. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26697` → after: `L26697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26697) · [Before (L26697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26697)

```diff
-                               for (const jp of pp.matchAll(vn.c)) {
+                               for (const CY of YY.matchAll(Kz.h)) {
```

#### 2309. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26699-L26700` → after: `L26699-L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26699-L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26699-L26700) · [Before (L26699-L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26699-L26700)

```diff
-                                 const [, zp, Op, qp, Cp, ip, Up] = jp, rp = `${op}-${jp.index}`, dp = pp.slice(0, jp.index);
-                                 if (void 0 !== zp) Zp.push((0, vn.e)(zp, Op));
+                                 const [, vY, qY, oY, FY, xY, KY] = CY, eY = `${QY}-${CY.index}`, DY = YY.slice(0, CY.index);
+                                 if (void 0 !== vY) lY.push((0, Kz.j)(vY, qY));
```

#### 2310. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26704` → after: `L26704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26704) · [Before (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26704)

```diff
-                                     children: QY(null !== (Ip = null !== qp && void 0 !== qp ? qp : Cp) && void 0 !== Ip ? Ip : "", dp, jp.index + 2, rp, gp, Tp)
+                                     children: ss(null !== (pY = null !== oY && void 0 !== oY ? oY : FY) && void 0 !== pY ? pY : "", DY, CY.index + 2, eY, bY, HY)
```

#### 2311. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26718` → after: `L26718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26718) · [Before (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26718)

```diff
-                                       children: xY(null !== Up && void 0 !== Up ? Up : "", rp, gp, "code")
+                                       children: Is(null !== KY && void 0 !== KY ? KY : "", eY, bY, "code")
```

#### 2312. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26720` → after: `L26720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26720) · [Before (L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26720)

```diff
-                                     zp = void 0 === pp ? Tq(null !== Up && void 0 !== Up ? Up : "") : null;
+                                     vY = void 0 === YY ? vo(null !== KY && void 0 !== KY ? KY : "") : null;
```

#### 2313. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26723` → after: `L26723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26723) · [Before (L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26723)

```diff
-                                     title: (lp = zp, bp = gp.t, `${bp("World Code has no")} ${lp}, ${bp("so this code won't run")}`),
+                                     title: (ZY = vY, fY = bY.t, `${fY("World Code has no")} ${ZY}, ${fY("so this code won't run")}`),
```

#### 2314. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26725` → after: `L26725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26725) · [Before (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26725)

```diff
-                                   }, rp) : void 0 === pp ? op : (0, Lp.jsx)("span", {
+                                   }, eY) : void 0 === YY ? QY : (0, wY.jsx)("span", {
```

#### 2315. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26753` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26753) · [Before (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26753)

```diff
-                                 }), void 0 === ap ? Dp : (0, Lp.jsxs)(Lp.Fragment, {
+                                 }), void 0 === VY ? BY : (0, wY.jsxs)(wY.Fragment, {
```

#### 2316. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26776` → after: `L26776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26776) · [Before (L26776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26776)

```diff
-                               ox = new RegExp(`${NY}([${String.fromCharCode(px)}-${String.fromCharCode(63743)}])`, "g");
+                               Yn = new RegExp(`${Ss}([${String.fromCharCode(ks)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2317. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26780` → after: `L26780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26780) · [Before (L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26780)

```diff
-                                 Zp = pp.replace(fY, ((pp, op) => KY.test(op) ? pp : op.startsWith("[[") && op.endsWith("]]") && null !== kg(op.slice(2, -2)) ? op : (gp.push(pp), NY + String.fromCharCode(px + gp.length - 1)))),
+                                 lY = YY.replace(Ts, ((YY, QY) => Rs.test(QY) ? YY : QY.startsWith("[[") && QY.endsWith("]]") && null !== cb(QY.slice(2, -2)) ? QY : (bY.push(YY), Ss + String.fromCharCode(ks + bY.length - 1)))),
```

#### 2318. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26787` → after: `L26787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26787) · [Before (L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26787)

```diff
-                                     "" !== pp && ("text" === (null === gp || void 0 === gp ? void 0 : gp.kind) ? gp.text += pp : op.push({
+                                     "" !== YY && ("text" === (null === bY || void 0 === bY ? void 0 : bY.kind) ? bY.text += YY : QY.push({
```

#### 2319. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26805` → after: `L26805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26805) · [Before (L26805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26805)

```diff
-                                     const bp = null !== (zp = null === (Op = ng.exec(pp.slice(Zp))) || void 0 === Op ? void 0 : Op[0]) && void 0 !== zp ? zp : "";
+                                     const fY = null !== (vY = null === (qY = wb.exec(YY.slice(lY))) || void 0 === qY ? void 0 : qY[0]) && void 0 !== vY ? vY : "";
```

#### 2320. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26829` → after: `L26829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26829) · [Before (L26829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26829)

```diff
-                                   const jp = Db(Number((null !== (bp = null !== Tp && void 0 !== Tp ? Tp : Op) && void 0 !== bp ? bp : "").replace(/,/g, "")), null !== zp && void 0 !== zp ? zp : Dp, Number(ap.replace(/,/g, "")), Bp);
+                                   const CY = vf(Number((null !== (fY = null !== HY && void 0 !== HY ? HY : qY) && void 0 !== fY ? fY : "").replace(/,/g, "")), null !== vY && void 0 !== vY ? vY : BY, Number(VY.replace(/,/g, "")), yY);
```

#### 2321. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26834` → after: `L26834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26834) · [Before (L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26834)

```diff
-                                   return void 0 === Up ? pp : `${Bb(Up,op)}${pp.slice(op.length)}`
+                                   return void 0 === KY ? YY : `${Bf(KY,QY)}${YY.slice(QY.length)}`
```

#### 2322. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26863` → after: `L26863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26863) · [Before (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26863)

```diff
-                                 return (0, fz.t)(pp, Tx, zx, (pp => {
+                                 return (0, Xv.s)(YY, Hn, vn, (YY => {
```

#### 2323. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26869-L26870` → after: `L26869-L26870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26869-L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26869-L26870) · [Before (L26869-L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26869-L26870)

```diff
-                                   const Op = null !== Zp && void 0 !== Zp ? Zp : "*";
-                                   return (null !== Tp && void 0 !== Tp ? Tp : zp).split(/(\[\[[^\]\n]+\]\])/).map(((pp, op) => {
+                                   const qY = null !== lY && void 0 !== lY ? lY : "*";
+                                   return (null !== HY && void 0 !== HY ? HY : vY).split(/(\[\[[^\]\n]+\]\])/).map(((YY, QY) => {
```

#### 2324. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26874` → after: `L26874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26874) · [Before (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26874)

```diff
-                                     return `${gp}${Op}${pp.trim()}${Op}${Zp}`
+                                     return `${bY}${qY}${YY.trim()}${qY}${lY}`
```

#### 2325. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26887-L26888` → after: `L26887-L26888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26887-L26888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26887-L26888) · [Before (L26887-L26888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26887-L26888)

```diff
-                                     jp = null === bp || "heatmap" !== pp.link.key ? bp : AO(JO(bp, null === (Bp = gp.checkData) || void 0 === Bp ? void 0 : Bp.heatmapEvents), lp),
-                                     qp = null !== jp || "heatmap" !== pp.link.key ? jp : cM(kO(Dp(Zp), Op(Zp + 1, zp.length) + Tp), {
+                                     CY = null === fY || "heatmap" !== YY.link.key ? fY : Lq(rq(fY, null === (yY = bY.checkData) || void 0 === yY ? void 0 : yY.heatmapEvents), ZY),
+                                     oY = null !== CY || "heatmap" !== YY.link.key ? CY : Og(cq(BY(lY), qY(lY + 1, vY.length) + HY), {
```

#### 2326. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26896` → after: `L26896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26896) · [Before (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26896)

```diff
-                                   }, `${op}stat-${Zp}`)]
+                                   }, `${QY}stat-${lY}`)]
```

#### 2327. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26898` → after: `L26898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26898) · [Before (L26898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26898)

```diff
-                                 return tY(pp.text, `${op}${Zp}`, gp)
+                                 return as(YY.text, `${QY}${lY}`, bY)
```

#### 2328. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26913` → after: `L26913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26913) · [Before (L26913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26913)

```diff
-                                 }), null === op ? gp("Studio has no data on this: a guess") : `${gp("Only")} ${op} ${gp("players so far: a guess")}`]
+                                 }), null === QY ? bY("Studio has no data on this: a guess") : `${bY("Only")} ${QY} ${bY("players so far: a guess")}`]
```

#### 2329. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26926` → after: `L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26926) · [Before (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26926)

```diff
-                                 title: `${gp("What your code says")}: ${op.hint}`,
+                                 title: `${bY("What your code says")}: ${QY.hint}`,
```

#### 2330. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26955` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26955) · [Before (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26955)

```diff
-                                     }), " ", gp("events"), "" === pp.category ? "" : ` ${gp("in")} ${pp.category}`, " ", gp("are at"), " ", pp.text]
+                                     }), " ", bY("events"), "" === YY.category ? "" : ` ${bY("in")} ${YY.category}`, " ", bY("are at"), " ", YY.text]
```

#### 2331. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26987` → after: `L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L26987) · [Before (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L26987)

```diff
-                                 }), gp ? `${op.from} ${Zp("also leads to")} ${op.other}, ${Zp("so players who didn't get to")} ${op.to} ${Zp("may have gone there instead")}.` : `${op.from} ${Zp("also leads on to")} ${op.other} (${op.otherShare}% ${Zp("of its players")}), ${Zp("so … [truncated]
+                                 }), bY ? `${QY.from} ${lY("also leads to")} ${QY.other}, ${lY("so players who didn't get to")} ${QY.to} ${lY("may have gone there instead")}.` : `${QY.from} ${lY("also leads on to")} ${QY.other} (${QY.otherShare}% ${lY("of its players")}), ${lY("so … [truncated]
```

#### 2332. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27013-L27014` → after: `L27013-L27014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27013-L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27013-L27014) · [Before (L27013-L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27013-L27014)

```diff
-                                       text: "turned" === Bp ? `Studio turned this round: in your code ${Ip}.` : `${Zp?"Careful":"Check the direction"}: in your code ${Ip}.`,
-                                       hint: "" === op.usedIn ? `its name, ${op.name}` : op.usedIn
+                                       text: "turned" === yY ? `Studio turned this round: in your code ${pY}.` : `${lY?"Careful":"Check the direction"}: in your code ${pY}.`,
+                                       hint: "" === QY.usedIn ? `its name, ${QY.name}` : QY.usedIn
```

#### 2333. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27033` → after: `L27033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27033) · [Before (L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27033)

```diff
-                                     }, `bump-${Tp}`)
+                                     }, `bump-${HY}`)
```

#### 2334. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27040` → after: `L27040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27040) · [Before (L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27040)

```diff
-                                   }, `guess-${gp}`)
+                                   }, `guess-${bY}`)
```

#### 2335. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27046` → after: `L27046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27046) · [Before (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27046)

```diff
-                                   }, `place-${gp}`)
+                                   }, `place-${bY}`)
```

#### 2336. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27053` → after: `L27053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27053) · [Before (L27053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27053)

```diff
-                                   }, `branch-${gp}`)
+                                   }, `branch-${bY}`)
```

#### 2337. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27059` → after: `L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27059) · [Before (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27059)

```diff
-                                   }, `constant-${gp}`)
+                                   }, `constant-${bY}`)
```

#### 2338. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27065` → after: `L27065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27065) · [Before (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27065)

```diff
-                                   }, `goal-${gp}`)
+                                   }, `goal-${bY}`)
```

#### 2339. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27068` → after: `L27068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27068) · [Before (L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27068)

```diff
-                               for (const Zp of pp.matchAll(vn.c)) {
+                               for (const lY of YY.matchAll(Kz.h)) {
```

#### 2340. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27083` → after: `L27083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27083) · [Before (L27083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27083)

```diff
-                                 const zp = Ox(ap(Bp, Zp), `g${gp}-`, op, Zx(ap(0, Bp)), Zx(ap(Zp)));
+                                 const vY = qn(VY(yY, lY), `g${bY}-`, QY, bn(VY(0, yY)), bn(VY(lY)));
```

#### 2341. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27085` → after: `L27085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27085) · [Before (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27085)

```diff
-                               })), ...Ox(ap(Bp), `g${Dp.length}-`, op, Zx(ap(0, Bp)))]
+                               })), ...qn(VY(yY), `g${BY.length}-`, QY, bn(VY(0, yY)))]
```

#### 2342. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27113` → after: `L27113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27113) · [Before (L27113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27113)

```diff
-                                     const lp = (null !== (zp = op.calls) && void 0 !== zp ? zp : []).find((pp => {
+                                     const ZY = (null !== (vY = QY.calls) && void 0 !== vY ? vY : []).find((YY => {
```

#### 2343. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27120` → after: `L27120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27120) · [Before (L27120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27120)

```diff
-                                       line: null !== (Op = lp.line) && void 0 !== Op ? Op : null,
+                                       line: null !== (qY = ZY.line) && void 0 !== qY ? qY : null,
```

#### 2344. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27208` → after: `L27208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27208) · [Before (L27208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27208)

```diff
-                                 title: null !== (op = gp.line) && void 0 !== op ? op : `"${gp.text}"`,
+                                 title: null !== (QY = bY.line) && void 0 !== QY ? QY : `"${bY.text}"`,
```

#### 2345. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27228` → after: `L27228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27228) · [Before (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27228)

```diff
-                                   return `"${op}"`
+                                   return `"${QY}"`
```

#### 2346. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27242` → after: `L27242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27242) · [Before (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27242)

```diff
-                                 }), " ", gp ? `${Zp("Studio can't find")} ${Tp} ${Zp("in your game")}: ${Zp(zp?"use your own place's name":"use one your game has")}.` : `${Zp("Is")} ${Tp} ${Zp("in your game? If not, use one that is.")}`]
+                                 }), " ", bY ? `${lY("Studio can't find")} ${HY} ${lY("in your game")}: ${lY(vY?"use your own place's name":"use one your game has")}.` : `${lY("Is")} ${HY} ${lY("in your game? If not, use one that is.")}`]
```

#### 2347. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27252` → after: `L27252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27252) · [Before (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27252)

```diff
-                               const Tp = gp ? "badge" === op.kind ? `${Zp("Your game already has the")} "${op.name}" ${Zp("badge")}` : `${Zp("Your game already sends")} "${op.name}"` : "badge" === op.kind ? Zp("You already have this badge.") : Zp("You already have this message.") … [truncated]
+                               const HY = bY ? "badge" === QY.kind ? `${lY("Your game already has the")} "${QY.name}" ${lY("badge")}` : `${lY("Your game already sends")} "${QY.name}"` : "badge" === QY.kind ? lY("You already have this badge.") : lY("You already have this message.") … [truncated]
```

#### 2348. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27352` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27352) · [Before (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27352)

```diff
-                               return Sx((0, dr.F)(pp), op)
+                               return mn((0, De.z)(YY), QY)
```

#### 2349. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27363` → after: `L27363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27363) · [Before (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27363)

```diff
-                                 children: [gp.includes(op.counts) ? "" : `${op.counts}. `, Zp("Why this number"), ": ", op.basis]
+                                 children: [bY.includes(QY.counts) ? "" : `${QY.counts}. `, lY("Why this number"), ": ", QY.basis]
```

#### 2350. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27368` → after: `L27368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27368) · [Before (L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27368)

```diff
-                               return `${op("Target")}: ${pp.change} ${pp.counts}`
+                               return `${QY("Target")}: ${YY.change} ${YY.counts}`
```

#### 2351. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27431` → after: `L27431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27431) · [Before (L27431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27431)

```diff
-                                   Bp = pp => `${pp}%`,
+                                   yY = YY => `${YY}%`,
```

#### 2352. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27437` → after: `L27437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27437) · [Before (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27437)

```diff
-                                     bp = [`${Bp(zp)} ${gp("of sessions")} ${Uv(Tp.minutes,gp)}`], jp = Bp;
+                                     fY = [`${yY(vY)} ${bY("of sessions")} ${FA(HY.minutes,bY)}`], CY = yY;
```

#### 2353. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27440` → after: `L27440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27440) · [Before (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27440)

```diff
-                                     bp = [`${Bp(zp)} ${gp("of players at")} `, {
+                                     fY = [`${yY(vY)} ${bY("of players at")} `, {
```

#### 2354. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27442` → after: `L27442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27442) · [Before (L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27442)

```diff
-                                     }, ` ${gp("reach")} `, {
+                                     }, ` ${bY("reach")} `, {
```

#### 2355. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27444` → after: `L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27444) · [Before (L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27444)

```diff
-                                     }, Tp.isOrLater ? ` ${gp("or a later one")}` : ""], jp = Bp;
+                                     }, HY.isOrLater ? ` ${bY("or a later one")}` : ""], CY = yY;
```

#### 2356. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27447` → after: `L27447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27447) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27447)

```diff
-                                     bp = [`${iv(Tp.toPlayers)} ${gp("of the")} ${iv(Tp.fromPlayers)} ${gp("players who reached")} ${Tp.from} ${gp("also reached")} ${Tp.to} (${Bp(zp)})`], jp = Bp;
+                                     fY = [`${oA(HY.toPlayers)} ${bY("of the")} ${oA(HY.fromPlayers)} ${bY("players who reached")} ${HY.from} ${bY("also reached")} ${HY.to} (${yY(vY)})`], CY = yY;
```

#### 2357. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27450` → after: `L27450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27450) · [Before (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27450)

```diff
-                                     bp = [`${iv(zp)} ${gp("plays a day")}`], jp = pp => `${iv(pp)} ${gp("plays a day")}`;
+                                     fY = [`${oA(vY)} ${bY("plays a day")}`], CY = YY => `${oA(YY)} ${bY("plays a day")}`;
```

#### 2358. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27453` → after: `L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27453) · [Before (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27453)

```diff
-                                     bp = [`${gp("an average session lasts")} ${iv(zp)} ${gp("minutes")}`], jp = pp => `${iv(pp)} ${gp("minutes")}`;
+                                     fY = [`${bY("an average session lasts")} ${oA(vY)} ${bY("minutes")}`], CY = YY => `${oA(YY)} ${bY("minutes")}`;
```

#### 2359. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27456` → after: `L27456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27456) · [Before (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27456)

```diff
-                                     bp = [`${gp("each player plays")} ${iv(zp)} ${gp("times in")} ${Tp.days} ${gp("days")}`], jp = pp => `${iv(pp)} ${gp("times")}`
+                                     fY = [`${bY("each player plays")} ${oA(vY)} ${bY("times in")} ${HY.days} ${bY("days")}`], CY = YY => `${oA(YY)} ${bY("times")}`
```

#### 2360. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27459` → after: `L27459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27459) · [Before (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27459)

```diff
-                                   Cp = Zp ? "" : `${gp("now")} ${jp(zp)}`;
+                                   FY = lY ? "" : `${bY("now")} ${CY(vY)}`;
```

#### 2361. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27462-L27464` → after: `L27462-L27464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27462-L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27462-L27464) · [Before (L27462-L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27462-L27464)

```diff
-                                   const pp = Zp ? "" : `, ${Cp}`,
-                                     op = Ip ? `, ${gp("the goal")}` : null === Dp ? "" : `; ${gp("the goal is")} ${Bp(Dp)}`;
-                                   ip = `${ap.helpedAt} ${gp("above")} ${iv(ap.helpedPlayers)} (${Bp(Op)} ${gp("of the new players")}${pp}${op}) ${lp}.`
+                                   const YY = lY ? "" : `, ${FY}`,
+                                     QY = pY ? `, ${bY("the goal")}` : null === BY ? "" : `; ${bY("the goal is")} ${yY(BY)}`;
+                                   xY = `${VY.helpedAt} ${bY("above")} ${oA(VY.helpedPlayers)} (${yY(qY)} ${bY("of the new players")}${YY}${QY}) ${ZY}.`
```

#### 2362. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27466-L27467` → after: `L27466-L27467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27466-L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27466-L27467) · [Before (L27466-L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27466-L27467)

```diff
-                                   const pp = qp ? ` ${gp("over those")} ${ap.days} ${gp("days")}` : "";
-                                   ip = `${Ip?`${gp(qp?"an average of":"reaching")} ${jp(Op)}${pp} (${gp("the goal")}${Zp?"":`; ${Cp}`})`:`${gp(qp?"an average above":"above")} ${jp(Op)}${pp}${Zp?"":` (${Cp})`}`} ${lp}${Ip||null===Dp?"":` (${gp("the goal is")} ${jp(Dp)})`}.`
+                                   const YY = oY ? ` ${bY("over those")} ${VY.days} ${bY("days")}` : "";
+                                   xY = `${pY?`${bY(oY?"an average of":"reaching")} ${CY(qY)}${YY} (${bY("the goal")}${lY?"":`; ${FY}`})`:`${bY(oY?"an average above":"above")} ${CY(qY)}${YY}${lY?"":` (${FY})`}`} ${ZY}${pY||null===BY?"":` (${bY("the goal is")} ${CY(BY)})`}.`
```

#### 2363. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27470` → after: `L27470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27470) · [Before (L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27470)

```diff
-                                   rp = null !== Up && Up.high >= Op ? ` ${gp("In the last")} ${GV} ${gp("days, single days went from")} ${iv(Up.low)} ${gp("to")} ${jp(Up.high)}, ${gp("so go by the average")}.` : "";
+                                   eY = null !== KY && KY.high >= qY ? ` ${bY("In the last")} ${OG} ${bY("days, single days went from")} ${oA(KY.low)} ${bY("to")} ${CY(KY.high)}, ${bY("so go by the average")}.` : "";
```

#### 2364. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27475` → after: `L27475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27475) · [Before (L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27475)

```diff
-                                     dp = [`${gp("In")} ${ap.days} ${gp("days")}, ${gp("check")} `, rv(pp), "days" !== ap.kind || qp ? "" : ` ${gp("over those days")}`, `: ${gp("now")} `, ...bp, `, ${gp("and")} ${ip}`];
+                                     DY = [`${bY("In")} ${VY.days} ${bY("days")}, ${bY("check")} `, xA(YY), "days" !== VY.kind || oY ? "" : ` ${bY("over those days")}`, `: ${bY("now")} `, ...fY, `, ${bY("and")} ${xY}`];
```

#### 2365. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27478` → after: `L27478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27478) · [Before (L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27478)

```diff
-                                     dp = [`${gp("When")} ${ap.at} ${gp("has about")} ${iv(ap.players)} ${gp("players")}, ${gp("check")} `, rv(pp), `: ${ip}`]
+                                     DY = [`${bY("When")} ${VY.at} ${bY("has about")} ${oA(VY.players)} ${bY("players")}, ${bY("check")} `, xA(YY), `: ${xY}`]
```

#### 2366. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27483` → after: `L27483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27483) · [Before (L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27483)

```diff
-                                       op = [`${gp("After your change, wait")} ${ap.days} ${gp("days")} (${gp("about")} ${iv(ap.count)} `, "plays" === ap.counts ? gp("new plays") : gp("new players at that step"), `), ${gp("for the chart to count only those, then check")} `, rv(pp) … [truncated]
+                                       QY = [`${bY("After your change, wait")} ${VY.days} ${bY("days")} (${bY("about")} ${oA(VY.count)} `, "plays" === VY.counts ? bY("new plays") : bY("new players at that step"), `), ${bY("for the chart to count only those, then check")} `, xA(YY) … [truncated]
```

#### 2367. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27486` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27486) · [Before (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27486)

```diff
-                                       op = [`${gp("After your change, wait")} ${ap.days} ${gp("days, then check")} `, rv(pp), qp ? ": " : ` ${gp("over those days")}: `];
+                                       QY = [`${bY("After your change, wait")} ${VY.days} ${bY("days, then check")} `, xA(YY), oY ? ": " : ` ${bY("over those days")}: `];
```

#### 2368. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27489` → after: `L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27489) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27489)

```diff
-                                       op = [`${gp("After your change, wait until")} ${ap.at} ${gp("has about")} ${iv(ap.players)} ${gp("players")} (${iv(ap.more)} ${gp("more")}), ${gp("then check")} `, rv(pp), ": "]
+                                       QY = [`${bY("After your change, wait until")} ${VY.at} ${bY("has about")} ${oA(VY.players)} ${bY("players")} (${oA(VY.more)} ${bY("more")}), ${bY("then check")} `, xA(YY), ": "]
```

#### 2369. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27491` → after: `L27491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27491) · [Before (L27491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27491)

```diff
-                                   dp = [`${"sessionsLasting"===Tp.kind&&void 0!==Tp.after?`${gp("Your change starts at")} ${Tp.after} ${gp("minutes, so this checks the")} ${Tp.minutes}${gp("-minute mark")}. `:""}${gp("Now")}: `, ...bp, ". ", ...op, ip, rp]
+                                   DY = [`${"sessionsLasting"===HY.kind&&void 0!==HY.after?`${bY("Your change starts at")} ${HY.after} ${bY("minutes, so this checks the")} ${HY.minutes}${bY("-minute mark")}. `:""}${bY("Now")}: `, ...fY, ". ", ...QY, xY, eY]
```

#### 2370. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27496` → after: `L27496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27496) · [Before (L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27496)

```diff
-                                   undo: null === pp.undo ? null : [`${gp("If it got worse, put back")} `, {
+                                   undo: null === YY.undo ? null : [`${bY("If it got worse, put back")} `, {
```

#### 2371. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27498` → after: `L27498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27498) · [Before (L27498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27498)

```diff
-                                   }, ...null === pp.undo.inside ? [] : [` ${gp("inside")} `, {
+                                   }, ...null === YY.undo.inside ? [] : [` ${bY("inside")} `, {
```

#### 2372. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27547` → after: `L27547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27547) · [Before (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27547)

```diff
-                               } = (0, qp.D)(), jp = null === Dp ? null : jv(gp, Dp, zp, lp.constantLines), Cp = function(pp, op) {
+                               } = (0, oY.B)(), CY = null === BY ? null : ZA(bY, BY, vY, ZY.constantLines), FY = function(YY, QY) {
```

#### 2373. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27553` → after: `L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27553) · [Before (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27553)

```diff
-                               }(jp, Dp).join("\n"), ip = (0, Zp.useMemo)((() => "" === Cp ? kx : Cp.split("\n")), [Cp]), Up = null !== jp && null !== Dp && lp.isOlder ? lk(jp, Dp, ap) : null, {
+                               }(CY, BY).join("\n"), xY = (0, lY.useMemo)((() => "" === FY ? gn : FY.split("\n")), [FY]), KY = null !== CY && null !== BY && ZY.isOlder ? Vd(CY, BY, VY) : null, {
```

#### 2374. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27618` → after: `L27618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27618) · [Before (L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27618)

```diff
-                               }(null !== (op = null === Sp || void 0 === Sp ? void 0 : Sp.nextChange) && void 0 !== op ? op : vp) : {
+                               }(null !== (QY = null === LY || void 0 === LY ? void 0 : LY.nextChange) && void 0 !== QY ? QY : AY) : {
```

#### 2375. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27623-L27624` → after: `L27623-L27624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27623-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27623-L27624) · [Before (L27623-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27623-L27624)

```diff
-                                 return gp.steps.indexOf(null !== (op = Fp.get(pp)) && void 0 !== op ? op : pp)
-                               }, Jp = Rp.steps.length, kp = Rp.steps.filter((pp => Ap.includes(sp(pp)))).length, Mp = null !== zp && null !== Rp.target && xr(Rp.target, zp.change), np = null !== zp && (null === jp ? vp : gp).blocks.some((pp => "list" === pp.kind ? pp.items.some(( … [truncated]
+                                 return bY.steps.indexOf(null !== (QY = PY.get(YY)) && void 0 !== QY ? QY : YY)
+                               }, hY = mY.steps.length, dY = mY.steps.filter((YY => rY.includes(cY(YY)))).length, gY = null !== vY && null !== mY.target && ne(mY.target, vY.change), zY = null !== vY && (null === CY ? AY : bY).blocks.some((YY => "list" === YY.kind ? YY.items.some(( … [truncated]
```

#### 2376. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27648` → after: `L27648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27648) · [Before (L27648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27648)

```diff
-                                         children: [(0, Lp.jsx)(SZ.d, {
+                                         children: [(0, wY.jsx)(Dl.c, {
```

#### 2377. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27673` → after: `L27673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27673) · [Before (L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27673)

```diff
-                                     children: [null === Rp.title ? bp(ya) : `${bp(ya)}:`, null !== Rp.title && (0, Lp.jsxs)("span", {
+                                     children: [null === mY.title ? fY(mV) : `${fY(mV)}:`, null !== mY.title && (0, wY.jsxs)("span", {
```

#### 2378. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27681` → after: `L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27681) · [Before (L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27681)

```diff
-                                     children: `${kp}/${Jp}`
+                                     children: `${dY}/${hY}`
```

#### 2379. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27750` → after: `L27750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27750) · [Before (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27750)

```diff
-                                 zp = 1 === Tp ? Zp("in the first minute") : Tp < 1 ? Zp("this early") : `${Zp("in the first")} ${Tp} ${Zp("minutes")}`,
+                                 vY = 1 === HY ? lY("in the first minute") : HY < 1 ? lY("this early") : `${lY("in the first")} ${HY} ${lY("minutes")}`,
```

#### 2380. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27755` → after: `L27755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27755) · [Before (L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27755)

```diff
-                                 children: gp ? `${Zp("Nobody dies")} ${zp} ${Zp("in your game, so this may not help")}.` : `${Zp("Studio sees no deaths")} ${zp} (${Zp("the earliest")}, ${op.earliest.name}, ${Zp("comes at")} ${Op} ${Zp("min on average")}), ${Zp("so this may not be … [truncated]
+                                 children: bY ? `${lY("Nobody dies")} ${vY} ${lY("in your game, so this may not help")}.` : `${lY("Studio sees no deaths")} ${vY} (${lY("the earliest")}, ${QY.earliest.name}, ${lY("comes at")} ${qY} ${lY("min on average")}), ${lY("so this may not be … [truncated]
```

#### 2381. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27768` → after: `L27768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27768) · [Before (L27768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27768)

```diff
-                               } = (0, qp.D)(), Bp = zp.blocks.flatMap((pp => {
+                               } = (0, oY.B)(), yY = vY.blocks.flatMap((YY => {
```

#### 2382. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27770-L27771` → after: `L27770-L27771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27770-L27771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27770-L27771) · [Before (L27770-L27771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27770-L27771)

```diff
-                                 return "list" === pp.kind ? [null !== (op = null === (gp = pp.items[0]) || void 0 === gp ? void 0 : gp.text) && void 0 !== op ? op : ""] : "paragraph" === pp.kind ? [pp.text] : []
-                               }))[0], Ip = null !== (op = null !== (gp = null !== (Zp = null !== (Tp = zp.title) && void 0 !== Tp ? Tp : null === Op ? null : Ax(Op, ap)) && void 0 !== Zp ? Zp : zp.target) && void 0 !== gp ? gp : Bp) && void 0 !== op ? op : null;
+                                 return "list" === YY.kind ? [null !== (QY = null === (bY = YY.items[0]) || void 0 === bY ? void 0 : bY.text) && void 0 !== QY ? QY : ""] : "paragraph" === YY.kind ? [YY.text] : []
+                               }))[0], pY = null !== (QY = null !== (bY = null !== (lY = null !== (HY = vY.title) && void 0 !== HY ? HY : null === qY ? null : jn(qY, VY)) && void 0 !== lY ? lY : vY.target) && void 0 !== bY ? bY : yY) && void 0 !== QY ? QY : null;
```

#### 2383. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27869` → after: `L27869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27869) · [Before (L27869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27869)

```diff
-                                 return null !== (pp = Oy(Cp, ip, yp)) && void 0 !== pp ? pp : function(pp, op, gp, Zp) {
+                                 return null !== (YY = vj(FY, xY, jY)) && void 0 !== YY ? YY : function(YY, QY, bY, lY) {
```

#### 2384. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27873` → after: `L27873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27873) · [Before (L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27873)

```diff
-                                   const Dp = null !== (Tp = sY[Op[1].toLowerCase()]) && void 0 !== Tp ? Tp : Number(Op[1]),
+                                   const BY = null !== (HY = Ps[qY[1].toLowerCase()]) && void 0 !== HY ? HY : Number(qY[1]),
```

#### 2385. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27879` → after: `L27879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27879) · [Before (L27879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27879)

```diff
-                                       return null !== (op = null === (gp = JY.exec(pp)) || void 0 === gp ? void 0 : gp[1]) && void 0 !== op ? op : null
+                                       return null !== (QY = null === (bY = rs.exec(YY)) || void 0 === bY ? void 0 : bY[1]) && void 0 !== QY ? QY : null
```

#### 2386. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27883` → after: `L27883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27883) · [Before (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27883)

```diff
-                                     jp = null !== (zp = op.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== zp ? zp : [],
+                                     CY = null !== (vY = QY.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== vY ? vY : [],
```

#### 2387. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27886` → after: `L27886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27886) · [Before (L27886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27886)

```diff
-                                   return null !== lp && 0 !== Bp.length && qp && void 0 !== Cp ? Oy([`if (Date.now() - ${Cp}[${lp}] >= ${6e4*Dp}) {`, ...Bp.map((pp => `  ${pp}`)), "}"].join("\n"), "onPlayerJoin", Zp) : null
+                                   return null !== ZY && 0 !== yY.length && oY && void 0 !== FY ? vj([`if (Date.now() - ${FY}[${ZY}] >= ${6e4*BY}) {`, ...yY.map((YY => `  ${YY}`)), "}"].join("\n"), "onPlayerJoin", lY) : null
```

#### 2388. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27902` → after: `L27902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27902) · [Before (L27902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27902)

```diff
-                                     }))).size ? op[0] : null !== (lp = null === (bp = cY(Zp, pp, gp)[0]) || void 0 === bp ? void 0 : bp.event) && void 0 !== lp ? lp : null,
+                                     }))).size ? QY[0] : null !== (ZY = null === (fY = us(lY, YY, bY)[0]) || void 0 === fY ? void 0 : fY.event) && void 0 !== ZY ? ZY : null,
```

#### 2389. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27918` → after: `L27918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27918) · [Before (L27918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27918)

```diff
-                                   ip = new Set([...null !== (zp = qp.params) && void 0 !== zp ? zp : [], ...null !== (Op = qp.idNames) && void 0 !== Op ? Op : [], ...null !== (Dp = null === (ap = qp.body) || void 0 === ap ? void 0 : ap.locals) && void 0 !== Dp ? Dp : []]),
+                                   xY = new Set([...null !== (vY = oY.params) && void 0 !== vY ? vY : [], ...null !== (qY = oY.idNames) && void 0 !== qY ? qY : [], ...null !== (BY = null === (VY = oY.body) || void 0 === VY ? void 0 : VY.locals) && void 0 !== BY ? BY : []]),
```

#### 2390. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27922-L27923` → after: `L27922-L27923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27922-L27923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27922-L27923) · [Before (L27922-L27923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27922-L27923)

```diff
-                                       Op = null !== (op = null === (Zp = pp.numberExpression) || void 0 === Zp ? void 0 : Zp.trim()) && void 0 !== op ? op : "",
-                                       Dp = null === zp ? void 0 : (null !== (Tp = gp.functions) && void 0 !== Tp ? Tp : []).find((pp => pp.name === zp[zp.length - 1])),
+                                       qY = null !== (QY = null === (lY = YY.numberExpression) || void 0 === lY ? void 0 : lY.trim()) && void 0 !== QY ? QY : "",
+                                       BY = null === vY ? void 0 : (null !== (HY = bY.functions) && void 0 !== HY ? HY : []).find((YY => YY.name === vY[vY.length - 1])),
```

#### 2391. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27936` → after: `L27936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27936) · [Before (L27936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27936)

```diff
-                               }(ip, Cp, yp, dp) : null), [kp, ip, Cp, yp, dp]), np = null !== (op = null === kp || void 0 === kp ? void 0 : kp.code) && void 0 !== op ? op : Cp, Xp = null !== (gp = null !== (Tp = null === kp || void 0 === kp ? void 0 : kp.where) && void 0 !== Tp ? … [truncated]
+                               }(xY, FY, jY, DY) : null), [dY, xY, FY, jY, DY]), zY = null !== (QY = null === dY || void 0 === dY ? void 0 : dY.code) && void 0 !== QY ? QY : FY, iY = null !== (bY = null !== (HY = null === dY || void 0 === dY ? void 0 : dY.where) && void 0 !== HY ? … [truncated]
```

#### 2392. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27961` → after: `L27961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27961) · [Before (L27961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27961)

```diff
-                                 const op = null === mp ? np : mp.code;
+                                 const QY = null === uY ? zY : uY.code;
```

#### 2393. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27965` → after: `L27965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27965) · [Before (L27965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27965)

```diff
-                                   runnable: null === gp || null === Zp ? gp : {
+                                   runnable: null === bY || null === lY ? bY : {
```

#### 2394. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27971` → after: `L27971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27971) · [Before (L27971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27971)

```diff
-                               }), [mp, np, Xp, yp, sp, Jp]), Gp = null !== (zp = null === Wp || void 0 === Wp ? void 0 : Wp.code) && void 0 !== zp ? zp : null, wp = (0, Zp.useMemo)((() => null === (null === Wp || void 0 === Wp ? void 0 : Wp.once) || null === Wp ? [] : [Wp.once.na … [truncated]
+                               }), [uY, zY, iY, jY, cY, hY]), tY = null !== (vY = null === OY || void 0 === OY ? void 0 : OY.code) && void 0 !== vY ? vY : null, EY = (0, lY.useMemo)((() => null === (null === OY || void 0 === OY ? void 0 : OY.once) || null === OY ? [] : [OY.once.na … [truncated]
```

#### 2395. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27974` → after: `L27974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27974) · [Before (L27974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27974)

```diff
-                                 const Dp = (null !== (zp = Tp.messages) && void 0 !== zp ? zp : []).filter((pp => !pp.text.includes("\u2026"))),
+                                 const BY = (null !== (vY = HY.messages) && void 0 !== vY ? vY : []).filter((YY => !YY.text.includes("\u2026"))),
```

#### 2396. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27994` → after: `L27994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L27994) · [Before (L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L27994)

```diff
-                                     line: null !== (bp = gp.line) && void 0 !== bp ? bp : null,
+                                     line: null !== (fY = bY.line) && void 0 !== fY ? fY : null,
```

#### 2397. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28021` → after: `L28021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28021) · [Before (L28021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28021)

```diff
-                                     line: null !== (Up = pp.line) && void 0 !== Up ? Up : null,
+                                     line: null !== (KY = YY.line) && void 0 !== KY ? KY : null,
```

#### 2398. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28026` → after: `L28026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28026) · [Before (L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28026)

```diff
-                                   dp = EB.test(`${null!==gp&&void 0!==gp?gp:""}\n${Zp}`);
+                                   DY = sy.test(`${null!==bY&&void 0!==bY?bY:""}\n${lY}`);
```

#### 2399. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28036` → after: `L28036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28036) · [Before (L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28036)

```diff
-                                   line: null !== (Vp = rp.line) && void 0 !== Vp ? Vp : null,
+                                   line: null !== (GY = eY.line) && void 0 !== GY ? GY : null,
```

#### 2400. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28039-L28040` → after: `L28039-L28040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28039-L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28039-L28040) · [Before (L28039-L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28039-L28040)

```diff
-                                 const vp = (null !== (Op = Tp.calls) && void 0 !== Op ? Op : []).filter((pp => "giveItem" === pp.name && jB(pp.where) === Cp && void 0 !== pp.strings[0]));
-                                 return hB.test(null !== gp && void 0 !== gp ? gp : "") && pp.split("\n").some((pp => /\bapi\.giveItem\s*\(/.test(pp) && null !== RB(pp, op, Tp, !0))) && vp.length > 0 ? {
+                                 const AY = (null !== (qY = HY.calls) && void 0 !== qY ? qY : []).filter((YY => "giveItem" === YY.name && py(YY.where) === FY && void 0 !== YY.strings[0]));
+                                 return ny.test(null !== bY && void 0 !== bY ? bY : "") && YY.split("\n").some((YY => /\bapi\.giveItem\s*\(/.test(YY) && null !== Gy(YY, QY, HY, !0))) && AY.length > 0 ? {
```

#### 2401. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28047` → after: `L28047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28047) · [Before (L28047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28047)

```diff
-                                 const Zp = new Set([...(null !== op && void 0 !== op ? op : "").matchAll(lB)].map((pp => {
+                                 const lY = new Set([...(null !== QY && void 0 !== QY ? QY : "").matchAll(Vy)].map((YY => {
```

#### 2402. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28051` → after: `L28051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28051) · [Before (L28051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28051)

```diff
-                                 return !!(null === op || 0 === Zp.size ? /\bonPlayerJoin\s*=/.test(pp) : 1 === Zp.size && Zp.has("onPlayerJoin")) && (by(pp).split("\n").some((pp => Dy.test(pp) && ay.test(pp))) || By.test(null !== gp && void 0 !== gp ? gp : ""))
+                                 return !!(null === QY || 0 === lY.size ? /\bonPlayerJoin\s*=/.test(YY) : 1 === lY.size && lY.has("onPlayerJoin")) && (Zj(YY).split("\n").some((YY => qj.test(YY) && Bj.test(YY))) || Vj.test(null !== bY && void 0 !== bY ? bY : ""))
```

#### 2403. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28060` → after: `L28060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28060) · [Before (L28060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28060)

```diff
-                                 for (const [, zp] of(0, fz.f)(Zp, BF, fz.l)) IF.has(zp) || gp.has(zp) || rq.has(zp) || aF.has(zp) || GI.has(zp) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(zp) || Tp.includ … [truncated]
+                                 for (const [, vY] of(0, Xv.f)(lY, VP, Xv.m)) yP.has(vY) || bY.has(vY) || Do.has(vY) || BP.has(vY) || Op.has(vY) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(vY) || HY.includ … [truncated]
```

#### 2404. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28065` → after: `L28065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28065) · [Before (L28065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28065)

```diff
-                                 const pp = [...QF(null !== np && void 0 !== np ? np : "", fp, !0), ...QF(rp, fp)];
+                                 const YY = [...nP(null !== zY && void 0 !== zY ? zY : "", RY, !0), ...nP(eY, RY)];
```

#### 2405. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28087` → after: `L28087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28087) · [Before (L28087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28087)

```diff
-                                   const [, lp, bp, jp] = Ip, qp = NB(bp), Cp = null !== (Tp = null === qp || void 0 === qp ? void 0 : qp.key) && void 0 !== Tp ? Tp : bp, ip = `${Cp}: ${jp.trim()},`, Up = null === op || null === (zp = II.exec(op)) || void 0 === zp ? void 0 : zp[1] … [truncated]
+                                   const [, ZY, fY, CY] = pY, oY = Ry(fY), FY = null !== (HY = null === oY || void 0 === oY ? void 0 : oY.key) && void 0 !== HY ? HY : fY, xY = `${FY}: ${CY.trim()},`, KY = null === QY || null === (vY = Bp.exec(QY)) || void 0 === vY ? void 0 : vY[1] … [truncated]
```

#### 2406. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28098` → after: `L28098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28098) · [Before (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28098)

```diff
-                                     code: `${rp[1]} ${bp} = ${jp.trim()}`,
+                                     code: `${eY[1]} ${fY} = ${CY.trim()}`,
```

#### 2407. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28114` → after: `L28114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28114) · [Before (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28114)

```diff
-                                     vp = void 0 !== dp && dp.startsWith(`${Cp}:`) ? dp : null !== Vp && Vp[1] === bp ? `${Cp}: ${Vp[2].trim()},` : null;
+                                     AY = void 0 !== DY && DY.startsWith(`${FY}:`) ? DY : null !== GY && GY[1] === fY ? `${FY}: ${GY[2].trim()},` : null;
```

#### 2408. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28117` → after: `L28117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28117) · [Before (L28117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28117)

```diff
-                                     where: `${Zp("Replace the line")} \`${vp}\` ${Zp("inside")} \`${qp.object}\``
+                                     where: `${lY("Replace the line")} \`${AY}\` ${lY("inside")} \`${oY.object}\``
```

#### 2409. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28120` → after: `L28120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28120) · [Before (L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28120)

```diff
-                                     where: void 0 === Up ? `${Zp("Replace the line starting")} \`${Cp}:\` ${Zp("inside")} \`${qp.object}\`` : op
+                                     where: void 0 === KY ? `${lY("Replace the line starting")} \`${FY}:\` ${lY("inside")} \`${oY.object}\`` : QY
```

#### 2410. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28131` → after: `L28131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28131) · [Before (L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28131)

```diff
-                                     Op = null === zp ? void 0 : null !== (gp = op.get(zp[1])) && void 0 !== gp ? gp : op.get(null !== (Zp = null === (Tp = NB(zp[1])) || void 0 === Tp ? void 0 : Tp.key) && void 0 !== Zp ? Zp : ""),
+                                     qY = null === vY ? void 0 : null !== (bY = QY.get(vY[1])) && void 0 !== bY ? bY : QY.get(null !== (lY = null === (HY = Ry(vY[1])) || void 0 === HY ? void 0 : HY.key) && void 0 !== lY ? lY : ""),
```

#### 2411. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28141` → after: `L28141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28141) · [Before (L28141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28141)

```diff
-                                 if (null !== cp) return null !== (pp = cp.added) && void 0 !== pp ? pp : {
+                                 if (null !== WY) return null !== (YY = WY.added) && void 0 !== YY ? YY : {
```

#### 2412. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28164` → after: `L28164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28164) · [Before (L28164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28164)

```diff
-                               }), [cp, Wp, Gp, Xp, yp, wp]), zo = null === go ? po : 0 === To.top.length ? Sp("Paste at the bottom of your World Code") : To.join.length > 0 ? Sp("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === To.top.leng … [truncated]
+                               }), [WY, OY, tY, iY, jY, EY]), HQ = null === QQ ? kY : 0 === lQ.top.length ? LY("Paste at the bottom of your World Code") : lQ.join.length > 0 ? LY("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === lQ.top.leng … [truncated]
```

#### 2413. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28166-L28167` → after: `L28166-L28167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28166-L28167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28166-L28167) · [Before (L28166-L28167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28166-L28167)

```diff
-                                 return null === go ? pp : pp.filter((pp => !go.params.includes(pp)))
-                               }), [cp, Gp, Xp, yp, wp, go]), Do = null === Qp && null === Ep && 0 === tp.length && 0 === hp.length && (null !== cp || 0 === Oo.length) && !Yp, ao = Do && (null === (null === Wp || void 0 === Wp ? void 0 : Wp.once) || null !== (null === Wp || void 0 … [truncated]
+                                 return null === QQ ? YY : YY.filter((YY => !QQ.params.includes(YY)))
+                               }), [WY, tY, iY, jY, EY, QQ]), qQ = null === nY && null === MY && 0 === XY.length && 0 === aY.length && (null !== WY || 0 === vQ.length) && !IY, BQ = qQ && (null === (null === OY || void 0 === OY ? void 0 : OY.once) || null !== (null === OY || void 0 … [truncated]
```

#### 2414. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28174` → after: `L28174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28174) · [Before (L28174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28174)

```diff
-                                   return `${pp.slice(0,zp)}${op.test} && ${Zp.cond}${pp.slice(zp+Zp.cond.length)}`
+                                   return `${YY.slice(0,vY)}${QY.test} && ${lY.cond}${YY.slice(vY+lY.cond.length)}`
```

#### 2415. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28178` → after: `L28178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28178) · [Before (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28178)

```diff
-                                 return null === zp || /^(?:const|let|var|class|function)\b/.test(zp) || /;\s*\S/.test(dA(zp)) ? [`if (${op.test}) {`, ...Tp.map((pp => `  ${pp}`)), "}"].join("\n") : `if (${op.test}) ${zp}`
+                                 return null === vY || /^(?:const|let|var|class|function)\b/.test(vY) || /;\s*\S/.test(er(vY)) ? [`if (${QY.test}) {`, ...HY.map((YY => `  ${YY}`)), "}"].join("\n") : `if (${QY.test}) ${vY}`
```

#### 2416. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28186` → after: `L28186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28186) · [Before (L28186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28186)

```diff
-                               }(Bo.after, Io) : bo ? null : ao && null === go ? Wk(Cs(Np, po, yp, rp), rp, yp) : null), [Bo, Io, bo, ao, go, Np, po, yp, rp]), qo = null !== (Op = null === cp || void 0 === cp ? void 0 : cp.added) && void 0 !== Op ? Op : null, Co = (0, Zp.useMemo)( … [truncated]
+                               }(VQ.after, yQ) : pQ ? null : BQ && null === QQ ? zd(Cc(JY, kY, jY, eY), eY, jY) : null), [VQ, yQ, pQ, BQ, QQ, JY, kY, jY, eY]), fQ = null !== (qY = null === WY || void 0 === WY ? void 0 : WY.added) && void 0 !== qY ? qY : null, CQ = (0, lY.useMemo)( … [truncated]
```

#### 2417. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28197` → after: `L28197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28197) · [Before (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28197)

```diff
-                                 ["leftOut", (null !== (Dp = null === mp || void 0 === mp ? void 0 : mp.leftOut.length) && void 0 !== Dp ? Dp : 0) > 0],
+                                 ["leftOut", (null !== (BY = null === uY || void 0 === uY ? void 0 : uY.leftOut.length) && void 0 !== BY ? BY : 0) > 0],
```

#### 2418. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28203` → after: `L28203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28203) · [Before (L28203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28203)

```diff
-                               }))) || void 0 === Bp ? void 0 : Bp[0]) && void 0 !== ap ? ap : null, Uo = pp => !sp || io === pp, ro = Uo("leftOut") ? Px(null !== (Ip = null === mp || void 0 === mp ? void 0 : mp.leftOut) && void 0 !== Ip ? Ip : [], sp) : [], Vo = (0, Zp.useMemo)(( … [truncated]
+                               }))) || void 0 === yY ? void 0 : yY[0]) && void 0 !== VY ? VY : null, FQ = YY => !cY || oQ === YY, xQ = FQ("leftOut") ? In(null !== (pY = null === uY || void 0 === uY ? void 0 : uY.leftOut) && void 0 !== pY ? pY : [], cY) : [], KQ = (0, lY.useMemo)(( … [truncated]
```

#### 2419. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28210` → after: `L28210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28210) · [Before (L28210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28210)

```diff
-                                 if ((null !== (Zp = op.match(/\([^()]*\)/g)) && void 0 !== Zp ? Zp : []).some((pp => !tM.test(pp))) || hM.test(op) || qs(pp)) return null;
+                                 if ((null !== (lY = QY.match(/\([^()]*\)/g)) && void 0 !== lY ? lY : []).some((YY => !Xg.test(YY))) || ag.test(QY) || fc(YY)) return null;
```

#### 2420. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28215` → after: `L28215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28215) · [Before (L28215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28215)

```diff
-                                 return (0, fz.f)(Op, /return(?![\w$])/, fz.l).length > 0 || Tp.body.locals.some((pp => Cq(Op, pp) && !qq(Op, pp))) ? null : {
+                                 return (0, Xv.f)(qY, /return(?![\w$])/, Xv.m).length > 0 || HY.body.locals.some((YY => xo(qY, YY) && !Fo(qY, YY))) ? null : {
```

#### 2421. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28221-L28222` → after: `L28221-L28222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28221-L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28221-L28222) · [Before (L28221-L28222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28221-L28222)

```diff
-                                 const op = pp === po ? Vo : null,
-                                   gp = pp === po && null !== Mp && po === Mp.name ? Mp : null;
+                                 const QY = YY === kY ? KQ : null,
+                                   bY = YY === kY && null !== gY && kY === gY.name ? gY : null;
```

#### 2422. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28237` → after: `L28237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28237) · [Before (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28237)

```diff
-                                       title: `${op.after.source}, ${Sp("line")} ${op.after.line}: ${op.after.text}`,
+                                       title: `${QY.after.source}, ${LY("line")} ${QY.after.line}: ${QY.after.text}`,
```

#### 2423. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28268` → after: `L28268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28268) · [Before (L28268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28268)

```diff
-                                       code: null !== (lp = null !== (bp = null === go || void 0 === go ? void 0 : go.code) && void 0 !== bp ? bp : Io) && void 0 !== lp ? lp : Np,
+                                       code: null !== (ZY = null !== (fY = null === QQ || void 0 === QQ ? void 0 : QQ.code) && void 0 !== fY ? fY : yQ) && void 0 !== ZY ? ZY : JY,
```

#### 2424. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28273` → after: `L28273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28273) · [Before (L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28273)

```diff
-                                       children: xY(null !== (jp = null !== (qp = null === go || void 0 === go ? void 0 : go.code) && void 0 !== qp ? qp : Io) && void 0 !== jp ? jp : Np, "next-change-code", vp, "pasteCode")
+                                       children: Is(null !== (CY = null !== (oY = null === QQ || void 0 === QQ ? void 0 : QQ.code) && void 0 !== oY ? oY : yQ) && void 0 !== CY ? CY : JY, "next-change-code", AY, "pasteCode")
```

#### 2425. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28312` → after: `L28312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28312) · [Before (L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28312)

```diff
-                                     }), "):", " ", null === Pp.line ? `"${Pp.text}"` : (0, Lp.jsx)("code", {
+                                     }), "):", " ", null === UY.line ? `"${UY.text}"` : (0, wY.jsx)("code", {
```

#### 2426. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28413` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28413) · [Before (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28413)

```diff
-                                   children: [Tp > 0 && (Tp === op.length - 1 ? ` ${gp("and")} ` : ", "), (0, Lp.jsx)("code", {
+                                   children: [HY > 0 && (HY === QY.length - 1 ? ` ${bY("and")} ` : ", "), (0, wY.jsx)("code", {
```

#### 2427. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28422` → after: `L28422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28422) · [Before (L28422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28422)

```diff
-                               return pp.length <= 1 ? null !== (gp = pp[0]) && void 0 !== gp ? gp : "" : `${pp.slice(0,-1).join(", ")} ${op("and")} ${pp[pp.length-1]}`
+                               return YY.length <= 1 ? null !== (bY = YY[0]) && void 0 !== bY ? bY : "" : `${YY.slice(0,-1).join(", ")} ${QY("and")} ${YY[YY.length-1]}`
```

#### 2428. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28435` → after: `L28435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28435) · [Before (L28435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28435)

```diff
-                                   children: "gives" === op.kind ? `${Zp("You already give")} ${ux(op.items,Zp)}.` : Zp(pp ? "You already have this welcome message." : "You already have this message.")
+                                   children: "gives" === QY.kind ? `${lY("You already give")} ${nn(QY.items,lY)}.` : lY(YY ? "You already have this welcome message." : "You already have this message.")
```

#### 2429. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28447` → after: `L28447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28447) · [Before (L28447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28447)

```diff
-                                   }), "): ", null === op.line ? `"${op.text}"` : (0, Lp.jsx)("code", {
+                                   }), "): ", null === QY.line ? `"${QY.text}"` : (0, wY.jsx)("code", {
```

#### 2430. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28463` → after: `L28463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28463) · [Before (L28463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28463)

```diff
-                                   children: `api.${op}`
+                                   children: `api.${QY}`
```

#### 2431. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28478` → after: `L28478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28478) · [Before (L28478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28478)

```diff
-                                   children: `const ${op} = ${gp}`
+                                   children: `const ${QY} = ${bY}`
```

#### 2432. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28505` → after: `L28505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28505) · [Before (L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28505)

```diff
-                                 of null !== (lp = null === gp || void 0 === gp ? void 0 : gp.renames) && void 0 !== lp ? lp : []) {
+                                 of null !== (ZY = null === bY || void 0 === bY ? void 0 : bY.renames) && void 0 !== ZY ? ZY : []) {
```

#### 2433. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28511` → after: `L28511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28511) · [Before (L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28511)

```diff
-                                 }, `young-${bp}`))
+                                 }, `young-${fY}`))
```

#### 2434. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28540` → after: `L28540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28540) · [Before (L28540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28540)

```diff
-                               return 1 === gp.length ? `${op("line")} ${gp[0]}` : `${op("lines")} ${ux(gp.map(String),op)}`
+                               return 1 === bY.length ? `${QY("line")} ${bY[0]}` : `${QY("lines")} ${nn(bY.map(String),QY)}`
```

#### 2435. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28619` → after: `L28619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28619) · [Before (L28619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28619)

```diff
-                                 }), " ", Zp ? Op : Dp]
+                                 }), " ", lY ? qY : BY]
```

#### 2436. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28742` → after: `L28742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28742) · [Before (L28742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28742)

```diff
-                                     children: "insert" === op.kind ? `  ${pp}` : pp
+                                     children: "insert" === QY.kind ? `  ${YY}` : YY
```

#### 2437. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28744` → after: `L28744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28744) · [Before (L28744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28744)

```diff
-                                 }, `added-${gp}`))), "insert" === op.kind && op.next.map(((pp, op) => (0, Lp.jsxs)("span", {
+                                 }, `added-${bY}`))), "insert" === QY.kind && QY.next.map(((YY, QY) => (0, wY.jsxs)("span", {
```

#### 2438. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28750` → after: `L28750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28750) · [Before (L28750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28750)

```diff
-                                     children: `  ${pp}`
+                                     children: `  ${YY}`
```

#### 2439. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28752` → after: `L28752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28752) · [Before (L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28752)

```diff
-                                 }, `next-${op}`))), "insert" === op.kind && op.next.length >= Nx && (0, Lp.jsxs)("span", {
+                                 }, `next-${QY}`))), "insert" === QY.kind && QY.next.length >= QM && (0, wY.jsxs)("span", {
```

#### 2440. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28844` → after: `L28844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28844) · [Before (L28844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28844)

```diff
-                               return [pp, ...op.map((pp => "string" === typeof pp ? pp : "code" in pp ? pp.code : ""))].join(" ")
+                               return [YY, ...QY.map((YY => "string" === typeof YY ? YY : "code" in YY ? YY.code : ""))].join(" ")
```

#### 2441. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28868` → after: `L28868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28868) · [Before (L28868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28868)

```diff
-                                 return void 0 === Zp ? null : `${op("Only")} ${BO(Zp)} ${op("players this week, so these are hints.")}`
+                                 return void 0 === lY ? null : `${QY("Only")} ${qq(lY)} ${QY("players this week, so these are hints.")}`
```

#### 2442. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28878` → after: `L28878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28878) · [Before (L28878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28878)

```diff
-                                     Op = "spot" === zp.kind && vj(pp.eventType) && "" !== zp.value ? `${pp.eventType}: ${zp.value}` : null,
+                                     qY = "spot" === vY.kind && AC(YY.eventType) && "" !== vY.value ? `${YY.eventType}: ${vY.value}` : null,
```

#### 2443. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28920` → after: `L28920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28920) · [Before (L28920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28920)

```diff
-                                   missing: `${Tp("Want to see what players do? Add one tracking line: see")} "${null!==Zp&&void 0!==Zp?Zp:""}" ${Tp("below.")}`,
+                                   missing: `${HY("Want to see what players do? Add one tracking line: see")} "${null!==lY&&void 0!==lY?lY:""}" ${HY("below.")}`,
```

#### 2444. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28929` → after: `L28929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28929) · [Before (L28929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28929)

```diff
-                                   const pp = zp.days < 7 ? ` (${zp.days} ${1===zp.days?Tp("day"):Tp("days")})` : "",
+                                   const YY = vY.days < 7 ? ` (${vY.days} ${1===vY.days?HY("day"):HY("days")})` : "",
```

#### 2445. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28931` → after: `L28931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28931) · [Before (L28931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28931)

```diff
-                                   Op = 0 === zp.players ? Tp("No players this week, so treat the reasons below as guesses.") : `${Tp("Only")} ${zp.players} ${op}${pp}: ${Tp("too few to tell why people leave, so treat the reasons below as guesses.")}`, Dp = zp.eventTypes
+                                   qY = 0 === vY.players ? HY("No players this week, so treat the reasons below as guesses.") : `${HY("Only")} ${vY.players} ${QY}${YY}: ${HY("too few to tell why people leave, so treat the reasons below as guesses.")}`, BY = vY.eventTypes
```

#### 2446. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28934` → after: `L28934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28934) · [Before (L28934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28934)

```diff
-                                 0 === op.length && Dp.length > 0 ? ap = [`${Tp("You already log")} `, ...hS(Dp.slice(0, tS), Tp), `: ${Tp("they will say more as players come.")}`] : 0 === op.length && null !== Zp && (ap = [`${Tp("Start with the line under")} "${Zp}" ${Tp("below." … [truncated]
+                                 0 === QY.length && BY.length > 0 ? VY = [`${HY("You already log")} `, ...ML(BY.slice(0, aL), HY), `: ${HY("they will say more as players come.")}`] : 0 === QY.length && null !== lY && (VY = [`${HY("Start with the line under")} "${lY}" ${HY("below." … [truncated]
```

#### 2447. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28936` → after: `L28936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28936) · [Before (L28936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28936)

```diff
-                                 return op.length > 0 ? Bp = [`${Tp("Studio shows each one after about")} ${FS} ${Tp("players send it")}: `, {
+                                 return QY.length > 0 ? yY = [`${HY("Studio shows each one after about")} ${LL} ${HY("players send it")}: `, {
```

#### 2448. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28938` → after: `L28938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28938) · [Before (L28938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28938)

```diff
-                                 }] : "fewPlayers" === zp.kind && (Bp = [`${Tp("Studio can say why players leave after about")} ${RS} ${Tp("players a week")}: `, {
+                                 }] : "fewPlayers" === vY.kind && (yY = [`${HY("Studio can say why players leave after about")} ${AL} ${HY("players a week")}: `, {
```

#### 2449. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28951` → after: `L28951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28951) · [Before (L28951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28951)

```diff
-                               }), jp = `${gp.length} ${1===gp.length?Dp("event to log"):Dp("events to log")}`;
+                               }), CY = `${bY.length} ${1===bY.length?BY("event to log"):BY("events to log")}`;
```

#### 2450. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L28973` → after: `L28973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L28973) · [Before (L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L28973)

```diff
-                                 }), 0 === gp.length ? bp : (0, Lp.jsxs)("details", {
+                                 }), 0 === bY.length ? fY : (0, wY.jsxs)("details", {
```

#### 2451. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29030` → after: `L29030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29030) · [Before (L29030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29030)

```diff
-                                           className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${pp.verdict}`,
+                                           className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${YY.verdict}`,
```

#### 2452. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29042` → after: `L29042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29042) · [Before (L29042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29042)

```diff
-                                     className: `StudioAiJourneyStep StudioAiJourneyStep-${pp.verdict}`,
+                                     className: `StudioAiJourneyStep StudioAiJourneyStep-${YY.verdict}`,
```

#### 2453. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29129` → after: `L29129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29129) · [Before (L29129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29129)

```diff
-                               } = (0, qp.D)(), [mp, Wp] = (0, Zp.useState)(null), cp = null !== dp && function(pp) {
+                               } = (0, oY.B)(), [uY, OY] = (0, lY.useState)(null), WY = null !== DY && function(YY) {
```

#### 2454. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29149-L29150` → after: `L29149-L29150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29149-L29150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29149-L29150) · [Before (L29149-L29150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29149-L29150)

```diff
-                                   for (const [, gp] of(0, fz.f)(pp, gA, fz.l))
-                                     if (!op.has(`api.${gp}`)) return !0;
+                                   for (const [, bY] of(0, Xv.f)(YY, Qr, Xv.m))
+                                     if (!QY.has(`api.${bY}`)) return !0;
```

#### 2455. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29152` → after: `L29152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29152) · [Before (L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29152)

```diff
-                                 }(Dp, null !== ip && void 0 !== ip ? ip : new Set)), [Dp, ip]);
+                                 }(BY, null !== xY && void 0 !== xY ? xY : new Set)), [BY, xY]);
```

#### 2456. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29171` → after: `L29171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29171) · [Before (L29171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29171)

```diff
-                                   journey: null !== bp && void 0 !== bp ? bp : null,
+                                   journey: null !== fY && void 0 !== fY ? fY : null,
```

#### 2457. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29198` → after: `L29198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29198) · [Before (L29198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29198)

```diff
-                                   isCodeInPlaceOpen: null === Sp ? !0 === Cp : Qi(Sp),
+                                   isCodeInPlaceOpen: null === LY ? !0 === FY : ax(LY),
```

#### 2458. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29212` → after: `L29212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29212) · [Before (L29212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29212)

```diff
-                                 pp.length > 0 && console.info(`The Studio AI answer cited ${pp.length} statistics Studio doesn't have, which are left out`, pp)
+                                 YY.length > 0 && console.info(`The Studio AI answer cited ${YY.length} statistics Studio doesn't have, which are left out`, YY)
```

#### 2459. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29216` → after: `L29216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29216) · [Before (L29216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29216)

```diff
-                                   children: 1 === Ep ? Xp("Studio left out 1 idea that doesn't fit your game.") : `${Xp("Studio left out")} ${Ep} ${Xp("ideas that don't fit your game")}.`
+                                   children: 1 === MY ? iY("Studio left out 1 idea that doesn't fit your game.") : `${iY("Studio left out")} ${MY} ${iY("ideas that don't fit your game")}.`
```

#### 2460. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29225` → after: `L29225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29225) · [Before (L29225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29225)

```diff
-                                 po = null !== (op = null !== Cp && void 0 !== Cp ? Cp : null === xp || void 0 === xp ? void 0 : xp.sections.some((pp => "fixFirst" === pp.key && pp.heading === Ja("fixFirst", !0)))) && void 0 !== op && op,
+                                 kY = null !== (QY = null !== FY && void 0 !== FY ? FY : null === sY || void 0 === sY ? void 0 : sY.sections.some((YY => "fixFirst" === YY.key && YY.heading === rV("fixFirst", !0)))) && void 0 !== QY && QY,
```

#### 2461. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29232` → after: `L29232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29232) · [Before (L29232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29232)

```diff
-                                 Zo = pp => 0 === Hq(pp).length ? pp : uq(pp),
+                                 bQ = YY => 0 === so(YY).length ? YY : no(YY),
```

#### 2462. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29235` → after: `L29235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29235) · [Before (L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29235)

```diff
-                                 Oo = null !== (gp = null === zo || void 0 === zo ? void 0 : zo.nextChange) && void 0 !== gp ? gp : null,
+                                 vQ = null !== (bY = null === HQ || void 0 === HQ ? void 0 : HQ.nextChange) && void 0 !== bY ? bY : null,
```

#### 2463. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29248` → after: `L29248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29248) · [Before (L29248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29248)

```diff
-                               const ao = null !== jp && void 0 !== jp ? jp : [],
+                               const BQ = null !== CY && void 0 !== CY ? CY : [],
```

#### 2464. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29250` → after: `L29250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29250) · [Before (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29250)

```diff
-                                 Io = null !== Qp && void 0 !== Qp ? Qp : xp,
+                                 yQ = null !== nY && void 0 !== nY ? nY : sY,
```

#### 2465. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29252` → after: `L29252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29252) · [Before (L29252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29252)

```diff
-                                 jo = void 0 === bo || bo === To ? zo : Pr(Zo(bo.markdown)),
+                                 ZQ = void 0 === pQ || pQ === lQ ? HQ : Ue(bQ(pQ.markdown)),
```

#### 2466. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29254` → after: `L29254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29254) · [Before (L29254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29254)

```diff
-                                 Co = null !== (Tp = null === jo || void 0 === jo ? void 0 : jo.nextChange) && void 0 !== Tp ? Tp : Oo,
+                                 CQ = null !== (HY = null === ZQ || void 0 === ZQ ? void 0 : ZQ.nextChange) && void 0 !== HY ? HY : vQ,
```

#### 2467. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29259` → after: `L29259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29259) · [Before (L29259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29259)

```diff
-                                 Uo = null === Fp ? [] : zS(Fp, ks(`${xp.summary}\n${null!==(zp=null===To||void 0===To?void 0:To.markdown)&&void 0!==zp?zp:""}`), Sp),
+                                 FQ = null === PY ? [] : lL(PY, cc(`${sY.summary}\n${null!==(vY=null===lQ||void 0===lQ?void 0:lQ.markdown)&&void 0!==vY?vY:""}`), LY),
```

#### 2468. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29270` → after: `L29270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29270) · [Before (L29270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29270)

```diff
-                                 }(null !== Fp && void 0 !== Fp ? Fp : [], null !== Ap && void 0 !== Ap ? Ap : [], Uo, ks(ro)) : [],
+                                 }(null !== PY && void 0 !== PY ? PY : [], null !== rY && void 0 !== rY ? rY : [], FQ, cc(xQ)) : [],
```

#### 2469. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29278` → after: `L29278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29278) · [Before (L29278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29278)

```diff
-                                 So = null === kp ? [] : CR(kp, [...Uo, ...Vo], `${ro}\n${function(pp,op,gp,Zp,Tp,zp){if(null===pp||null===op||!zp.isOlder)return"";const Op=jv(pp,op,gp,zp.constantLines),Dp=null===Op?null:lk(Op,op,Zp);return null===Dp?"":TQ("",ik(Dp,zp.t,Tp))}(Oo,v … [truncated]
+                                 DQ = null === dY ? [] : om(dY, [...FQ, ...KQ], `${xQ}\n${function(YY,QY,bY,lY,HY,vY){if(null===YY||null===QY||!vY.isOlder)return"";const qY=ZA(YY,QY,bY,vY.constantLines),BY=null===qY?null:Vd(qY,QY,lY);return null===BY?"":qM("",Cd(BY,vY.t,HY))}(vQ,A … [truncated]
```

#### 2470. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29284-L29285` → after: `L29284-L29285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29284-L29285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29284-L29285) · [Before (L29284-L29285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29284-L29285)

```diff
-                                     zp = new RegExp(`(?:${BO(pp.players)}|${Math.round(pp.players)})(?![\\d]|[,.]\\d|\\s*%)`),
-                                     Op = (0, fz.f)(op, zp, (0, fz.h)("\\d,.")).length > 0;
+                                     vY = new RegExp(`(?:${qq(YY.players)}|${Math.round(YY.players)})(?![\\d]|[,.]\\d|\\s*%)`),
+                                     qY = (0, Xv.f)(QY, vY, (0, Xv.k)("\\d,.")).length > 0;
```

#### 2471. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29295` → after: `L29295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29295) · [Before (L29295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29295)

```diff
-                                     parts: [`${gp("Of the")} ${BO(pp.fromPlayers)} ${gp("players who got to")} ${pp.step}, ${Tp} ${gp("later had")} `, {
+                                     parts: [`${bY("Of the")} ${qq(YY.fromPlayers)} ${bY("players who got to")} ${YY.step}, ${HY} ${bY("later had")} `, {
```

#### 2472. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29297` → after: `L29297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29297) · [Before (L29297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29297)

```diff
-                                     }, ` ${gp("this week")} `, Zp]
+                                     }, ` ${bY("this week")} `, lY]
```

#### 2473. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29301` → after: `L29301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29301) · [Before (L29301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29301)

```diff
-                                     parts: [`${gp("Of the")} ${BO(pp.fromPlayers)} ${gp("players who reached")} ${pp.step}, ${Tp} ${gp("later had")} `, {
+                                     parts: [`${bY("Of the")} ${qq(YY.fromPlayers)} ${bY("players who reached")} ${YY.step}, ${HY} ${bY("later had")} `, {
```

#### 2474. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29303` → after: `L29303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29303) · [Before (L29303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29303)

```diff
-                                     }, ` (${zp}%, ${gp("past week")}) `, Zp]
+                                     }, ` (${vY}%, ${bY("past week")}) `, lY]
```

#### 2475. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29311` → after: `L29311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29311) · [Before (L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29311)

```diff
-                                 so = [...vo, ...(null !== (Op = null === Ro || void 0 === Ro ? void 0 : Ro.rows) && void 0 !== Op ? Op : []).map((pp => {
+                                 PQ = [...eQ, ...(null !== (qY = null === GQ || void 0 === GQ ? void 0 : GQ.rows) && void 0 !== qY ? qY : []).map((YY => {
```

#### 2476. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29323` → after: `L29323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29323) · [Before (L29323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29323)

```diff
-                                   return Zp.slice(0, "young" === gp ? yR : AR)
+                                   return lY.slice(0, "young" === bY ? rm : Pm)
```

#### 2477. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29346` → after: `L29346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29346) · [Before (L29346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29346)

```diff
-                                   return null !== (gp = pp.find((pp => !Zp.includes(pp.eventType) && !HU(pp, op)))) && void 0 !== gp ? gp : null
+                                   return null !== (bY = YY.find((YY => !lY.includes(YY.eventType) && !NK(YY, QY)))) && void 0 !== bY ? bY : null
```

#### 2478. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29360-L29361` → after: `L29360-L29361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29360-L29361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29360-L29361) · [Before (L29360-L29361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29360-L29361)

```diff
-                                       const op = [`${aO(pp.said)} ${gp("in your description")}`],
-                                         Dp = null === Op.category ? "" : ` ${gp("in")} ${Op.category}`;
+                                       const QY = [`${vq(YY.said)} ${bY("in your description")}`],
+                                         BY = null === qY.category ? "" : ` ${bY("in")} ${qY.category}`;
```

#### 2479. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29364` → after: `L29364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29364) · [Before (L29364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29364)

```diff
-                                         parts: [`${BO(Op.players)} ${gp("players got to")} ${Op.step} ${zp}, ${gp("of")} ${BO(Op.first.players)} ${gp("who got to")} ${Op.first.name}${Dp} `, Tp]
+                                         parts: [`${qq(qY.players)} ${bY("players got to")} ${qY.step} ${vY}, ${bY("of")} ${qq(qY.first.players)} ${bY("who got to")} ${qY.first.name}${BY} `, HY]
```

#### 2480. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29366` → after: `L29366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29366) · [Before (L29366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29366)

```diff
-                                       const ap = null === Op.before ? "" : `, ${BO(Op.before.players)} \u2192 ${BO(Op.players)} ${gp("from")} ${Op.before.name}`;
+                                       const VY = null === qY.before ? "" : `, ${qq(qY.before.players)} \u2192 ${qq(qY.players)} ${bY("from")} ${qY.before.name}`;
```

#### 2481. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29369` → after: `L29369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29369) · [Before (L29369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29369)

```diff
-                                         parts: [`${BO(Op.players)} ${gp("of the")} ${BO(Op.first.players)} ${gp("players who reached")} ${Op.first.name} ${gp("got to")} ${Op.step}${ap}${Dp} (${zp}) `, Tp]
+                                         parts: [`${qq(qY.players)} ${bY("of the")} ${qq(qY.first.players)} ${bY("players who reached")} ${qY.first.name} ${bY("got to")} ${qY.step}${VY}${BY} (${vY}) `, HY]
```

#### 2482. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29373` → after: `L29373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29373) · [Before (L29373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29373)

```diff
-                                       const op = "" === Op.category ? "" : ` ${gp("in")} ${Op.category}`,
+                                       const QY = "" === qY.category ? "" : ` ${bY("in")} ${qY.category}`,
```

#### 2483. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29376-L29378` → after: `L29376-L29378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29376-L29378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29376-L29378) · [Before (L29376-L29378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29376-L29378)

```diff
-                                         label: [`${aO(qO(Op.death))} ${gp("in your description")}`],
-                                         parts: [`${BO(Op.count)} ${gp("of the")} ${BO(Op.total)} ${gp("deaths")}${op} ${zp} ${gp("were")} `, {
-                                           code: `${pp.eventType}: ${Op.death}`
+                                         label: [`${vq(Zq(qY.death))} ${bY("in your description")}`],
+                                         parts: [`${qq(qY.count)} ${bY("of the")} ${qq(qY.total)} ${bY("deaths")}${QY} ${vY} ${bY("were")} `, {
+                                           code: `${YY.eventType}: ${qY.death}`
```

#### 2484. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29383` → after: `L29383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29383) · [Before (L29383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29383)

```diff
-                                       const op = [`${aO(pp.saidAll.join(` ${gp("and")} `))} ${gp("in your description")}`],
+                                       const QY = [`${vq(YY.saidAll.join(` ${bY("and")} `))} ${bY("in your description")}`],
```

#### 2485. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29389` → after: `L29389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29389) · [Before (L29389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29389)

```diff
-                                           return `${""===zp?pp.eventType:zp}: ${BO(Op)}${0===Tp||Zp?` ${gp("players")}`:""}`
+                                           return `${""===vY?YY.eventType:vY}: ${qq(qY)}${0===HY||lY?` ${bY("players")}`:""}`
```

#### 2486. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29395` → after: `L29395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29395) · [Before (L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29395)

```diff
-                                         } = Op.values[0], Bp = Zp ? `${BO(ap)} ${gp("players so far")}` : `${BO(ap)} ${gp("players sent it")} ${zp}`, Ip = "" === Dp ? pp.eventType : `${pp.eventType}: ${Dp}`;
+                                         } = qY.values[0], yY = lY ? `${qq(VY)} ${bY("players so far")}` : `${qq(VY)} ${bY("players sent it")} ${vY}`, pY = "" === BY ? YY.eventType : `${YY.eventType}: ${BY}`;
```

#### 2487. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29398` → after: `L29398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29398) · [Before (L29398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29398)

```diff
-                                           parts: [`${gp("your")} `, {
+                                           parts: [`${bY("your")} `, {
```

#### 2488. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29400` → after: `L29400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29400) · [Before (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29400)

```diff
-                                           }, ` ${gp("event")}: ${Bp} `, Tp]
+                                           }, ` ${bY("event")}: ${yY} `, HY]
```

#### 2489. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29405` → after: `L29405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29405) · [Before (L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29405)

```diff
-                                         parts: [`${gp("your")} `, {
+                                         parts: [`${bY("your")} `, {
```

#### 2490. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29407` → after: `L29407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29407) · [Before (L29407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29407)

```diff
-                                         }, ` ${gp("event")}: ${Dp.join(", ")} (${zp}) `, Tp]
+                                         }, ` ${bY("event")}: ${BY.join(", ")} (${vY}) `, HY]
```

#### 2491. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29430` → after: `L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29430) · [Before (L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29430)

```diff
-                                   return "young" !== Zp && ("noEvents" === pp.thin.kind ? op.length > 0 || gp : "medium" !== Zp)
+                                   return "young" !== lY && ("noEvents" === YY.thin.kind ? QY.length > 0 || bY : "medium" !== lY)
```

#### 2492. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29444` → after: `L29444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29444) · [Before (L29444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29444)

```diff
-                                     className: `StudioAiAnswerSection StudioAiAnswerSection-${pp.key}`,
+                                     className: `StudioAiAnswerSection StudioAiAnswerSection-${YY.key}`,
```

#### 2493. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29490` → after: `L29490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29490) · [Before (L29490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29490)

```diff
-                                 }(Oo, (0, dr.F)(Zo(to.markdown))) : null;
+                                 }(vQ, (0, De.z)(bQ(MQ.markdown))) : null;
```

#### 2494. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29499` → after: `L29499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29499) · [Before (L29499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29499)

```diff
-                                   const pp = OM((0, dr.F)(Zo(Zp.markdown)));
+                                   const YY = vg((0, De.z)(bQ(lY.markdown)));
```

#### 2495. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29511` → after: `L29511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29511) · [Before (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29511)

```diff
-                                     then: null !== (No = null === eo || void 0 === eo ? void 0 : eo.idea) && void 0 !== No ? No : null,
+                                     then: null !== (RQ = null === aQ || void 0 === aQ ? void 0 : aQ.idea) && void 0 !== RQ ? RQ : null,
```

#### 2496. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29513-L29514` → after: `L29513-L29514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29513-L29514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29513-L29514) · [Before (L29513-L29514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29513-L29514)

```diff
-                                   }, null !== oo && void 0 !== oo ? oo : ""), null !== qo && void 0 !== qo ? qo : zo.rest)
-                                 } else uo && "tryNext" === Zp.key ? ho(Zp, null, (0, dr.F)(Zo(Zp.markdown)), null === eo) : Eo(Yo(Zp, Rx(Zo(Zp.markdown), fp)));
+                                   }, null !== YQ && void 0 !== YQ ? YQ : ""), null !== fQ && void 0 !== fQ ? fQ : HQ.rest)
+                                 } else EQ && "tryNext" === lY.key ? nQ(lY, null, (0, De.z)(bQ(lY.markdown)), null === aQ) : sQ(UQ(lY, Pn(bQ(lY.markdown), RY)));
```

#### 2497. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29564-L29567` → after: `L29564-L29567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29564-L29567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29564-L29567) · [Before (L29564-L29567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29564-L29567)

```diff
-                             var jQ = gp(762),
-                               qQ = gp(1531),
-                               CQ = gp(9088),
-                               iQ = gp(1446);
+                             var FM = bY(720),
+                               xM = bY(1521),
+                               KM = bY(9263),
+                               eM = bY(1447);
```

#### 2498. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29575` → after: `L29575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29575) · [Before (L29575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29575)

```diff
-                                   const Tp = (0, Fa.g)(UQ, op);
+                                   const HY = (0, AV.f)(DM, QY);
```

#### 2499. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29579` → after: `L29579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29579) · [Before (L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29579)

```diff
-                                     } = await ip.d.getStudioAiGameServer(this.userContext, Tp.signal);
+                                     } = await xY.c.getStudioAiGameServer(this.userContext, HY.signal);
```

#### 2500. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29584-L29585` → after: `L29584-L29585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29584-L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29584-L29585) · [Before (L29584-L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29584-L29585)

```diff
-                                     if (op.aborted) throw (0, Fa.d)(op);
-                                     if (Zp >= 1 || Tp.signal.aborted || gp instanceof jQ.b && 435 === gp.httpCode) return console.warn("Studio AI: the game server couldn't answer", gp), {
+                                     if (QY.aborted) throw (0, AV.e)(QY);
+                                     if (lY >= 1 || HY.signal.aborted || bY instanceof FM.d && 435 === bY.httpCode) return console.warn("Studio AI: the game server couldn't answer", bY), {
```

#### 2501. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29598` → after: `L29598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29598) · [Before (L29598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29598)

```diff
-                                 const gp = (0, Fa.g)(UQ, op);
+                                 const bY = (0, AV.f)(DM, QY);
```

#### 2502. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29602` → after: `L29602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29602) · [Before (L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29602)

```diff
-                                   if (op.aborted) throw (0, Fa.d)(op);
+                                   if (QY.aborted) throw (0, AV.e)(QY);
```

#### 2503. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29611-L29613` → after: `L29611-L29613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29611-L29613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29611-L29613) · [Before (L29611-L29613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29611-L29613)

```diff
-                                 const Tp = qQ.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(CQ.f.hostFor(pp));
-                                 if (Tp.isError()) throw new Error(`Studio AI: ${Tp.asError().message}`);
-                                 const zp = `${qQ.clientSideServerUrls.getHttpUrlFromWebSocketUrl(Tp.getValue())}/studio-ai/ask`,
+                                 const HY = xM.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(KM.g.hostFor(YY));
+                                 if (HY.isError()) throw new Error(`Studio AI: ${HY.asError().message}`);
+                                 const vY = `${xM.clientSideServerUrls.getHttpUrlFromWebSocketUrl(HY.getValue())}/studio-ai/ask`,
```

#### 2504. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29672` → after: `L29672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29672) · [Before (L29672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29672)

```diff
-                                 return console.error(`The Studio AI export couldn't load ${op}`, Zp), pp.push(op), null
+                                 return console.error(`The Studio AI export couldn't load ${QY}`, lY), YY.push(QY), null
```

#### 2505. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29771` → after: `L29771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29771) · [Before (L29771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29771)

```diff
-                                     events: null !== (Zp = null === Dp || void 0 === Dp ? void 0 : Dp.events) && void 0 !== Zp ? Zp : []
+                                     events: null !== (lY = null === BY || void 0 === BY ? void 0 : BY.events) && void 0 !== lY ? lY : []
```

#### 2506. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29774` → after: `L29774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29774) · [Before (L29774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29774)

```diff
-                               return zp.length > 0 && pp.push(1 === zp.length ? zp[0] : `event heatmaps in ${zp.length} game categories`), Op
+                               return vY.length > 0 && YY.push(1 === vY.length ? vY[0] : `event heatmaps in ${vY.length} game categories`), qY
```

#### 2507. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29805` → after: `L29805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29805) · [Before (L29805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29805)

```diff
-                               if (null === (0, Dp.g)(Tp)) return null;
+                               if (null === (0, BY.j)(HY)) return null;
```

#### 2508. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29807` → after: `L29807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29807) · [Before (L29807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29807)

```diff
-                               return null !== zp && null === zp.digest && "isMissing" in zp && !0 === zp.isMissing && pp.push(tq), null !== (Zp = null === zp || void 0 === zp ? void 0 : zp.digest) && void 0 !== Zp ? Zp : null
+                               return null !== vY && null === vY.digest && "isMissing" in vY && !0 === vY.isMissing && YY.push(So), null !== (lY = null === vY || void 0 === vY ? void 0 : vY.digest) && void 0 !== lY ? lY : null
```

#### 2509. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29868` → after: `L29868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29868) · [Before (L29868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29868)

```diff
-                               } = (0, qp.D)(), [ip, Up] = (0, Zp.useState)(!0), [rp, dp] = (0, Zp.useState)(!1), vp = rp || ip, Sp = (0, Zp.useRef)(null), Rp = null === gp;
+                               } = (0, oY.B)(), [xY, KY] = (0, lY.useState)(!0), [eY, DY] = (0, lY.useState)(!1), AY = eY || xY, LY = (0, lY.useRef)(null), mY = null === bY;
```

#### 2510. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29880` → after: `L29880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29880) · [Before (L29880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29880)

```diff
-                               }), [gp, bp]), (0, Lp.jsxs)(Vo.b, {
+                               }), [bY, fY]), (0, wY.jsxs)(KQ.c, {
```

#### 2511. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29936` → after: `L29936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29936) · [Before (L29936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29936)

```diff
-                                 if (op.aborted) return void Zp((0, Fa.d)(op));
+                                 if (QY.aborted) return void lY((0, AV.e)(QY));
```

#### 2512. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29938` → after: `L29938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29938) · [Before (L29938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29938)

```diff
-                                     clearTimeout(zp), Zp((0, Fa.d)(op))
+                                     clearTimeout(vY), lY((0, AV.e)(QY))
```

#### 2513. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29957` → after: `L29957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29957) · [Before (L29957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29957)

```diff
-                               return `${pp.ageBand}|${pp.gameTier}`
+                               return `${YY.ageBand}|${YY.gameTier}`
```

#### 2514. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29978` → after: `L29978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29978) · [Before (L29978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29978)

```diff
-                               } = (0, qp.D)(), {
+                               } = (0, oY.B)(), {
```

#### 2515. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L29981` → after: `L29981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L29981) · [Before (L29981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L29981)

```diff
-                               } = (0, Cp.d)(), [lp, bp] = (0, Zp.useState)(null), [jp, ip] = (0, Zp.useState)(null), [Up, rp] = (0, Zp.useState)(null), [vp, Sp] = (0, Zp.useState)(null), [Rp, Fp] = (0, Zp.useState)("asking"), [Ap, yp] = (0, Zp.useState)(0), sp = (0, Zp.useRef)(nu … [truncated]
+                               } = (0, FY.c)(), [ZY, fY] = (0, lY.useState)(null), [CY, xY] = (0, lY.useState)(null), [KY, eY] = (0, lY.useState)(null), [AY, LY] = (0, lY.useState)(null), [mY, PY] = (0, lY.useState)("asking"), [rY, jY] = (0, lY.useState)(0), cY = (0, lY.useRef)(nu … [truncated]
```

#### 2516. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30006` → after: `L30006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30006) · [Before (L30006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30006)

```diff
-                                 }(new dQ(Bp), mp, op.edges.length > 0 ? op : null).then((op => {
+                                 }(new AM(yY), uY, QY.edges.length > 0 ? QY : null).then((QY => {
```

#### 2517. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30023` → after: `L30023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30023) · [Before (L30023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30023)

```diff
-                                 cp = null !== jp && void 0 !== jp ? jp : Wp,
+                                 WY = null !== CY && void 0 !== CY ? CY : OY,
```

#### 2518. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30038` → after: `L30038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30038) · [Before (L30038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30038)

```diff
-                                     worldCode: null !== (gp = null === pp || void 0 === pp ? void 0 : pp.worldCode) && void 0 !== gp ? gp : null,
+                                     worldCode: null !== (bY = null === YY || void 0 === YY ? void 0 : YY.worldCode) && void 0 !== bY ? bY : null,
```

#### 2519. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30043` → after: `L30043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30043) · [Before (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30043)

```diff
-                                     weeklyPlayers: null !== (Zp = null === pp || void 0 === pp || null === (Tp = pp.stats) || void 0 === Tp ? void 0 : Tp.rankingWindow.uniquePlayers) && void 0 !== Zp ? Zp : null,
+                                     weeklyPlayers: null !== (lY = null === YY || void 0 === YY || null === (HY = YY.stats) || void 0 === HY ? void 0 : HY.rankingWindow.uniquePlayers) && void 0 !== lY ? lY : null,
```

#### 2520. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30055` → after: `L30055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30055) · [Before (L30055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30055)

```diff
-                                   return JSON.stringify([mi, pp.gameAnalyticsId, pp.name, null !== (gp = pp.genre) && void 0 !== gp ? gp : null, null !== (Zp = pp.description) && void 0 !== Zp ? Zp : null, pp.gameUpdatedAt, null === pp.ranks, null !== op && void 0 !== op ? op : " … [truncated]
+                                   return JSON.stringify([Ox, YY.gameAnalyticsId, YY.name, null !== (bY = YY.genre) && void 0 !== bY ? bY : null, null !== (lY = YY.description) && void 0 !== lY ? lY : null, YY.gameUpdatedAt, null === YY.ranks, null !== QY && void 0 !== QY ? QY : " … [truncated]
```

#### 2521. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30061` → after: `L30061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30061) · [Before (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30061)

```diff
-                                   Tp = null !== (pp = null === Zp || void 0 === Zp ? void 0 : Zp.ageBand) && void 0 !== pp ? pp : null,
+                                   HY = null !== (YY = null === lY || void 0 === lY ? void 0 : lY.ageBand) && void 0 !== YY ? YY : null,
```

#### 2522. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30063` → after: `L30063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30063) · [Before (L30063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30063)

```diff
-                                   Op = void 0 !== (null === gp || void 0 === gp ? void 0 : gp.numbersKey) && gp.numbersKey === Hp ? Pp : null;
+                                   qY = void 0 !== (null === bY || void 0 === bY ? void 0 : bY.numbersKey) && bY.numbersKey === NY ? UY : null;
```

#### 2523. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30066` → after: `L30066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30066) · [Before (L30066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30066)

```diff
-                                     trackLines: null !== (op = gp.trackLines) && void 0 !== op ? op : null,
+                                     trackLines: null !== (QY = bY.trackLines) && void 0 !== QY ? QY : null,
```

#### 2524. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30076` → after: `L30076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30076) · [Before (L30076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30076)

```diff
-                                   }) ? gp : null;
+                                   }) ? bY : null;
```

#### 2525. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30095` → after: `L30095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30095) · [Before (L30095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30095)

```diff
-                                     trackLines: null !== (gp = pp.trackLines) && void 0 !== gp ? gp : null,
+                                     trackLines: null !== (bY = YY.trackLines) && void 0 !== bY ? bY : null,
```

#### 2526. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30101` → after: `L30101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30101) · [Before (L30101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30101)

```diff
-                                   })) : console.warn(`Studio AI couldn't repair its answer (${Tp.outcome}), so the first one stays`) : vU(Qp)
+                                   })) : console.warn(`Studio AI couldn't repair its answer (${HY.outcome}), so the first one stays`) : AK(nY)
```

#### 2527. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30127` → after: `L30127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30127) · [Before (L30127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30127)

```diff
-                                       console.warn(`Studio AI couldn't answer (${op.outcome}), so it will ask again in a minute`), await cQ(nQ, Ip.signal)
+                                       console.warn(`Studio AI couldn't answer (${QY.outcome}), so it will ask again in a minute`), await EM(uM, pY.signal)
```

#### 2528. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30137` → after: `L30137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30137) · [Before (L30137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30137)

```diff
-                               const Ep = null !== (op = null === Up || void 0 === Up ? void 0 : Up.text) && void 0 !== op ? op : null;
+                               const MY = null !== (QY = null === KY || void 0 === KY ? void 0 : KY.text) && void 0 !== QY ? QY : null;
```

#### 2529. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30141` → after: `L30141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30141) · [Before (L30141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30141)

```diff
-                               const hp = pp => `${ap(ti[pp.ageBand])}, ${ap(fi.get(pp.gameTier))}`,
+                               const aY = YY => `${VY(Tx[YY.ageBand])}, ${VY(Sx.get(YY.gameTier))}`,
```

#### 2530. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30150` → after: `L30150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30150) · [Before (L30150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30150)

```diff
-                                     label: Zp ? `${hp(gp)} (${ap("estimate")})` : hp(gp)
+                                     label: lY ? `${aY(bY)} (${VY("estimate")})` : aY(bY)
```

#### 2531. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30165` → after: `L30165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30165) · [Before (L30165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30165)

```diff
-                                 text: null !== (gp = null === Up || void 0 === Up ? void 0 : Up.text) && void 0 !== gp ? gp : null,
+                                 text: null !== (bY = null === KY || void 0 === KY ? void 0 : KY.text) && void 0 !== bY ? bY : null,
```

#### 2532. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30170` → after: `L30170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30170) · [Before (L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30170)

```diff
-                                     trackLines: null !== (gp = null === Up || void 0 === Up ? void 0 : Up.trackLines) && void 0 !== gp ? gp : null,
+                                     trackLines: null !== (bY = null === KY || void 0 === KY ? void 0 : KY.trackLines) && void 0 !== bY ? bY : null,
```

#### 2533. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30173-L30175` → after: `L30173-L30175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30173-L30175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30173-L30175) · [Before (L30173-L30175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30173-L30175)

```diff
-                                     ageBand: null !== (Zp = null === cp || void 0 === cp ? void 0 : cp.ageBand) && void 0 !== Zp ? Zp : null,
-                                     checkedNumbers: null !== (Tp = null === Up || void 0 === Up || null === (zp = Up.checks) || void 0 === zp ? void 0 : zp.checkedNumbers) && void 0 !== Tp ? Tp : null,
-                                     numberFacts: null !== (Dp = null === Up || void 0 === Up || null === (ap = Up.checks) || void 0 === ap ? void 0 : ap.numberFacts) && void 0 !== Dp ? Dp : null,
+                                     ageBand: null !== (lY = null === WY || void 0 === WY ? void 0 : WY.ageBand) && void 0 !== lY ? lY : null,
+                                     checkedNumbers: null !== (HY = null === KY || void 0 === KY || null === (vY = KY.checks) || void 0 === vY ? void 0 : vY.checkedNumbers) && void 0 !== HY ? HY : null,
+                                     numberFacts: null !== (BY = null === KY || void 0 === KY || null === (VY = KY.checks) || void 0 === VY ? void 0 : VY.numberFacts) && void 0 !== BY ? BY : null,
```

#### 2534. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30213` → after: `L30213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30213) · [Before (L30213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30213)

```diff
-                                       value: null === cp ? ep : tp.find((pp => pp.value === wQ(cp))),
+                                       value: null === WY ? TY : XY.find((YY => YY.value === NM(WY))),
```

#### 2535. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30228` → after: `L30228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30228) · [Before (L30228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30228)

```diff
-                                       }), `${xp} - AI prompts.zip`)
+                                       }), `${sY} - AI prompts.zip`)
```

#### 2536. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30240` → after: `L30240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30240) · [Before (L30240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30240)

```diff
-                                       }), `${xp} - AI prompt.md`), void 0 !== navigator.clipboard && navigator.clipboard.writeText(pp).then((() => {
+                                       }), `${sY} - AI prompt.md`), void 0 !== navigator.clipboard && navigator.clipboard.writeText(YY).then((() => {
```

#### 2537. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30250-L30252` → after: `L30250-L30252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30250-L30252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30250-L30252) · [Before (L30250-L30252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30250-L30252)

```diff
-                             var uQ = gp(2871),
-                               YQ = gp(7541),
-                               xQ = gp(2050);
+                             var nM = bY(2793),
+                               MM = bY(7581),
+                               aM = bY(1991);
```

#### 2538. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30295` → after: `L30295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30295) · [Before (L30295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30295)

```diff
-                               } = (0, qp.D)(), {
+                               } = (0, oY.B)(), {
```

#### 2539. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30298-L30299` → after: `L30298-L30299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30298-L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30298-L30299) · [Before (L30298-L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30298-L30299)

```diff
-                               } = (0, Cp.d)(), [Bp, Ip] = (0, Zp.useState)(!1), [lp, bp] = (0, Zp.useState)(""), [Up, rp] = (0, Zp.useState)(""), [Rp, Fp] = (0, Zp.useState)(null), [Ap, yp] = (0, Zp.useState)(!1), Jp = (0, Zp.useRef)(null), kp = (0, Zp.useRef)(null), Mp = (0, Zp. … [truncated]
-                               (0, uQ.b)(Jp, (() => {
+                               } = (0, FY.c)(), [yY, pY] = (0, lY.useState)(!1), [ZY, fY] = (0, lY.useState)(""), [KY, eY] = (0, lY.useState)(""), [mY, PY] = (0, lY.useState)(null), [rY, jY] = (0, lY.useState)(!1), hY = (0, lY.useRef)(null), dY = (0, lY.useRef)(null), gY = (0, lY. … [truncated]
+                               (0, nM.e)(hY, (() => {
```

#### 2540. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30313` → after: `L30313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30313) · [Before (L30313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30313)

```diff
-                                 Mp.current = pp, yp(!1), ip.d.getPublishedGamePreviews(Op, {
+                                 gY.current = YY, jY(!1), xY.c.getPublishedGamePreviews(qY, {
```

#### 2541. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30323` → after: `L30323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30323) · [Before (L30323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30323)

```diff
-                                   firstPartyGameNames: np ? jp.d : void 0
+                                   firstPartyGameNames: zY ? CY.b : void 0
```

#### 2542. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30334-L30336` → after: `L30334-L30336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30334-L30336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30334-L30336) · [Before (L30334-L30336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30334-L30336)

```diff
-                                       gameAnalyticsId: (0, Dp.e)(gp, !0),
-                                       name: (0, xQ.p)(gp, op),
-                                       thumbnail: (0, Lp.jsx)(YQ.e, {
+                                       gameAnalyticsId: (0, BY.i)(bY, !0),
+                                       name: (0, aM.q)(bY, QY),
+                                       thumbnail: (0, wY.jsx)(MM.c, {
```

#### 2543. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30345` → after: `L30345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30345) · [Before (L30345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30345)

```diff
-                                     gameAnalyticsId: (0, Dp.c)(gp.schematicId),
+                                     gameAnalyticsId: (0, BY.e)(bY.schematicId),
```

#### 2544. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30347` → after: `L30347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30347) · [Before (L30347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30347)

```diff
-                                     thumbnail: (0, Lp.jsx)(Sp.e, {
+                                     thumbnail: (0, wY.jsx)(LY.c, {
```

#### 2545. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30376` → after: `L30376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30376) · [Before (L30376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30376)

```diff
-                                 }), Bp && (0, Lp.jsxs)(Vo.b, {
+                                 }), yY && (0, wY.jsxs)(KQ.c, {
```

#### 2546. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30444-L30445` → after: `L30444-L30445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30444-L30445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30444-L30445) · [Before (L30444-L30445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30444-L30445)

```diff
-                               } = (0, qp.D)(), ap = function(pp) {
-                                 return Gg.c.map((op => ({
+                               } = (0, oY.B)(), VY = function(YY) {
+                                 return ub.b.map((QY => ({
```

#### 2547. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30459` → after: `L30459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30459) · [Before (L30459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30459)

```diff
-                                 }), (0, Lp.jsx)(Hp.c, {
+                                 }), (0, wY.jsx)(NY.d, {
```

#### 2548. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30481` → after: `L30481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30481) · [Before (L30481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30481)

```diff
-                             var fQ = gp(9105);
+                             var kM = bY(9279);
```

#### 2549. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30495` → after: `L30495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30495) · [Before (L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30495)

```diff
-                               return gp >= 1 ? `${gp} day${1===gp?"":"s"}` : op >= 1 ? `${op} hour${1===op?"":"s"}` : "less than an hour"
+                               return bY >= 1 ? `${bY} day${1===bY?"":"s"}` : QY >= 1 ? `${QY} hour${1===QY?"":"s"}` : "less than an hour"
```

#### 2550. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30508` → after: `L30508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30508) · [Before (L30508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30508)

```diff
-                               } = (0, qp.D)(), {
+                               } = (0, oY.B)(), {
```

#### 2551. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30511` → after: `L30511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30511) · [Before (L30511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30511)

```diff
-                               } = (0, fQ.g)(), [jp, Cp] = (0, Zp.useState)(null), [Up, rp] = (0, Zp.useState)(!1), [vp, Sp] = (0, Zp.useState)(Date.now());
+                               } = (0, kM.d)(), [CY, FY] = (0, lY.useState)(null), [KY, eY] = (0, lY.useState)(!1), [AY, LY] = (0, lY.useState)(Date.now());
```

#### 2552. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30514` → after: `L30514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30514) · [Before (L30514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30514)

```diff
-                                 return ip.d.getGameBoostStatus(Bp).then((op => {
+                                 return xY.c.getGameBoostStatus(yY).then((QY => {
```

#### 2553. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30522-L30523` → after: `L30522-L30523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30522-L30523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30522-L30523) · [Before (L30522-L30523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30522-L30523)

```diff
-                               const Rp = null !== (op = null === jp || void 0 === jp ? void 0 : jp.activeBoost) && void 0 !== op ? op : null,
-                                 Fp = (null === Rp || void 0 === Rp ? void 0 : Rp.schematicId) === zp && Rp.endsAt > vp ? Rp : null,
+                               const mY = null !== (QY = null === CY || void 0 === CY ? void 0 : CY.activeBoost) && void 0 !== QY ? QY : null,
+                                 PY = (null === mY || void 0 === mY ? void 0 : mY.schematicId) === vY && mY.endsAt > AY ? mY : null,
```

#### 2554. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30535` → after: `L30535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30535) · [Before (L30535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30535)

```diff
-                               if (null === jp) return (0, Lp.jsxs)(Vo.b, {
+                               if (null === CY) return (0, wY.jsxs)(KQ.c, {
```

#### 2555. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30560` → after: `L30560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30560) · [Before (L30560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30560)

```diff
-                                 }), (0, Lp.jsxs)(dp.d, {
+                                 }), (0, wY.jsxs)(DY.e, {
```

#### 2556. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30574` → after: `L30574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30574) · [Before (L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30574)

```diff
-                                       subtitle: null !== (op = null === pp || void 0 === pp ? void 0 : pp.errorMessageForUser) && void 0 !== op ? op : ""
+                                       subtitle: null !== (QY = null === YY || void 0 === YY ? void 0 : YY.errorMessageForUser) && void 0 !== QY ? QY : ""
```

#### 2557. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30583-L30584` → after: `L30583-L30584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30583-L30584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30583-L30584) · [Before (L30583-L30584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30583-L30584)

```diff
-                                 np = null !== (Tp = null === ap || void 0 === ap ? void 0 : ap.rows.filter((pp => !pp.passed))) && void 0 !== Tp ? Tp : [];
-                               return (0, Lp.jsxs)(Vo.b, {
+                                 zY = null !== (HY = null === VY || void 0 === VY ? void 0 : VY.rows.filter((YY => !YY.passed))) && void 0 !== HY ? HY : [];
+                               return (0, wY.jsxs)(KQ.c, {
```

#### 2558. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30635` → after: `L30635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30635) · [Before (L30635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30635)

```diff
-                                 }), null === Fp && (0, Lp.jsx)(Hp.d, {
+                                 }), null === PY && (0, wY.jsx)(NY.g, {
```

#### 2559. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30650` → after: `L30650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30650) · [Before (L30650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30650)

```diff
-                                         children: null === gp ? op : `${op}: ${gp}`
+                                         children: null === bY ? QY : `${QY}: ${bY}`
```

#### 2560. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30654` → after: `L30654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30654) · [Before (L30654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30654)

```diff
-                                   children: (0, Lp.jsxs)(dp.d, {
+                                   children: (0, wY.jsxs)(DY.e, {
```

#### 2561. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30671` → after: `L30671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30671) · [Before (L30671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30671)

```diff
-                                         !0 === pp && sp(ip.d.startGameBoost(Bp, zp))
+                                         !0 === YY && cY(xY.c.startGameBoost(yY, vY))
```

#### 2562. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30678` → after: `L30678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30678) · [Before (L30678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30678)

```diff
-                                 }), null !== Fp && (0, Lp.jsx)(dp.T, {
+                                 }), null !== PY && (0, wY.jsx)(DY.R, {
```

#### 2563. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30689` → after: `L30689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30689) · [Before (L30689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30689)

```diff
-                                       !0 === pp && sp(ip.d.stopGameBoost(Bp, zp))
+                                       !0 === YY && cY(xY.c.stopGameBoost(yY, vY))
```

#### 2564. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30696-L30700` → after: `L30696-L30700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30696-L30700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30696-L30700) · [Before (L30696-L30700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30696-L30700)

```diff
-                             var gE = gp(9112),
-                               ZE = gp(6917),
-                               TE = gp(6946),
-                               zE = gp(9121);
-                             const OE = (0, Zp.lazy)((() => Promise.all([gp.e(323), gp.e(322)]).then((() => gp(42823))))),
+                             var Ha = bY(9286),
+                               va = bY(6963),
+                               qa = bY(7001),
+                               Ba = bY(9293);
+                             const Va = (0, lY.lazy)((() => Promise.all([bY.e(323), bY.e(322)]).then((() => bY(43074))))),
```

#### 2565. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30714` → after: `L30714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30714) · [Before (L30714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30714)

```diff
-                               } = (0, qp.D)(), [ap, Bp] = (0, np.i)(), Ip = (0, TE.o)();
+                               } = (0, oY.B)(), [VY, yY] = (0, zY.n)(), pY = (0, qa.l)();
```

#### 2566. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30716` → after: `L30716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30716) · [Before (L30716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30716)

```diff
-                                 gp && ZE.b.startNow()
+                                 bY && va.d.startNow()
```

#### 2567. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30718-L30719` → after: `L30718-L30719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30718-L30719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30718-L30719) · [Before (L30718-L30719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30718-L30719)

```diff
-                               const [lp] = (0, Zp.useState)((() => (0, TE.e)() || "replays" === ap.get(DE))), bp = (0, TE.d)(gp, Ip, lp), jp = bp && "on" === Ip, Cp = op ? function(pp, op) {
-                                 return "manage" === pp || "customEvents" === pp || "replays" === pp && op ? pp : aE
+                               const [ZY] = (0, lY.useState)((() => (0, qa.g)() || "replays" === VY.get(ya))), fY = (0, qa.d)(bY, pY, ZY), CY = fY && "on" === pY, FY = QY ? function(YY, QY) {
+                                 return "manage" === YY || "customEvents" === YY || "replays" === YY && QY ? YY : pa
```

#### 2568. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L30724` → after: `L30724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a19cfd7a8acab7395b41f0efe885fadb40a3a850...build/bloxd.io/v5qzeo.0542a4bb#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/v5qzeo.0542a4bb/bundles/bloxd.io/chunks/js/115.js#L30724) · [Before (L30724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a19cfd7a8acab7395b41f0efe885fadb40a3a850/bundles/bloxd.io/chunks/js/115.js#L30724)

```diff
-                                   (0, np.f)(op, DE, pp === aE ? null : pp)
+                                   (0, zY.i)(QY, ya, YY === pa ? null : YY)
```
