# Changed — Bundle Modifications Report (Part 039 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `39 / 93` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (199 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8)

#### 155. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6763` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6767) · [Before (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6763)

```diff
-                 children: [(0, aG.jsx)(vp, {}), " ", QZ.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(fZ=QZ.needs)&&void 0!==fZ?fZ:QZ.index} FIRST`]
+                 children: [(0, EV.jsx)(nO, {}), " ", Bh.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(bh=Bh.needs)&&void 0!==bh?bh:Bh.index} FIRST`]
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6777` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6781) · [Before (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6777)

```diff
-             const GZ = (null !== (sZ = QZ.stripStart) && void 0 !== sZ ? sZ : 0) + fZ;
+             const kh = (null !== (Vh = Bh.stripStart) && void 0 !== Vh ? Vh : 0) + bh;
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6779` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6783) · [Before (L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6779)

```diff
-               className: `CdLevelTile${GZ===QZ.index?" Current":""}${ZZ.open?"":" Locked"}${ZZ.open&&ZZ.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${kh===Bh.index?" Current":""}${hh.open?"":" Locked"}${hh.open&&hh.stars>=3?" Maxed":""}`,
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6894-L6896` → after: `L6898-L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6898-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6898-L6900) · [Before (L6894-L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6894-L6896)

```diff
-               sZ.current.style.left = rZ(gZ), GZ.current.style.left = rZ(IZ + fZ.fix), "catch" === fZ.phase ? (QZ = "Coming", NZ = "TRAIN COMING!") : gZ > fZ.zc + 2 ? (QZ = "Won", NZ = "YOU BEAT IT!") : ZZ >= 0 ? (QZ = "Lead", NZ = `YOU LEAD ${ZZ} m`) : (QZ = "Behind", NZ = `TRAI … [truncated]
-               const CZ = `${QZ}:${NZ}`;
-               CZ !== yZ && (yZ = CZ, aZ.current.className = `CdFreight CdFreight${QZ}`, pZ.current.textContent = NZ)
+               Vh.current.style.left = Zh(nh), kh.current.style.left = Zh(oh + bh.fix), "catch" === bh.phase ? (Bh = "Coming", Rh = "TRAIN COMING!") : nh > bh.zc + 2 ? (Bh = "Won", Rh = "YOU BEAT IT!") : hh >= 0 ? (Bh = "Lead", Rh = `YOU LEAD ${hh} m`) : (Bh = "Behind", Rh = `TRAI … [truncated]
+               const Wh = `${Bh}:${Rh}`;
+               Wh !== vh && (vh = Wh, xh.current.className = `CdFreight CdFreight${Bh}`, Oh.current.textContent = Rh)
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7001` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7005) · [Before (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7001)

```diff
-         className: `CdLanes${IZ?` CdLanes-${IZ}`:""}${aZ?" CdLanesOut":""}`,
+         className: `CdLanes${oh?` CdLanes-${oh}`:""}${xh?" CdLanesOut":""}`,
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7006` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7010) · [Before (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7006)

```diff
-               className: `CdLanePip${QZ}${ZZ===GZ?" CdLaneMe":""}`
+               className: `CdLanePip${Bh}${hh===kh?" CdLaneMe":""}`
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7113` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7117) · [Before (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7113)

```diff
-                 keyLabel: `${aZ+1}`,
+                 keyLabel: `${xh+1}`,
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7149` → after: `L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7153) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7149)

```diff
-         className: `CdUpgrade CdPerk-${fZ.id}`,
+         className: `CdUpgrade CdPerk-${bh.id}`,
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7161` → after: `L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7165) · [Before (L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7161)

```diff
-                 rotate: `${gZ.tilt}deg`
+                 rotate: `${nh.tilt}deg`
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7176` → after: `L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7180) · [Before (L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7176)

```diff
-             children: fZ.next ? `Next: ${fZ.next}` : fZ.now
+             children: bh.next ? `Next: ${bh.next}` : bh.now
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7201-L7202` → after: `L7205-L7206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7205-L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205-L7206) · [Before (L7201-L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7201-L7202)

```diff
-     var Wp = QZ(92),
-       Sp = QZ(20);
+     var wO = Bh(66),
+       lO = Bh(19);
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7213` → after: `L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7217) · [Before (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7213)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(fZ=QZ.step)&&void 0!==fZ?fZ:0}${aZ?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(bh=Bh.step)&&void 0!==bh?bh:0}${xh?" CdCopPulse-quiet":""}`,
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7218` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222) · [Before (L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7218)

```diff
-           className: `CdCopSide CdCopSide-${aZ.kind} ${aZ.side<0?"CdCopSide-L":"CdCopSide-R"}`
+           className: `CdCopSide CdCopSide-${xh.kind} ${xh.side<0?"CdCopSide-L":"CdCopSide-R"}`
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7231` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235) · [Before (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7231)

```diff
-         className: `CdRival CdRival-${QZ.kind}${aZ?" CdRivalHold":""}`,
+         className: `CdRival CdRival-${Bh.kind}${xh?" CdRivalHold":""}`,
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7233` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237) · [Before (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7233)

```diff
-           "--hold": `${null!==(fZ=QZ.hold)&&void 0!==fZ?fZ:0}`
+           "--hold": `${null!==(bh=Bh.hold)&&void 0!==bh?bh:0}`
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7235` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239) · [Before (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235)

```diff
-         children: ["cop" === QZ.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", QZ.who, " ", aZ ? "PULL OVER!" : sZ ? "ram" === sZ.kind ? "RAM!" : "BOX-IN!" : "cop" === QZ.kind ? `${QZ.gap} m behind` : QZ.gap >= 0 ? `${QZ.gap} m ahead` : `you lead by ${-QZ.gap} m`]
+         children: ["cop" === Bh.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", Bh.who, " ", xh ? "PULL OVER!" : Vh ? "ram" === Vh.kind ? "RAM!" : "BOX-IN!" : "cop" === Bh.kind ? `${Bh.gap} m behind` : Bh.gap >= 0 ? `${Bh.gap} m ahead` : `you lead by ${-Bh.gap} m`]
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7262` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266) · [Before (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7262)

```diff
-                 className: `CdKeyPip${QZ}`
+                 className: `CdKeyPip${Bh}`
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7268` → after: `L7272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272) · [Before (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7268)

```diff
-                 children: null !== (fZ = aZ.label) && void 0 !== fZ ? fZ : "KEY"
+                 children: null !== (bh = xh.label) && void 0 !== bh ? bh : "KEY"
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7272` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272)

```diff
-             className: `CdFuel${pZ?" CdFuelCrit":sZ<=.25?" CdFuelLow":sZ<=.5&&sZ>.4?" CdFuelHalf":""}${QZ.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${Oh?" CdFuelCrit":Vh<=.25?" CdFuelLow":Vh<=.5&&Vh>.4?" CdFuelHalf":""}${Bh.fuelFast?" CdFuelFast":""}`,
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7279` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7279)

```diff
-                 "--p": `${Math.round(100*sZ)}%`
+                 "--p": `${Math.round(100*Vh)}%`
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7287` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7291) · [Before (L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7287)

```diff
-     var Xp = QZ(1902);
+     var QO = Bh(1916);
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7443` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7447) · [Before (L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7443)

```diff
-       } = (0, Sp.p)(["isTouchScreen"]);
+       } = (0, lO.m)(["isTouchScreen"]);
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7488` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7492) · [Before (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7488)

```diff
-         pZ = null !== (fZ = QZ.finish) && void 0 !== fZ ? fZ : QZ.best;
+         Oh = null !== (bh = Bh.finish) && void 0 !== bh ? bh : Bh.best;
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7496` → after: `L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7500) · [Before (L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7496)

```diff
-           NZ !== fZ && sZ.current && (fZ = NZ, sZ.current.textContent = NZ.toLocaleString(), sZ.current.dataset.t = sZ.current.textContent, null === (gZ = GZ.current) || void 0 === gZ || gZ.style.setProperty("--p", `${Math.min(100,pZ>0?NZ/pZ*100:0)}%`));
+           Rh !== bh && Vh.current && (bh = Rh, Vh.current.textContent = Rh.toLocaleString(), Vh.current.dataset.t = Vh.current.textContent, null === (nh = kh.current) || void 0 === nh || nh.style.setProperty("--p", `${Math.min(100,Oh>0?Rh/Oh*100:0)}%`));
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7552` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7556) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7552)

