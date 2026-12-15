# Changed — Bundle Modifications Report (Part 068 / 143)

- **Updated at**: `2026-12-15T20:42 JST`
- **Part**: `68 / 143` (**447** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c · continued)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 96. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1088) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1088)

```diff
-                   const bY = (0, jY.g)(this.view.state),
+                   const EO = (0, vO.c)(this.view.state),
```

#### 97. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1094-L1099` → after: `L1094-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1094-L1099) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1094-L1099)

```diff
-                   vY.length <= AY.f ? wY.gameBridge.send("sendCodeCollab", {
-                     Vv: AY.b.Push,
-                     yv: qY,
-                     pv: bY,
-                     Cv: vY
-                   }) : (0, zY.postJsonWithMetricsCookiesAndJsonResponse)(`${lY.gsUrl}/code/collab-push`, dY.h["collab-push"].toBuffer({
+                   zO.length <= cO.g ? mO.gameBridge.send("sendCodeCollab", {
+                     gz: cO.d.Push,
+                     wz: nO,
+                     bz: EO,
+                     Rz: zO
+                   }) : (0, oO.postJsonWithMetricsCookiesAndJsonResponse)(`${kO.gsUrl}/code/collab-push`, jO.n["collab-push"].toBuffer({
```

#### 98. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1115-L1116` → after: `L1115-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1115-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1115-L1116) · [Before (L1115-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1115-L1116)

```diff
-                   const YY = (0, jY.g)(this.view.state);
-                   (0, zY.postJsonWithMetricsCookiesAndJsonResponse)(`${lY.gsUrl}/code/collab-pull`, dY.h["collab-pull"].toBuffer({
+                   const OO = (0, vO.c)(this.view.state);
+                   (0, oO.postJsonWithMetricsCookiesAndJsonResponse)(`${kO.gsUrl}/code/collab-pull`, jO.n["collab-pull"].toBuffer({
```

#### 99. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1124)

```diff
-                     this.destroyed || (YY.fullDoc ? gY.n.Rp("codeCollabRejoin", {
+                     this.destroyed || (OO.fullDoc ? sO.l.Bh("codeCollabRejoin", {
```

#### 100. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1143-L1146` → after: `L1143-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1143-L1146) · [Before (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1143-L1146)

```diff
-                     Vv: AY.b.Cursor,
-                     yv: qY,
-                     Kv: QY.anchor,
-                     ev: QY.head
+                     gz: cO.d.Cursor,
+                     wz: nO,
+                     fz: yO.anchor,
+                     Gz: yO.head
```

#### 101. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1150) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1150)

```diff
-                   this.destroyed = !0, gY.n.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
+                   this.destroyed = !0, sO.l.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
```

#### 102. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1153)

```diff
-             return [(0, jY.d)({
+             return [(0, vO.b)({
```

#### 103. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1162) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1162)

```diff
-             const bY = (0, AY.t)(YY);
+             const EO = (0, cO.x)(OO);
```

#### 104. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1179)

```diff
-                 const lY = gY.n.subscribe("codeCollab", (QY => {
+                 const kO = sO.l.subscribe("codeCollab", (yO => {
```

#### 105. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1181)

```diff
-                       if (QY.type === AY.c.RemoteCursor) YY.dispatch({
+                       if (yO.type === cO.e.RemoteCursor) OO.dispatch({
```

#### 106. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1191)

```diff
-                       else if (QY.type === AY.c.Presence) {
+                       else if (yO.type === cO.e.Presence) {
```

#### 107. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1208` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1208) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1208)

```diff
-                   gY.n.unsubscribe(lY), clearInterval(HY)
+                   sO.l.unsubscribe(kO), clearInterval(LO)
```

#### 108. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1221-L1223` → after: `L1221-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1221-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1221-L1223) · [Before (L1221-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1221-L1223)

```diff
-       const zQ = kY ? `plugin-${kY}-${null!==YQ&&void 0!==YQ?YQ:"index.ts"}` : XY ? `collab-${XY.clientID}` : `local-${QY}`;
-       return (0, hQ.jsx)(vY.p, {
-         value: kY ? null !== bQ && void 0 !== bQ ? bQ : "" : bY,
+       const oy = MO ? `plugin-${MO}-${null!==Oy&&void 0!==Oy?Oy:"index.ts"}` : rO ? `collab-${rO.clientID}` : `local-${yO}`;
+       return (0, py.jsx)(zO.s, {
+         value: MO ? null !== Ey && void 0 !== Ey ? Ey : "" : EO,
```

#### 109. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1227)

```diff
-         theme: MY ? xQ : "dark",
+         theme: CO ? by : "dark",
```

#### 110. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1232` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/349.js#L1232) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/349.js#L1232)

```diff
-           CQ.current = YY, FQ.current = null !== (QY = null === XY || void 0 === XY ? void 0 : XY.clientID) && void 0 !== QY ? QY : null, dQ(YY), eQ.current && eQ.current(), DQ.current && (eQ.current = DQ.current(YY))
+           ty.current = OO, wy.current = null !== (yO = null === rO || void 0 === rO ? void 0 : rO.clientID) && void 0 !== yO ? yO : null, jy(OO), Uy.current && Uy.current(), Ry.current && (Uy.current = Ry.current(OO))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (800 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   54795: (YY, QY, bY) => {
+   54429: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L10-L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L11-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L10-L12)

```diff
-       n: () => iQ,
-       q: () => yY,
-       r: () => fQ
+       m: () => HO,
+       q: () => Vy
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L14-L16` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L14-L16) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L14-L16)

```diff
-     var lY = bY(54799),
-       HY = bY(54805),
-       vY = bY(54822);
+     var kO = EO(54431),
+       LO = EO(54439),
+       zO = EO(54454);
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L22)

```diff
-         let QY = (0, vY.fb)(this.state).resolveInner(this.pos, -1);
+         let yO = (0, zO.ab)(this.state).resolveInner(this.pos, -1);
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L53)

```diff
-       return bY && (QY = QY.replace(/\w/g, "")), `[${bY?"\\w":""}${QY.replace(/[^\w\s]/g,"\\$&")}]`
+       return EO && (yO = yO.replace(/\w/g, "")), `[${EO?"\\w":""}${yO.replace(/[^\w\s]/g,"\\$&")}]`
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L85)

```diff
-         for (let QY = (0, vY.fb)(bY.state).resolveInner(bY.pos, -1); QY; QY = QY.parent) {
+         for (let yO = (0, zO.ab)(EO.state).resolveInner(EO.pos, -1); yO; yO = yO.parent) {
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L107)

```diff
-       return HY || vY ? new RegExp(`${HY?"^":""}(?:${lY})${vY?"$":""}`, null !== (bY = YY.flags) && void 0 !== bY ? bY : YY.ignoreCase ? "i" : "") : YY
+       return LO || zO ? new RegExp(`${LO?"^":""}(?:${kO})${zO?"$":""}`, null !== (EO = OO.flags) && void 0 !== EO ? EO : OO.ignoreCase ? "i" : "") : OO
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L127)

```diff
-             range: lY.k.cursor(VY.from + qY + yY.length)
+             range: kO.o.cursor(BO.from + nO + HO.length)
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L141-L142` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L141-L142) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L141-L142)

```diff
-     const KY = lY.F.define(),
-       eY = lY.F.define();
+     const DO = kO.K.define(),
+       UO = kO.K.define();
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L147-L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L147-L148) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L147-L148)

```diff
-           let bY = (0, lY.O)(YY, QY),
-             HY = (0, lY.Q)(bY);
+           let EO = (0, kO.Y)(OO, yO),
+             LO = (0, kO._)(EO);
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L152)

```diff
-           this.folded.push((0, lY.O)(qY == vY ? vY.toLowerCase() : qY, 0)), QY += HY
+           this.folded.push((0, kO.Y)(nO == zO ? zO.toLowerCase() : nO, 0)), yO += LO
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L170-L171` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L170-L171) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L170-L171)

```diff
-           let HY = (0, lY.O)(YY, 0),
-             vY = (0, lY.Q)(HY),
+           let LO = (0, kO.Y)(OO, 0),
+             zO = (0, kO._)(LO),
```

#### 13. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L186-L187` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L186-L187) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L186-L187)

```diff
-             let qY = (0, lY.O)(YY, vY);
-             qY != QY[yY] && qY != bY[yY] || (HY[yY++] = vY), vY += (0, lY.Q)(qY)
+             let nO = (0, kO.Y)(OO, zO);
+             nO != yO[HO] && nO != EO[HO] || (LO[HO++] = zO), zO += (0, kO._)(nO)
```

#### 14. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L200)

```diff
-           let HY = (0, lY.O)(YY, eY);
+           let LO = (0, kO.Y)(OO, UO);
```

#### 15. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L202-L203` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L202-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L202-L203)

```diff
-           let yY, DY = HY < 255 ? HY >= 48 && HY <= 57 || HY >= 97 && HY <= 122 ? 2 : HY >= 65 && HY <= 90 ? 1 : 0 : (yY = (0, lY.$)(HY)) != yY.toLowerCase() ? 1 : yY != yY.toUpperCase() ? 2 : 0;
-           (!eY || 1 == DY && xY || 0 == GY && 0 != DY) && (QY[ZY] == HY || bY[ZY] == HY && (fY = !0) ? qY[ZY++] = eY : qY.length && (KY = !1)), GY = DY, eY += (0, lY.Q)(HY)
+           let HO, RO = LO < 255 ? LO >= 48 && LO <= 57 || LO >= 97 && LO <= 122 ? 2 : LO >= 65 && LO <= 90 ? 1 : 0 : (HO = (0, kO.hb)(LO)) != HO.toLowerCase() ? 1 : HO != HO.toUpperCase() ? 2 : 0;
+           (!UO || 1 == RO && bO || 0 == KO && 0 != RO) && (yO[hO] == LO || EO[hO] == LO && (VO = !0) ? nO[hO++] = UO : nO.length && (DO = !1)), KO = RO, UO += (0, kO._)(LO)
```

#### 16. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L211-L212` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L211-L212) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L211-L212)

```diff
-           let YY = qY + (this.astral ? (0, lY.Q)((0, lY.O)(bY, qY)) : 1);
-           vY && HY[vY - 1] == qY ? HY[vY - 1] = YY : (HY[vY++] = qY, HY[vY++] = YY)
+           let OO = nO + (this.astral ? (0, kO._)((0, kO.Y)(EO, nO)) : 1);
+           zO && LO[zO - 1] == nO ? LO[zO - 1] = OO : (LO[zO++] = nO, LO[zO++] = OO)
```

#### 17. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L228-L229` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L228-L229) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L228-L229)

```diff
-     const AY = lY.r.define({
-       combine: YY => (0, lY.T)(YY, {
+     const cO = kO.s.define({
+       combine: OO => (0, kO.ab)(OO, {
```

#### 18. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L260)

```diff
-       return YY ? QY ? YY + " " + QY : YY : QY
+       return OO ? yO ? OO + " " + yO : OO : yO
```

#### 19. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L264)

```diff
-       let BY, VY, yY = YY.textDirection == HY.f.RTL,
+       let dO, BO, HO = OO.textDirection == LO.e.RTL,
```

#### 20. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L272)

```diff
-       if (pY && CY < Math.min(FY, oY) ? pY = !1 : !pY && oY < Math.min(FY, CY) && (pY = !0), FY <= (pY ? CY : oY)) BY = Math.max(vY.top, Math.min(bY.top, vY.bottom - xY)) - QY.top, VY = Math.min(400, pY ? CY : oY);
+       if (QO && tO < Math.min(wO, gO) ? QO = !1 : !QO && gO < Math.min(wO, tO) && (QO = !0), wO <= (QO ? tO : gO)) dO = Math.max(zO.top, Math.min(EO.top, zO.bottom - bO)) - yO.top, BO = Math.min(400, QO ? tO : gO);
```

#### 21. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L279)

```diff
-         style: `${fY}: ${BY/((QY.bottom-QY.top)/qY.offsetHeight)}px; max-width: ${VY/((QY.right-QY.left)/qY.offsetWidth)}px`,
+         style: `${VO}: ${dO/((yO.bottom-yO.top)/nO.offsetHeight)}px; max-width: ${BO/((yO.right-yO.left)/nO.offsetWidth)}px`,
```

#### 22. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L283)

```diff
-     const PY = lY.F.define();
+     const GO = kO.K.define();
```

#### 23. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L439)

```diff
-           lY.top < bY.top ? YY.scrollTop -= (bY.top - lY.top) / HY : lY.bottom > bY.bottom && (YY.scrollTop += (lY.bottom - bY.bottom) / HY)
+           kO.top < EO.top ? OO.scrollTop -= (EO.top - kO.top) / LO : kO.bottom > EO.bottom && (OO.scrollTop += (kO.bottom - EO.bottom) / LO)
```

#### 24. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L477)

```diff
-             let YY = "string" == typeof VY ? VY : VY.name;
+             let OO = "string" == typeof BO ? BO : BO.name;
```

#### 25. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L530)

```diff
-                 let YY = "string" == typeof QY ? QY : QY.name;
+                 let OO = "string" == typeof yO ? yO : yO.name;
```

#### 26. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L566)

```diff
-               QY && (lY.score += YY["string" == typeof QY ? QY : QY.name])
+               yO && (kO.score += OO["string" == typeof yO ? yO : yO.name])
```

#### 27. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L636)

```diff
-         return this.open ? this.open.attrs : this.active.length ? gY : zY
+         return this.open ? this.open.attrs : this.active.length ? sO : oO
```

#### 28. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L715)