```diff
-       const [pZ, yZ] = (0, CZ.useState)([]), rZ = (0, CZ.useRef)(null), [NZ, gZ] = (0, CZ.useState)(0), IZ = (0, CZ.useRef)(null !== (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.id) && void 0 !== fZ ? fZ : 0);
+       const [Oh, vh] = (0, Wh.useState)([]), Zh = (0, Wh.useRef)(null), [Rh, nh] = (0, Wh.useState)(0), oh = (0, Wh.useRef)(null !== (bh = null === xh || void 0 === xh ? void 0 : xh.id) && void 0 !== bh ? bh : 0);
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7598` → after: `L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7602) · [Before (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7598)

```diff
-         }, ZZ.id))), (0, Xp.f)())]
+         }, hh.id))), (0, QO.e)())]
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7619` → after: `L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7623) · [Before (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7619)

```diff
-             transform: `translate(${yZ}px, ${rZ}px) scale(0.5)`,
+             transform: `translate(${vh}px, ${Zh}px) scale(0.5)`,
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7622` → after: `L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7626) · [Before (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7622)

```diff
-             transform: `translate(${yZ}px, ${rZ-70}px) scale(1.4)`,
+             transform: `translate(${vh}px, ${Zh-70}px) scale(1.4)`,
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7627` → after: `L7631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7631) · [Before (L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7627)

```diff
-             transform: `translate(${NZ}px, ${gZ}px) scale(0.6)`,
+             transform: `translate(${Rh}px, ${nh}px) scale(0.6)`,
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7698` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7702) · [Before (L7698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7698)

```diff
-         GZ = (0, Bs.d)(),
+         kh = (0, rV.c)(),
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7742` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7746) · [Before (L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7742)

```diff
-             }, `${QZ.result.kind}${QZ.result.metres}${QZ.result.coins}`), aZ && (0, aG.jsx)(Np, {
+             }, `${Bh.result.kind}${Bh.result.metres}${Bh.result.coins}`), xh && (0, EV.jsx)(kO, {
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7862` → after: `L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7866) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7862)

```diff
-             fZ && !(0, ZG.isTypingInInput)() && (ZZ.stopPropagation(), ZZ.repeat || aZ || (0, ws.o)() || ("dir" in fZ ? QZ.browse(fZ.dir, !0) : (QZ.press(fZ.button), QZ.takeTicket())))
+             bh && !(0, UV.isTypingInInput)() && (hh.stopPropagation(), hh.repeat || xh || (0, PV.t)() || ("dir" in bh ? Bh.browse(bh.dir, !0) : (Bh.press(bh.button), Bh.takeTicket())))
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7958` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7962) · [Before (L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7958)

```diff
-           return null !== (ZZ = AZ) && void 0 !== ZZ && ZZ.readDrawnPosition(sZ, SZ) ? SZ[0] - (null !== (fZ = null === (QZ = GZ) || void 0 === QZ ? void 0 : QZ.shiftAt(SZ[2])) && void 0 !== fZ ? fZ : 0) : null
+           return null !== (hh = Yh) && void 0 !== hh && hh.readDrawnPosition(Vh, Lh) ? Lh[0] - (null !== (bh = null === (Bh = kh) || void 0 === Bh ? void 0 : Bh.shiftAt(Lh[2])) && void 0 !== bh ? bh : 0) : null
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7994` → after: `L7998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7998) · [Before (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7994)

```diff
-               null === (fZ = JZ) || void 0 === fZ || fZ.HC(ZZ)
+               null === (bh = lh) || void 0 === bh || bh.jW(hh)
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7996` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8000) · [Before (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7996)

```diff
-           }), GZ.water = IZ, ZZ.setCrosshairShown(!1), WZ = (0, KZ.J)((0, CZ.createElement)(xp, {
+           }), kh.water = oh, hh.setCrosshairShown(!1), Qh = (0, Th.U)((0, Wh.createElement)(GO, {
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8063` → after: `L8067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8067) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8063)

```diff
-                   return null !== (ZZ = null === (fZ = uZ) || void 0 === fZ ? void 0 : fZ.freightFront()) && void 0 !== ZZ ? ZZ : null
+                   return null !== (hh = null === (bh = th) || void 0 === bh ? void 0 : bh.freightFront()) && void 0 !== hh ? hh : null
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8073` → after: `L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8077) · [Before (L8073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8073)

```diff
-               if (null === (eZ = uZ) || void 0 === eZ || eZ.nC(TZ.x, TZ.y, TZ.z, TZ.size, TZ.growMs), TZ.ball) null === (xZ = oZ) || void 0 === xZ || xZ.ball(TZ.x, TZ.y, TZ.z, TZ.size, TZ.growMs, !0 === TZ.lava, !0 === TZ.meteor);
+               if (null === (dh = th) || void 0 === dh || dh.dW(yh.x, yh.y, yh.z, yh.size, yh.growMs), yh.ball) null === (Ah = mh) || void 0 === Ah || Ah.ball(yh.x, yh.y, yh.z, yh.size, yh.growMs, !0 === yh.lava, !0 === yh.meteor);
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8085` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8089) · [Before (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8085)

```diff
-               null === (EZ = JZ) || void 0 === EZ || EZ.HC(TZ), null === (iZ = cZ) || void 0 === iZ || iZ.HC(TZ);
+               null === (ah = lh) || void 0 === ah || ah.jW(yh), null === (gh = Ch) || void 0 === gh || gh.jW(yh);
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8088` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8092) · [Before (L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8088)

```diff
-               null === (HZ = cZ) || void 0 === HZ || HZ.HC(TZ);
+               null === (Fh = Ch) || void 0 === Fh || Fh.jW(yh);
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8091` → after: `L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8095) · [Before (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8091)

```diff
-               null === (PZ = JZ) || void 0 === PZ || PZ.setLights(TZ.on, null !== (UZ = TZ.shade) && void 0 !== UZ ? UZ : 1), null === (kZ = GZ) || void 0 === kZ || kZ.HC(TZ);
+               null === (sh = lh) || void 0 === sh || sh.setLights(yh.on, null !== (qh = yh.shade) && void 0 !== qh ? qh : 1), null === (zh = kh) || void 0 === zh || zh.jW(yh);
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8094` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8098) · [Before (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8094)

```diff
-               tZ.freight(null), null === (VZ = uZ) || void 0 === VZ || VZ.clear(), null === (DZ = oZ) || void 0 === DZ || DZ.clear(), null === (YZ = nZ) || void 0 === YZ || YZ.clear(), null === (OZ = GZ) || void 0 === OZ || OZ.HC(TZ);
+               Nh.freight(null), null === (ch = th) || void 0 === ch || ch.clear(), null === (Dh = mh) || void 0 === Dh || Dh.clear(), null === (jh = wh) || void 0 === jh || jh.clear(), null === (eh = kh) || void 0 === eh || eh.jW(yh);
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8103` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8107) · [Before (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8103)

```diff
-               null === (FZ = GZ) || void 0 === FZ || FZ.HC(TZ)
+               null === (Gh = kh) || void 0 === Gh || Gh.jW(yh)
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8106` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8110) · [Before (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8106)

```diff
-         oC: () => {
+         pW: () => {
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8108` → after: `L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8112) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8108)

```diff
-           null === (ZZ = cZ) || void 0 === ZZ || ZZ.oC()
+           null === (hh = Ch) || void 0 === hh || hh.pW()
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8116` → after: `L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8120) · [Before (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8116)

```diff
-               eZ = Math.abs(QZ) > 120 ? eZ : eZ + (Math.max(0, QZ) - eZ) * Math.min(1, ZZ / 120)
+               dh = Math.abs(Bh) > 120 ? dh : dh + (Math.max(0, Bh) - dh) * Math.min(1, hh / 120)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   66223: (ZZ, fZ, QZ) => {
+   66195: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6)

```diff
-       d: () => pZ
+       e: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var aZ = QZ(45861);
+     var xh = Bh(45776);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const fZ = null !== (ZZ = this.free.pop()) && void 0 !== ZZ ? ZZ : this.count++;
+         const bh = null !== (hh = this.free.pop()) && void 0 !== hh ? hh : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28)

```diff
-         } = this, yZ = ZZ * aZ.b;
+         } = this, vh = hh * xh.d;
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32)

```diff
-         this.pool.records[ZZ * aZ.b + aZ.e] = 1, this.pool.markDirty(ZZ)
+         this.pool.records[hh * xh.d + xh.e] = 1, this.pool.markDirty(hh)
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   66241: (ZZ, fZ, QZ) => {
+   66228: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var pZ = QZ(66223);
+     var Oh = Bh(66195);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L88)

```diff
-         this.api = ZZ, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new pZ.d(ZZ, {
+         this.api = hh, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Oh.e(hh, {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L94)

```diff
-         if (ZZ.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ZZ.id} with < 2 waypoints`);
+         if (hh.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${hh.id} with < 2 waypoints`);
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L96)

```diff
-         if (!fZ) return void(this.unshown.has(ZZ.itemName) || (this.unshown.add(ZZ.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ZZ.itemName}"`)));
+         if (!bh) return void(this.unshown.has(hh.itemName) || (this.unshown.add(hh.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${hh.itemName}"`)));
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L160)

```diff
-         null === (ZZ = this.pipeVisualizer) || void 0 === ZZ || ZZ.zW()
+         null === (hh = this.pipeVisualizer) || void 0 === hh || hh.ZC()
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L165)

```diff
-         const rZ = null === (yZ = this.api.dD(ZZ)) || void 0 === yZ ? void 0 : yZ.name;
+         const Zh = null === (vh = this.api.eD(hh)) || void 0 === vh ? void 0 : vh.name;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L169)

```diff
-     var CZ = QZ(66244);
+     var Wh = Bh(66236);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L186-L187` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L186-L187) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L186-L187)

```diff
-         oC: () => {
-           aZ.zW()
+         pW: () => {
+           xh.ZC()
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L194)

```diff
-   66250: (ZZ, fZ, QZ) => {
+   66238: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L198` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L197-L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L198)

```diff
-       g: () => yZ
+       h: () => Oh,
+       l: () => vh
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200)

```diff
-     var aZ = QZ(66254),
+     var xh = Bh(66247),
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L222)

```diff
-         this.jI({
+         this.OW({
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L234)

```diff
-         const sZ = aZ.g[fZ];
+         const Vh = xh.h[bh];
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L240)

```diff
-             }), null === this.view.reward) this.jI({
+             }), null === this.view.reward) this.OW({
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             reward: null !== (GZ = this.queued.shift()) && void 0 !== GZ ? GZ : null
+             reward: null !== (kh = this.queued.shift()) && void 0 !== kh ? kh : null
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L256)

```diff
-           this.rewardTimer = null, this.jI({
+           this.rewardTimer = null, this.OW({
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-             reward: null !== (ZZ = this.queued.shift()) && void 0 !== ZZ ? ZZ : null
+             reward: null !== (hh = this.queued.shift()) && void 0 !== hh ? hh : null
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L266)

```diff
-         this.view = ZZ, sZ.l.jI(GZ, ZZ)
+         this.view = hh, Vh.i.OW(kh, hh)
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L270)

```diff
-   66244: (ZZ, fZ, QZ) => {
+   66236: (hh, bh, Bh) => {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L274)

```diff
-     var aZ = QZ(74);
+     var xh = Bh(52);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L278-L281` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L278-L281) · [Before (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L278-L281)

```diff
-     var yZ = QZ(2232),
-       rZ = QZ(1770),
-       NZ = QZ(4607),
-       gZ = QZ(66250);
+     var vh = Bh(2218),
+       Zh = Bh(1787),
+       Rh = Bh(4905),
+       nh = Bh(66238);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L289)

```diff
-           !ZZ || fZ || CZ || "loading" === IZ || (fZ = !0, (0, yZ.g)({
+           !hh || bh || Wh || "loading" === oh || (bh = !0, (0, vh.h)({
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L294)

```diff
-         vZ = new gZ.g;
+         Hh = new nh.l;
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L298)

```diff
-           QZ.e(229).then((() => QZ(68808))).then((ZZ => {
+           Bh.e(231).then((() => Bh(68760))).then((hh => {
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L302)

```diff
-             CZ || (uZ = (0, NZ.J)((0, aZ.createElement)(fZ, {
+             Wh || (th = (0, Rh.U)((0, xh.createElement)(bh, {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L306)

```diff
-             CZ || (IZ = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rZ.i)(ZZ) ? " (chunk load failed)" : ""), ZZ))
+             Wh || (oh = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Zh.d)(hh) ? " (chunk load failed)" : ""), hh))
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L319)

```diff
-   66254: (ZZ, fZ, QZ) => {
+   66247: (hh, bh, Bh) => {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L323-L324` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323-L324) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323-L324)

```diff
-       g: () => yZ,
-       i: () => pZ
+       h: () => vh,
+       k: () => Oh
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L391)

```diff
-       text: `A free ${sZ} is waiting for you`,
+       text: `A free ${Vh} is waiting for you`,
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L395)

```diff
-       text: `Here's your ${sZ}`,
+       text: `Here's your ${Vh}`,
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L402)

```diff
-     aZ.flatMap((ZZ => [...GZ[ZZ].steps.map((fZ => `${ZZ}:${fZ.key}`)), `${ZZ}:done`]))
+     xh.flatMap((hh => [...kh[hh].steps.map((bh => `${hh}:${bh.key}`)), `${hh}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   66250: (ZZ, fZ, QZ) => {
+   66238: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L7-L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L8)

```diff
-       g: () => yZ
+       h: () => Oh,
+       l: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10)

```diff
-     var aZ = QZ(66254),
+     var xh = Bh(66247),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L32)

```diff
-         this.jI({
+         this.OW({
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const sZ = aZ.g[fZ];
+         const Vh = xh.h[bh];
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.jI({
+             }), null === this.view.reward) this.OW({
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (GZ = this.queued.shift()) && void 0 !== GZ ? GZ : null
+             reward: null !== (kh = this.queued.shift()) && void 0 !== kh ? kh : null
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.jI({
+           this.rewardTimer = null, this.OW({
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (ZZ = this.queued.shift()) && void 0 !== ZZ ? ZZ : null
+             reward: null !== (hh = this.queued.shift()) && void 0 !== hh ? hh : null
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = ZZ, sZ.l.jI(GZ, ZZ)
+         this.view = hh, Vh.i.OW(kh, hh)
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   66244: (ZZ, fZ, QZ) => {
+   66236: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var aZ = QZ(74);
+     var xh = Bh(52);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var yZ = QZ(2232),
-       rZ = QZ(1770),
-       NZ = QZ(4607),
-       gZ = QZ(66250);
+     var vh = Bh(2218),
+       Zh = Bh(1787),
+       Rh = Bh(4905),
+       nh = Bh(66238);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !ZZ || fZ || CZ || "loading" === IZ || (fZ = !0, (0, yZ.g)({
+           !hh || bh || Wh || "loading" === oh || (bh = !0, (0, vh.h)({
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104)

```diff
-         vZ = new gZ.g;
+         Hh = new nh.l;
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           QZ.e(229).then((() => QZ(68808))).then((ZZ => {
+           Bh.e(231).then((() => Bh(68760))).then((hh => {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             CZ || (uZ = (0, NZ.J)((0, aZ.createElement)(fZ, {
+             Wh || (th = (0, Rh.U)((0, xh.createElement)(bh, {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116)

```diff
-             CZ || (IZ = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rZ.i)(ZZ) ? " (chunk load failed)" : ""), ZZ))
+             Wh || (oh = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Zh.d)(hh) ? " (chunk load failed)" : ""), hh))
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   66254: (ZZ, fZ, QZ) => {
+   66247: (hh, bh, Bh) => {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L133-L134)

```diff
-       g: () => yZ,
-       i: () => pZ
+       h: () => vh,
+       k: () => Oh
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201)

```diff
-       text: `A free ${sZ} is waiting for you`,
+       text: `A free ${Vh} is waiting for you`,
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205)

```diff
-       text: `Here's your ${sZ}`,
+       text: `Here's your ${Vh}`,
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212)

```diff
-     aZ.flatMap((ZZ => [...GZ[ZZ].steps.map((fZ => `${ZZ}:${fZ.key}`)), `${ZZ}:done`]))
+     xh.flatMap((hh => [...kh[hh].steps.map((bh => `${hh}:${bh.key}`)), `${hh}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4)

```diff
-   66259: (ZZ, fZ, QZ) => {
+   66249: (hh, bh, Bh) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (187 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4)

```diff
-   66266: (ZZ, fZ, QZ) => {
+   66256: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L6-L27` → after: `L6-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L6-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6-L27) · [Before (L6-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6-L27)

```diff
-       "./breach-zero-uncaught.webp": 66271,
-       "./breach-zero.webp": 66278,
-       "./brood-father-uncaught.webp": 66284,
-       "./brood-father.webp": 66287,
-       "./carousel-uncaught.webp": 66295,
-       "./carousel.webp": 66301,
-       "./deadlock-uncaught.webp": 66308,
-       "./deadlock.webp": 66315,
-       "./doom-warlord-uncaught.webp": 66318,
-       "./doom-warlord.webp": 66326,
-       "./frost-revenant-uncaught.webp": 66333,
-       "./frost-revenant.webp": 66339,
-       "./hollow-choir-uncaught.webp": 66341,
-       "./hollow-choir.webp": 66348,
-       "./magma-warden-uncaught.webp": 66350,
-       "./magma-warden.webp": 66356,
- ... (6 more removed lines; see GitHub link above)
+       "./breach-zero-uncaught.webp": 66261,
+       "./breach-zero.webp": 66264,
+       "./brood-father-uncaught.webp": 66270,
+       "./brood-father.webp": 66273,
+       "./carousel-uncaught.webp": 66278,
+       "./carousel.webp": 66283,
+       "./deadlock-uncaught.webp": 66292,
+       "./deadlock.webp": 66301,
+       "./doom-warlord-uncaught.webp": 66310,
+       "./doom-warlord.webp": 66314,
+       "./frost-revenant-uncaught.webp": 66319,
+       "./frost-revenant.webp": 66326,
+       "./hollow-choir-uncaught.webp": 66328,
+       "./hollow-choir.webp": 66330,
+       "./magma-warden-uncaught.webp": 66333,
+       "./magma-warden.webp": 66339,
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L44)

```diff
-     }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 66266
+     }, Vh.resolve = kh, hh.exports = Vh, Vh.id = 66256
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L46)

```diff
-   39856: (ZZ, fZ, QZ) => {
+   39816: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L48)

```diff
-       e: () => pZ
+       b: () => Oh
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L50)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L52)

```diff
-       GZ = QZ(1395);
+       kh = Bh(1364);
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L71)

```diff
-   39594: (ZZ, fZ, QZ) => {
+   39538: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L74-L76` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L74-L76) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L74-L76)

```diff
-       d: () => cZ,
-       f: () => bZ,
-       g: () => vZ
+       e: () => Ch,
+       h: () => ih,
+       k: () => Hh
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L80-L88` → after: `L80-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L80-L88) · [Before (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L80-L88)

```diff
-       GZ = QZ(74),
-       pZ = QZ(92),
-       yZ = QZ(1801),
-       rZ = QZ(1909),
-       NZ = QZ(1794),
-       gZ = QZ(1590),
-       IZ = QZ(1509),
-       CZ = QZ(39598),
-       KZ = QZ(1395);
+       kh = Bh(52),
+       Oh = Bh(66),
+       vh = Bh(1824),
+       Zh = Bh(1924),
+       Rh = Bh(1815),
+       nh = Bh(1559),
+       oh = Bh(1467),
+       Wh = Bh(39541),
+       Th = Bh(1364);
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L92)

```diff
-       return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
+       return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L112)

```diff
-       const QZ = (0, CZ.s)(ZZ),
+       const Bh = (0, Wh.r)(hh),
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L114)

```diff
-       return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
+       return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L124)

```diff
-       const rZ = fZ && (0, CZ.z)(sZ, GZ),
+       const Zh = bh && (0, Wh.y)(Vh, kh),
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126)

```diff
-         IZ = pZ ? aZ : QZ;
+         oh = Oh ? xh : Bh;
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L131-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L131-L132) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L131-L132)

```diff
-         (0, CZ.o)(sZ)
-       }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
+         (0, Wh.m)(Vh)
+       }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L145)

```diff
-       } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
+       } = (0, oh.D)(), vh = Xh(bh, Bh);
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L152)

```diff
-           children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
+           children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L158)

```diff
-           }), !sZ && (0, KZ.jsx)(rZ.d, {
+           }), !Vh && (0, Th.jsx)(Zh.c, {
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L161)

```diff
-               (0, CZ.g)(QZ)
+               (0, Wh.h)(Bh)
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L165)

```diff
-           }), !yZ && (0, KZ.jsx)(rZ.g, {
+           }), !vh && (0, Th.jsx)(Zh.f, {
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L168)

```diff
-               (0, CZ.o)(fZ)
+               (0, Wh.m)(bh)
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L239) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L239)

```diff
-       } = (0, yZ.b)({
+       } = (0, vh.d)({
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L299)

```diff
-       }), (0, NZ.n)())
+       }), (0, Rh.j)())
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340)

```diff
-       }), (0, NZ.n)()) : null
+       }), (0, Rh.j)()) : null
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L343)

```diff
-   66402: (ZZ, fZ, QZ) => {
+   66376: (hh, bh, Bh) => {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L345)

```diff
-       b: () => aZ
+       e: () => xh
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L349-L350` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L349-L350) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L349-L350)

```diff
-         this.jI = ZZ, this.beforeOpen = fZ, this.afterClose = QZ, this.open = !1, this.Jv = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.Jv && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.OW = hh, this.beforeOpen = bh, this.afterClose = Bh, this.open = !1, this.UH = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.UH && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L368)

```diff
-         this.open = !1, this.emit(), this.Jv = !0
+         this.open = !1, this.emit(), this.UH = !0
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L374)

```diff
-         this.Jv || (this.snapshot = this.buildSnapshot(), this.jI(this.snapshot))
+         this.UH || (this.snapshot = this.buildSnapshot(), this.OW(this.snapshot))
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L378)

```diff
-   66262: (ZZ, fZ, QZ) => {
+   66252: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L382-L384` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L384) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L384)

```diff
-     var aZ = QZ(74);
-     var sZ = QZ(20),
-       GZ = QZ(2815),
+     var xh = Bh(52);
+     var Vh = Bh(19),
+       kh = Bh(2796),
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L386-L387) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L386-L387)

```diff
-       yZ = QZ(4607),
-       rZ = QZ(1360),
+       vh = Bh(4905),
+       Zh = Bh(1326),
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L389-L399` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L389-L399) · [Before (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L389-L399)

```diff
-       gZ = QZ(1900),
-       IZ = QZ(1509),
-       CZ = QZ(7453),
-       KZ = QZ(1932),
-       vZ = QZ(1909),
-       uZ = QZ(2820),
-       qZ = QZ(1794),
-       zZ = QZ(2593),
-       hZ = QZ(2696),
-       oZ = QZ(155);
-     const nZ = QZ(66266),
+       nh = Bh(1910),
+       oh = Bh(1467),
+       Wh = Bh(7498),
+       Th = Bh(1941),
+       Hh = Bh(1924),
+       th = Bh(2802),
+       fh = Bh(1815),
+       Xh = Bh(2601),
+       Kh = Bh(2706),
+       mh = Bh(119);
+     const wh = Bh(66256),
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L404-L406` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L404-L406) · [Before (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L404-L406)

```diff
-       const QZ = fZ ? ZZ : `${ZZ}-uncaught`,
-         aZ = (0, oZ.e)(JZ, QZ);
-       return void 0 !== aZ || cZ.has(QZ) || (cZ.add(QZ), console.warn(`Containment Breach has no mugshot ${QZ}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), aZ
+       const Bh = bh ? hh : `${hh}-uncaught`,
+         xh = (0, mh.c)(lh, Bh);
+       return void 0 !== xh || Ch.has(Bh) || (Ch.add(Bh), console.warn(`Containment Breach has no mugshot ${Bh}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), xh
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408)

```diff
-     var AZ = QZ(1395);
+     var Yh = Bh(1364);
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L424-L425) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L424-L425)

```diff
-       const IZ = `${sZ}Title`;
-       return (0, AZ.jsx)(CZ.e, {
+       const oh = `${Vh}Title`;
+       return (0, Yh.jsx)(Wh.c, {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L445)

```diff
-             }), pZ, (0, AZ.jsx)(vZ.h, {
+             }), Oh, (0, Yh.jsx)(Hh.j, {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L465)

```diff
-       return (0, AZ.jsx)(uZ.d, {
+       return (0, Yh.jsx)(th.e, {
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L477)

```diff
-       return (0, KZ.e)(sZ, !QZ), (0, AZ.jsx)("span", {
+       return (0, Th.b)(Vh, !Bh), (0, Yh.jsx)("span", {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L497)

```diff
-       return (0, AZ.jsx)(qZ.h, {
+       return (0, Yh.jsx)(fh.f, {
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L531)

```diff
-       } = (0, IZ.J)(), pZ = (0, hZ.f)("itemInfo", (ZZ => ZZ[QZ])), {
+       } = (0, oh.D)(), Oh = (0, Kh.j)("itemInfo", (hh => hh[Bh])), {
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L558)

```diff
-             text: null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.displayName) && void 0 !== fZ ? fZ : QZ,
+             text: null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.displayName) && void 0 !== bh ? bh : Bh,
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L570)

```diff
-               children: GZ(`${WZ}:chipDroppedBy`)
+               children: kh(`${Qh}:chipDroppedBy`)
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L579)

```diff
-             children: GZ(`${WZ}:chipYouHave`)
+             children: kh(`${Qh}:chipYouHave`)
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L585)

```diff
-             }), ` / ${aZ.toLocaleString()}`]
+             }), ` / ${xh.toLocaleString()}`]
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663)

```diff
-     var PZ = QZ(66402);
+     var sh = Bh(66376);
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L665)

```diff
-     class kZ extends PZ.b {
+     class zh extends sh.e {
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L683-L685` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L683-L685) · [Before (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L683-L685)

```diff
-         codexAnyDifficulty: `${WZ}:codexNeedsAny`,
-         codexNormalOnly: `${WZ}:codexNeedsNormal`,
-         codexHardOnly: `${WZ}:codexNeedsHard`
+         codexAnyDifficulty: `${Qh}:codexNeedsAny`,
+         codexNormalOnly: `${Qh}:codexNeedsNormal`,
+         codexHardOnly: `${Qh}:codexNeedsHard`
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L693-L695` → after: `L693-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L693-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L693-L695) · [Before (L693-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L693-L695)

```diff
-         codexContained: `${WZ}:codexContainedBadge`,
-         codexEncountered: `${WZ}:codexEncounteredBadge`,
-         codexUnidentified: `${WZ}:codexUnidentifiedBadge`
+         codexContained: `${Qh}:codexContainedBadge`,
+         codexEncountered: `${Qh}:codexEncounteredBadge`,
+         codexUnidentified: `${Qh}:codexUnidentifiedBadge`
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L705)

```diff
-       } = (0, IZ.J)();
+       } = (0, oh.D)();
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L715-L716` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L715-L716) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L715-L716)

```diff
-       } = (0, IZ.J)();
-       return "codexUnidentified" === ZZ.codexEntryState ? fZ(`${WZ}:codexUnidentifiedName`) : ZZ.codexEntryName
+       } = (0, oh.D)();
+       return "codexUnidentified" === hh.codexEntryState ? bh(`${Qh}:codexUnidentifiedName`) : hh.codexEntryName
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L797)

```diff
-       } = (0, IZ.J)();
+       } = (0, oh.D)();
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L800)

```diff
-         children: [aZ(`${WZ}:codexProgress`, {
+         children: [xh(`${Qh}:codexProgress`, {
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L821)

```diff
-       } = (0, IZ.J)(), sZ = "codexContained" === fZ.codexEntryState;
+       } = (0, oh.D)(), Vh = "codexContained" === bh.codexEntryState;
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L828)