```diff
-         }(lY.validFor, YY.state, HY, vY) ? new tY(this.source, this.explicit, VY, lY, HY, vY) : lY.update && (lY = lY.update(lY, HY, vY, new qY(YY.state, BY, !1))) ? new tY(this.source, this.explicit, VY, lY, lY.from, null !== (bY = lY.to) && void 0 !== bY ? bY : ZY(YY.state)) :  … [truncated]
+         }(kO.validFor, OO.state, LO, zO) ? new qO(this.source, this.explicit, BO, kO, LO, zO) : kO.update && (kO = kO.update(kO, LO, zO, new nO(OO.state, dO, !1))) ? new qO(this.source, this.explicit, BO, kO, kO.from, null !== (EO = kO.to) && void 0 !== EO ? EO : hO(OO.state)) :  … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L725)

```diff
-     const EY = lY.F.define({
+     const xO = kO.K.define({
```

#### 30. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L728)

```diff
-       UY = lY.G.define({
+       NO = kO.M.define({
```

#### 31. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L731)

```diff
-         provide: YY => [HY.fb.from(YY, (YY => YY.tooltip)), HY.i.contentAttributes.from(YY, (YY => YY.attrs))]
+         provide: OO => [LO.lb.from(OO, (OO => OO.tooltip)), LO.i.contentAttributes.from(OO, (OO => OO.attrs))]
```

#### 32. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L750)

```diff
-         "page" == QY && (vY = (0, HY.D)(bY, lY.open.tooltip)) && (qY = Math.max(2, Math.floor(vY.dom.offsetHeight / vY.dom.querySelector("li").offsetHeight) - 1));
+         "page" == yO && (zO = (0, LO.G)(EO, kO.open.tooltip)) && (nO = Math.max(2, Math.floor(zO.dom.offsetHeight / zO.dom.querySelector("li").offsetHeight) - 1));
```

#### 33. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L767)

```diff
-     const aY = HY.p.fromClass(class {
+     const PO = LO.q.fromClass(class {
```

#### 34. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L831)

```diff
-                 qY = new tY(vY.active.source, vY.active.explicit, HY, vY.done, vY.done.from, null !== (YY = vY.done.to) && void 0 !== YY ? YY : lY);
+                 nO = new qO(zO.active.source, zO.active.explicit, LO, zO.done, zO.done.from, null !== (OO = zO.done.to) && void 0 !== OO ? OO : kO);
```

#### 35. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L854)

```diff
-               let bY = QY.open && (0, HY.D)(this.view, QY.open.tooltip);
+               let EO = yO.open && (0, LO.G)(this.view, yO.open.tooltip);
```

#### 36. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L871)

```diff
-       TY = lY.v.highest(HY.i.domEventHandlers({
+       WO = kO.x.highest(LO.i.domEventHandlers({
```

#### 37. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1050-L1051` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1050-L1051) · [Before (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1050-L1051)

```diff
-         let QY = YY.mapPos(this.from, -1, lY.t.TrackDel),
-           bY = YY.mapPos(this.to, 1, lY.t.TrackDel);
+         let yO = OO.mapPos(this.from, -1, kO.u.TrackDel),
+           EO = OO.mapPos(this.to, 1, kO.u.TrackDel);
```

#### 38. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1068)

```diff
-             for (let QY = 0; QY < HY; QY++) bY += YY.facet(vY.V);
+             for (let yO = 0; yO < LO; yO++) EO += OO.facet(zO.T);
```

#### 39. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1076)

```diff
-           TZ: BY
+           zV: dO
```

#### 40. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1089)

```diff
-             for (let QY = 0; QY < bY.length; QY++)(null != YY ? bY[QY].seq == YY : VY && bY[QY].name == VY) && (BY = QY);
+             for (let yO = 0; yO < EO.length; yO++)(null != OO ? EO[yO].seq == OO : BO && EO[yO].name == BO) && (dO = yO);
```

#### 41. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1113)

```diff
-     let YQ = HY.d.widget({
+     let Oy = LO.c.widget({
```

#### 42. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1124)

```diff
-       QQ = HY.d.mark({
+       yy = LO.c.mark({
```

#### 43. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1129` → after: `L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1129) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1129)

```diff
-         this.TZ = YY, this.active = QY, this.deco = HY.d.set(YY.map((YY => (YY.from == YY.to ? YQ : QQ).range(YY.from, YY.to))), !0)
+         this.zV = OO, this.active = yO, this.deco = LO.c.set(OO.map((OO => (OO.from == OO.to ? Oy : yy).range(OO.from, OO.to))), !0)
```

#### 44. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1133) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1133)

```diff
-         for (let bY of this.TZ) {
+         for (let EO of this.zV) {
```

#### 45. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1141` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1141) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1141)

```diff
-         return YY.TZ.every((YY => this.TZ.some((QY => QY.field == this.active && QY.from <= YY.from && QY.to >= YY.to))))
+         return OO.zV.every((OO => this.zV.some((yO => yO.field == this.active && yO.from <= OO.from && yO.to >= OO.to))))
```

#### 46. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1144) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1144)

```diff
-     const lQ = lY.F.define({
+     const ky = kO.K.define({
```

#### 47. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1147-L1148` → after: `L1147-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1147-L1148) · [Before (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1147-L1148)

```diff
-       HQ = lY.F.define(),
-       vQ = lY.G.define({
+       Ly = kO.K.define(),
+       zy = kO.M.define({
```

#### 48. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1153)

```diff
-             if (bY.is(HQ) && YY) return new bQ(YY.TZ, bY.value)
+             if (EO.is(Ly) && OO) return new Ey(OO.zV, EO.value)
```

#### 49. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1157` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1157) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1157)

```diff
-         provide: YY => HY.i.cl.from(YY, (YY => YY ? YY.deco : HY.d.none))
+         provide: OO => LO.i.ik.from(OO, (OO => OO ? OO.deco : LO.c.none))
```

#### 50. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1161` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1161) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1161)

```diff
-       return lY.k.create(YY.filter((YY => YY.field == QY)).map((YY => lY.k.range(YY.from, YY.to))))
+       return kO.o.create(OO.filter((OO => OO.field == yO)).map((OO => kO.o.range(OO.from, OO.to))))
```

#### 51. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1169)

```diff
-           TZ: BY
+           zV: dO
```

#### 52. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1176` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1176) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1176)

```diff
-             insert: lY.H.of(qY)
+             insert: kO.Q.of(nO)
```

#### 53. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1179)

```diff
-           annotations: bY ? [CY.of(bY), lY.L.userEvent.of("input.complete")] : void 0
+           annotations: EO ? [tO.of(EO), kO.U.userEvent.of("input.complete")] : void 0
```

#### 54. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1184` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1184) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1184)

```diff
-           void 0 === YY.state.field(vQ, !1) && bY.push(lY.F.appendConfig.of([vQ, ZQ, CQ, RY]))
+           void 0 === OO.state.field(zy, !1) && EO.push(kO.K.appendConfig.of([zy, hy, ty, AO]))
```

#### 55. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1198)

```diff
-           qY = YY > 0 && !HY.TZ.some((QY => QY.field == vY + YY));
+           nO = OO > 0 && !LO.zV.some((yO => yO.field == zO + OO));
```

#### 56. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1200-L1201` → after: `L1200-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1200-L1201) · [Before (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1200-L1201)

```diff
-           selection: qQ(HY.TZ, vY),
-           effects: lQ.of(qY ? null : new bQ(HY.TZ, vY)),
+           selection: ny(LO.zV, zO),
+           effects: ky.of(nO ? null : new Ey(LO.zV, zO)),
```

#### 57. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1222) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1222)

```diff
-       pQ = lY.r.define({
+       Qy = kO.s.define({
```

#### 58. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1225)

```diff
-       ZQ = lY.v.highest(HY.Q.compute([pQ], (YY => YY.facet(pQ))));
+       hy = kO.x.highest(LO.T.compute([Qy], (OO => OO.facet(Qy))));
```

#### 59. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1240)

```diff
-         let HY = lY.TZ.find((YY => YY.from <= bY && YY.to >= bY));
+         let LO = kO.zV.find((OO => OO.from <= EO && OO.to >= EO));
```

#### 60. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1242-L1243` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1242-L1243) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1242-L1243)

```diff
-           selection: qQ(lY.TZ, HY.field),
-           effects: lQ.of(lY.TZ.some((YY => YY.field > HY.field)) ? new bQ(lY.TZ, HY.field) : null),
+           selection: ny(kO.zV, LO.field),
+           effects: ky.of(kO.zV.some((OO => OO.field > LO.field)) ? new Ey(kO.zV, LO.field) : null),
```

#### 61. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1253` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1253) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1253)

```diff
-       FQ = lY.F.define({
+       wy = kO.K.define({
```

#### 62. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1255` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1255) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1255)

```diff
-           let bY = QY.mapPos(YY, -1, lY.t.TrackAfter);
+           let EO = yO.mapPos(OO, -1, kO.u.TrackAfter);
```

#### 63. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1259)

```diff
-       xQ = new class extends lY.B {};
+       by = new class extends kO.G {};
```

#### 64. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1261-L1262` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1261-L1262) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1261-L1262)

```diff
-     const KQ = lY.G.define({
-       create: () => lY.z.empty,
+     const Dy = kO.M.define({
+       create: () => kO.D.empty,
```

#### 65. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1285` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1285) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1285)

```diff
-       return (0, lY.$)(YY < 128 ? YY : YY + 1)
+       return (0, kO.hb)(OO < 128 ? OO : OO + 1)
```

#### 66. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1295` → after: `L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1295) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1295)

```diff
-         if (HY.length > 2 || 2 == HY.length && 1 == (0, lY.Q)((0, lY.O)(HY, 0)) || QY != vY.from || bY != vY.to) return !1;
+         if (LO.length > 2 || 2 == LO.length && 1 == (0, kO._)((0, kO.Y)(LO, 0)) || yO != zO.from || EO != zO.to) return !1;
```

#### 67. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1300)

```diff
-             let qY = GQ((0, lY.O)(vY, 0));
+             let nO = Ky((0, kO.Y)(zO, 0));
```

#### 68. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1322` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1322) · [Before (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1322)

```diff
-                   return (0, lY.Q)((0, lY.O)(bY, 0)) == bY.length ? bY : bY.slice(1)
+                   return (0, kO._)((0, kO.Y)(EO, 0)) == EO.length ? EO : EO.slice(1)
```

#### 69. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1325)

```diff
-                   if (vY == bY && jQ(QY.doc, YY.head) == GQ((0, lY.O)(vY, 0))) return {
+                   if (zO == EO && vy(yO.doc, OO.head) == Ky((0, kO.Y)(zO, 0))) return {
```

#### 70. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1330` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1330) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1330)

```diff
-                     range: lY.k.cursor(YY.head - vY.length)
+                     range: kO.o.cursor(OO.head - zO.length)
```

#### 71. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1353)

```diff
-       return bY.slice(0, (0, lY.Q)((0, lY.O)(bY, 0)))
+       return EO.slice(0, (0, kO._)((0, kO.Y)(EO, 0)))
```

#### 72. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1368)

```diff
-             range: lY.k.range(qY.anchor + QY.length, qY.head + QY.length)
+             range: kO.o.range(nO.anchor + yO.length, nO.head + yO.length)
```

#### 73. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1377` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1377) · [Before (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1377)

```diff
-             range: lY.k.cursor(qY.head + QY.length)
+             range: kO.o.cursor(nO.head + yO.length)
```

#### 74. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1396` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1396) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1396)

```diff
-           range: lY.k.cursor(QY.head + bY.length)
+           range: kO.o.cursor(yO.head + EO.length)
```

#### 75. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1419` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1419) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1419)

```diff
-             range: lY.k.range(HY.anchor + QY.length, HY.head + QY.length)
+             range: kO.o.range(LO.anchor + yO.length, LO.head + yO.length)
```

#### 76. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1430` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1430) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1430)

```diff
-               range: lY.k.cursor(yY + QY.length)
+               range: kO.o.cursor(HO + yO.length)
```

#### 77. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1433` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1433) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1433)

```diff
-               let HY = bY && YY.sliceDoc(yY, yY + 3 * QY.length) == QY + QY + QY ? QY + QY + QY : QY;
+               let LO = EO && OO.sliceDoc(HO, HO + 3 * yO.length) == yO + yO + yO ? yO + yO + yO : yO;
```

#### 78. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1440` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1440) · [Before (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1440)

```diff
-                 range: lY.k.cursor(yY + HY.length)
+                 range: kO.o.cursor(HO + LO.length)
```

#### 79. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1450)

```diff
-               range: lY.k.cursor(yY + QY.length)
+               range: kO.o.cursor(HO + yO.length)
```

#### 80. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1452-L1453` → after: `L1452-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1452-L1453) · [Before (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1452-L1453)

```diff
-             if (YY.charCategorizer(yY)(pY) != lY.h.Word && gQ(YY, yY, qY) > -1 && ! function(YY, QY, bY, lY) {
-                 let HY = (0, vY.fb)(YY).resolveInner(QY, -1),
+             if (OO.charCategorizer(HO)(QO) != kO.k.Word && sy(OO, HO, nO) > -1 && ! function(OO, yO, EO, kO) {
+                 let LO = (0, zO.ab)(OO).resolveInner(yO, -1),
```

#### 81. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1477) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1477)

```diff
-               range: lY.k.cursor(yY + QY.length)
+               range: kO.o.cursor(HO + yO.length)
```

#### 82. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1491` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1491) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1491)

```diff
-       let bY = (0, vY.fb)(YY).resolveInner(QY + 1);
+       let EO = (0, zO.ab)(OO).resolveInner(yO + 1);
```

#### 83. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1497` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1497) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1497)

```diff
-       if (HY(YY.sliceDoc(QY - 1, QY)) != lY.h.Word) return QY;
+       if (LO(OO.sliceDoc(yO - 1, yO)) != kO.k.Word) return yO;
```

#### 84. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1500)

```diff
-         if (YY.sliceDoc(bY, QY) == vY && HY(YY.sliceDoc(bY - 1, bY)) != lY.h.Word) return bY
+         if (OO.sliceDoc(EO, yO) == zO && LO(OO.sliceDoc(EO - 1, EO)) != kO.k.Word) return EO
```

#### 85. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1545` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1545) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1545)

```diff
-       uQ = lY.v.highest(HY.Q.computeN([AY], (YY => YY.facet(AY).defaultKeymap ? [iQ] : [])))
+       ly = kO.x.highest(LO.T.computeN([cO], (OO => OO.facet(cO).defaultKeymap ? [iy] : [])))
```

#### 86. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1547` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1547) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1547)

```diff
-   54944: (YY, QY, bY) => {
+   54584: (OO, yO, EO) => {
```

#### 87. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1549` → after: `L1549-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1549-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1549-L1550) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1549)

```diff
-       d: () => yY,
+       b: () => HO,
+       c: () => VO,
```

#### 88. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1551-L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1552) · [Before (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1551-L1552)

```diff
-       j: () => pY,
-       l: () => ZY
+       k: () => hO
```

#### 89. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1554)

```diff
-     var lY = bY(54799);
+     var kO = EO(54431);
```

#### 90. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1565` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1565) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1565)

```diff
-     const qY = lY.r.define({
+     const nO = kO.s.define({
```

#### 91. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1567` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1567) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1567)

```diff
-           let QY = (0, lY.T)(YY, {
+           let yO = (0, kO.ab)(OO, {
```

#### 92. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1578) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1578)

```diff
-       VY = lY.G.define({
+       BO = kO.M.define({
```

#### 93. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1611` → after: `L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1611) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1611)

```diff
-         YY && YY.clientID == HY.clientID ? (fY && (fY = fY.map(YY.changes, !0)), ZY = lY.F.mapEffects(ZY, HY.changes), CY++) : (ZY = lY.F.mapEffects(ZY, HY.changes), HY.effects && (ZY = ZY.concat(HY.effects)), fY = fY ? fY.compose(HY.changes) : HY.changes)
+         OO && OO.clientID == LO.clientID ? (VO && (VO = VO.map(OO.changes, !0)), hO = kO.K.mapEffects(hO, LO.changes), tO++) : (hO = kO.K.mapEffects(hO, LO.changes), LO.effects && (hO = hO.concat(LO.effects)), VO = VO ? VO.compose(LO.changes) : LO.changes)
```

#### 94. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1615) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1615)

```diff
-           return fY = fY.map(YY.changes, !0), new HY(YY.origin, QY, lY.F.mapEffects(YY.effects, fY), pY)
+           return VO = VO.map(OO.changes, !0), new LO(OO.origin, yO, kO.K.mapEffects(OO.effects, VO), QO)
```

#### 95. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1618` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1618) · [Before (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1618)

```diff
-         ZY = lY.F.mapEffects(ZY, YY)
+         hO = kO.K.mapEffects(hO, OO)
```

#### 96. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1623` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1623) · [Before (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1623)

```diff
-         annotations: [lY.L.addToHistory.of(!1), lY.L.remote.of(!0), BY.of(new vY(bY, yY))],
+         annotations: [kO.U.addToHistory.of(!1), kO.U.remote.of(!0), dO.of(new zO(EO, HO))],
```

#### 97. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1638) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1638)

```diff
-   54834: (YY, QY, bY) => {
+   54478: (OO, yO, EO) => {
```

#### 98. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1640) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1640)

```diff
-       b: () => FQ
+       d: () => wy
```

#### 99. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1642) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1642)

```diff
-     var lY = bY(54830);
+     var kO = EO(54462);
```

#### 100. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1650` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1650) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1650)

```diff
-         return `[${this.stack.filter(((YY,QY)=>QY%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
+         return `[${this.stack.filter(((OO,yO)=>yO%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
```

#### 101. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1674` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1674) · [Before (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1674)

```diff
-           VY = BY ? this.stack[BY - 2] : this.p.TZ[0].from,
+           BO = dO ? this.stack[dO - 2] : this.p.zV[0].from,
```

#### 102. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1725` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1725) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1725)

```diff
-           !qY && (lY > bY || QY <= vY.maxNode) && (this.reducePos = lY), this.pushState(HY, qY ? bY : Math.min(bY, this.reducePos)), this.shiftContext(QY, bY), QY <= vY.maxNode && this.buffer.push(QY, bY, lY, 4)
+           !nO && (kO > EO || yO <= zO.maxNode) && (this.reducePos = kO), this.pushState(LO, nO ? EO : Math.min(EO, this.reducePos)), this.shiftContext(yO, EO), yO <= zO.maxNode && this.buffer.push(yO, EO, kO, 4)
```

#### 103. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1942` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1942) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1942)

```diff
-         bY ? bY[HY++] = vY : bY = new QY(vY)
+         EO ? EO[LO++] = zO : EO = new yO(zO)
```

#### 104. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1954) · [Before (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1954)

```diff
-         this.input = YY, this.TZ = QY, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = pY, this.rangeIndex = 0, this.pos = this.chunkPos = QY[0].from, this.range = QY[0], this.end = QY[QY.length - 1].to, this.readNext()
+         this.input = OO, this.zV = yO, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = QO, this.rangeIndex = 0, this.pos = this.chunkPos = yO[0].from, this.range = yO[0], this.end = yO[yO.length - 1].to, this.readNext()
```

#### 105. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1962` → after: `L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1962) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1962)

```diff
-           let YY = this.TZ[--lY];
+           let OO = this.zV[--kO];
```

#### 106. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1966-L1967` → after: `L1966-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1966-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1966-L1967) · [Before (L1966-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1966-L1967)

```diff
-           if (lY == this.TZ.length - 1) return null;
-           let YY = this.TZ[++lY];
+           if (kO == this.zV.length - 1) return null;
+           let OO = this.zV[++kO];
```

#### 107. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1974` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1974) · [Before (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1974)

```diff
-         for (let QY of this.TZ)
+         for (let yO of this.zV)
```

#### 108. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1988` → after: `L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L1988) · [Before (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L1988)

```diff
-             for (; lY.to <= QY;) lY = this.TZ[++YY];
+             for (; kO.to <= yO;) kO = this.zV[++OO];
```

#### 109. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2023-L2024` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2023-L2024) · [Before (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2023-L2024)

```diff
-           if (this.rangeIndex == this.TZ.length - 1) return this.setDone();
-           YY -= this.range.to - this.pos, this.range = this.TZ[++this.rangeIndex], this.pos = this.range.from
+           if (this.rangeIndex == this.zV.length - 1) return this.setDone();
+           OO -= this.range.to - this.pos, this.range = this.zV[++this.rangeIndex], this.pos = this.range.from
```

#### 110. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2029` → after: `L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2029) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2029)

```diff
-         return this.pos = this.chunkPos = this.end, this.range = this.TZ[this.rangeIndex = this.TZ.length - 1], this.chunk = "", this.next = -1
+         return this.pos = this.chunkPos = this.end, this.range = this.zV[this.rangeIndex = this.zV.length - 1], this.chunk = "", this.next = -1
```

#### 111. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2034-L2035` → after: `L2034-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2034-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2034-L2035) · [Before (L2034-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2034-L2035)

```diff
-           for (; YY < this.range.from;) this.range = this.TZ[--this.rangeIndex];
-           for (; YY >= this.range.to;) this.range = this.TZ[++this.rangeIndex];
+           for (; OO < this.range.from;) this.range = this.zV[--this.rangeIndex];
+           for (; OO >= this.range.to;) this.range = this.zV[++this.rangeIndex];
```

#### 112. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2045` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2045) · [Before (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2045)

```diff
-         for (let lY of this.TZ) {
+         for (let kO of this.zV) {
```

#### 113. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2096` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2096) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2096)

```diff
-       YY: for (; 0 != (BY & YY[qY]);) {
+       OO: for (; 0 != (dO & OO[nO]);) {
```

#### 114. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2159` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2159) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2159)

```diff
-       let HY = YY.cursor(lY.h.IncludeAnonymous);
+       let LO = OO.cursor(kO.e.IncludeAnonymous);
```

#### 115. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2163` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2163) · [Before (L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2163)

```diff
-             if ((bY < 0 ? HY.to < QY : HY.from > QY) && !HY.type.isError) return bY < 0 ? Math.max(0, Math.min(HY.to - 1, QY - 25)) : Math.min(YY.length, Math.max(HY.from + 1, QY + 25));
+             if ((EO < 0 ? LO.to < yO : LO.from > yO) && !LO.type.isError) return EO < 0 ? Math.max(0, Math.min(LO.to - 1, yO - 25)) : Math.min(OO.length, Math.max(LO.from + 1, yO + 25));
```

#### 116. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2195` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2195) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2195)

```diff
-           if (vY instanceof lY.D) {
+           if (zO instanceof kO.t) {
```

#### 117. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2200` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2200) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2200)

```diff
-                 let QY = vY.prop(lY.l.lookAhead);
+                 let yO = zO.prop(kO.g.lookAhead);
```

#### 118. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2291` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2291) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2291)

```diff
-         this.parser = YY, this.input = QY, this.TZ = lY, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new ZY(Q … [truncated]
+         this.parser = OO, this.input = yO, this.zV = kO, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new hO(y … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2347)

```diff
-           YY: for (let YY = 0; YY < HY.length - 1; YY++) {
+           OO: for (let OO = 0; OO < LO.length - 1; OO++) {
```

#### 120. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2376` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2376) · [Before (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2376)

```diff
-         if (null != this.stoppedAt && HY > this.stoppedAt) return YY.forceReduce() ? YY : null;
+         if (null != this.stoppedAt && LO > this.stoppedAt) return OO.forceReduce() ? OO : null;
```

#### 121. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2382-L2383` → after: `L2382-L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2382-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2382-L2383) · [Before (L2382-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2382-L2383)

```diff
-             if (HY > -1 && BY.length && (!QY || (BY.prop(lY.l.contextHash) || 0) == bY)) return YY.useNode(BY, HY), eY && console.log(qY + this.stackID(YY) + ` (via reuse of ${vY.getName(BY.type.id)})`), !0;
-             if (!(BY instanceof lY.D) || 0 == BY.children.length || BY.positions[0] > 0) break;
+             if (LO > -1 && dO.length && (!yO || (dO.prop(kO.g.contextHash) || 0) == EO)) return OO.useNode(dO, LO), UO && console.log(nO + this.stackID(OO) + ` (via reuse of ${zO.getName(dO.type.id)})`), !0;
+             if (!(dO instanceof kO.t) || 0 == dO.children.length || dO.positions[0] > 0) break;
```

#### 122. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2385` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2385) · [Before (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2385)

```diff
-             if (!(VY instanceof lY.D && 0 == BY.positions[0])) break;
+             if (!(BO instanceof kO.t && 0 == dO.positions[0])) break;
```

#### 123. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2390` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2390) · [Before (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2390)

```diff
-         if (BY > 0) return YY.reduce(BY), eY && console.log(qY + this.stackID(YY) + ` (via always-reduce ${vY.getName(65535&BY)})`), !0;
+         if (dO > 0) return OO.reduce(dO), UO && console.log(nO + this.stackID(OO) + ` (via always-reduce ${zO.getName(65535&dO)})`), !0;
```

#### 124. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2399` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2399) · [Before (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2399)

```diff
-             fY = ZY ? YY : YY.split(),
+             VO = hO ? OO : OO.split(),
```

#### 125. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2401` → after: `L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2401) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2401)

```diff
-           if (fY.apply(BY, yY, CY ? CY.start : fY.pos, pY), eY && console.log(qY + this.stackID(fY) + ` (via ${0==(65536&BY)?"shift":`reduce of ${vY.getName(65535&BY)}`} for ${vY.getName(yY)} @ ${HY}${fY==YY?"":", split"})`), ZY) return !0;
+           if (VO.apply(dO, HO, tO ? tO.start : VO.pos, QO), UO && console.log(nO + this.stackID(VO) + ` (via ${0==(65536&dO)?"shift":`reduce of ${zO.getName(65535&dO)}`} for ${zO.getName(HO)} @ ${LO}${VO==OO?"":", split"})`), hO) return !0;
```

#### 126. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2432` → after: `L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2432) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2432)

```diff
-           this.stream.end > qY.pos ? (VY == qY.pos && (VY++, BY = 0), qY.recoverByDelete(BY, VY), eY && console.log(yY + this.stackID(qY) + ` (via recover-delete ${this.parser.getName(BY)})`), PY(qY, bY)) : (!lY || lY.score < pY.score) && (lY = pY)
+           this.stream.end > nO.pos ? (BO == nO.pos && (BO++, dO = 0), nO.recoverByDelete(dO, BO), UO && console.log(HO + this.stackID(nO) + ` (via recover-delete ${this.parser.getName(dO)})`), GO(nO, EO)) : (!kO || kO.score < QO.score) && (kO = QO)
```

#### 127. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2437` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2437) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2437)

```diff
-         return YY.close(), lY.D.build({
+         return OO.close(), kO.t.build({
```

#### 128. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2443-L2444` → after: `L2443-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2443-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2443-L2444) · [Before (L2443-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2443-L2444)

```diff
-           start: this.TZ[0].from,
-           length: YY.pos - this.TZ[0].from,
+           start: this.zV[0].from,
+           length: OO.pos - this.zV[0].from,
```

#### 129. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2470` → after: `L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2470) · [Before (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2470)

```diff
-     class cY extends lY.w {
+     class JO extends kO.l {
```

#### 130. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2472)

```diff
-         if (super(), this.wrappers = [], 14 != YY.version) throw new RangeError(`Parser version (${YY.version}) doesn't match runtime version (14)`);
+         if (super(), this.wrappers = [], 14 != OO.version) throw new RangeError(`Parser version (${OO.version}) doesn't match runtime version (14)`);
```

#### 131. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2486` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2486) · [Before (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2486)

```diff
-             "string" == typeof YY && (YY = lY.l[YY]);
+             "string" == typeof OO && (OO = kO.g[OO]);
```

#### 132. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2497)

```diff
-         this.nodeSet = new lY.m(QY.map(((QY, vY) => lY.o.define({
+         this.nodeSet = new kO.h(yO.map(((yO, zO) => kO.i.define({
```

#### 133. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2504` → after: `L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2504) · [Before (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2504)

```diff
-         })))), YY.propSources && (this.nodeSet = this.nodeSet.extend(...YY.propSources)), this.strict = !1, this.bufferLength = lY.d;
+         })))), OO.propSources && (this.nodeSet = this.nodeSet.extend(...OO.propSources)), this.strict = !1, this.bufferLength = kO.b;
```

#### 134. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2583` → after: `L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2583) · [Before (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2583)

```diff
-           if (!bY) throw new RangeError(`Invalid top rule name ${YY.top}`);
+           if (!EO) throw new RangeError(`Invalid top rule name ${OO.top}`);
```

#### 135. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2644) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2644)

```diff
-     var dY = bY(54832);
+     var jO = EO(54469);
```

#### 136. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2652)

```diff
-         shift: (YY, QY) => 5 == QY || 6 == QY || 320 == QY ? YY : 321 == QY,
+         shift: (OO, yO) => 5 == yO || 6 == yO || 320 == yO ? OO : 321 == yO,
```

#### 137. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2715-L2771` → after: `L2715-L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2715-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2715-L2771) · [Before (L2715-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2715-L2771)

```diff
-       UY = (0, dY.d)({
-         "get set async static": dY.g.modifier,
-         "for while do if else switch try catch finally return throw break continue default case defer": dY.g.controlKeyword,
-         "in of await yield void typeof delete instanceof as satisfies": dY.g.operatorKeyword,
-         "let var const using function class extends": dY.g.definitionKeyword,
-         "import export from": dY.g.moduleKeyword,
-         "with debugger new": dY.g.keyword,
-         TemplateString: dY.g.special(dY.g.string),
-         super: dY.g.atom,
-         BooleanLiteral: dY.g.bool,
-         this: dY.g.self,
-         null: dY.g.null,
-         Star: dY.g.modifier,
-         VariableName: dY.g.variableName,
-         "CallExpression/VariableName TaggedTemplateExpression/VariableName": dY.g.function(dY.g.variableName),
-         VariableDefinition: dY.g.definition(dY.g.variableName),
- ... (41 more removed lines; see GitHub link above)
+       NO = (0, jO.h)({
+         "get set async static": jO.o.modifier,
+         "for while do if else switch try catch finally return throw break continue default case defer": jO.o.controlKeyword,
+         "in of await yield void typeof delete instanceof as satisfies": jO.o.operatorKeyword,
+         "let var const using function class extends": jO.o.definitionKeyword,
+         "import export from": jO.o.moduleKeyword,
+         "with debugger new": jO.o.keyword,
+         TemplateString: jO.o.special(jO.o.string),
+         super: jO.o.atom,
+         BooleanLiteral: jO.o.bool,
+         this: jO.o.self,
+         null: jO.o.null,
+         Star: jO.o.modifier,
+         VariableName: jO.o.variableName,
+         "CallExpression/VariableName TaggedTemplateExpression/VariableName": jO.o.function(jO.o.variableName),
+         VariableDefinition: jO.o.definition(jO.o.variableName),
+ ... (41 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2907-L2911` → after: `L2907-L2911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2907-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2907-L2911) · [Before (L2907-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2907-L2911)

```diff
-     var MY = bY(54822),
-       aY = bY(54799),
-       XY = bY(54805),
-       TY = bY(54795);
-     const RY = [(0, TY.r)("function ${name}(${params}) {\n\t${}\n}", {
+     var CO = EO(54454),
+       PO = EO(54431),
+       rO = EO(54439),
+       WO = EO(54429);
+     const AO = [(0, WO.q)("function ${name}(${params}) {\n\t${}\n}", {
```

#### 139. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2915` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2915) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2915)

```diff
-       }), (0, TY.r)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
+       }), (0, WO.q)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
```

#### 140. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2919` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2919) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2919)

```diff
-       }), (0, TY.r)("for (let ${name} of ${collection}) {\n\t${}\n}", {
+       }), (0, WO.q)("for (let ${name} of ${collection}) {\n\t${}\n}", {
```

#### 141. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2923)

```diff
-       }), (0, TY.r)("do {\n\t${}\n} while (${})", {
+       }), (0, WO.q)("do {\n\t${}\n} while (${})", {
```

#### 142. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2927` → after: `L2927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2927) · [Before (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2927)

```diff
-       }), (0, TY.r)("while (${}) {\n\t${}\n}", {
+       }), (0, WO.q)("while (${}) {\n\t${}\n}", {
```

#### 143. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2931` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2931) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2931)

```diff
-       }), (0, TY.r)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
+       }), (0, WO.q)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
```

#### 144. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2935` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2935) · [Before (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2935)

```diff
-       }), (0, TY.r)("if (${}) {\n\t${}\n}", {
+       }), (0, WO.q)("if (${}) {\n\t${}\n}", {
```

#### 145. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2939` → after: `L2939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2939) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2939)

```diff
-       }), (0, TY.r)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
+       }), (0, WO.q)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
```

#### 146. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2943` → after: `L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2943) · [Before (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2943)

```diff
-       }), (0, TY.r)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
+       }), (0, WO.q)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
```

#### 147. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2947)

```diff
-       }), (0, TY.r)('import {${names}} from "${module}"\n${}', {
+       }), (0, WO.q)('import {${names}} from "${module}"\n${}', {
```

#### 148. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2951` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2951) · [Before (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2951)

```diff
-       }), (0, TY.r)('import ${name} from "${module}"\n${}', {
+       }), (0, WO.q)('import ${name} from "${module}"\n${}', {
```

#### 149. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2956) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2956)

```diff
-       SY = RY.concat([(0, TY.r)("interface ${name} {\n\t${}\n}", {
+       eO = AO.concat([(0, WO.q)("interface ${name} {\n\t${}\n}", {
```

#### 150. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2960` → after: `L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2960) · [Before (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2960)

```diff
-       }), (0, TY.r)("type ${name} = ${type}", {
+       }), (0, WO.q)("type ${name} = ${type}", {
```

#### 151. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2964` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2964) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2964)

```diff
-       }), (0, TY.r)("enum ${name} {\n\t${}\n}", {
+       }), (0, WO.q)("enum ${name} {\n\t${}\n}", {
```

#### 152. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L2969` → after: `L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L2969) · [Before (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L2969)

```diff
-       JY = new lY.s,
+       SO = new kO.k,
```

#### 153. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3008` → after: `L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3008) · [Before (L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3008)

```diff
-       return QY.cursor(lY.h.IncludeAnonymous).iterate((QY => {
+       return yO.cursor(kO.e.IncludeAnonymous).iterate((yO => {
```

#### 154. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3023` → after: `L3023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3023) · [Before (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3023)

```diff
-       let QY = (0, MY.fb)(YY.state).resolveInner(YY.pos, -1);
+       let yO = (0, CO.ab)(OO.state).resolveInner(OO.pos, -1);
```

#### 155. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3035` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3035) · [Before (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3035)

```diff
-     const BQ = MY.e.define({
+     const dy = CO.g.define({
```

#### 156. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3038-L3039` → after: `L3038-L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3038-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3038-L3039) · [Before (L3038-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3038-L3039)

```diff
-           props: [MY.M.add({
-             IfStatement: (0, MY.k)({
+           props: [CO.O.add({
+             IfStatement: (0, CO.p)({
```

#### 157. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3042` → after: `L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3042) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3042)

```diff
-             TryStatement: (0, MY.k)({
+             TryStatement: (0, CO.p)({
```

#### 158. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3045` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3045) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3045)

```diff
-             LabeledStatement: MY.s,
+             LabeledStatement: CO.w,
```

#### 159. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3052` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3052) · [Before (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3052)

```diff
-             Block: (0, MY.p)({
+             Block: (0, CO.u)({
```

#### 160. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3057` → after: `L3057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3057) · [Before (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3057)

```diff
-             "Statement Property": (0, MY.k)({
+             "Statement Property": (0, CO.p)({
```

#### 161. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3069-L3070` → after: `L3069-L3070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3069-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3069-L3070) · [Before (L3069-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3069-L3070)

```diff
-           }), MY.C.add({
-             "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": MY.x,
+           }), CO.G.add({
+             "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": CO.z,
```

#### 162. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3112` → after: `L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3112) · [Before (L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3112)

```diff
-         facet: (0, MY.m)({
+         facet: (0, CO.t)({
```

#### 163. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3126` → after: `L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3126) · [Before (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3126)

```diff
-         props: [MY.$.add((YY => YY.isTop ? [VQ] : void 0))]
+         props: [CO.Y.add((OO => OO.isTop ? [By] : void 0))]
```

#### 164. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3130` → after: `L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3130) · [Before (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3130)

```diff
-         props: [MY.$.add((YY => YY.isTop ? [VQ] : void 0))]
+         props: [CO.Y.add((OO => OO.isTop ? [By] : void 0))]
```

#### 165. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3141` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3141) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3141)

```diff
-         QY = YY.jsx ? YY.typescript ? ZQ : pQ : YY.typescript ? yQ : BQ,
+         yO = OO.jsx ? OO.typescript ? hy : Qy : OO.typescript ? Hy : dy,
```

#### 166. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3143-L3144` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3143-L3144) · [Before (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3143-L3144)

```diff
-       return new MY.g(QY, [BQ.data.of({
-         autocomplete: (0, TY.q)(vQ, (0, TY.j)(bY))
+       return new CO.k(yO, [dy.data.of({
+         autocomplete: (0, WO.m)(zy, (0, WO.g)(EO))
```

#### 167. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3147` → after: `L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3147) · [Before (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3147)

```diff
-       }), YY.jsx ? eQ : []])
+       }), OO.jsx ? Uy : []])
```

#### 168. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3168` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3168) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3168)

```diff
-               vY = (0, MY.fb)(qY).resolveInner(HY - 1, -1);
+               zO = (0, CO.ab)(nO).resolveInner(LO - 1, -1);
```

#### 169. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3182` → after: `L3182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3182) · [Before (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3182)

```diff
-                   let YY = `${bY}>`;
+                   let OO = `${EO}>`;
```

#### 170. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3184` → after: `L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3184) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3184)

```diff
-                     range: aY.k.cursor(HY + YY.length, -1),
+                     range: PO.o.cursor(LO + OO.length, -1),
```

#### 171. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3203` → after: `L3203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3203) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3203)

```diff
-                     insert: `</${bY}>`
+                     insert: `</${EO}>`
```

#### 172. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3218` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3218) · [Before (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3218)

```diff
-   54822: (YY, QY, bY) => {
+   54454: (OO, yO, EO) => {
```

#### 173. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3221-L3226` → after: `L3221-L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3221-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3221-L3226) · [Before (L3221-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3221-L3226)

```diff
-       A: () => yQ,
-       C: () => TY,
-       E: () => KY,
-       H: () => dY,
-       K: () => zY,
-       M: () => uY,
+       D: () => Hy,
+       G: () => WO,
+       I: () => DO,
+       J: () => jO,
+       L: () => oO,
+       O: () => lO,
```

#### 174. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3228-L3229` → after: `L3228-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3228-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3228-L3231) · [Before (L3228-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3228-L3229)

```diff
-       R: () => gY,
-       V: () => wY,
+       S: () => sO,
+       T: () => mO,
+       X: () => Yy,
+       Y: () => hO,
```

#### 175. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3231-L3234` → after: `L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3233) · [Before (L3231-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3231-L3234)

```diff
-       b: () => GQ,
-       c: () => iY,
-       cb: () => PQ,
-       db: () => xY,
+       ab: () => wO,
```

#### 176. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3236` → after: `L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3235) · [Before (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3236)

```diff
-       fb: () => FY,
+       f: () => iO,
```

#### 177. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3245` → after: `L3242-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3242-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3242-L3245) · [Before (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3245)

```diff
-       x: () => RY
+       u: () => IO,
+       w: () => XO,
+       x: () => Uy,
+       z: () => AO
```

#### 178. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3247-L3252` → after: `L3247-L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3247-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3247-L3252) · [Before (L3247-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3247-L3252)

```diff
-     var lY, HY = bY(54830),
-       vY = bY(54799),
-       qY = bY(54805),
-       BY = bY(54832),
-       VY = bY(54812);
-     const yY = new HY.l;
+     var kO, LO = EO(54462),
+       zO = EO(54431),
+       nO = EO(54439),
+       dO = EO(54469),
+       BO = EO(54446);
+     const HO = new LO.g;
```

#### 179. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3255` → after: `L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3255) · [Before (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3255)

```diff
-       return vY.r.define({
+       return zO.s.define({
```

#### 180. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3259` → after: `L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3259) · [Before (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3259)

```diff
-     const ZY = new HY.l;
+     const hO = new LO.g;
```

#### 181. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3264` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3264) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3264)

```diff
-         this.data = YY, this.name = lY, vY.o.prototype.hasOwnProperty("tree") || Object.defineProperty(vY.o.prototype, "tree", {
+         this.data = OO, this.name = kO, zO.q.prototype.hasOwnProperty("tree") || Object.defineProperty(zO.q.prototype, "tree", {
```

#### 182. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3268` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3268) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3268)

```diff
-         }), this.parser = QY, this.extension = [jY.of(this), vY.o.languageData.of(((YY, QY, bY) => {
+         }), this.parser = yO, this.extension = [vO.of(this), zO.q.languageData.of(((OO, yO, EO) => {
```

#### 183. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3279` → after: `L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3279) · [Before (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3279)

```diff
-                 return "replace" == QY.type ? bY : bY.concat(vY)
+                 return "replace" == yO.type ? EO : EO.concat(zO)
```

#### 184. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3301` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3301) · [Before (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3301)

```diff
-             let vY = YY.prop(HY.l.mounted);
+             let zO = OO.prop(LO.g.mounted);
```

#### 185. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3322` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3322) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3322)

```diff
-               vY instanceof HY.D && lY(vY, YY.positions[bY] + QY)
+               zO instanceof LO.t && kO(zO, OO.positions[EO] + yO)
```

#### 186. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3336` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3336) · [Before (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3336)

```diff
-         for (let qY = vY; qY; qY = qY.enter(QY, bY, HY.h.ExcludeBuffers | HY.h.EnterBracketed)) qY.type.isTop && (vY = qY);
+         for (let nO = zO; nO; nO = nO.enter(yO, EO, LO.e.ExcludeBuffers | LO.e.EnterBracketed)) nO.type.isTop && (zO = nO);
```

#### 187. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3339` → after: `L3339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3339) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3339)

```diff
-     fY.setState = vY.F.define();
+     VO.setState = zO.K.define();
```

#### 188. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3347` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3347) · [Before (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3347)

```diff
-           props: [yY.add((YY => YY.isTop ? QY : void 0))]
+           props: [HO.add((OO => OO.isTop ? yO : void 0))]
```

#### 189. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3360` → after: `L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3360) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3360)

```diff
-       return QY ? QY.tree : HY.D.empty
+       return yO ? yO.tree : LO.t.empty
```

#### 190. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3420` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3420) · [Before (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3420)

```diff
-         return new GY(YY, QY, [], HY.D.empty, 0, bY, [], null)
+         return new KO(OO, yO, [], LO.t.empty, 0, EO, [], null)
```

#### 191. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3426` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3426) · [Before (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3426)

```diff
-         return null != QY && QY >= this.state.doc.length && (QY = void 0), this.tree != HY.D.empty && this.isDone(null !== QY && void 0 !== QY ? QY : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
+         return null != yO && yO >= this.state.doc.length && (yO = void 0), this.tree != LO.t.empty && this.isDone(null !== yO && void 0 !== yO ? yO : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
```

#### 192. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3435` → after: `L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3435) · [Before (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3435)

```diff
-               if (this.fragments = this.withoutTempSkipped(HY.A.addTree(lY, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (bY = this.parse.stoppedAt) && void 0 !== bY ? bY : this.state.doc.length, this.tree = lY, this.parse = null, !(this.treeLen < (null … [truncated]
+               if (this.fragments = this.withoutTempSkipped(LO.p.addTree(kO, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (EO = this.parse.stoppedAt) && void 0 !== EO ? EO : this.state.doc.length, this.tree = kO, this.parse = null, !(this.treeLen < (null … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3446` → after: `L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3446) · [Before (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3446)

```diff
-         })), this.treeLen = YY, this.tree = QY, this.fragments = this.withoutTempSkipped(HY.A.addTree(this.tree, this.fragments, !0)), this.parse = null)
+         })), this.treeLen = OO, this.tree = yO, this.fragments = this.withoutTempSkipped(LO.p.addTree(this.tree, this.fragments, !0)), this.parse = null)
```

#### 194. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3476` → after: `L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3476) · [Before (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3476)

```diff
-             }))), bY = HY.A.applyChanges(bY, QY), lY = HY.D.empty, vY = 0, qY = {
+             }))), EO = LO.p.applyChanges(EO, yO), kO = LO.t.empty, zO = 0, nO = {
```

#### 195. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3516` → after: `L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3516) · [Before (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3516)

```diff
-         return new class extends HY.w {
+         return new class extends LO.l {
```

#### 196. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3528) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3528)

```diff
-                 return this.parsedPos = qY, new HY.D(HY.o.none, [], [], qY - vY)
+                 return this.parsedPos = nO, new LO.t(LO.i.none, [], [], nO - zO)
```

#### 197. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3547` → after: `L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3547) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3547)

```diff
-       return HY.A.applyChanges(YY, [{
+       return LO.p.applyChanges(OO, [{
```

#### 198. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3573` → after: `L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3573) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3573)

```diff
-     fY.state = vY.G.define({
+     VO.state = zO.M.define({
```

#### 199. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3595` → after: `L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3595) · [Before (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3595)

```diff
-       rY = qY.p.fromClass(class {
+       ZO = nO.q.fromClass(class {
```

#### 200. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3644` → after: `L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3644) · [Before (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3644)

```diff
-       jY = vY.r.define({
+       vO = zO.s.define({
```

#### 201. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3659-L3660` → after: `L3659-L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3659-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3659-L3660) · [Before (L3659-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3659-L3660)

```diff
-     const hY = vY.r.define(),
-       wY = vY.r.define({
+     const pO = zO.s.define(),
+       mO = zO.s.define({
```

#### 202. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3687` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3687) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3687)

```diff
-       YY instanceof vY.o && (YY = new iY(YY));
+       OO instanceof zO.q && (OO = new iO(OO));
```

#### 203. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3722` → after: `L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3722) · [Before (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3722)

```diff
-         } : (QY < 0 ? lY < YY : lY <= YY) ? {
+         } : (yO < 0 ? kO < OO : kO <= OO) ? {
```

#### 204. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3751` → after: `L3751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3751) · [Before (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3751)

```diff
-         return (0, vY.W)(YY, this.state.tabSize, QY)
+         return (0, zO.bb)(OO, this.state.tabSize, yO)
```

#### 205. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3770` → after: `L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3770) · [Before (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3770)

```diff
-     const uY = new HY.l;
+     const lO = new LO.g;
```

#### 206. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3784` → after: `L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3784) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3784)

```diff
-       if (lY && (bY = lY.type.prop(HY.l.closedBy))) {
+       if (kO && (EO = kO.type.prop(LO.g.closedBy))) {
```

#### 207. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3791` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3791) · [Before (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3791)

```diff
-       return null == YY.parent ? tY : null
+       return null == OO.parent ? qO : null
```

#### 208. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3886` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3886) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3886)

```diff
-       return vY.o.transactionFilter.of((YY => {
+       return zO.q.transactionFilter.of((OO => {
```

#### 209. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3904` → after: `L3904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3904) · [Before (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3904)

```diff
-           of qY.selection.TZ) {
+           of nO.selection.zV) {
```

#### 210. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3924-L3925` → after: `L3924-L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3924-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3924-L3925) · [Before (L3924-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3924-L3925)

```diff
-     const XY = vY.r.define(),
-       TY = new HY.l;
+     const rO = zO.s.define(),
+       WO = new LO.g;
```

#### 211. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3972` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3972) · [Before (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3972)

```diff
-     const YQ = vY.F.define({
+     const Oy = zO.K.define({
```

#### 212. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3975` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3975) · [Before (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3975)

```diff
-       QQ = vY.F.define({
+       yy = zO.K.define({
```

#### 213. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3984` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3984) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3984)

```diff
-         of YY.state.selection.TZ) QY.some((YY => YY.from <= bY && YY.to >= bY)) || QY.push(YY.lineBlockAt(bY));
+         of OO.state.selection.zV) yO.some((OO => OO.from <= EO && OO.to >= EO)) || yO.push(OO.lineBlockAt(EO));
```

#### 214. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3987-L3988` → after: `L3987-L3988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3987-L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3987-L3988) · [Before (L3987-L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3987-L3988)

```diff
-     const lQ = vY.G.define({
-       create: () => qY.d.none,
+     const ky = zO.M.define({
+       create: () => nO.c.none,
```

#### 215. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L3995` → after: `L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L3995) · [Before (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L3995)

```diff
-             } = QY.state.facet(ZQ), HY = lY ? qY.d.replace({
+             } = yO.state.facet(hy), LO = kO ? nO.c.replace({
```

#### 216. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4008` → after: `L4008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4008) · [Before (L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4008)

```diff
-       provide: YY => qY.i.cl.from(YY),
+       provide: OO => nO.i.ik.from(OO),
```

#### 217. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4024` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4024) · [Before (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4024)

```diff
-         return qY.d.set(QY, !0)
+         return nO.c.set(yO, !0)
```

#### 218. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4059` → after: `L4059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4059) · [Before (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4059)

```diff
-       return YY.field(lQ, !1) ? QY : QY.concat(vY.F.appendConfig.of(fQ()))
+       return OO.field(ky, !1) ? yO : yO.concat(zO.K.appendConfig.of(Vy()))
```

#### 219. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4066` → after: `L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4066) · [Before (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4066)

```diff
-       return qY.i.announce.of(`${YY.state.phrase(bY?"Folded lines":"Unfolded lines")} ${lY} ${YY.state.phrase("to")} ${HY}.`)
+       return nO.i.announce.of(`${OO.state.phrase(EO?"Folded lines":"Unfolded lines")} ${kO} ${OO.state.phrase("to")} ${LO}.`)
```

#### 220. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4130-L4131` → after: `L4130-L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4130-L4131) · [Before (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4130-L4131)

```diff
-       ZQ = vY.r.define({
-         combine: YY => (0, vY.T)(YY, pQ)
+       hy = zO.s.define({
+         combine: OO => (0, zO.ab)(OO, Qy)
```

#### 221. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4153` → after: `L4153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4153) · [Before (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4153)

```diff
-     const oQ = qY.d.replace({
+     const gy = nO.c.replace({
```

#### 222. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4178` → after: `L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4178) · [Before (L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4178)

```diff
-     class KQ extends qY.l {
+     class Dy extends nO.m {
```

#### 223. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4199` → after: `L4199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4199) · [Before (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4199)

```diff
-         lY = qY.p.fromClass(class {
+         kO = nO.q.fromClass(class {
```

#### 224. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4207` → after: `L4207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4207) · [Before (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4207)

```diff
-             let lY = new vY.y;
+             let kO = new zO.z;
```

#### 225. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4209` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4209) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4209)

```diff
-               let vY = vQ(YY.state, HY.from, HY.to) ? bY : JY(YY.state, HY.from, HY.to) ? QY : null;
+               let zO = zy(OO.state, LO.from, LO.to) ? EO : SO(OO.state, LO.from, LO.to) ? yO : null;
```

#### 226. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4218` → after: `L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4218) · [Before (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4218)

```diff
-       return [lY, (0, qY.F)({
+       return [kO, (0, nO.H)({
```

#### 227. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4222` → after: `L4222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4222) · [Before (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4222)

```diff
-           return (null === (QY = YY.plugin(lY)) || void 0 === QY ? void 0 : QY.markers) || vY.z.empty
+           return (null === (yO = OO.plugin(kO)) || void 0 === yO ? void 0 : yO.markers) || zO.D.empty
```

#### 228. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4261` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4261) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4261)

```diff
-           let QY = VY.b.newName();
+           let yO = BO.e.newName();
```

#### 229. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4267` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4267) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4267)

```diff
-         this.scope = vY instanceof fY ? YY => YY.prop(yY) == vY.data : vY ? YY => YY == vY : void 0, this.style = (0, BY.f)(YY.map((YY => ({
+         this.scope = zO instanceof VO ? OO => OO.prop(HO) == zO.data : zO ? OO => OO == zO : void 0, this.style = (0, dO.k)(OO.map((OO => ({
```

#### 230. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4274` → after: `L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4274) · [Before (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4274)

```diff
-         }).style, this.module = bY ? new VY.b(bY) : null, this.themeType = QY.themeType
+         }).style, this.module = EO ? new BO.e(EO) : null, this.themeType = yO.themeType
```

#### 231. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4280-L4281` → after: `L4280-L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4280-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4280-L4281) · [Before (L4280-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4280-L4281)

```diff
-     const AQ = vY.r.define(),
-       LQ = vY.r.define({
+     const cy = zO.s.define(),
+       Fy = zO.s.define({
```

#### 232. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4287` → after: `L4287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4287) · [Before (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4287)

```diff
-       return QY.length ? QY : YY.facet(LQ)
+       return yO.length ? yO : OO.facet(Fy)
```

#### 233. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4296` → after: `L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4296) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4296)

```diff
-         this.markCache = Object.create(null), this.tree = FY(YY.state), this.cl = this.buildDeco(YY, mQ(YY.state)), this.decoratedTo = YY.viewport.to
+         this.markCache = Object.create(null), this.tree = wO(OO.state), this.ik = this.buildDeco(OO, fy(OO.state)), this.decoratedTo = OO.viewport.to
```

#### 234. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4306` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4306) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4306)

```diff
-         QY.length < HY.to && !lY && QY.type == this.tree.type && vY >= HY.to ? (this.cl = this.cl.map(YY.changes), this.decoratedTo = vY) : (QY != this.tree || YY.viewportChanged || lY) && (this.tree = QY, this.cl = this.buildDeco(YY.view, bY), this.decoratedTo = HY.to)
+         yO.length < LO.to && !kO && yO.type == this.tree.type && zO >= LO.to ? (this.ik = this.ik.map(OO.changes), this.decoratedTo = zO) : (yO != this.tree || OO.viewportChanged || kO) && (this.tree = yO, this.ik = this.buildDeco(OO.view, EO), this.decoratedTo = LO.to)
```

#### 235. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4309-L4310` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4309-L4310) · [Before (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4309-L4310)

```diff
-         if (!QY || !this.tree.length) return qY.d.none;
-         let bY = new vY.y;
+         if (!yO || !this.tree.length) return nO.c.none;
+         let EO = new zO.z;
```

#### 236. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4315-L4316` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4315-L4316) · [Before (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4315-L4316)

```diff
-           of YY.sHY)(0, BY.c)(this.tree, QY, ((YY, QY, lY) => {
-           bY.add(YY, QY, this.markCache[lY] || (this.markCache[lY] = qY.d.mark({
+           of OO.xLO)(0, dO.e)(this.tree, yO, ((OO, yO, kO) => {
+           EO.add(OO, yO, this.markCache[kO] || (this.markCache[kO] = nO.c.mark({
```

#### 237. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4323-L4324` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4323-L4324) · [Before (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4323-L4324)

```diff
-     const jQ = vY.v.high(qY.p.fromClass(rQ, {
-         cl: YY => YY.cl
+     const vy = zO.x.high(nO.q.fromClass(Zy, {
+         ik: OO => OO.ik
```

#### 238. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4327` → after: `L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4327) · [Before (L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4327)

```diff
-         tag: BY.g.meta,
+         tag: dO.o.meta,
```

#### 239. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4330` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4330) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4330)

```diff
-         tag: BY.g.link,
+         tag: dO.o.link,
```

#### 240. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4333` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4333) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4333)

```diff
-         tag: BY.g.heading,
+         tag: dO.o.heading,
```

#### 241. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4337` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4337) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4337)

```diff
-         tag: BY.g.emphasis,
+         tag: dO.o.emphasis,
```

#### 242. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4340` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4340) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4340)

```diff
-         tag: BY.g.strong,
+         tag: dO.o.strong,
```

#### 243. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4343` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4343) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4343)

```diff
-         tag: BY.g.strikethrough,
+         tag: dO.o.strikethrough,
```

#### 244. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4346` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4346) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4346)

```diff
-         tag: BY.g.keyword,
+         tag: dO.o.keyword,
```

#### 245. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4349` → after: `L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4349) · [Before (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4349)

```diff
-         tag: [BY.g.atom, BY.g.bool, BY.g.url, BY.g.contentSeparator, BY.g.labelName],
+         tag: [dO.o.atom, dO.o.bool, dO.o.url, dO.o.contentSeparator, dO.o.labelName],
```

#### 246. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4352` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4352) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4352)

```diff
-         tag: [BY.g.literal, BY.g.inserted],
+         tag: [dO.o.literal, dO.o.inserted],
```

#### 247. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4355` → after: `L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4355) · [Before (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4355)

```diff
-         tag: [BY.g.string, BY.g.deleted],
+         tag: [dO.o.string, dO.o.deleted],
```

#### 248. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4358` → after: `L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4358) · [Before (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4358)

```diff
-         tag: [BY.g.regexp, BY.g.escape, BY.g.special(BY.g.string)],
+         tag: [dO.o.regexp, dO.o.escape, dO.o.special(dO.o.string)],
```

#### 249. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4361` → after: `L4361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4361) · [Before (L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4361)

```diff
-         tag: BY.g.definition(BY.g.variableName),
+         tag: dO.o.definition(dO.o.variableName),
```

#### 250. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4364` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4364) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4364)

```diff
-         tag: BY.g.local(BY.g.variableName),
+         tag: dO.o.local(dO.o.variableName),
```

#### 251. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4367` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4367) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4367)

```diff
-         tag: [BY.g.typeName, BY.g.namespace],
+         tag: [dO.o.typeName, dO.o.namespace],
```

#### 252. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4370` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4370) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4370)

```diff
-         tag: BY.g.className,
+         tag: dO.o.className,
```

#### 253. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4373` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4373) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4373)

```diff
-         tag: [BY.g.special(BY.g.variableName), BY.g.macroName],
+         tag: [dO.o.special(dO.o.variableName), dO.o.macroName],
```

#### 254. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4376` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4376) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4376)

```diff
-         tag: BY.g.definition(BY.g.propertyName),
+         tag: dO.o.definition(dO.o.propertyName),
```

#### 255. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4379` → after: `L4379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4379) · [Before (L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4379)

```diff
-         tag: BY.g.comment,
+         tag: dO.o.comment,
```

#### 256. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4382` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4382) · [Before (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4382)

```diff
-         tag: BY.g.invalid,
+         tag: dO.o.invalid,
```

#### 257. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4395-L4396` → after: `L4395-L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4395-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4395-L4396) · [Before (L4395-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4395-L4396)

```diff
-       gQ = vY.r.define({
-         combine: YY => (0, vY.T)(YY, {
+       sy = zO.s.define({
+         combine: OO => (0, zO.ab)(OO, {
```

#### 258. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4403` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4403) · [Before (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4403)

```diff
-       zQ = qY.d.mark({
+       oy = nO.c.mark({
```

#### 259. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4406` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4406) · [Before (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4406)

```diff
-       iQ = qY.d.mark({
+       iy = nO.c.mark({
```

#### 260. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4412` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4412) · [Before (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4412)

```diff
-         bY = YY.matched ? zQ : iQ;
+         EO = OO.matched ? oy : iy;
```

#### 261. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4419` → after: `L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4419) · [Before (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4419)

```diff
-       for (let lY of YY.selection.TZ) {
+       for (let kO of OO.selection.zV) {
```

#### 262. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4424` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4424) · [Before (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4424)

```diff
-       return qY.d.set(QY, !0)
+       return nO.c.set(yO, !0)
```

#### 263. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4426` → after: `L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4426) · [Before (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4426)

```diff
-     const WQ = [qY.p.fromClass(class {
+     const uy = [nO.q.fromClass(class {
```

#### 264. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4428` → after: `L4428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4428) · [Before (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4428)

```diff
-         this.paused = !1, this.cl = OQ(YY.state)
+         this.paused = !1, this.ik = Ty(OO.state)
```

#### 265. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4431` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4431) · [Before (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4431)

```diff
-         (YY.docChanged || YY.selectionSet || this.paused) && (YY.view.composing ? (this.cl = this.cl.map(YY.changes), this.paused = !0) : (this.cl = OQ(YY.state), this.paused = !1))
+         (OO.docChanged || OO.selectionSet || this.paused) && (OO.view.composing ? (this.ik = this.ik.map(OO.changes), this.paused = !0) : (this.ik = Ty(OO.state), this.paused = !1))
```

#### 266. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4434` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4434) · [Before (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4434)

```diff
-       cl: YY => YY.cl
+       ik: OO => OO.ik
```

#### 267. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4441` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4441) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4441)

```diff
-     const EQ = new HY.l;
+     const xy = new LO.g;
```

#### 268. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4444` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4444) · [Before (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4444)

```diff
-       let lY = YY.prop(QY < 0 ? HY.l.openedBy : HY.l.closedBy);
+       let kO = OO.prop(yO < 0 ? LO.g.openedBy : LO.g.closedBy);
```

#### 269. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4472` → after: `L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4472) · [Before (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4472)

```diff
-         if (bY < 0 ? !QY : QY == YY.doc.length) return null;
+         if (EO < 0 ? !yO : yO == OO.doc.length) return null;
```

#### 270. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4556` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4556) · [Before (L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4556)

```diff
-       MQ = [HY.o.none],
+       Cy = [LO.i.none],
```

#### 271. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4584-L4585` → after: `L4584-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4584-L4585) · [Before (L4584-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4584-L4585)

```diff
-           let lY = YY[bY] || BY.g[bY];
-           lY ? "function" == typeof lY ? QY.length ? QY = QY.map(lY) : RQ(bY, `Modifier ${bY} used at start of tag`) : QY.length ? RQ(bY, `Tag ${bY} used as modifier`) : QY = Array.isArray(lY) ? lY : [lY] : RQ(bY, `Unknown highlighting tag ${bY}`)
+           let kO = OO[EO] || dO.o[EO];
+           kO ? "function" == typeof kO ? yO.length ? yO = yO.map(kO) : Ay(EO, `Modifier ${EO} used at start of tag`) : yO.length ? Ay(EO, `Tag ${EO} used as modifier`) : yO = Array.isArray(kO) ? kO : [kO] : Ay(EO, `Unknown highlighting tag ${EO}`)
```

#### 272. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4594` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4594) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4594)

```diff
-       let VY = XQ[vY] = HY.o.define({
+       let BO = ry[zO] = LO.i.define({
```

#### 273. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4597` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4597) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4597)

```diff
-         props: [(0, BY.d)({
+         props: [(0, dO.h)({
```

#### 274. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4603` → after: `L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4603) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4603)

```diff
-     qY.f.RTL, qY.f.LTR
+     nO.e.RTL, nO.e.LTR
```

#### 275. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4605` → after: `L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4605) · [Before (L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4605)

```diff
-   54848: (YY, QY, bY) => {
+   54493: (OO, yO, EO) => {
```

#### 276. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4607-L4608` → after: `L4607-L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4607-L4608) · [Before (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4607-L4608)

```diff
-       e: () => DY,
-       h: () => mY
+       b: () => RO,
+       d: () => fO
```

#### 277. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4610-L4612` → after: `L4610-L4612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4610-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4610-L4612) · [Before (L4610-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4610-L4612)

```diff
-     var lY = bY(54805),
-       HY = bY(54799),
-       vY = bY(54817);
+     var kO = EO(54439),
+       LO = EO(54431),
+       zO = EO(54450);
```

#### 278. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4626` → after: `L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4626) · [Before (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4626)

```diff
-           yY = new HY.y,
+           HO = new LO.z,
```

#### 279. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4663` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4663) · [Before (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4663)

```diff
-           if (vY) yY.add(YY, YY, lY.d.widget({
+           if (zO) HO.add(OO, OO, kO.c.widget({
```

#### 280. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4669` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4669) · [Before (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4669)

```diff
-             yY.add(YY, QY, lY.d.mark({
+             HO.add(OO, yO, kO.c.mark({
```

#### 281. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4709` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4709) · [Before (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4709)

```diff
-       return YY.field(oY, !1) ? QY : QY.concat(HY.F.appendConfig.of(uY))
+       return OO.field(gO, !1) ? yO : yO.concat(LO.K.appendConfig.of(lO))
```

#### 282. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4711-L4715` → after: `L4711-L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4711-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4711-L4715) · [Before (L4711-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4711-L4715)

```diff
-     const ZY = HY.F.define(),
-       fY = HY.F.define(),
-       CY = HY.F.define(),
-       oY = HY.G.define({
-         create: () => new BY(lY.d.none, null, null),
+     const hO = LO.K.define(),
+       VO = LO.K.define(),
+       tO = LO.K.define(),
+       gO = LO.M.define({
+         create: () => new dO(kO.c.none, null, null),
```

#### 283. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4733` → after: `L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4733) · [Before (L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4733)

```diff
-         provide: YY => [lY.eb.from(YY, (YY => YY.panel)), lY.i.cl.from(YY, (YY => YY.diagnostics))]
+         provide: OO => [kO.jb.from(OO, (OO => OO.panel)), kO.i.ik.from(OO, (OO => OO.diagnostics))]
```

#### 284. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4735` → after: `L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4735) · [Before (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4735)

```diff
-     const FY = lY.d.mark({
+     const wO = kO.c.mark({
```

#### 285. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4763` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4763) · [Before (L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4763)

```diff
-       return (0, vY.b)("ul", {
+       return (0, zO.c)("ul", {
```

#### 286. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4780` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4780) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4780)

```diff
-           let bY = (0, lY.A)(YY, hY.open);
+           let EO = (0, kO.D)(OO, pO.open);
```

#### 287. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4800` → after: `L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4800) · [Before (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4800)

```diff
-       GY = lY.p.fromClass(class {
+       KO = kO.q.fromClass(class {
```

#### 288. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4847` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4847) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4847)

```diff
-     const AY = HY.r.define({
+     const cO = LO.s.define({
```

#### 289. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4850` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4850) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4850)

```diff
-         ...(0, HY.T)(YY.map((YY => YY.config)), {
+         ...(0, LO.ab)(OO.map((OO => OO.config)), {
```

#### 290. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4860-L4861` → after: `L4860-L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4860-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4860-L4861) · [Before (L4860-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4860-L4861)

```diff
-           needsRefresh: (YY, QY) => YY ? QY ? bY => YY(bY) || QY(bY) : YY : QY,
-           hideOn: (YY, QY) => YY ? QY ? (bY, lY, HY) => YY(bY, lY, HY) || QY(bY, lY, HY) : YY : QY,
+           needsRefresh: (OO, yO) => OO ? yO ? EO => OO(EO) || yO(EO) : OO : yO,
+           hideOn: (OO, yO) => OO ? yO ? (EO, kO, LO) => OO(EO, kO, LO) || yO(EO, kO, LO) : OO : yO,
```

#### 291. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4868` → after: `L4868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4868) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4868)

```diff
-       return YY ? QY ? (bY, lY) => QY(YY(bY, lY), lY) : YY : QY
+       return OO ? yO ? (EO, kO) => yO(OO(EO, kO), kO) : OO : yO
```

#### 292. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4881` → after: `L4881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4881) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4881)

```diff
-       if (YY) YY: for (let {
+       if (OO) OO: for (let {
```

#### 293. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4900` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4900) · [Before (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4900)

```diff
-       return (0, vY.b)("li", {
+       return (0, zO.c)("li", {
```

#### 294. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4902` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4902) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4902)

```diff
-       }, (0, vY.b)("span", {
+       }, (0, zO.c)("span", {
```

#### 295. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4916` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4916) · [Before (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4916)

```diff
-           ZY = pY < 0 ? yY : [yY.slice(0, pY), (0, vY.b)("u", yY.slice(pY, pY + 1)), yY.slice(pY + 1)],
+           hO = QO < 0 ? HO : [HO.slice(0, QO), (0, zO.c)("u", HO.slice(QO, QO + 1)), HO.slice(QO + 1)],
```

#### 296. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4918` → after: `L4918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4918) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4918)

```diff
-         return (0, vY.b)("button", {
+         return (0, zO.c)("button", {
```

#### 297. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4923` → after: `L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4923) · [Before (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4923)

```diff
-           "aria-label": ` Action: ${yY}${pY<0?"":` (access key "${HY[lY]})"`}.`
+           "aria-label": ` Action: ${HO}${QO<0?"":` (access key "${LO[kO]})"`}.`
```

#### 298. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4925` → after: `L4925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4925) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4925)

```diff
-       })), QY.source && (0, vY.b)("div", {
+       })), yO.source && (0, zO.c)("div", {
```

#### 299. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4937` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4937) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4937)

```diff
-         return (0, vY.b)("span", {
+         return (0, zO.c)("span", {
```

#### 300. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4950)

```diff
-         this.list = (0, vY.b)("ul", {
+         this.list = (0, zO.c)("ul", {
```

#### 301. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4981` → after: `L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4981) · [Before (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4981)

```diff
-         }), this.dom = (0, vY.b)("div", {
+         }), this.dom = (0, zO.c)("div", {
```

#### 302. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4983` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L4983) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L4983)

```diff
-         }, this.list, (0, vY.b)("button", {
+         }, this.list, (0, zO.c)("button", {
```

#### 303. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5033` → after: `L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5033) · [Before (L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5033)

```diff
-             QY.top < bY.top ? this.list.scrollTop -= (bY.top - QY.top) / lY : QY.bottom > bY.bottom && (this.list.scrollTop += (QY.bottom - bY.bottom) / lY)
+             yO.top < EO.top ? this.list.scrollTop -= (EO.top - yO.top) / kO : yO.bottom > EO.bottom && (this.list.scrollTop += (yO.bottom - EO.bottom) / kO)
```

#### 304. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5069` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5069) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5069)

```diff
-       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(YY)}</svg>')`
+       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(OO)}</svg>')`
```

#### 305. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5073` → after: `L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5073) · [Before (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5073)

```diff
-       return wY(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${YY}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
+       return mO(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${OO}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
```

#### 306. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5216-L5217` → after: `L5216-L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5216-L5217) · [Before (L5216-L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5216-L5217)

```diff
-     lY.l;
-     const uY = [oY, lY.i.cl.compute([oY], (YY => {
+     kO.m;
+     const lO = [gO, kO.i.ik.compute([gO], (OO => {
```

#### 307. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5222-L5223` → after: `L5222-L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5222-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5222-L5223) · [Before (L5222-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5222-L5223)

```diff
-       return QY && bY && QY.from != QY.to ? lY.d.set([FY.range(QY.from, QY.to)]) : lY.d.none
-     })), (0, lY.N)(xY, {
+       return yO && EO && yO.from != yO.to ? kO.c.set([wO.range(yO.from, yO.to)]) : kO.c.none
+     })), (0, kO.S)(bO, {
```

#### 308. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5227` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5227) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5227)

```diff
-   54846: (YY, QY, bY) => {
+   54488: (OO, yO, EO) => {
```

#### 309. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5230-L5231` → after: `L5230-L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5230-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5230-L5231) · [Before (L5230-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5230-L5231)

```diff
-       e: () => KY,
-       f: () => kY
+       f: () => DO,
+       h: () => MO
```

#### 310. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5233-L5235` → after: `L5233-L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5233-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5233-L5235) · [Before (L5233-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5233-L5235)

```diff
-     var lY = bY(54805),
-       HY = bY(54799),
-       vY = bY(54817);
+     var kO = EO(54439),
+       LO = EO(54431),
+       zO = EO(54450);
```

#### 311. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5253)

```diff
-         return (0, HY.O)(this.buffer, this.bufferPos)
+         return (0, LO.Y)(this.buffer, this.bufferPos)
```

#### 312. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5263` → after: `L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5263) · [Before (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5263)

```diff
-           let QY = (0, HY.$)(YY),
+           let yO = (0, LO.hb)(OO),
```

#### 313. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5265)

```diff
-           this.bufferPos += (0, HY.Q)(YY);
+           this.bufferPos += (0, LO._)(OO);
```

#### 314. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5402-L5403` → after: `L5402-L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5402-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5402-L5403) · [Before (L5402-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5402-L5403)

```diff
-       xY = HY.r.define({
-         combine: YY => (0, HY.T)(YY, FY, {
+       bO = LO.s.define({
+         combine: OO => (0, LO.ab)(OO, wO, {
```

#### 315. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5414` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5414) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5414)

```diff
-     const eY = lY.d.mark({
+     const UO = kO.c.mark({
```

#### 316. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5417)

```diff
-       DY = lY.d.mark({
+       RO = kO.c.mark({
```

#### 317. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5422` → after: `L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5422) · [Before (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5422)

```diff
-       return (0 == bY || YY(QY.sliceDoc(bY - 1, bY)) != HY.h.Word) && (lY == QY.doc.length || YY(QY.sliceDoc(lY, lY + 1)) != HY.h.Word)
+       return (0 == EO || OO(yO.sliceDoc(EO - 1, EO)) != LO.k.Word) && (kO == yO.doc.length || OO(yO.sliceDoc(kO, kO + 1)) != LO.k.Word)
```

#### 318. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5424)

```diff
-     const AY = lY.p.fromClass(class {
+     const cO = kO.q.fromClass(class {
```

#### 319. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5426` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5426) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5426)

```diff
-           this.cl = this.getDeco(YY)
+           this.ik = this.getDeco(OO)
```

#### 320. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5429` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5429) · [Before (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5429)

```diff
-           (YY.selectionSet || YY.docChanged || YY.viewportChanged) && (this.cl = this.getDeco(YY.view))
+           (OO.selectionSet || OO.docChanged || OO.viewportChanged) && (this.ik = this.getDeco(OO.view))
```

#### 321. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5437` → after: `L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5437) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5437)

```diff
-           if (vY.TZ.length > 1) return lY.d.none;
+           if (zO.zV.length > 1) return kO.c.none;
```

#### 322. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5441` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5441) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5441)

```diff
-             if (!QY.highlightWordAroundCursor) return lY.d.none;
+             if (!yO.highlightWordAroundCursor) return kO.c.none;
```

#### 323. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5443` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5443) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5443)

```diff
-             if (!YY) return lY.d.none;
+             if (!OO) return kO.c.none;
```

#### 324. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5447` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5447) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5447)

```diff
-             if (YY < QY.minSelectionLength || YY > 200) return lY.d.none;
+             if (OO < yO.minSelectionLength || OO > 200) return kO.c.none;
```

#### 325. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5450-L5452` → after: `L5450-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5450-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5450-L5452) · [Before (L5450-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5450-L5452)

```diff
-                   return YY(QY.sliceDoc(bY, bY + 1)) == HY.h.Word && YY(QY.sliceDoc(lY - 1, lY)) == HY.h.Word
-                 }(yY, bY, VY.from, VY.to)) return lY.d.none
-             } else if (qY = bY.sliceDoc(VY.from, VY.to), !qY) return lY.d.none
+                   return OO(yO.sliceDoc(EO, EO + 1)) == LO.k.Word && OO(yO.sliceDoc(kO - 1, kO)) == LO.k.Word
+                 }(HO, EO, BO.from, BO.to)) return kO.c.none
+             } else if (nO = EO.sliceDoc(BO.from, BO.to), !nO) return kO.c.none
```

#### 326. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5455` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5455) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5455)

```diff
-           for (let HY of YY.sHY) {
+           for (let LO of OO.xLO) {
```

#### 327. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5462)

```diff
-               if ((!yY || GY(yY, bY, HY, vY)) && (VY.empty && HY <= VY.from && vY >= VY.to ? pY.push(DY.range(HY, vY)) : (HY >= VY.to || vY <= VY.from) && pY.push(eY.range(HY, vY)), pY.length > QY.maxMatches)) return lY.d.none
+               if ((!HO || KO(HO, EO, LO, zO)) && (BO.empty && LO <= BO.from && zO >= BO.to ? QO.push(RO.range(LO, zO)) : (LO >= BO.to || zO <= BO.from) && QO.push(UO.range(LO, zO)), QO.length > yO.maxMatches)) return kO.c.none
```

#### 328. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5465)

```diff
-           return lY.d.set(pY)
+           return kO.c.set(QO)
```

#### 329. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5468)

```diff
-         cl: YY => YY.cl
+         ik: OO => OO.ik
```

#### 330. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5478-L5479` → after: `L5478-L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5478-L5479) · [Before (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5478-L5479)

```diff
-     const mY = HY.r.define({
-       combine: YY => (0, HY.T)(YY, {
+     const fO = LO.s.define({
+       combine: OO => (0, LO.ab)(OO, {
```

#### 331. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5500` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5500) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5500)

```diff
-         return this.literal ? YY : YY.replace(/\\([nrt\\])/g, ((YY, QY) => "n" == QY ? "\n" : "r" == QY ? "\r" : "t" == QY ? "\t" : "\\"))
+         return this.literal ? OO : OO.replace(/\\([nrt\\])/g, ((OO, yO) => "n" == yO ? "\n" : "r" == yO ? "\r" : "t" == yO ? "\t" : "\\"))
```

#### 332. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5511` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5511) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5511)

```diff
-           lY = YY.doc ? YY : HY.o.create({
+           kO = OO.doc ? OO : LO.q.create({
```

#### 333. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5526) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5526)

```diff
-       return YY.wholeWord && (qY = QY.doc, VY = QY.charCategorizer(QY.selection.main.head), vY = (YY, QY, bY, lY) => ((lY > YY || lY + bY.length < QY) && (lY = Math.max(0, YY - 2), bY = qY.sliceString(lY, Math.min(qY.length, QY + 2))), (VY(wY(bY, YY - lY)) != HY.h.Word || VY(dY(b … [truncated]
+       return OO.wholeWord && (nO = yO.doc, BO = yO.charCategorizer(yO.selection.main.head), zO = (OO, yO, EO, kO) => ((kO > OO || kO + EO.length < yO) && (kO = Math.max(0, OO - 2), EO = nO.sliceString(kO, Math.min(nO.length, yO + 2))), (BO(mO(EO, OO - kO)) != LO.k.Word || BO(jO(E … [truncated]
```

#### 334. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5582` → after: `L5582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5582) · [Before (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5582)

```diff
-       return YY.wholeWord && (qY = QY.charCategorizer(QY.selection.main.head), vY = (YY, QY, bY) => !bY[0].length || (qY(wY(bY.input, bY.index)) != HY.h.Word || qY(dY(bY.input, bY.index)) != HY.h.Word) && (qY(dY(bY.input, bY.index + bY[0].length)) != HY.h.Word || qY(wY(bY.input,  … [truncated]
+       return OO.wholeWord && (nO = yO.charCategorizer(yO.selection.main.head), zO = (OO, yO, EO) => !EO[0].length || (nO(mO(EO.input, EO.index)) != LO.k.Word || nO(jO(EO.input, EO.index)) != LO.k.Word) && (nO(jO(EO.input, EO.index + EO[0].length)) != LO.k.Word || nO(mO(EO.input,  … [truncated]
```

#### 335. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5591)

```diff
-       return YY.slice((0, HY.X)(YY, QY, !1), QY)
+       return OO.slice((0, LO.db)(OO, yO, !1), yO)
```

#### 336. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5595) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5595)

```diff
-       return YY.slice(QY, (0, HY.X)(YY, QY))
+       return OO.slice(yO, (0, LO.db)(OO, yO))
```

#### 337. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5640-L5642` → after: `L5640-L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5640-L5642) · [Before (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5640-L5642)

```diff
-     const zY = HY.F.define(),
-       iY = HY.F.define(),
-       uY = HY.G.define({
+     const oO = LO.K.define(),
+       iO = LO.K.define(),
+       lO = LO.M.define({
```

#### 338. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5645` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5645) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5645)

```diff
-           for (let bY of QY.effects) bY.is(zY) ? YY = new OY(bY.value.create(), YY.panel) : bY.is(iY) && (YY = new OY(YY.query, bY.value ? aY : null));
+           for (let EO of yO.effects) EO.is(oO) ? OO = new TO(EO.value.create(), OO.panel) : EO.is(iO) && (OO = new TO(OO.query, EO.value ? PO : null));
```

#### 339. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5648) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5648)

```diff
-         provide: YY => lY.eb.from(YY, (YY => YY.panel))
+         provide: OO => kO.jb.from(OO, (OO => OO.panel))
```

#### 340. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5655)

```diff
-     const WY = lY.d.mark({
+     const uO = kO.c.mark({
```

#### 341. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5658` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5658) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5658)

```diff
-       tY = lY.d.mark({
+       qO = kO.c.mark({
```

#### 342. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5661` → after: `L5661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5661) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5661)

```diff
-       EY = lY.p.fromClass(class {
+       xO = kO.q.fromClass(class {
```

#### 343. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5663` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5663) · [Before (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5663)

```diff
-           this.view = YY, this.cl = this.highlight(YY.state.field(uY))
+           this.view = OO, this.ik = this.highlight(OO.state.field(lO))
```

#### 344. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5667` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5667) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5667)

```diff
-           (QY != YY.startState.field(uY) || YY.docChanged || YY.selectionSet || YY.viewportChanged) && (this.cl = this.highlight(QY))
+           (yO != OO.startState.field(lO) || OO.docChanged || OO.selectionSet || OO.viewportChanged) && (this.ik = this.highlight(yO))
```

#### 345. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5674` → after: `L5674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5674) · [Before (L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5674)

```diff
-           if (!bY || !QY.spec.valid) return lY.d.none;
+           if (!EO || !yO.spec.valid) return kO.c.none;
```

#### 346. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5677-L5678` → after: `L5677-L5678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5677-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5677-L5678) · [Before (L5677-L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5677-L5678)

```diff
-           } = this, qY = new HY.y;
-           for (let lY = 0, HY = vY.sHY, BY = HY.length; lY < BY; lY++) {
+           } = this, nO = new LO.z;
+           for (let kO = 0, LO = zO.xLO, dO = LO.length; kO < dO; kO++) {
```

#### 347. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5685-L5686` → after: `L5685-L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5685-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5685-L5686) · [Before (L5685-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5685-L5686)

```diff
-               let bY = vY.state.selection.TZ.some((bY => bY.from == YY && bY.to == QY));
-               qY.add(YY, QY, bY ? tY : WY)
+               let EO = zO.state.selection.zV.some((EO => EO.from == OO && EO.to == yO));
+               nO.add(OO, yO, EO ? qO : uO)
```

#### 348. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5692` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5692) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5692)

```diff
-         cl: YY => YY.cl
+         ik: OO => OO.ik
```

#### 349. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5708` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5708) · [Before (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5708)

```diff
-         let qY = HY.k.single(vY.from, vY.to),
+         let nO = LO.o.single(zO.from, zO.to),
```

#### 350. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5725` → after: `L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5725) · [Before (L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5725)

```diff
-         let BY = HY.k.single(qY.from, qY.to),
+         let dO = LO.o.single(nO.from, nO.to),
```

#### 351. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5738` → after: `L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5738) · [Before (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5738)

```diff
-           selection: HY.k.create(lY.map((YY => HY.k.range(YY.from, YY.to)))),
+           selection: LO.o.create(kO.map((OO => LO.o.range(OO.from, OO.to)))),
```

#### 352. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5763` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5763) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5763)

```diff
-         return ZY && (yY = HY.k.single(ZY.from, ZY.to).map(oY), CY.push(HQ(YY, ZY)), CY.push(vY.facet(mY).scrollToMatch(yY.main, YY))), YY.dispatch({
+         return hO && (HO = LO.o.single(hO.from, hO.to).map(gO), tO.push(Ly(OO, hO)), tO.push(zO.facet(fO).scrollToMatch(HO.main, OO))), OO.dispatch({
```

#### 353. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5806-L5810` → after: `L5806-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5806-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5806-L5810) · [Before (L5806-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5806-L5810)

```diff
-         search: (null !== (bY = null === QY || void 0 === QY ? void 0 : QY.literal) && void 0 !== bY ? bY : yY.literal) ? VY : VY.replace(/\n/g, "\\n"),
-         caseSensitive: null !== (lY = null === QY || void 0 === QY ? void 0 : QY.caseSensitive) && void 0 !== lY ? lY : yY.caseSensitive,
-         literal: null !== (HY = null === QY || void 0 === QY ? void 0 : QY.literal) && void 0 !== HY ? HY : yY.literal,
-         regexp: null !== (vY = null === QY || void 0 === QY ? void 0 : QY.regexp) && void 0 !== vY ? vY : yY.regexp,
-         wholeWord: null !== (qY = null === QY || void 0 === QY ? void 0 : QY.wholeWord) && void 0 !== qY ? qY : yY.wholeWord
+         search: (null !== (EO = null === yO || void 0 === yO ? void 0 : yO.literal) && void 0 !== EO ? EO : HO.literal) ? BO : BO.replace(/\n/g, "\\n"),
+         caseSensitive: null !== (kO = null === yO || void 0 === yO ? void 0 : yO.caseSensitive) && void 0 !== kO ? kO : HO.caseSensitive,
+         literal: null !== (LO = null === yO || void 0 === yO ? void 0 : yO.literal) && void 0 !== LO ? LO : HO.literal,
+         regexp: null !== (zO = null === yO || void 0 === yO ? void 0 : yO.regexp) && void 0 !== zO ? zO : HO.regexp,
+         wholeWord: null !== (nO = null === yO || void 0 === yO ? void 0 : yO.wholeWord) && void 0 !== nO ? nO : HO.wholeWord
```

#### 354. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5815` → after: `L5815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5815) · [Before (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5815)

```diff
-       let QY = (0, lY.A)(YY, aY);
+       let yO = (0, kO.D)(OO, PO);
```

#### 355. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5834` → after: `L5834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5834) · [Before (L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5834)

```diff
-           effects: [iY.of(!0), QY ? zY.of(XY(YY.state, QY.query.spec)) : HY.F.appendConfig.of(qQ)]
+           effects: [iO.of(!0), yO ? oO.of(rO(OO.state, yO.query.spec)) : LO.K.appendConfig.of(ny)]
```

#### 356. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5841` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5841) · [Before (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5841)

```diff
-         let bY = (0, lY.A)(YY, aY);
+         let EO = (0, kO.D)(OO, PO);
```

#### 357. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5873` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5873) · [Before (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5873)

```diff
-           if (lY.TZ.length > 1 || lY.main.empty) return !1;
+           if (kO.zV.length > 1 || kO.main.empty) return !1;
```

#### 358. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5880` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5880) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5880)

```diff
-             pY.value.from == vY && (yY = VY.length), VY.push(HY.k.range(pY.value.from, pY.value.to))
+             QO.value.from == zO && (HO = BO.length), BO.push(LO.o.range(QO.value.from, QO.value.to))
```

#### 359. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5883` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5883) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5883)

```diff
-             selection: HY.k.create(VY, yY),
+             selection: LO.o.create(BO, HO),
```

#### 360. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5895)

```diff
-           } = (0, lY.cb)(YY, {
+           } = (0, kO.gb)(OO, {
```

#### 361. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5913` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5913) · [Before (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5913)

```diff
-               CY = yY ? +yY : BY.number;
+               tO = HO ? +HO : dO.number;
```

#### 362. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5919` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5919) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5919)

```diff
-               FY = HY.k.cursor(oY.from + Math.max(0, Math.min(fY, oY.length)));
+               wO = LO.o.cursor(gO.from + Math.max(0, Math.min(VO, gO.length)));
```

#### 363. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5935` → after: `L5935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5935) · [Before (L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5935)

```diff
-             TZ: vY
+             zV: zO
```

#### 364. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5943) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5943)

```diff
-             } = QY, vY = HY.k.create(lY.TZ.map((YY => QY.wordAt(YY.head) || HY.k.cursor(YY.head))), lY.mainIndex);
+             } = yO, zO = LO.o.create(kO.zV.map((OO => yO.wordAt(OO.head) || LO.o.cursor(OO.head))), kO.mainIndex);
```

#### 365. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5952` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5952) · [Before (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5952)

```diff
-           if (QY.selection.TZ.some((YY => QY.sliceDoc(YY.from, YY.to) != qY))) return !1;
+           if (yO.selection.zV.some((OO => yO.sliceDoc(OO.from, OO.to) != nO))) return !1;
```

#### 366. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5956` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5956) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5956)

```diff
-               TZ: lY
+               zV: kO
```

#### 367. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5972` → after: `L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5972) · [Before (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5972)

```diff
-             selection: QY.selection.addRange(HY.k.range(VY.from, VY.to), !1),
+             selection: yO.selection.addRange(LO.o.range(BO.from, BO.to), !1),
```

#### 368. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5984` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5984) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5984)

```diff
-           return (0, vY.b)("button", {
+           return (0, zO.c)("button", {
```

#### 369. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L5991) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L5991)

```diff
-         this.commit = this.commit.bind(this), this.searchField = (0, vY.b)("input", {
+         this.commit = this.commit.bind(this), this.searchField = (0, zO.c)("input", {
```

#### 370. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6001` → after: `L6001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6001) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6001)

```diff
-         }), this.replaceField = (0, vY.b)("input", {
+         }), this.replaceField = (0, zO.c)("input", {
```

#### 371. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6010` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6010) · [Before (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6010)

```diff
-         }), this.caseField = (0, vY.b)("input", {
+         }), this.caseField = (0, zO.c)("input", {
```

#### 372. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6016` → after: `L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6016) · [Before (L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6016)

```diff
-         }), this.reField = (0, vY.b)("input", {
+         }), this.reField = (0, zO.c)("input", {
```

#### 373. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6022` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6022) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6022)

```diff
-         }), this.wordField = (0, vY.b)("input", {
+         }), this.wordField = (0, zO.c)("input", {
```

#### 374. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6028` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6028) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6028)

```diff
-         }), this.dom = (0, vY.b)("div", {
+         }), this.dom = (0, zO.c)("div", {
```

#### 375. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6031` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6031) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6031)

```diff
-         }, [this.searchField, bY("next", (() => NY(YY)), [QQ(YY, "next")]), bY("prev", (() => IY(YY)), [QQ(YY, "previous")]), bY("select", (() => sY(YY)), [QQ(YY, "all")]), (0, vY.b)("label", null, [this.caseField, QQ(YY, "match case")]), (0, vY.b)("label", null, [this.reField, Q … [truncated]
+         }, [this.searchField, EO("next", (() => IO(OO)), [yy(OO, "next")]), EO("prev", (() => YO(OO)), [yy(OO, "previous")]), EO("select", (() => XO(OO)), [yy(OO, "all")]), (0, zO.c)("label", null, [this.caseField, yy(OO, "match case")]), (0, zO.c)("label", null, [this.reField, y … [truncated]
```

#### 376. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6051` → after: `L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6051) · [Before (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6051)

```diff
-         (0, lY.bb)(this.view, YY, "search-panel") ? YY.preventDefault(): 13 == YY.keyCode && YY.target == this.searchField ? (YY.preventDefault(), (YY.shiftKey ? IY : NY)(this.view)) : 13 == YY.keyCode && YY.target == this.replaceField && (YY.preventDefault(), nY(this.view))
+         (0, kO.db)(this.view, OO, "search-panel") ? OO.preventDefault(): 13 == OO.keyCode && OO.target == this.searchField ? (OO.preventDefault(), (OO.shiftKey ? YO : IO)(this.view)) : 13 == OO.keyCode && OO.target == this.replaceField && (OO.preventDefault(), aO(this.view))
```

#### 377. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6092` → after: `L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6092) · [Before (L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6092)

```diff
-           } return lY.i.announce.of(`${YY.state.phrase("current match")}. ${yY} ${YY.state.phrase("on line")} ${vY.number}.`)
+           } return kO.i.announce.of(`${OO.state.phrase("current match")}. ${HO} ${OO.state.phrase("on line")} ${zO.number}.`)
```

#### 378. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6132` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6132) · [Before (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6132)

```diff
-       qQ = [uY, HY.v.low(EY), vQ]
+       ny = [lO, LO.x.low(xO), zy]
```

#### 379. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6134) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6134)

```diff
-   54805: (YY, QY, bY) => {
+   54439: (OO, yO, EO) => {
```

#### 380. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6136-L6137` → after: `L6136-L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6136-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6136-L6137) · [Before (L6136-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6136-L6137)

```diff
-       d: () => gY,
-       f: () => yQ,
+       c: () => sO,
+       e: () => Hy,
```

#### 381. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6139-L6140` → after: `L6139-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6139-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6139-L6140) · [Before (L6139-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6139-L6140)

```diff
-       l: () => vq,
-       p: () => RQ,
+       m: () => nn,
+       q: () => Ay,
```

#### 382. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6144-L6145` → after: `L6143-L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6143-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6143-L6144) · [Before (L6144-L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6144-L6145)

```diff
-       y: () => vv,
-       A: () => Rv,
+       z: () => eL,
+       C: () => nz,
```

#### 383. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6147-L6148` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6146) · [Before (L6147-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6147-L6148)

```diff
-       F: () => pq,
-       L: () => Kv,
+       G: () => rz,
```

#### 384. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6150-L6152` → after: `L6148-L6151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6148-L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6148-L6151) · [Before (L6150-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6150-L6152)

```diff
-       M: () => Cv,
-       N: () => Mv,
-       Q: () => iH,
+       P: () => Uz,
+       L: () => jn,
+       R: () => gz,
+       S: () => Pz,
```

#### 385. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6156-L6160` → after: `L6156-L6160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6156-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6156-L6160) · [Before (L6156-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6156-L6160)

```diff
-       _: () => rv,
-       bb: () => WH,
-       cb: () => Qq,
-       eb: () => Yq,
-       fb: () => Ev
+       ab: () => vz,
+       db: () => qL,
+       gb: () => En,
+       jb: () => yn,
+       lb: () => Nz
```

#### 386. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6162` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6162) · [Before (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6162)

```diff
-     for (var lY = bY(54799), HY = bY(54812), vY = {
+     for (var kO = EO(54431), LO = EO(54446), zO = {
```

#### 387. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6244)

```diff
-     var ZY = bY(54817);
+     var hO = EO(54450);
```

#### 388. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6350` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6350) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6350)

```diff
-     class gY extends lY.B {
+     class sO extends kO.G {
```

#### 389. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6382` → after: `L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6382) · [Before (L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6382)

```diff
-         return lY.z.of(YY, QY)
+         return kO.D.of(OO, yO)
```

#### 390. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6388` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6388) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6388)

```diff
-     gY.none = lY.z.empty;
+     sO.none = kO.D.empty;
```

#### 391. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6424` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6424) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6424)

```diff
-     iY.prototype.mapMode = lY.t.TrackBefore, iY.prototype.point = !0;
+     iO.prototype.mapMode = kO.u.TrackBefore, iO.prototype.point = !0;
```

#### 392. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6427) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6427)

```diff
-         super(QY, bY, vY, YY), this.block = HY, this.isReplace = qY, this.mapMode = HY ? QY <= 0 ? lY.t.TrackBefore : lY.t.TrackAfter : lY.t.TrackDel
+         super(yO, EO, zO, OO), this.block = LO, this.isReplace = nO, this.mapMode = LO ? yO <= 0 ? kO.u.TrackBefore : kO.u.TrackAfter : kO.u.TrackDel
```

#### 393. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6454-L6455` → after: `L6454-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6454-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6454-L6455) · [Before (L6454-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6454-L6455)

```diff
-         start: null !== bY && void 0 !== bY ? bY : QY,
-         end: null !== lY && void 0 !== lY ? lY : QY
+         start: null !== EO && void 0 !== EO ? EO : yO,
+         end: null !== kO && void 0 !== kO ? kO : yO
```

#### 394. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6465` → after: `L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6465) · [Before (L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6465)

```diff
-     class tY extends lY.B {
+     class qO extends kO.G {
```

#### 395. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6477` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6477) · [Before (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6477)

```diff
-         return lY.z.of(YY, QY)
+         return kO.D.of(OO, yO)
```

#### 396. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6483` → after: `L6483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6483) · [Before (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6483)

```diff
-       return QY = 11 == YY.nodeType ? YY.getSelection ? YY : YY.ownerDocument : YY, QY.getSelection()
+       return yO = 11 == OO.nodeType ? OO.getSelection ? OO : OO.ownerDocument : OO, yO.getSelection()
```

#### 397. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6729` → after: `L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6729) · [Before (L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6729)

```diff
-         return this.level % 2 ? ZQ : pQ
+         return this.level % 2 ? hy : Qy
```

#### 398. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6746` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6746) · [Before (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6746)

```diff
-             (HY < 0 || (0 != lY ? lY < 0 ? qY.from < QY : qY.to > QY : YY[HY].level > qY.level)) && (HY = vY)
+             (LO < 0 || (0 != kO ? kO < 0 ? nO.from < yO : nO.to > yO : OO[LO].level > nO.level)) && (LO = zO)
```

#### 399. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6776` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6776) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6776)

```diff
-             fY = QY ? lY : lY + 1,
+             VO = yO ? kO : kO + 1,
```

#### 400. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6778` → after: `L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6778) · [Before (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6778)

```diff
-           YY: for (;;)
+           OO: for (;;)
```

#### 401. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6797` → after: `L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6797) · [Before (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6797)

```diff
-               if (CY == bY || (QY ? AQ[CY] != BY : AQ[CY] == BY)) break;
+               if (tO == EO || (yO ? cy[tO] != dO : cy[tO] == dO)) break;
```

#### 402. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6809` → after: `L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6809) · [Before (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6809)

```diff
-               fY = bY ? lY : lY + 1,
+               VO = EO ? kO : kO + 1,
```

#### 403. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6811` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6811) · [Before (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6811)

```diff
-             YY: for (;;)
+             OO: for (;;)
```

#### 404. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6830` → after: `L6830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6830) · [Before (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6830)

```diff
-                 if (CY == QY || (bY ? AQ[CY - 1] != BY : AQ[CY - 1] == BY)) break;
+                 if (tO == yO || (EO ? cy[tO - 1] != dO : cy[tO - 1] == dO)) break;
```

#### 405. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6845` → after: `L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6845) · [Before (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6845)

```diff
-             512 == HY ? HY = bY : 8 == HY && 4 == lY && (HY = 16), AQ[QY] = 4 == HY ? 2 : HY, 7 & HY && (lY = HY), bY = HY
+             512 == LO ? LO = EO : 8 == LO && 4 == kO && (LO = 16), cy[yO] = 4 == LO ? 2 : LO, 7 & LO && (kO = LO), EO = LO
```

#### 406. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6849` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6849) · [Before (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6849)

```diff
-             if (128 == HY) YY < BY - 1 && QY == AQ[YY + 1] && 24 & QY ? HY = AQ[YY] = QY : AQ[YY] = 256;
+             if (128 == LO) OO < dO - 1 && yO == cy[OO + 1] && 24 & yO ? LO = cy[OO] = yO : cy[OO] = 256;
```

#### 407. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6872` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6872) · [Before (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6872)

```diff
-                       bY = 2 & QY ? HY : 4 & QY ? 1 & QY ? vY : HY : 0;
+                       EO = 2 & yO ? LO : 4 & yO ? 1 & yO ? zO : LO : 0;
```

#### 408. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6938` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6938) · [Before (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6938)

```diff
-         VY = DQ.find(QY, BY, null !== (qY = HY.bidiLevel) && void 0 !== qY ? qY : -1, HY.assoc),
+         BO = Ry.find(yO, dO, null !== (nO = LO.bidiLevel) && void 0 !== nO ? nO : -1, LO.assoc),
```

#### 409. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6946` → after: `L6946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6946) · [Before (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6946)

```diff
-       let ZY = (0, lY.X)(YY.text, BY, yY.forward(vY, bY));
+       let hO = (0, kO.db)(OO.text, dO, HO.forward(zO, EO));
```

#### 410. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6949` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6949) · [Before (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6949)

```diff
-       return fY && ZY == pY && fY.level + (vY ? 0 : 1) < yY.level ? lY.k.cursor(fY.side(!vY, bY) + YY.from, fY.forward(vY, bY) ? 1 : -1, fY.level) : lY.k.cursor(ZY + YY.from, yY.forward(vY, bY) ? -1 : 1, yY.level)
+       return VO && hO == QO && VO.level + (zO ? 0 : 1) < HO.level ? kO.o.cursor(VO.side(!zO, EO) + OO.from, VO.forward(zO, EO) ? 1 : -1, VO.level) : kO.o.cursor(hO + OO.from, HO.forward(zO, EO) ? -1 : 1, HO.level)
```

#### 411. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6960-L6969` → after: `L6960-L6969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6960-L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6960-L6969) · [Before (L6960-L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6960-L6969)

```diff
-     const wQ = lY.r.define(),
-       dQ = lY.r.define(),
-       gQ = lY.r.define(),
-       zQ = lY.r.define(),
-       iQ = lY.r.define(),
-       uQ = lY.r.define(),
-       OQ = lY.r.define(),
-       WQ = lY.r.define(),
-       tQ = lY.r.define(),
-       EQ = lY.r.define({
+     const my = kO.s.define(),
+       jy = kO.s.define(),
+       sy = kO.s.define(),
+       oy = kO.s.define(),
+       iy = kO.s.define(),
+       ly = kO.s.define(),
+       Ty = kO.s.define(),
+       uy = kO.s.define(),
+       qy = kO.s.define(),
+       xy = kO.s.define({
```

#### 412. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6972)

```diff
-       UQ = lY.r.define({
+       Ny = kO.s.define({
```

#### 413. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6975` → after: `L6975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6975) · [Before (L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6975)

```diff
-       NQ = lY.r.define();
+       Iy = kO.s.define();
```

#### 414. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6985` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6985) · [Before (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6985)

```diff
-         return this.range.to <= YY.doc.length ? this : new IQ(lY.k.cursor(YY.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
+         return this.range.to <= OO.doc.length ? this : new Yy(kO.o.cursor(OO.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
```

#### 415. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6988` → after: `L6988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6988) · [Before (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6988)

```diff
-     const sQ = lY.F.define({
+     const Xy = kO.K.define({
```

#### 416. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6991` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6991) · [Before (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6991)

```diff
-       nQ = lY.F.define();
+       ay = kO.K.define();
```

#### 417. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6997` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L6997) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L6997)

```diff
-     const aQ = lY.r.define({
+     const Py = kO.s.define({
```

#### 418. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7001` → after: `L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7001) · [Before (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7001)

```diff
-     const TQ = lY.r.define({
+     const Wy = kO.s.define({
```

#### 419. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7026) · [Before (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7026)

```diff
-           cl: vY
+           ik: zO
```

#### 420. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7079-L7085` → after: `L7079-L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7079-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7079-L7085) · [Before (L7079-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7079-L7085)

```diff
-     const JQ = lY.r.define(),
-       kQ = lY.r.define(),
-       Yb = lY.r.define(),
-       Qb = lY.r.define(),
-       bb = lY.r.define(),
-       lb = lY.r.define(),
-       Hb = lY.r.define();
+     const Sy = kO.s.define(),
+       My = kO.s.define(),
+       OE = kO.s.define(),
+       yE = kO.s.define(),
+       EE = kO.s.define(),
+       kE = kO.s.define(),
+       LE = kO.s.define();
```

#### 421. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7092` → after: `L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7092) · [Before (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7092)

```diff
-       return lY.z.spans(HY, QY.from, QY.to, {
+       return kO.D.spans(LO, yO.from, yO.to, {
```

#### 422. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7114` → after: `L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7114) · [Before (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7114)

```diff
-     const qb = lY.r.define();
+     const nE = kO.s.define();
```

#### 423. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7132` → after: `L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7132) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7132)

```diff
-     const Vb = lY.r.define();
+     const BE = kO.s.define();
```

#### 424. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7259` → after: `L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7259) · [Before (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7259)

```diff
-               "style" == bY ? YY.style.cssText = lY : YY.getAttribute(bY) != lY && YY.setAttribute(bY, lY)
+               "style" == EO ? OO.style.cssText = kO : OO.getAttribute(EO) != kO && OO.setAttribute(EO, kO)
```

#### 425. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7337` → after: `L7337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7337) · [Before (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7337)

```diff
-           HY = (null === YY || void 0 === YY ? void 0 : YY.node) == bY ? YY : null,
+           LO = (null === OO || void 0 === OO ? void 0 : OO.node) == EO ? OO : null,
```

#### 426. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7455` → after: `L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7455) · [Before (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7455)

```diff
-         let BY = (QY < 0 ? lY : vY) || lY || vY;
+         let dO = (yO < 0 ? kO : zO) || kO || zO;
```

#### 427. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7458` → after: `L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7458) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7458)

```diff
-           offset: BY == lY ? HY : qY
+           offset: dO == kO ? LO : nO
```

#### 428. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7555` → after: `L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7555) · [Before (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7555)

```diff
-         if (bY) return TY(this.dom.getBoundingClientRect(), this.length ? 0 == YY : QY <= 0);
+         if (EO) return WO(this.dom.getBoundingClientRect(), this.length ? 0 == OO : yO <= 0);
```

#### 429. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7561` → after: `L7561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7561) · [Before (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7561)

```diff
-           for (let HY = lY ? QY.length - 1 : 0; bY = QY[HY], !(YY > 0 ? 0 == HY : HY == QY.length - 1 || bY.top < bY.bottom); HY += lY ? -1 : 1);
+           for (let LO = kO ? yO.length - 1 : 0; EO = yO[LO], !(OO > 0 ? 0 == LO : LO == yO.length - 1 || EO.top < EO.bottom); LO += kO ? -1 : 1);
```

#### 430. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7566` → after: `L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7566) · [Before (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7566)

```diff
-         if (!this.length) return lY.H.empty;
+         if (!this.length) return kO.Q.empty;
```

#### 431. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7570` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7570) · [Before (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7570)

```diff
-         if (!YY) return lY.H.empty;
+         if (!OO) return kO.Q.empty;
```

#### 432. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L7590` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/350.js#L7590) · [Before (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/350.js#L7590)

```diff
-         return lY.H.empty
+         return kO.Q.empty
```