```diff
-             children: aZ(`${WZ}:codexFileNumber`, {
+             children: xh(`${Qh}:codexFileNumber`, {
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L845)

```diff
-               children: [aZ(`${WZ}:codexContainments`, {
+               children: [xh(`${Qh}:codexContainments`, {
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L853)

```diff
-               children: aZ(`${WZ}:codexContainedBadge`)
+               children: xh(`${Qh}:codexContainedBadge`)
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L865)

```diff
-                 children: aZ(`${WZ}:codexRedacted`)
+                 children: xh(`${Qh}:codexRedacted`)
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L870)

```diff
-                 children: aZ(`${WZ}:codexHintLabel`)
+                 children: xh(`${Qh}:codexHintLabel`)
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L887) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L887)

```diff
-       const QZ = (0, gZ.k)(UZ, fZ.getSnapshot()),
+       const Bh = (0, nh.i)(qh, bh.getSnapshot()),
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L890)

```diff
-         } = (0, IZ.J)();
+         } = (0, oh.D)();
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L898)

```diff
-         title: aZ(`${WZ}:codexTitle`),
+         title: xh(`${Qh}:codexTitle`),
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L917-L919` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L917-L919) · [Before (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L917-L919)

```diff
-     var BZ = QZ(167),
-       Zf = QZ(39856);
-     class ff extends PZ.b {
+     var uh = Bh(133),
+       hb = Bh(39816);
+     class bb extends sh.e {
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1045` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1045) · [Before (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1045)

```diff
-         loadoutSlotOptions: fZ.loadoutSlotOptions.map((ZZ => null !== aZ && ZZ.loadoutOptionId === aZ.loadoutOptionId ? aZ : ZZ))
+         loadoutSlotOptions: bh.loadoutSlotOptions.map((hh => null !== xh && hh.loadoutOptionId === xh.loadoutOptionId ? xh : hh))
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1049)

```diff
-         loadoutSlots: ZZ.loadoutSlots.map((ZZ => ZZ === fZ ? sZ : ZZ))
+         loadoutSlots: hh.loadoutSlots.map((hh => hh === bh ? Vh : hh))
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1056)

```diff
-         loadoutPerks: ZZ.loadoutPerks.map((ZZ => ZZ.loadoutPerkId === fZ.loadoutPerkId ? fZ : ZZ))
+         loadoutPerks: hh.loadoutPerks.map((hh => hh.loadoutPerkId === bh.loadoutPerkId ? bh : hh))
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1120) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1120)

```diff
-         return (null !== (QZ = fZ.find((ZZ => ZZ.loadoutPerkEquipped))) && void 0 !== QZ ? QZ : fZ[0]).loadoutPerkId
+         return (null !== (Bh = bh.find((hh => hh.loadoutPerkEquipped))) && void 0 !== Bh ? Bh : bh[0]).loadoutPerkId
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1125-L1141` → after: `L1125-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1125-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1125-L1143) · [Before (L1125-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1125-L1141)

```diff
-     var zf = QZ(39594),
-       hf = QZ(1590);
-     const of = {
-       loadoutPrimary: `${WZ}:loadoutSlotPrimary`,
-       loadoutSecondary: `${WZ}:loadoutSlotSecondary`,
-       loadoutOffensive: `${WZ}:loadoutSlotOffensive`,
-       loadoutSelfHelp: `${WZ}:loadoutSlotSelfHelp`,
-       loadoutArmour: `${WZ}:loadoutSlotArmour`,
-       loadoutPerks: `${WZ}:loadoutSlotPerks`
-     }, nf = {
-       section: "right",
-       cv: "bottom",
-       act: "top"
-     }, Jf = (0, aZ.createContext)({
-       step: null,
-       targetRef: () => {}
- ... (1 more removed lines; see GitHub link above)
+     var Xb = Bh(39538),
+       Kb = Bh(1559);
+     const mb = {
+         loadoutPrimary: `${Qh}:loadoutSlotPrimary`,
+         loadoutSecondary: `${Qh}:loadoutSlotSecondary`,
+         loadoutOffensive: `${Qh}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${Qh}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${Qh}:loadoutSlotArmour`,
+         loadoutPerks: `${Qh}:loadoutSlotPerks`
+       },
+       wb = {
+         section: "right",
+         AH: "bottom",
+         act: "top"
+       },
+       lb = (0, xh.createContext)({
+ ... (3 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1148` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1150) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1148)

```diff
-       return (QZ, aZ) => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) === QZ && ZZ.id === aZ ? fZ : void 0
+       return (Bh, xh) => (null === hh || void 0 === hh ? void 0 : hh.kind) === Bh && hh.id === xh ? bh : void 0
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1171` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1173) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1171)

```diff
-       const [sZ, GZ] = ZZ(`${WZ}:${fZ}`, {
+       const [Vh, kh] = hh(`${Qh}:${bh}`, {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1190` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1192) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1190)

```diff
-       } = (0, IZ.J)(), pZ = fZ.loadout, yZ = fZ.open ? pZ.loadoutWalkthrough.map((ZZ => ({
+       } = (0, oh.D)(), Oh = bh.loadout, vh = bh.open ? Oh.loadoutWalkthrough.map((hh => ({
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1209-L1210` → after: `L1211-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1211-L1212) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1209-L1210)

```diff
-         }, NZ = Wf(GZ, "loadoutWalkthroughSection", "section", GZ(of [ZZ.loadoutTargetSection]))) : fZ.selectedId !== ZZ.loadoutTargetId ? (rZ = {
-           kind: "cv",
+         }, Rh = Yb(kh, "loadoutWalkthroughSection", "section", kh(mb[hh.loadoutTargetSection]))) : bh.selectedId !== hh.loadoutTargetId ? (Zh = {
+           kind: "AH",
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1218` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1220) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1218)

```diff
-           return `${ZZ.kind}:${ZZ.id}`
+           return `${hh.kind}:${hh.id}`
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1251-L1252` → after: `L1253-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1253-L1254) · [Before (L1251-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1251-L1252)

```diff
-       } = (0, IZ.J)(), yZ = (0, aZ.useRef)(fZ);
-       return yZ.current = fZ, (0, hf.p)("popup", yZ, sZ), (0, AZ.jsxs)(zf.d, {
+       } = (0, oh.D)(), vh = (0, xh.useRef)(bh);
+       return vh.current = bh, (0, Kb.t)("popup", vh, Vh), (0, Yh.jsxs)(Xb.e, {
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1266-L1267` → after: `L1268-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1268-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1268-L1269) · [Before (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1266-L1267)

```diff
-             children: pZ(`${WZ}:operatorName`)
-           }), (0, AZ.jsx)(vZ.h, {
+             children: Oh(`${Qh}:operatorName`)
+           }), (0, Yh.jsx)(Hh.j, {
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1269` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1271) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1269)

```diff
-             ariaLabel: pZ(`${WZ}:loadoutWalkthroughClose`),
+             ariaLabel: Oh(`${Qh}:loadoutWalkthroughClose`),
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1287` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1289) · [Before (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1287)

```diff
-       } = (0, IZ.J)();
+       } = (0, oh.D)();
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1290` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1292) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1290)

```diff
-         children: aZ(`${WZ}:loadoutFree`)
+         children: xh(`${Qh}:loadoutFree`)
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1308-L1310` → after: `L1310-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1310-L1312) · [Before (L1308-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1308-L1310)

```diff
-       loadoutStatFireRate: `${WZ}:loadoutUnitPerMinute`,
-       loadoutStatReload: `${WZ}:loadoutUnitSeconds`,
-       loadoutStatResupply: `${WZ}:loadoutUnitSeconds`
+       loadoutStatFireRate: `${Qh}:loadoutUnitPerMinute`,
+       loadoutStatReload: `${Qh}:loadoutUnitSeconds`,
+       loadoutStatResupply: `${Qh}:loadoutUnitSeconds`
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1314` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1316) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1314)

```diff
-       return "loadoutStatPotency" === ZZ.loadoutStatKind ? (0, BZ.E)(ZZ.loadoutStatValue) : String(ZZ.loadoutStatValue)
+       return "loadoutStatPotency" === hh.loadoutStatKind ? (0, uh.A)(hh.loadoutStatValue) : String(hh.loadoutStatValue)
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1324` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1326) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1324)

```diff
-       } = (0, IZ.J)(), sZ = QZ.loadoutOptionTiers, GZ = null === (fZ = sZ[0]) || void 0 === fZ ? void 0 : fZ.loadoutTierStats.map((ZZ => ZZ.loadoutStatKind));
+       } = (0, oh.D)(), Vh = Bh.loadoutOptionTiers, kh = null === (bh = Vh[0]) || void 0 === bh ? void 0 : bh.loadoutTierStats.map((hh => hh.loadoutStatKind));
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1340-L1341` → after: `L1342-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1342-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1342-L1343) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1340-L1341)

```diff
-               children: aZ(`${WZ}:loadoutTier`, {
-                 tier: (0, BZ.E)(fZ + 1)
+               children: xh(`${Qh}:loadoutTier`, {
+                 tier: (0, uh.A)(bh + 1)
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1351` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1353) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1351)

```diff
-                 children: [aZ(`${WZ}:${ZZ}`), fZ && (0, AZ.jsx)("span", {
+                 children: [xh(`${Qh}:${hh}`), bh && (0, Yh.jsx)("span", {
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1390` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1392) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1390)

```diff
-       } = (0, IZ.J)(), pZ = fZ.loadout, yZ = sZ.loadoutOptionOwnedTier, rZ = sZ.loadoutOptionTiers.length, NZ = aZ.loadoutSlotEquippedId === sZ.loadoutOptionId, gZ = yZ < rZ ? sZ.loadoutOptionTiers[yZ].loadoutTierCost : null, CZ = null !== gZ && Qf(pZ, gZ), KZ = sZ.loadoutOptionI … [truncated]
+       } = (0, oh.D)(), Oh = bh.loadout, vh = Vh.loadoutOptionOwnedTier, Zh = Vh.loadoutOptionTiers.length, Rh = xh.loadoutSlotEquippedId === Vh.loadoutOptionId, nh = vh < Zh ? Vh.loadoutOptionTiers[vh].loadoutTierCost : null, Wh = null !== nh && Bb(Oh, nh), Th = Vh.loadoutOptionI … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1395-L1396` → after: `L1397-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1397-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1397-L1398) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1395-L1396)

```diff
-           status: 0 === yZ ? GZ(`${WZ}:loadoutLocked`) : rZ > 1 ? GZ(`${WZ}:loadoutTier`, {
-             tier: (0, BZ.E)(yZ)
+           status: 0 === vh ? kh(`${Qh}:loadoutLocked`) : Zh > 1 ? kh(`${Qh}:loadoutTier`, {
+             tier: (0, uh.A)(vh)
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1413` → after: `L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1415) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1413)

```diff
-             }), (0, AZ.jsx)(vZ.k, {
+             }), (0, Yh.jsx)(Hh.l, {
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1418-L1419` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1420-L1421) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1418-L1419)

```diff
-               children: 0 === yZ ? GZ(`${WZ}:loadoutUnlock`) : GZ(`${WZ}:loadoutUpgrade`, {
-                 tier: (0, BZ.E)(yZ + 1)
+               children: 0 === vh ? kh(`${Qh}:loadoutUnlock`) : kh(`${Qh}:loadoutUpgrade`, {
+                 tier: (0, uh.A)(vh + 1)
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1424-L1425` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1426-L1427) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1424-L1425)

```diff
-             children: GZ(`${WZ}:loadoutMaxed`)
-           }), yZ > 0 && !NZ && (0, AZ.jsx)(vZ.d, {
+             children: kh(`${Qh}:loadoutMaxed`)
+           }), vh > 0 && !Rh && (0, Yh.jsx)(Hh.c, {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1430` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1432) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1430)

```diff
-             children: GZ(`${WZ}:loadoutEquip`)
+             children: kh(`${Qh}:loadoutEquip`)
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1444` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1446) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1444)

```diff
-       } = (0, IZ.J)(), GZ = fZ.loadout, pZ = Gf(GZ), yZ = aZ.loadoutPerkId, rZ = bf();
+       } = (0, oh.D)(), kh = bh.loadout, Oh = kb(kh), vh = xh.loadoutPerkId, Zh = Cb();
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1449` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1451) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1449)

```diff
-           status: aZ.loadoutPerkOwned ? null : sZ(`${WZ}:loadoutLocked`),
+           status: xh.loadoutPerkOwned ? null : Vh(`${Qh}:loadoutLocked`),
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1463` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1465) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1463)

```diff
-             }), (0, AZ.jsx)(vZ.k, {
+             }), (0, Yh.jsx)(Hh.l, {
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1468` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1470) · [Before (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1468)

```diff
-               children: sZ(`${WZ}:loadoutUnlock`)
+               children: Vh(`${Qh}:loadoutUnlock`)
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1470` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1472) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1470)

```diff
-           }), aZ.loadoutPerkOwned && !aZ.loadoutPerkEquipped && (0, AZ.jsx)(vZ.d, {
+           }), xh.loadoutPerkOwned && !xh.loadoutPerkEquipped && (0, Yh.jsx)(Hh.c, {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1475` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1477) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1475)

```diff
-             children: sZ(`${WZ}:loadoutEquip`)
+             children: Vh(`${Qh}:loadoutEquip`)
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1478-L1479` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1480-L1481) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1478-L1479)

```diff
-             children: sZ(`${WZ}:loadoutSocketsFullHint`)
-           }), aZ.loadoutPerkEquipped && (0, AZ.jsx)(vZ.U, {
+             children: Vh(`${Qh}:loadoutSocketsFullHint`)
+           }), xh.loadoutPerkEquipped && (0, Yh.jsx)(Hh._, {
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1484` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1486) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1484)

```diff
-             children: sZ(`${WZ}:loadoutUnequip`)
+             children: Vh(`${Qh}:loadoutUnequip`)
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1500` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1502) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1500)

```diff
-       } = (0, IZ.J)();
+       } = (0, oh.D)();
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1513` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1515) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1513)

```diff
-           children: pZ(`${WZ}:loadoutEquippedBadge`)
+           children: Oh(`${Qh}:loadoutEquippedBadge`)
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1555` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1557) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1555)

```diff
-       } = (0, IZ.J)(), sZ = fZ.loadout, GZ = bf();
+       } = (0, oh.D)(), Vh = bh.loadout, kh = Cb();
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1558` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1560) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1558)

```diff
-         "aria-label": aZ(`${WZ}:loadoutKit`),
+         "aria-label": xh(`${Qh}:loadoutKit`),
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1581-L1582` → after: `L1583-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1583-L1584) · [Before (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1581-L1582)

```diff
-                   children: aZ(of [ZZ.loadoutSlotKind])
-                 }), sZ && (0, AZ.jsx)(Zf.e, {
+                   children: xh(mb[hh.loadoutSlotKind])
+                 }), Vh && (0, Yh.jsx)(hb.b, {
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1606` → after: `L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1608) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1606)

```diff
-       } = (0, IZ.J)(), sZ = fZ.loadout, GZ = sZ.loadoutPerks.filter((ZZ => ZZ.loadoutPerkEquipped)), pZ = bf();
+       } = (0, oh.D)(), Vh = bh.loadout, kh = Vh.loadoutPerks.filter((hh => hh.loadoutPerkEquipped)), Oh = Cb();
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1620` → after: `L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1622) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1620)

```diff
-             children: aZ(of.loadoutPerks)
+             children: xh(mb.loadoutPerks)
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1623` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1625) · [Before (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1623)

```diff
-             children: aZ(`${WZ}:loadoutPerkCount`, {
+             children: xh(`${Qh}:loadoutPerkCount`, {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1646` → after: `L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1648) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1646)

```diff
-                 children: QZ ? QZ.loadoutPerkName : aZ(`${WZ}:loadoutPerkSocketEmpty`)
+                 children: Bh ? Bh.loadoutPerkName : xh(`${Qh}:loadoutPerkSocketEmpty`)
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1668` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1670) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1668)

```diff
-       } = (0, IZ.J)();
+       } = (0, oh.D)();
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1680` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1682) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1680)

```diff
-           children: gZ(`${WZ}:loadoutEquippedBadge`)
+           children: nh(`${Qh}:loadoutEquippedBadge`)
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1683-L1684` → after: `L1685-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1685-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1685-L1686) · [Before (L1683-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1683-L1684)

```diff
-           children: gZ(`${WZ}:loadoutLocked`)
-         }), !GZ && (0, AZ.jsx)(Zf.e, {
+           children: nh(`${Qh}:loadoutLocked`)
+         }), !kh && (0, Yh.jsx)(hb.b, {
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1708` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1710) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1708)

```diff
-           buttonRef: sZ("cv", ZZ.loadoutPerkId),
+           buttonRef: Vh("AH", hh.loadoutPerkId),
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1725` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1727) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1725)

```diff
-           buttonRef: sZ("cv", ZZ.loadoutOptionId),
+           buttonRef: Vh("AH", hh.loadoutOptionId),
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1750` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1752) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1750)

```diff
-       const QZ = (0, gZ.k)(Kf, fZ.getSnapshot()),
+       const Bh = (0, nh.i)(Tb, bh.getSnapshot()),
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1753` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1755) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1753)

```diff
-         } = (0, IZ.J)();
+         } = (0, oh.D)();
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1762` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1764) · [Before (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1762)

```diff
-           title: aZ(`${WZ}:loadoutTitle`),
+           title: xh(`${Qh}:loadoutTitle`),
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1771-L1772` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1773-L1774) · [Before (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1771-L1772)

```diff
-               children: aZ(`${WZ}:loadoutRadioBadge`)
-             }), null !== sZ && aZ(`${WZ}:${sZ.loadoutNoticeKey}`, {
+               children: xh(`${Qh}:loadoutRadioBadge`)
+             }), null !== Vh && xh(`${Qh}:${Vh.loadoutNoticeKey}`, {
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1774` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1776) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1774)

```diff
-               tier: (0, BZ.E)(sZ.loadoutNoticeTier),
+               tier: (0, uh.A)(Vh.loadoutNoticeTier),
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1826` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1828) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1826)

```diff
-           return ZZ.locatorEntryArmed === QZ ? ZZ : {
+           return hh.locatorEntryArmed === Bh ? hh : {
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1861` → after: `L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1863) · [Before (L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1861)

```diff
-         return (null !== (fZ = QZ.find((ZZ => ZZ.locatorEntryArmed))) && void 0 !== fZ ? fZ : QZ[0]).locatorEntryId
+         return (null !== (bh = Bh.find((hh => hh.locatorEntryArmed))) && void 0 !== bh ? bh : Bh[0]).locatorEntryId
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1874-L1876` → after: `L1876-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1876-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1876-L1878) · [Before (L1874-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1874-L1876)

```diff
-         locatorContained: `${WZ}:locatorFlavourContained`,
-         locatorEncountered: `${WZ}:locatorFlavourEncountered`,
-         locatorUnseen: `${WZ}:locatorFlavourUnseen`
+         locatorContained: `${Qh}:locatorFlavourContained`,
+         locatorEncountered: `${Qh}:locatorFlavourEncountered`,
+         locatorUnseen: `${Qh}:locatorFlavourUnseen`
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1880-L1881` → after: `L1882-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1882-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1882-L1883) · [Before (L1880-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1880-L1881)

```diff
-         codexNormalOnly: `${WZ}:locatorAttunedNormal`,
-         codexHardOnly: `${WZ}:locatorAttunedHard`
+         codexNormalOnly: `${Qh}:locatorAttunedNormal`,
+         codexHardOnly: `${Qh}:locatorAttunedHard`
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1905` → after: `L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1907) · [Before (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1905)

```diff
-       } = (0, IZ.J)();
+       } = (0, oh.D)();
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1908` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1910) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1908)

```diff
-         children: QZ(`${WZ}:locatorArmedBadge`)
+         children: Bh(`${Qh}:locatorArmedBadge`)
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1911` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1913) · [Before (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1911)

```diff
-         children: QZ(`${WZ}:locatorOwnedBadge`)
+         children: Bh(`${Qh}:locatorOwnedBadge`)
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1937` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1939) · [Before (L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1937)

```diff
-       } = (0, IZ.J)(), GZ = aZ.locatorEntryId, pZ = fZ.locators.locatorEntries.find((ZZ => ZZ.locatorEntryArmed && ZZ !== aZ));
+       } = (0, oh.D)(), kh = xh.locatorEntryId, Oh = bh.locators.locatorEntries.find((hh => hh.locatorEntryArmed && hh !== xh));
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1940` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1942) · [Before (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1940)

```diff
-         children: [aZ.locatorEntryArmed && (0, AZ.jsx)(vZ.U, {
+         children: [xh.locatorEntryArmed && (0, Yh.jsx)(Hh._, {
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1945-L1946` → after: `L1947-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1947-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1947-L1948) · [Before (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1945-L1946)

```diff
-           children: sZ(`${WZ}:locatorDisarm`)
-         }), aZ.locatorEntryOwned && !aZ.locatorEntryArmed && (0, AZ.jsx)(vZ.d, {
+           children: Vh(`${Qh}:locatorDisarm`)
+         }), xh.locatorEntryOwned && !xh.locatorEntryArmed && (0, Yh.jsx)(Hh.c, {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1951` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1953) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1951)

```diff
-           children: sZ(`${WZ}:locatorArm`)
+           children: Vh(`${Qh}:locatorArm`)
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1957` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1959) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1957)

```diff
-           }), (0, AZ.jsx)(vZ.k, {
+           }), (0, Yh.jsx)(Hh.l, {
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1962` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1964) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1962)

```diff
-             children: sZ(`${WZ}:locatorBuy`)
+             children: Vh(`${Qh}:locatorBuy`)
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1966` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1968) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1966)

```diff
-           children: sZ(`${WZ}:locatorReplacesHint`, {
+           children: Vh(`${Qh}:locatorReplacesHint`, {
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L1993` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1995) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L1993)

```diff
-       } = (0, IZ.J)(), GZ = jf[aZ.locatorEntryDifficulty];
+       } = (0, oh.D)(), kh = Ab[xh.locatorEntryDifficulty];
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2004` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2006) · [Before (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2004)

```diff
-             name: sZ(`${WZ}:locatorName`, {
+             name: Vh(`${Qh}:locatorName`, {
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2012` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2014) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2012)

```diff
-             children: sZ(aZ.locatorEntryArmed ? `${WZ}:locatorFlavourArmed` : wf[aZ.locatorEntryStanding])
+             children: Vh(xh.locatorEntryArmed ? `${Qh}:locatorFlavourArmed` : Ub[xh.locatorEntryStanding])
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2018` → after: `L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2020) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2018)

```diff
-             children: sZ(`${WZ}:locatorUsage`)
+             children: Vh(`${Qh}:locatorUsage`)
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2032` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2034) · [Before (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2032)

```diff
-       const QZ = (0, gZ.k)(lf, fZ.getSnapshot()),
+       const Bh = (0, nh.i)(Pb, bh.getSnapshot()),
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2035` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2037) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2035)

```diff
-         } = (0, IZ.J)(),
+         } = (0, oh.D)(),
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2043` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2045) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2043)

```diff
-         title: aZ(`${WZ}:locatorTitle`),
+         title: xh(`${Qh}:locatorTitle`),
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2053-L2054` → after: `L2055-L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2055-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2055-L2056) · [Before (L2053-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2053-L2054)

```diff
-             children: aZ(`${WZ}:locatorKeeperName`)
-           }), null !== pZ && aZ(`${WZ}:${pZ.locatorNoticeKey}`, {
+             children: xh(`${Qh}:locatorKeeperName`)
+           }), null !== Oh && xh(`${Qh}:${Oh.locatorNoticeKey}`, {
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2105` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2107) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2105)

```diff
-     var yQ = QZ(45866);
+     var kB = Bh(45790);
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2133` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2135) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2133)

```diff
-     var NQ = QZ(66410);
+     var vB = Bh(66382);
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2152` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2154) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2152)

```diff
-           (0, yZ.v)()
+           (0, vh.H)()
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2155` → after: `L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2157) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2155)

```diff
-           ZZ && (0, yZ.k)()
+           hh && (0, vh.p)()
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2161` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2163) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2161)

```diff
-           pZ.l.jI(Kf, ZZ, !0)
+           Oh.i.OW(Tb, hh, !0)
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2164` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2166) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2164)

```diff
-           pZ.l.jI(UZ, ZZ, !0)
+           Oh.i.OW(qh, hh, !0)
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2167` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2169) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2167)

```diff
-           pZ.l.jI(lf, ZZ, !0)
+           Oh.i.OW(Pb, hh, !0)
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2172` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2174) · [Before (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2172)

```diff
-           ZZ = fZ, QZ = (0, yZ.J)(null, {
+           hh = bh, Bh = (0, vh.U)(null, {
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2181` → after: `L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2183) · [Before (L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2181)

```diff
-           }), rZ = (0, GZ.f)(IQ)
+           }), Zh = (0, kh.e)(RB)
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2184` → after: `L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2186) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2184)

```diff
-           "containmentLoadout" === ZZ ? KZ.zC(fZ) : "containmentLoadoutClose" === ZZ ? KZ.isOpen() && (KZ.close(), (0, yZ.i)()) : "containmentCodex" === ZZ ? vZ.zC(fZ) : "containmentLocator" === ZZ && uZ.zC(fZ)
+           "containmentLoadout" === hh ? Th.QW(bh) : "containmentLoadoutClose" === hh ? Th.isOpen() && (Th.close(), (0, vh.l)()) : "containmentCodex" === hh ? Hh.QW(bh) : "containmentLocator" === hh && th.QW(bh)
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2186-L2187` → after: `L2188-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2188-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2188-L2189) · [Before (L2186-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2186-L2187)

```diff
-         oC: () => {
-           fZ || sZ.e.get("loadingOverlayVisible") || (fZ = !0, ZZ.sendMessageToServer("containmentEntered", null))
+         pW: () => {
+           bh || Vh.d.get("loadingOverlayVisible") || (bh = !0, hh.sendMessageToServer("containmentEntered", null))
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2198` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2200) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2198)

```diff
-   39598: (ZZ, fZ, QZ) => {
+   39541: (hh, bh, Bh) => {
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2200` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2202) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2200)

```diff
-       C: () => WZ,
+       A: () => Qh,
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2202-L2203` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2204) · [Before (L2202-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2202-L2203)

```diff
-       G: () => HZ,
-       J: () => PZ,
+       H: () => Fh,
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2205-L2209` → after: `L2206-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2206-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2206-L2211) · [Before (L2205-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2205-L2209)

```diff
-       O: () => UZ,
-       c: () => rZ,
-       g: () => eZ,
-       k: () => yZ,
-       o: () => EZ,
+       N: () => Nh,
+       R: () => qh,
+       e: () => Zh,
+       h: () => dh,
+       l: () => vh,
+       m: () => ah,
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2211` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2213) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2211)

```diff
-       s: () => cZ,
+       r: () => Ch,
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2213` → after: `L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2215) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2213)

```diff
-       z: () => XZ
+       y: () => Jh
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2250` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2252) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2250)

```diff
-         const ZZ = aZ.j.getItem(NZ);
+         const hh = xh.e.getItem(Rh);
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2257` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2259) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2257)

```diff
-           ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
+           ..."object" === typeof hh && null !== hh ? hh : {}
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2268` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2270) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2268)

```diff
-       }, aZ.j.setItem(NZ, CZ))
+       }, xh.e.setItem(Rh, Wh))
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2272` → after: `L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2274) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2272)

```diff
-       return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
+       return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2286` → after: `L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2288) · [Before (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2286)

```diff
-           return qZ ? qZ.name === ZZ : "welcome" === ZZ
+           return fh ? fh.name === hh : "welcome" === hh
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2295` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2297) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2295)

```diff
-       return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
+       return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2347` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2349) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2347)

```diff
-       const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
+       const Bh = bh ? hh : Th === hh ? null : Th;
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2361` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2363) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2361)

```diff
-   66271: (ZZ, fZ, QZ) => {
+   66261: (hh, bh, Bh) => {
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2364` → after: `L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2366) · [Before (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2364)

```diff
-   66278: (ZZ, fZ, QZ) => {
+   66264: (hh, bh, Bh) => {
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2367` → after: `L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2369) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2367)

```diff
-   66284: (ZZ, fZ, QZ) => {
+   66270: (hh, bh, Bh) => {
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2370` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2372) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2370)

```diff
-   66287: (ZZ, fZ, QZ) => {
+   66273: (hh, bh, Bh) => {
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2373` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2375) · [Before (L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2373)

```diff
-   66295: (ZZ, fZ, QZ) => {
+   66278: (hh, bh, Bh) => {
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2376` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2378) · [Before (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2376)

```diff
-   66301: (ZZ, fZ, QZ) => {
+   66283: (hh, bh, Bh) => {
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2379` → after: `L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2381) · [Before (L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2379)

```diff
-   66308: (ZZ, fZ, QZ) => {
+   66292: (hh, bh, Bh) => {
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2382` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2384) · [Before (L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2382)

```diff
-   66315: (ZZ, fZ, QZ) => {
+   66301: (hh, bh, Bh) => {
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2385` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2387) · [Before (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2385)

```diff
-   66318: (ZZ, fZ, QZ) => {
+   66310: (hh, bh, Bh) => {
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2388` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2390) · [Before (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2388)

```diff
-   66326: (ZZ, fZ, QZ) => {
+   66314: (hh, bh, Bh) => {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2391` → after: `L2393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2393) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2391)

```diff
-   66333: (ZZ, fZ, QZ) => {
+   66319: (hh, bh, Bh) => {
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2394` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2396) · [Before (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2394)

```diff
-   66339: (ZZ, fZ, QZ) => {
+   66326: (hh, bh, Bh) => {
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2397` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2399) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2397)

```diff
-   66341: (ZZ, fZ, QZ) => {
+   66328: (hh, bh, Bh) => {
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2400` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2402) · [Before (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2400)

```diff
-   66348: (ZZ, fZ, QZ) => {
+   66330: (hh, bh, Bh) => {
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2403` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2405) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2403)

```diff
-   66350: (ZZ, fZ, QZ) => {
+   66333: (hh, bh, Bh) => {
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2406` → after: `L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2408) · [Before (L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2406)

```diff
-   66356: (ZZ, fZ, QZ) => {
+   66339: (hh, bh, Bh) => {
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2409` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2411) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2409)

```diff
-   66362: (ZZ, fZ, QZ) => {
+   66343: (hh, bh, Bh) => {
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2412` → after: `L2414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2414) · [Before (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2412)

```diff
-   66368: (ZZ, fZ, QZ) => {
+   66350: (hh, bh, Bh) => {
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2415` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2417) · [Before (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2415)

```diff
-   66374: (ZZ, fZ, QZ) => {
+   66357: (hh, bh, Bh) => {
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2418` → after: `L2420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2420) · [Before (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2418)

```diff
-   66382: (ZZ, fZ, QZ) => {
+   66362: (hh, bh, Bh) => {
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2421` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2423) · [Before (L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2421)

```diff
-   66391: (ZZ, fZ, QZ) => {
+   66365: (hh, bh, Bh) => {
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2424` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2426) · [Before (L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2424)

```diff
-   66393: (ZZ, fZ, QZ) => {
+   66369: (hh, bh, Bh) => {
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L2427` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2429) · [Before (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L2427)

```diff
-   66410: ZZ => {
+   66382: hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4)

```diff
-   66417: (ZZ, fZ, QZ) => {
+   66389: (hh, bh, Bh) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4)

```diff
-   66425: (ZZ, fZ, QZ) => {
+   66391: (hh, bh, Bh) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (115 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4)

```diff
-   42900: (ZZ, fZ, QZ) => {
+   42840: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L12)

```diff
-       q: () => zZ
+       p: () => Xh
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L14-L22)

```diff
-     var aZ = QZ(39794),
-       sZ = QZ(4607),
-       GZ = QZ(4610),
-       pZ = QZ(13327),
-       yZ = QZ(1900),
-       rZ = QZ(7099),
-       NZ = QZ(74),
-       gZ = QZ(92),
-       IZ = QZ(1395);
+     var xh = Bh(39752),
+       Vh = Bh(4905),
+       kh = Bh(4907),
+       Oh = Bh(13446),
+       vh = Bh(1910),
+       Zh = Bh(7166),
+       Rh = Bh(52),
+       nh = Bh(66),
+       oh = Bh(1364);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L26-L27)

```diff
-       return (0, yZ.k)(sZ.d, (0, sZ.u)()), (0, IZ.jsx)(IZ.Fragment, {
-         children: null === (ZZ = (0, sZ.u)()) || void 0 === ZZ ? void 0 : ZZ.content
+       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
+         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37)

```diff
-       (0, yZ.k)(sZ.d, (0, sZ.u)());
-       const rZ = null === (fZ = (0, sZ.u)()) || void 0 === fZ ? void 0 : fZ.menu;
+       (0, vh.i)(Vh.g, (0, Vh.F)());
+       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L40-L41)

```diff
-         QZ || (null === rZ || void 0 === rZ || null === (ZZ = rZ.onClose) || void 0 === ZZ || ZZ.call(rZ), (0, GZ.o)())
-       }), [QZ, rZ]), (0, NZ.useEffect)((() => QZ ? (0, pZ.e)(GZ.v, GZ.e) : void 0), [QZ]), (0, IZ.jsx)(aZ.b, {
+         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
+       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L61)

```diff
-         id: `clientGameHud-${fZ}`,
+         id: `clientGameHud-${bh}`,
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L69)

```diff
-       return (0, rZ.d)(uZ(ZZ))
+       return (0, Zh.g)(th(hh))
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L83)

```diff
-       const ZZ = (0, rZ.d)(oZ);
+       const hh = (0, Zh.g)(mh);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L87)

```diff
-           "--top-hud-floor": `${ZZ}px`
+           "--top-hud-floor": `${hh}px`
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L95)

```diff
-   39794: (ZZ, fZ, QZ) => {
+   39752: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L99-L100` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99-L100) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L99-L100)

```diff
-     var aZ = QZ(7458),
-       sZ = QZ(7450);
+     var xh = Bh(7502),
+       Vh = Bh(7492);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111)

```diff
-       return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
+       return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L114)

```diff
-   42908: (ZZ, fZ, QZ) => {
+   42848: (hh, bh, Bh) => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L117-L118)

```diff
-       f: () => sZ,
-       h: () => GZ
+       h: () => Vh,
+       i: () => kh
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L120)

```diff
-     var aZ = QZ(74);
+     var xh = Bh(52);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L131)

```diff
-       return `${Math.floor(ZZ/60)}:${String(ZZ%60).padStart(2,"0")}`
+       return `${Math.floor(hh/60)}:${String(hh%60).padStart(2,"0")}`
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L140)

```diff
-           QZ((fZ => (null === fZ || void 0 === fZ ? void 0 : fZ.endsAt) === ZZ && fZ.value === aZ ? fZ : {
+           Bh((bh => (null === bh || void 0 === bh ? void 0 : bh.endsAt) === hh && bh.value === xh ? bh : {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L159)

```diff
-   42932: (ZZ, fZ, QZ) => {
+   42879: (hh, bh, Bh) => {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L188)

```diff
-   13327: (ZZ, fZ, QZ) => {
+   13446: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L190-L191` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L190-L191) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L190-L191)

```diff
-       c: () => GZ,
-       e: () => sZ
+       e: () => kh,
+       h: () => Vh
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L208)

```diff
-   66455: (ZZ, fZ, QZ) => {
+   66420: (hh, bh, Bh) => {
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L214)

```diff
-       } = QZ, pZ = null !== (aZ = ZZ.text) && void 0 !== aZ ? aZ : ZZ, yZ = (pZ.x / 100 - .5) * sZ, rZ = (pZ.y / 100 - .5) * GZ, NZ = sZ / 2 - fZ.x;
+       } = Bh, Oh = null !== (xh = hh.text) && void 0 !== xh ? xh : hh, vh = (Oh.x / 100 - .5) * Vh, Zh = (Oh.y / 100 - .5) * kh, Rh = Vh / 2 - bh.x;
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L219)

```diff
-       const gZ = Math.min(0 === yZ ? 1 / 0 : NZ / Math.abs(yZ), rZ > 0 ? (GZ / 2 - fZ.bottom) / rZ : rZ < 0 ? (fZ.top - GZ / 2) / rZ : 1 / 0);
+       const nh = Math.min(0 === vh ? 1 / 0 : Rh / Math.abs(vh), Zh > 0 ? (kh / 2 - bh.bottom) / Zh : Zh < 0 ? (bh.top - kh / 2) / Zh : 1 / 0);
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L232)

```diff
-   66083: (ZZ, fZ, QZ) => {
+   66090: (hh, bh, Bh) => {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L234)

```diff
-       b: () => sZ
+       e: () => Vh
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L240)

```diff
-       return 0 !== fZ && Math.abs(QZ - fZ) < aZ ? fZ : QZ
+       return 0 !== bh && Math.abs(Bh - bh) < xh ? bh : Bh
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L243)

```diff
-   66450: (ZZ, fZ, QZ) => {
+   66413: (hh, bh, Bh) => {
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L247-L251` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L247-L251) · [Before (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L247-L251)

```diff
-     var aZ = QZ(42932),
-       sZ = QZ(1509),
-       GZ = QZ(1559),
-       pZ = QZ(66207),
-       yZ = QZ(66455);
+     var xh = Bh(42879),
+       Vh = Bh(1467),
+       kh = Bh(1514),
+       Oh = Bh(66183),
+       vh = Bh(66420);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L258)

```diff
-         }, this.render = null, this.Jv = !1, this.RJ = () => {
+         }, this.render = null, this.UH = !1, this.mw = () => {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L263)

```diff
-         }, window.addEventListener("resize", this.RJ), null === (QZ = window.visualViewport) || void 0 === QZ || QZ.addEventListener("resize", this.RJ)
+         }, window.addEventListener("resize", this.mw), null === (Bh = window.visualViewport) || void 0 === Bh || Bh.addEventListener("resize", this.mw)
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L270)

```diff
-           null === (aZ = this.markers.get(ZZ)) || void 0 === aZ || aZ.stopObserving(), this.markers.delete(ZZ), fZ && !this.Jv ? (this.markers.set(ZZ, this.mount(fZ)), this.refs.set(ZZ, QZ)) : this.refs.delete(ZZ)
+           null === (xh = this.markers.get(hh)) || void 0 === xh || xh.stopObserving(), this.markers.delete(hh), bh && !this.UH ? (this.markers.set(hh, this.mount(bh)), this.refs.set(hh, Bh)) : this.refs.delete(hh)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L282)

```diff
-         GZ && (GZ.target ??= [0, 0, 0], GZ.target[0] = fZ, GZ.target[1] = QZ, GZ.target[2] = aZ, this.place(GZ), this.hf(GZ, sZ && Math.hypot(fZ - sZ[0], QZ - sZ[1], aZ - sZ[2])))
+         kh && (kh.target ??= [0, 0, 0], kh.target[0] = bh, kh.target[1] = Bh, kh.target[2] = xh, this.place(kh), this.YV(kh, Vh && Math.hypot(bh - Vh[0], Bh - Vh[1], xh - Vh[2])))
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290)

```diff
-         this.Jv = !0, window.removeEventListener("resize", this.RJ), null === (ZZ = window.visualViewport) || void 0 === ZZ || ZZ.removeEventListener("resize", this.RJ);
+         this.UH = !0, window.removeEventListener("resize", this.mw), null === (hh = window.visualViewport) || void 0 === hh || hh.removeEventListener("resize", this.mw);
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L307)

```diff
-           rZ = null !== GZ && void 0 !== GZ ? GZ : fZ.projectWorldPosToScreenPos(ZZ.target),
+           Zh = null !== kh && void 0 !== kh ? kh : bh.projectWorldPosToScreenPos(hh.target),
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L313)

```diff
-         (0, pZ.c)(ZZ.root, Math.round(100 * NZ.x) / 100, Math.round(100 * NZ.y) / 100)
+         (0, Oh.d)(hh.root, Math.round(100 * Rh.x) / 100, Math.round(100 * Rh.y) / 100)
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L318)

```diff
-         (null === ZZ.metres || (0, aZ.e)(fZ, ZZ.metres, ZZ.metresShownAt)) && (ZZ.metres = Math.round(fZ), ZZ.metresShownAt = QZ, ZZ.distance.textContent = (0, sZ.C)(GZ.f.get().getCurrentLanguageCode(), this.distanceKey, {
+         (null === hh.metres || (0, xh.e)(bh, hh.metres, hh.metresShownAt)) && (hh.metres = Math.round(bh), hh.metresShownAt = Bh, hh.distance.textContent = (0, Vh.w)(kh.f.get().getCurrentLanguageCode(), this.distanceKey, {
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L353)

```diff
-   66429: (ZZ, fZ, QZ) => {
+   66400: (hh, bh, Bh) => {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L358-L363` → after: `L358-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L358-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358-L363) · [Before (L358-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358-L363)

```diff
-     var sZ = QZ(74),
-       GZ = QZ(4607),
-       pZ = QZ(66438),
-       yZ = QZ(10260),
-       rZ = QZ(42913),
-       NZ = QZ(2333),
+     var Vh = Bh(52),
+       kh = Bh(4905),
+       Oh = Bh(66405),
+       vh = Bh(10283),
+       Zh = Bh(42851),
+       Rh = Bh(2374),
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L458)

```diff
-         for (let pZ = 0; pZ < 4; pZ++) QZ.push((sZ = pZ * fZ + .35, GZ = (pZ + 1) * fZ - .35, uZ(`M${CZ+(aZ=6+ZZ)*Math.cos(sZ)} ${CZ+aZ*Math.sin(sZ)} A${aZ} ${aZ} 0 0 1 ${CZ+aZ*Math.cos(GZ)} ${CZ+aZ*Math.sin(GZ)}`, 2)));
+         for (let Oh = 0; Oh < 4; Oh++) Bh.push((Vh = Oh * bh + .35, kh = (Oh + 1) * bh - .35, th(`M${Wh+(xh=6+hh)*Math.cos(Vh)} ${Wh+xh*Math.sin(Vh)} A${xh} ${xh} 0 0 1 ${Wh+xh*Math.cos(kh)} ${Wh+xh*Math.sin(kh)}`, 2)));
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L463)

```diff
-       marksman: ZZ => [uZ(`M${26-ZZ/2} ${39+ZZ/2} L32 33 L${38+ZZ/2} ${39+ZZ/2}`, 2), KZ(14 - ZZ, CZ, 24 - ZZ, CZ, 1.5), KZ(40 + ZZ, CZ, 50 + ZZ, CZ, 1.5), KZ(14 - ZZ, 30, 14 - ZZ, 34, 1.5), KZ(50 + ZZ, 30, 50 + ZZ, 34, 1.5)],
+       marksman: hh => [th(`M${26-hh/2} ${39+hh/2} L32 33 L${38+hh/2} ${39+hh/2}`, 2), Th(14 - hh, Wh, 24 - hh, Wh, 1.5), Th(40 + hh, Wh, 50 + hh, Wh, 1.5), Th(14 - hh, 30, 14 - hh, 34, 1.5), Th(50 + hh, 30, 50 + hh, 34, 1.5)],
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L472)

```diff
-           ]) QZ.push(uZ(`M${CZ+aZ*fZ} ${CZ+sZ*(fZ-5)} L${CZ+aZ*fZ} ${CZ+sZ*fZ} L${CZ+aZ*(fZ-5)} ${CZ+sZ*fZ}`, 2));
+           ]) Bh.push(th(`M${Wh+xh*bh} ${Wh+Vh*(bh-5)} L${Wh+xh*bh} ${Wh+Vh*bh} L${Wh+xh*(bh-5)} ${Wh+Vh*bh}`, 2));
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L485-L487` → after: `L485-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L485-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L485-L487) · [Before (L485-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L485-L487)

```diff
-       } = ZZ, sZ = `<${fZ}`;
-       for (const [GZ, pZ] of Object.entries(QZ)) sZ += ` ${GZ}="${pZ}"`;
-       return void 0 === aZ ? `${sZ}/>` : `${sZ}>${aZ}</${fZ}>`
+       } = hh, Vh = `<${bh}`;
+       for (const [kh, Oh] of Object.entries(Bh)) Vh += ` ${kh}="${Oh}"`;
+       return void 0 === xh ? `${Vh}/>` : `${Vh}>${xh}</${bh}>`
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L495)

```diff
-         }, this.tokens = [gZ.l.subscribe("aimingOverlay", (ZZ => {
+         }, this.tokens = [nh.i.subscribe("aimingOverlay", (hh => {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L497)

```diff
-         })), gZ.l.subscribe("mouseState", (ZZ => {
+         })), nh.i.subscribe("mouseState", (hh => {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L512)

```diff
-         } = this, GZ = sZ.isAlive(this.localPlayerId) && null !== (QZ = null === (aZ = sZ.dD(this.localPlayerId)) || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : null, pZ = (yZ = GZ) && IZ[yZ] || null;
+         } = this, kh = Vh.isAlive(this.localPlayerId) && null !== (Bh = null === (xh = Vh.eD(this.localPlayerId)) || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : null, Oh = (vh = kh) && oh[vh] || null;
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L522)

```diff
-           KZ = null !== rZ && void 0 !== rZ ? rZ : 0;
+           Th = null !== Zh && void 0 !== Zh ? Zh : 0;
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L528) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L528)

```diff
-         for (const ZZ of this.tokens) gZ.l.unsubscribe(ZZ);
+         for (const hh of this.tokens) nh.i.unsubscribe(hh);
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L534-L535` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L534-L535) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L534-L535)

```diff
-           return `<svg viewBox="0 0 64 64">${hZ[ZZ](fZ).map(oZ).join("")}</svg>`
-         }(ZZ, fZ), this.shapes = Array.from(null !== (QZ = null === (aZ = this.element.firstElementChild) || void 0 === aZ ? void 0 : aZ.children) && void 0 !== QZ ? QZ : [])) : fZ !== this.drawnGap && (this.drawnGap = fZ, function(ZZ, fZ, QZ) {
+           return `<svg viewBox="0 0 64 64">${Kh[hh](bh).map(mh).join("")}</svg>`
+         }(hh, bh), this.shapes = Array.from(null !== (Bh = null === (xh = this.element.firstElementChild) || void 0 === xh ? void 0 : xh.children) && void 0 !== Bh ? Bh : [])) : bh !== this.drawnGap && (this.drawnGap = bh, function(hh, bh, Bh) {
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L549)

```diff
-         const QZ = ZZ * yZ.b / 2;
+         const Bh = hh * vh.d / 2;
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L560)

```diff
-     var JZ = QZ(1360),
+     var lh = Bh(1326),
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L562-L568` → after: `L562-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L562-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L562-L568) · [Before (L562-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L562-L568)

```diff
-       bZ = QZ(42900),
-       AZ = QZ(7076),
-       WZ = QZ(1509),
-       SZ = QZ(1900),
-       LZ = QZ(42908),
-       eZ = QZ(66442),
-       MZ = QZ(66083);
+       ih = Bh(42840),
+       Yh = Bh(7145),
+       Qh = Bh(1467),
+       Lh = Bh(1910),
+       ph = Bh(42848),
+       dh = Bh(66407),
+       Ih = Bh(66090);
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L585)

```diff
-         this.wire = ZZ, gZ.l.jI(XZ, ZZ, !0)
+         this.wire = hh, nh.i.OW(Jh, hh, !0)
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L588)

```diff
-         const fZ = "scoreboard" === ZZ[0] ? (0, MZ.b)(ZZ[5], this.scoreboard.endsAt) : 0;
+         const bh = "scoreboard" === hh[0] ? (0, Ih.e)(hh[5], this.scoreboard.endsAt) : 0;
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L592)

```diff
-         }, gZ.l.jI(dZ, this.scoreboard, !0)
+         }, nh.i.OW(Sh, this.scoreboard, !0)
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L595)

```diff
-     var tZ = QZ(1395);
+     var Nh = Bh(1364);
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L608)

```diff
-         className: cZ()(fZ, `Owner-${sZ||"None"}`, `Leader-${pZ||"None"}`, {
+         className: Ch()(bh, `Owner-${Vh||"None"}`, `Leader-${Oh||"None"}`, {
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L618)

```diff
-             width: `${GZ}%`
+             width: `${kh}%`
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L630)

```diff
-         } = (0, WZ.J)();
+         } = (0, Qh.D)();
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L644)

```diff
-                   className: cZ()("FrontlinePointMarkerHomeTurf", `Team-${sZ}`),
+                   className: Ch()("FrontlinePointMarkerHomeTurf", `Team-${Vh}`),
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L677-L678` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L677-L678) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L677-L678)

```diff
-       const GZ = (0, SZ.k)(XZ, fZ.getWire()),
-         pZ = (0, SZ.k)(dZ, fZ.getScoreboard());
+       const kh = (0, Lh.i)(Jh, bh.getWire()),
+         Oh = (0, Lh.i)(Sh, bh.getScoreboard());
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L680)

```diff
-         children: [(0, tZ.jsx)(eZ.d, {
+         children: [(0, Nh.jsx)(dh.b, {
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L690)

```diff
-         }), (0, tZ.jsx)(bZ.e, {
+         }), (0, Nh.jsx)(ih.g, {
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L703)

```diff
-         } = (0, WZ.J)();
+         } = (0, Qh.D)();
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L707)

```diff
-             className: cZ()("FrontlinePlate", `Status-${aZ}`, `Leader-${GZ||"None"}`),
+             className: Ch()("FrontlinePlate", `Status-${xh}`, `Leader-${kh||"None"}`),
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L741) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L741)

```diff
-             className: cZ()("FrontlinePlate", "FrontlineAlert", `Tone-${sZ}`),
+             className: Ch()("FrontlinePlate", "FrontlineAlert", `Tone-${Vh}`),
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L759)

```diff
-         } = (0, WZ.J)(), aZ = (0, sZ.useRef)(null), GZ = function(ZZ, fZ) {
+         } = (0, Qh.D)(), xh = (0, Vh.useRef)(null), kh = function(hh, bh) {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L764-L765` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L764-L765) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L764-L765)

```diff
-             const QZ = document.querySelector(AZ.z),
-               sZ = document.querySelector(`.${AZ.D}`),
+             const Bh = document.querySelector(Yh.C),
+               Vh = document.querySelector(`.${Yh.D}`),
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L770) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L770)

```diff
-                   yZ = fZ.getBoundingClientRect().width - 2 * (null !== (ZZ = null === GZ || void 0 === GZ ? void 0 : GZ.getBoundingClientRect().width) && void 0 !== ZZ ? ZZ : 0),
+                   vh = bh.getBoundingClientRect().width - 2 * (null !== (hh = null === kh || void 0 === kh ? void 0 : kh.getBoundingClientRect().width) && void 0 !== hh ? hh : 0),
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L774)

```diff
-                   CZ = Math.min(rZ - gZ, IZ - rZ) - AZ.u - yZ / 2,
+                   Wh = Math.min(Zh - nh, oh - Zh) - Yh.w - vh / 2,
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L776-L777` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L776-L777) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L776-L777)

```diff
-                   vZ = KZ ? (window.innerWidth - yZ) / 2 - AZ.u : CZ;
-                 fZ.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(vZ,14*pZ)))}px`), aZ(KZ)
+                   Hh = Th ? (window.innerWidth - vh) / 2 - Yh.w : Wh;
+                 bh.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Hh,14*Oh)))}px`), xh(Th)
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L836)

```diff
-       } = (0, WZ.J)(), pZ = String(QZ).padStart(3, "0"), yZ = pZ.search(/[1-9]/), rZ = -1 === yZ ? pZ : pZ.slice(0, yZ), NZ = Math.min(20, Math.floor(QZ / aZ * 20));
+       } = (0, Qh.D)(), Oh = String(Bh).padStart(3, "0"), vh = Oh.search(/[1-9]/), Zh = -1 === vh ? Oh : Oh.slice(0, vh), Rh = Math.min(20, Math.floor(Bh / xh * 20));
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L838)

```diff
-         className: cZ()("FrontlineTeamScore", sZ, `Team-${fZ}`),
+         className: Ch()("FrontlineTeamScore", Vh, `Team-${bh}`),
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L879) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L879)

```diff
-       const QZ = (0, LZ.h)(fZ);
+       const Bh = (0, ph.i)(bh);
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L897)

```diff
-     var mZ = QZ(66450);
+     var rh = Bh(66413);
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L912-L913` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L912-L913) · [Before (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L912-L913)

```diff
-     var xZ = QZ(10020),
-       wZ = QZ(1770);
+     var Ah = Bh(10059),
+       Mh = Bh(1787);
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L932` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L932) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L932)

```diff
-         }, gZ.l.jI(jZ, this.view, !0)
+         }, nh.i.OW(Eh, this.view, !0)
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L935-L936` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L935-L936) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L935-L936)

```diff
-     var Zf = QZ(4044);
-     const ff = (0, sZ.lazy)((() => (0, wZ.e)(Promise.all([QZ.e(323), QZ.e(291)]).then((() => QZ(68812))), (ZZ => ZZ.FrontlineMvpLineup)))),
+     var hb = Bh(4689);
+     const bb = (0, Vh.lazy)((() => (0, Mh.b)(Promise.all([Bh.e(326), Bh.e(293)]).then((() => Bh(68763))), (hh => hh.FrontlineMvpLineup)))),
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L950-L951` → after: `L950-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L950-L951) · [Before (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L950-L951)

```diff
-       const QZ = (0, SZ.k)(jZ, fZ.getView()),
-         aZ = (0, LZ.f)(QZ.endsAt);
+       const Bh = (0, Lh.i)(Eh, bh.getView()),
+         xh = (0, ph.h)(Bh.endsAt);
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L964-L965` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L964-L965) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L964-L965)

```diff
-       } = (0, WZ.J)();
-       (0, sZ.useEffect)((() => (0, Zf.g)()), []);
+       } = (0, Qh.D)();
+       (0, Vh.useEffect)((() => (0, hb.e)()), []);
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L979` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L979) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L979)

```diff
-         className: cZ()("FrontlineRoundEnd", `Result-${pZ}`),
+         className: Ch()("FrontlineRoundEnd", `Result-${Oh}`),
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L993)

```diff
-             }), (vZ = GZ(sf[pZ]), /\p{Script=Arabic}/u.test(vZ) ? [vZ] : (0, xZ.b)(vZ)).map(((ZZ, fZ) => (0, tZ.jsx)("span", {
+             }), (Hh = kh(Vb[Oh]), /\p{Script=Arabic}/u.test(Hh) ? [Hh] : (0, Ah.e)(Hh)).map(((hh, bh) => (0, Nh.jsx)("span", {
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1048-L1049` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1048-L1049) · [Before (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1048-L1049)

```diff
-       } = (0, WZ.J)(), [sZ, GZ, pZ, yZ, rZ] = fZ, [NZ, gZ] = aZ(function(ZZ, fZ) {
-         return 1 === fZ && "damage" !== ZZ ? `frontlineRoundEnd:${ZZ}One` : `frontlineRoundEnd:${ZZ}`
+       } = (0, Qh.D)(), [Vh, kh, Oh, vh, Zh] = bh, [Rh, nh] = xh(function(hh, bh) {
+         return 1 === bh && "damage" !== hh ? `frontlineRoundEnd:${hh}One` : `frontlineRoundEnd:${hh}`
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1055) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1055)

```diff
-         className: cZ()("FrontlineMvpCard", `Place-${QZ+1}`, `Team-${GZ}`),
+         className: Ch()("FrontlineMvpCard", `Place-${Bh+1}`, `Team-${kh}`),
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1057) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1057)

```diff
-           "--revealMs": `${Qf[QZ]}ms`
+           "--revealMs": `${Bb[Bh]}ms`
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1093` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1093) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1093)

```diff
-         null === (ZZ = IZ) || void 0 === ZZ || ZZ.yE(!QZ), null === (fZ = CZ) || void 0 === fZ || fZ.yE(!aZ)
+         null === (hh = oh) || void 0 === hh || hh.vI(!Bh), null === (bh = Wh) || void 0 === bh || bh.vI(!xh)
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1097` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1097) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1097)

```diff
-           gZ = ZZ, IZ = new nZ(ZZ, yZ), CZ = new pZ.d(ZZ, yZ), KZ = new lZ(rZ), qZ(), vZ = (0, GZ.J)((0, sZ.createElement)(sZ.Fragment, null, (0, sZ.createElement)(VZ, {
+           nh = hh, oh = new wh(hh, vh), Wh = new Oh.c(hh, vh), Th = new Uh(Zh), fh(), Hh = (0, kh.U)((0, Vh.createElement)(Vh.Fragment, null, (0, Vh.createElement)(ch, {
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1112` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1112) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1112)

```diff
-           null === (QZ = IZ) || void 0 === QZ || QZ.frame(ZZ, fZ.tanHalfFovY), null === (aZ = CZ) || void 0 === aZ || aZ.frame(fZ.cameraHeading), null === (sZ = KZ) || void 0 === sZ || sZ.frame(fZ, null !== (GZ = null === (pZ = gZ) || void 0 === pZ ? void 0 : pZ.getPositionView(y … [truncated]
+           null === (Bh = oh) || void 0 === Bh || Bh.frame(hh, bh.tanHalfFovY), null === (xh = Wh) || void 0 === xh || xh.frame(bh.cameraHeading), null === (Vh = Th) || void 0 === Vh || Vh.frame(bh, null !== (kh = null === (Oh = nh) || void 0 === Oh ? void 0 : Oh.getPositionView(v … [truncated]
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1115` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1115) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1115)

```diff
-           "frontlineHud" === ZZ ? rZ.zC(fZ) : "frontlineScoreboard" === ZZ ? rZ.receiveScoreboard(fZ) : "frontlineRoundEnd" === ZZ ? NZ.zC(fZ) : "frontlinePrefs" === ZZ && (uZ = fZ, qZ())
+           "frontlineHud" === hh ? Zh.QW(bh) : "frontlineScoreboard" === hh ? Zh.receiveScoreboard(bh) : "frontlineRoundEnd" === hh ? Rh.QW(bh) : "frontlinePrefs" === hh && (th = bh, fh())
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1120) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1120)

```diff
-   66442: (ZZ, fZ, QZ) => {
+   66407: (hh, bh, Bh) => {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1122` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1122) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1122)

```diff
-       d: () => GZ
+       b: () => kh
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1124-L1125` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1124-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1124-L1125) · [Before (L1124-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1124-L1125)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1364);
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1144) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1144)

```diff
-   66438: (ZZ, fZ, QZ) => {
+   66405: (hh, bh, Bh) => {
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1146)

```diff
-       d: () => NZ
+       c: () => Rh
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1148` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1148) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1148)

```diff
-     var aZ = QZ(4588),
+     var xh = Bh(4882),
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1165` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1165) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1165)

```diff
-         }, this.maxHealth = null, this.lG = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ZZ => {
+         }, this.maxHealth = null, this.LO = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = hh => {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1167` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1167) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1167)

```diff
-           this.clearHits(), this.root = ZZ, this.lowLayer = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".DamageFeedbackLow")) && void 0 !== fZ ? fZ : null, this.arcLayer = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".Damag … [truncated]
+           this.clearHits(), this.root = hh, this.lowLayer = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".DamageFeedbackLow")) && void 0 !== bh ? bh : null, this.arcLayer = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".Damag … [truncated]
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1172` → after: `L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1172) · [Before (L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1172)

```diff
-         }, this.enabled = pZ, this.token = sZ.l.subscribe("damagedByOtherPlayer", (ZZ => {
+         }, this.enabled = Oh, this.token = Vh.i.subscribe("damagedByOtherPlayer", (hh => {
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1175` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1175) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1175)

```diff
-             TG: QZ
+             YO: Bh
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1188)

```diff
-         sZ.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(GZ, pZ)
+         Vh.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(kh, Oh)
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1199` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1199) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1199)

```diff
-           QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null;
+           Bh = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null;
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1204-L1206` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1204-L1206) · [Before (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1204-L1206)

```diff
-         const sZ = (0, aZ.d)(fZ, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
-           GZ = (0, aZ.d)(fZ, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
-           pZ = (0, aZ.d)(fZ, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
+         const Vh = (0, xh.f)(bh, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
+           kh = (0, xh.f)(bh, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
+           Oh = (0, xh.f)(bh, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1208-L1209` → after: `L1208-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1208-L1209) · [Before (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1208-L1209)

```diff
-         if (this.readHealth = sZ, this.readShield = GZ, this.readMaxHealth = pZ, null === sZ || void 0 === sZ || !pZ) return this.lastHealthPool = null, this.maxHealth = null, this.lG = 1, this.dead = !1, void this.drawLow();
-         const yZ = sZ + (null !== GZ && void 0 !== GZ ? GZ : 0);
+         if (this.readHealth = Vh, this.readShield = kh, this.readMaxHealth = Oh, null === Vh || void 0 === Vh || !Oh) return this.lastHealthPool = null, this.maxHealth = null, this.LO = 1, this.dead = !1, void this.drawLow();
+         const vh = Vh + (null !== kh && void 0 !== kh ? kh : 0);
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1221)

```diff
-         this.dead = sZ <= 0, this.dead && this.clearHits(), this.lastHealthPool = yZ, this.maxHealth = pZ, this.lG = sZ > 0 ? sZ / pZ : 1, this.drawLow()
+         this.dead = Vh <= 0, this.dead && this.clearHits(), this.lastHealthPool = vh, this.maxHealth = Oh, this.LO = Vh > 0 ? Vh / Oh : 1, this.drawLow()
```
