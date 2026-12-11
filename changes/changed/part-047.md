# Changed — Bundle Modifications Report (Part 047 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `47 / 118` (**275** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 046](part-046.md) · [Part 048 →](part-048.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 90. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1408` → after: `L1736-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1736-L1737) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1408)

```diff
-     async function ro(rr, Wr, or) {
+ 
+     function jB(xx, Ex, Hx, Kx) {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1410-L1416` → after: `L1739-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1739-L1748) · [Before (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1410-L1416)

```diff
-       let xr = rr.length,
-         Vr = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, rr.length)
-       }, (() => (async () => {
-         for (; Vr < xr;) {
-           const dr = Vr++;
+       for (const vx in xx)
+         if (pB.call(xx, vx)) {
+           if (!vx) {
+             null == Ex || Ex.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (rx.length >= 1e3 || 0 >= Hx.remainingNodes) {
+             null == Ex || Ex.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1418` → after: `L1750-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1750-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1750-L1755) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1418)

```diff
-             mr[dr] = await Wr(rr[dr], or)
+             const Bx = xx[vx];
+             if (QH(Bx) || tH(Bx)) continue;
+             rx.push({
+               key: Kr(vx),
+               value: PB(Bx, Ex, Hx, Kx)
+             })
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1420-L1421` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1757-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1757-L1762) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1420-L1421)

```diff
-             if (or.aborted) throw Zr;
-             console.warn(`Replay video part ${dr} failed to load; playing the parts before it.`, Zr), xr = Math.min(xr, dr)
+             rx.push({
+               key: Kr(vx),
+               value: {
+                 stringValue: Hr
+               }
+             })
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1423-L1424` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1764) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1423-L1424)

```diff
-         }
-       })()))), mr.slice(0, xr)
+         } return rx
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1427-L1493` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1767-L1777) · [Before (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1427-L1493)

```diff
-     function Wo(rr) {
-       const Wr = [];
-       let or = 0;
-       for (const Xr of rr) Wr.push(or), or += Xr.byteLength;
-       let mr = 0;
-       const xr = or => {
-           for (; Wr[mr] > or;) mr--;
-           for (; mr + 1 < Wr.length && Wr[mr + 1] <= or;) mr++;
-           return rr[mr][or - Wr[mr]]
-         },
-         Vr = rr => xr(rr) * 2 ** 24 + 65536 * xr(rr + 1) + 256 * xr(rr + 2) + xr(rr + 3);
-       let Zr = 0,
-         dr = !1,
-         Rr = !1,
-         gr = 0;
-       for (; Zr + 8 <= or;) {
- ... (51 more removed lines; see GitHub link above)
+     function YB(xx, Ex, Hx) {
+       return dr(dr(dr(dr({}, rr({}, xx.resourceAttributes)), {}, {
+         "service.name": xx.serviceName || "unknown_service"
+       }, xx.environment && {
+         "deployment.environment": xx.environment
+       }), xx.serviceVersion && {
+         "service.version": xx.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": Ex,
+         "telemetry.sdk.version": Hx
+       })
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1497` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1782-L1785) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1497)

```diff
-       return `${rr}/${Wr}`
+       const Hx = rr({}, xx),
+         Kx = {};
+       for (const rx of SB)({}).hasOwnProperty.call(Hx, rx) && (Kx[rx] = Hx[rx], delete Hx[rx]);
+       return [...hB(Hx, Ex), ...hB(Kx, Ex)]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1501-L1510` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1830-L1834) · [Before (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1501-L1510)

```diff
-       const Wr = function(rr) {
-         return rr.map(((Wr, or) => {
-           const mr = rr[or + 1];
-           return void 0 === mr ? Wr.endMs : Math.min(Wr.endMs, mr.startMs)
-         }))
-       }(rr);
-       return rr.map(((rr, or) => ({
-         ...rr,
-         endMs: Wr[or]
-       }))).filter((rr => rr.endMs > rr.startMs))
+       try {
+         return Kr(String(xx))
+       } catch (xx) {
+         return Hr
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1513-L1522` → after: `L1837-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1837-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1837-L1870) · [Before (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1513-L1522)

```diff
-     function Zo(rr, Wr) {
-       let or = 0,
-         mr = rr.length - 1;
-       for (; or <= mr;) {
-         const xr = or + mr >> 1,
-           Vr = rr[xr];
-         if (Wr < Vr.startMs) mr = xr - 1;
-         else {
-           if (!(Wr >= Vr.endMs)) return Vr;
-           or = xr + 1
+     function tB(xx, Ex, Hx, Kx) {
+       const rx = xx.level || "info",
+         {
+           text: vx,
+           number: Bx
+         } = uB[rx] || aB,
+         ox = function() {
+           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(xx) + "000000"
+         }(wH(Kx) ? Kx : void 0),
+         fx = {};
+       Ex.distinctId && (fx.posthogDistinctId = Ex.distinctId), Ex.sessionId && (fx.sessionId = Ex.sessionId), Ex.windowId && (fx["window.id"] = Ex.windowId), nH(Ex.sessionStartTimestamp) || (fx.sessionStartTimestamp = String(Ex.sessionStartTimestamp)), nH(Ex.lastActivityTimestamp … [truncated]
+       const cx = dr({}, fx),
+         Tx = xx.attributes;
+       if (Tx) {
+         let xx = [];
+ ... (18 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1525` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1873-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1873-L1883) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1525)

```diff
-       return null
+       const px = {
+         timeUnixNano: ox,
+         observedTimeUnixNano: ox,
+         severityNumber: Bx,
+         severityText: vx,
+         body: {
+           stringValue: RB(xx.body)
+         },
+         attributes: hB(cx, Hx)
+       };
+       return xx.trace_id && (px.traceId = xx.trace_id), xx.span_id && (px.spanId = xx.span_id), tH(xx.trace_flags) || (px.flags = xx.trace_flags), px
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1528-L1529` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1886-L1887) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1528-L1529)

```diff
-     function Ro(rr, Wr) {
-       return (Wr - rr.startMs) / 1e3
+     function AB(xx, Ex, Hx) {
+       return YB(xx, Ex, Hx)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1532-L1533` → after: `L1890-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1890-L1904) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1532-L1533)

```diff
-     function go(rr) {
-       return Math.max(.4, .1 * rr)
+     function bB(xx, Ex, Hx, Kx) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: dB(Ex)
+           },
+           scopeLogs: [{
+             scope: {
+               name: Hx,
+               version: Kx
+             },
+             logRecords: xx
+           }]
+         }]
+       }
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1535-L1560` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1906-L1908) · [Before (L1535-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1535-L1560)

```diff
- 
-     function Xo(rr) {
-       return Math.max(.0625, Math.min(16, rr))
-     }
-     class no {
-       constructor(rr, Wr, or, mr, xr, Vr, Zr) {
-         this.still = Wr, this.clock = or, this.frameDurationS = mr, this.wallNowMs = xr, this.onLoadFailed = Zr, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new mo, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Vo(rr), this.segmentUrls = new jW(Vr), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var QB = class {
+       constructor(xx) {
+         this._onFire = xx, this._firesAt = 0
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1562-L1564` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1910-L1911) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1562-L1564)

```diff
-       failedAt(rr) {
-         const Wr = Zo(this.segments, rr);
-         return null !== Wr && this.failed.has(Wr.sequence)
+       get pending() {
+         return !!this._timer
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1566-L1568` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1913-L1916) · [Before (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1566-L1568)

```diff
-       replaceSegments(rr, Wr) {
-         for (const or of this.slots.values()) this.release(or);
-         this.slots.clear(), this.failed.clear(), this.segments = Vo(rr), this.segmentUrls.reset(this.segments), this.still = Wr
+       arm(xx) {
+         this.clear(), this._firesAt = Date.now() + xx, this._timer = hr((() => {
+           this._timer = void 0, this._onFire()
+         }), xx)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1570-L1590` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1918-L1919) · [Before (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1570-L1590)

```diff
-       update(rr) {
-         var Wr, or;
-         this.segmentUrls.update(this.segments, rr, this.clock.speed);
-         const mr = Zo(this.segments, rr),
-           xr = function(rr, Wr) {
-             const or = rr.find((rr => rr.startMs > Wr));
-             return void 0 === or ? null : or.startMs - Wr <= ("parts" in or ? 15e3 : 8e3) ? or : null
-           }(this.segments, rr);
-         this.evictExcept([mr, xr, null !== (Wr = null === (or = this.shown) || void 0 === or ? void 0 : or.segment) && void 0 !== Wr ? Wr : null]), null !== xr && this.getSlot(xr), this.showStill(null === mr ? function(rr, Wr, or) {
-           if (null === Wr) return null;
-           const mr = rr.at(-1);
-           return void 0 === mr ? or >= Wr.atMs - 1e4 ? Wr : null : or >= mr.endMs && Math.abs(Wr.atMs - mr.endMs) <= 1e4 ? Wr : null
-         }(this.segments, this.still, rr) : null);
-         const Vr = null === mr ? null : this.getSlot(mr);
-         if (null !== Vr) {
-           this.sync(Vr, Ro(Vr.segment, rr)), Vr.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Vr.video.seeking && this.show(Vr);
- ... (5 more removed lines; see GitHub link above)
+       armNoEarlierThan(xx) {
+         this._timer && Date.now() + xx <= this._firesAt || this.arm(xx)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1592-L1606` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1921-L1922) · [Before (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1592-L1606)

```diff
-       getSyncStats() {
-         const {
-           frames: rr,
-           sumAbsDriftMs: Wr,
-           maxAbsDriftMs: or,
-           withinOneFrame: mr,
-           seeks: xr
-         } = this.stats;
-         return {
-           frames: rr,
-           meanAbsDriftMs: 0 === rr ? 0 : Wr / rr,
-           maxAbsDriftMs: or,
-           withinOneFrame: 0 === rr ? 1 : mr / rr,
-           seeks: xr
-         }
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1608-L1615` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1924-L1940) · [Before (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1608-L1615)

```diff
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }
+     };
+ 
+     function nB() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function wB(xx, Ex, Hx, Kx) {
+       const rx = Math.min(Math.max(0, Ex - 1), 6),
+         vx = xx * Math.pow(2, rx);
+       return Math.round((void 0 === Kx ? vx : Math.min(vx, Math.max(Kx, xx))) * Hx)
+     }
+     var DB = class {
+       constructor(xx, Ex, Hx, Kx, rx) {
+         let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Bx = arguments.length > 6 ? arguments[6] : void 0;
+         var ox;
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1617-L1618` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1942-L1943) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(fH.LogsQueue, [])
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1620-L1622` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1945-L1946) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1620-L1622)

```diff
-       destroy() {
-         for (const rr of this.slots.values()) this.release(rr);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1624-L1684` → after: `L1948-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1948-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1948-L1959) · [Before (L1624-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1624-L1684)

```diff
-       sync(rr, Wr) {
-         const {
-           video: or
-         } = rr;
-         if (or.seeking) return;
-         const {
-           playing: mr,
-           speed: xr
-         } = this.clock, Vr = mr && xr < 16, Zr = function(rr) {
-           let {
-             targetS: Wr,
-             currentS: or,
-             playing: mr,
-             speed: xr,
-             frameDurationS: Vr
-           } = rr;
- ... (45 more removed lines; see GitHub link above)
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(xx, Ex) {
+         var Hx;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == xx ? void 0 : xx.body)) return;
+         const Kx = this._runBeforeSend(xx);
+         if (null === Kx) return;
+         if (!Kx.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1686-L1690` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1961) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1686-L1690)

```diff
-           segment: rr,
-           video: xr,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
+           record: tB(Kx, null !== (Hx = null == Ex ? void 0 : Ex.context) && void 0 !== Hx ? Hx : this._getContext(), this._logger, null == Ex ? void 0 : Ex.occurredAtMs)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1692-L1708` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1963) · [Before (L1692-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1692-L1708)

```diff
-         return null !== or ? this.playBlob(Vr, or) : null !== mr && ("url" in mr ? xr.src = mr.url : this.loadParts(Vr, mr.partUrls)), xr.addEventListener("seeked", (() => {
-           if (null !== Vr.seekStartedWallMs) {
-             const rr = (this.wallNowMs() - Vr.seekStartedWallMs) / 1e3;
-             this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, rr), Vr.seekStartedWallMs = null
-           }
-         })), xr.addEventListener("loadeddata", (() => {
-           this.slots.get(rr.sequence) === Vr && this.failed.delete(rr.sequence)
-         })), xr.addEventListener("error", (() => {
-           this.slots.get(rr.sequence) === Vr && (console.error(`Replay video segment ${rr.sequence} failed to load.`, xr.error), this.markFailed(rr))
-         })), this.watchFrames(Vr), this.element.appendChild(xr), this.slots.set(rr.sequence, Vr), Vr
-       }
-       loadParts(rr, Wr) {
-         this.blobs.load(rr.segment.sequence, Wr, rr.abort.signal).then((Wr => {
-           if (this.slots.get(rr.segment.sequence) === rr) return null === Wr ? (console.error(`Replay video segment ${rr.segment.sequence} has no playable parts.`), void this.markFailed(rr.segment)) : void this.playBlob(rr, Wr)
-         }), (Wr => {
-           this.slots.get(rr.segment.sequence) === rr && (console.error(`Replay video segment ${rr.segment.sequence} failed to load.`, Wr), this.markFailed(rr.segment))
- ... (1 more removed lines; see GitHub link above)
+         this._onReady((() => this._enqueue(rx)))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1710-L1714` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1965-L1977) · [Before (L1710-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1710-L1714)

```diff
-       playBlob(rr, Wr) {
-         rr.objectUrl = URL.createObjectURL(Wr), rr.video.src = rr.objectUrl
-       }
-       markFailed(rr) {
-         this.failed.add(rr.sequence), this.onLoadFailed()
+       _runBeforeSend(xx) {
+         const Ex = this._config.beforeSend;
+         if (!Ex) return xx;
+         const Hx = GH(Ex) ? Ex : [Ex];
+         let Kx = xx;
+         for (const rx of Hx) try {
+           const xx = rx(Kx);
+           if (!xx) return this._logger.info("Log was rejected in beforeSend function"), null;
+           Kx = xx
+         } catch (xx) {
+           return this._logger.error("Error in beforeSend function for log:", xx), null
+         }
+         return Kx
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1716-L1720` → after: `L1979-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1979-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L1979-L2017) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1716-L1720)

```diff
-       showStill(rr) {
-         const Wr = null !== rr && rr.url !== this.failedStillUrl ? rr : null;
-         null !== Wr && this.stillImage.getAttribute("src") !== Wr.url && (this.stillImage.src = Wr.url);
-         const or = null !== Wr && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         or !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", or), this.stillShown = or)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const xx = Date.now(),
+           Ex = xx - this._intervalWindowStart;
+         return this._rateCapWindowMs > Ex && Ex >= 0 || (this._intervalWindowStart = xx, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var xx = this;
+         return eH((function*() {
+           if (!xx._instance.isDisabled) return xx._flushPromise || (xx._flushPromise = xx._flushInner().finally((() => {
+             xx._flushPromise = null
+           }))), xx._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var xx = this;
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1722-L1724` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2019-L2026) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1722-L1724)

```diff
-       show(rr) {
-         var Wr;
-         this.shown !== rr && (null === (Wr = this.shown) || void 0 === Wr || Wr.video.classList.remove("brv-video-shown"), null === rr || void 0 === rr || rr.video.classList.add("brv-video-shown"), this.shown = rr)
+       _persistQueueAdvance(xx) {
+         var Ex = this;
+         return eH((function*() {
+           var Hx;
+           const Kx = Math.max(0, xx - Ex._evictedSinceAdvance),
+             rx = null !== (Hx = Ex._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Hx ? Hx : [];
+           Ex._instance.setPersistedProperty(fH.LogsQueue, rx.slice(Kx)), yield Ex._waitForStoragePersist()
+         }))()
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1726-L1727` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2028-L2029) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1726-L1727)

```diff
-       evictExcept(rr) {
-         for (const [Wr, or] of this.slots) rr.includes(or.segment) || (this.release(or), this.slots.delete(Wr))
+       _buildResourceAttributes() {
+         return AB(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1729-L1730` → after: `L2031-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2031-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2031-L2062) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1729-L1730)

```diff
-       release(rr) {
-         this.shown === rr && (this.shown = null), rr.abort.abort(), rr.video.pause(), rr.video.removeAttribute("src"), rr.video.load(), rr.video.remove(), null !== rr.objectUrl && URL.revokeObjectURL(rr.objectUrl)
+       _enqueue(xx) {
+         var Ex;
+         if (this._instance.optedOut) return;
+         const Hx = null !== (Ex = this._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Ex ? Ex : [];
+         this._maxQueueSize > Hx.length || (Hx.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Hx.push(xx), this._instance.setPersistedProperty(fH.LogsQueue, Hx), this._maxBufferSize > Hx.length || this._retryAfter.isOpen()  … [truncated]
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
+       }
+       _nextFlushDelay() {
+         return Math.max(wB(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _hasQueuedRecords() {
+         const xx = this._instance.getPersistedProperty(fH.LogsQueue);
+         return !!xx && xx.length > 0
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1732-L1756` → after: `L2064-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2064-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2064-L2071) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1732-L1756)

```diff
-       watchFrames(rr) {
-         const {
-           video: Wr
-         } = rr;
-         if ("function" !== typeof Wr.requestVideoFrameCallback) return;
-         const or = (mr, xr) => {
-           if (!this.slots.has(rr.segment.sequence)) return;
-           const Vr = Wr.ownerDocument.defaultView,
-             Zr = null === Vr ? 0 : Vr.performance.timeOrigin - performance.timeOrigin,
-             dr = Ro(rr.segment, this.clock.timeAtWall(xr.expectedDisplayTime + Zr)),
-             Rr = this.lastPresented,
-             gr = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== Rr && Rr.slot === rr && gr && this.clock.playing && xr.mediaTime > Rr.mediaTimeS) {
-             const rr = Math.abs(function(rr, Wr, or) {
-               return or < rr ? 1e3 * (or - rr) : 1e3 * Math.max(0, or - Wr)
-             }(Rr.mediaTimeS, xr.mediaTime, Rr.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (xx => {
+           this._consecutiveFlushFailures++, this._flushJitter = nB(), this._logger.error("PostHog logs flush failed:", xx)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1759-L1798` → after: `L2079-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2079-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2079-L2099) · [Before (L1759-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1759-L1798)

```diff
-     const So = 1 / 30,
-       Eo = ["#noa-canvas", "#noa-container"];
-     class Bo {
-       constructor(rr, Wr) {
-         var or, mr, xr, Vr, Zr, dr, Rr, gr;
-         let Xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.yn);
-           const rr = performance.now();
-           this.applySkips();
-           const Wr = this.clock.timeMs();
-           this.annotations.update(Wr, this.clock.speed), this.videoLayer.update(Wr), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Wr)) : this.domLayer.update(Wr, this.clock.playing, rr);
-           const or = this.getState();
-           (null === this.lastState || function(rr, Wr) {
-             return Object.keys(rr).some((or => "positionMs" === or ? Math.floor(rr.positionMs / 1e3) !== Math.floor(Wr.positionMs / 1e3) : rr[or] !== Wr[or]))
-           }(or, this.lastState)) && this.emitState(or)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function qB(xx, Ex, Hx, Kx) {
+       let rx = "";
+       return Kx && (rx = Object.keys(Kx).sort().map((xx => `${JSON.stringify(xx)}:${JSON.stringify(Kx[xx])}`)).join(",")), `${xx}\0${Ex}\0${null!=Hx?Hx:""}\0${rx}`
+     }
+     var gB = class {
+       constructor(xx, Ex, Hx) {
+         this._instance = xx, this._config = Ex, this._logger = Hx, this._series = new Map, this._flushTimer = new QB((() => this.flush().catch((xx => {
+           this._logger.error("Metrics flush failed:", xx)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Br, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Hx = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: xx,
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1800-L1801` → after: `L2101-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2101-L2108) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1800-L1801)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       gauge(xx, Ex, Hx) {
+         this._capture({
+           name: xx,
+           type: "gauge",
+           value: Ex,
+           unit: null == Hx ? void 0 : Hx.unit,
+           attributes: null == Hx ? void 0 : Hx.attributes
+         })
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1803-L1804` → after: `L2110-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2110-L2117) · [Before (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1803-L1804)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
+       histogram(xx, Ex, Hx) {
+         this._capture({
+           name: xx,
+           type: "histogram",
+           value: Ex,
+           unit: null == Hx ? void 0 : Hx.unit,
+           attributes: null == Hx ? void 0 : Hx.attributes
+         })
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1806-L1807` → after: `L2119-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2119-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2119-L2167) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1806-L1807)

```diff
-       get frames() {
-         return this.annotations.frames
+       flush() {
+         var xx = this;
+         const Ex = this._flushPromise,
+           Hx = function() {
+             var Hx = eH((function*() {
+               Ex && (yield Ex.catch((() => {}))), yield xx._doFlush()
+             }));
+             return function() {
+               return Hx.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Hx && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Hx, Hx
+       }
+       drainWindow() {
+ ... (33 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1809-L1810` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2169-L2170) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1809-L1810)

```diff
-       get input() {
-         return this.annotations.input
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1812-L1814` → after: `L2172-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2172-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2172-L2196) · [Before (L1812-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1812-L1814)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), rr(this.getState()), () => {
-           this.listeners.delete(rr)
+       _fold(xx, Ex) {
+         switch (xx.type) {
+           case "count":
+             var Hx;
+             xx.total = (null !== (Hx = xx.total) && void 0 !== Hx ? Hx : 0) + Ex;
+             break;
+           case "gauge":
+             xx.last = Ex;
+             break;
+           case "histogram": {
+             xx.hist || (xx.hist = {
+               count: 0,
+               sum: 0,
+               min: Ex,
+               max: Ex,
+               bucketCounts: new Array(FB.length + 1).fill(0)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1817-L1827` → after: `L2199-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2199-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2199-L2328) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1817-L1827)

```diff
-       getState() {
-         const rr = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(rr),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(rr),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       _runBeforeSend(xx) {
+         const Ex = this._config.beforeSend;
+         if (!Ex) return xx;
+         const Hx = GH(Ex) ? Ex : [Ex];
+         let Kx = xx;
+         for (const rx of Hx) try {
+           const xx = rx(Kx);
+           if (!xx) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           Kx = xx
+         } catch (xx) {
+           return this._logger.error("Error in beforeSend function for metric:", xx), null
+         }
+         return Kx
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+ ... (114 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1830-L1831` → after: `L2331-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2331-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2331-L2463) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+     };
+     const VB = function(xx) {
+         let {
+           debugEnabled: Ex
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Hx = {
+           _log(Hx) {
+             let Kx;
+             try {
+               Kx = typeof window > "u" ? void 0 : window
+             } catch (xx) {
+               return
+             }
+             for (var vx = arguments.length, Bx = new Array(vx > 1 ? vx - 1 : 0), ox = 1; ox < vx; ox++) Bx[ox - 1] = arguments[ox];
+             Kx && (rx.DEBUG || Kx.POSTHOG_DEBUG || Ex) && !tH(Kx.console) && Kx.console && ("__rrweb_original__" in Kx.console[Hx] ? Kx.console[Hx].__rrweb_original__ : Kx.console[Hx])(xx, ...Bx)
+           },
+ ... (117 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1833-L1834` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2465-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2465-L2538) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+     };
+     Math.trunc || (Math.trunc = function(xx) {
+       return 0 > xx ? Math.ceil(xx) : Math.floor(xx)
+     }), Number.isInteger || (Number.isInteger = function(xx) {
+       return wH(xx) && isFinite(xx) && Math.floor(xx) === xx
+     });
+     var NB = class xx {
+         constructor(xx) {
+           if (this.bytes = xx, 16 !== xx.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(Ex, Hx, Kx, rx) {
+           if (!Number.isInteger(Ex) || !Number.isInteger(Hx) || !Number.isInteger(Kx) || !Number.isInteger(rx) || 0 > Ex || 0 > Hx || 0 > Kx || 0 > rx || Ex > 0xffffffffffff || Hx > 4095 || Kx > 1073741823 || rx > 4294967295) throw new RangeError("invalid field value");
+           const vx = new Uint8Array(16);
+           return vx[0] = Ex / Math.pow(2, 40), vx[1] = Ex / Math.pow(2, 32), vx[2] = Ex / Math.pow(2, 24), vx[3] = Ex / Math.pow(2, 16), vx[4] = Ex / 256, vx[5] = Ex, vx[6] = 112 | Hx >>> 8, vx[7] = Hx, vx[8] = 128 | Kx >>> 24, vx[9] = Kx >>> 16, vx[10] = Kx >>> 8, vx[11] = Kx, v … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1836-L1837` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2540-L2541) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1839-L1840` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2543-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2543-L2621) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+     };
+     let Eo;
+     const Ho = () => Ko().toString(),
+       Ko = () => (Eo || (Eo = new CB)).generate();
+     let ro = "";
+     const vo = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let Bo = null;
+     const oo = {
+       _is_supported() {
+         if (!QH(Bo)) return Bo;
+         if (Bo = !1, sE) try {
+           const xx = `__ph_cookie_support_${Ho()}`;
+           oo._set(xx, "xyz"), Bo = '"xyz"' === zB(xx), oo._remove(xx)
+         } catch (Kx) {
+           Bo = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1842-L1843` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2623-L2779) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+     };
+     let fo = null;
+     const co = {
+         _is_supported() {
+           if (!QH(fo)) return fo;
+           let xx = !0;
+           if (tH(zE)) xx = !1;
+           else try {
+             const Ex = "__mplssupport__";
+             co._set(Ex, "xyz"), '"xyz"' !== co._get(Ex) && (xx = !1), co._remove(Ex)
+           } catch (rx) {
+             xx = !1
+           }
+           return xx || IB.error("localStorage unsupported; falling back to cookie store"), fo = xx, xx
+         },
+         _error(xx) {
+ ... (141 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1845-L1846` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2781-L2784) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+     };
+     var bo = class {
+       constructor(xx) {
+         this._instance = xx
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1848-L1849` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2786-L2787) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1848-L1849)

```diff
-       seekToPosition(rr) {
-         this.seekToTime(this.timeline.toTime(rr))
+       get _config() {
+         return this._instance.config
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1851-L1852` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2789-L2790) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1851-L1852)

```diff
-       seekBy(rr) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + rr)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1854-L1855` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2792-L2793) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1854-L1855)

```diff
-       stepFrame(rr) {
-         this.clock.pause(), this.seekBy(rr * So * 1e3)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1857-L1859` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2795-L2796) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1857-L1859)

```diff
-       setSpeed(rr) {
-         var Wr;
-         this.clock.setSpeed(rr), null === (Wr = this.domLayer) || void 0 === Wr || Wr.setSpeed(rr), this.emit()
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1861-L1862` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2798-L2799) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1861-L1862)

```diff
-       setSkipInactive(rr) {
-         this.skipInactive = rr, this.emit()
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1864-L1867` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2801-L2802) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1864-L1867)

```diff
-       goToChapter(rr) {
-         const Wr = this.clock.timeMs(),
-           or = 1 === rr ? this.chapters.find((rr => rr.startMs > Wr + 500)) : this.chapters.findLast((rr => rr.startMs < Wr - 2e3));
-         void 0 !== or && this.seekToTime(or.startMs)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1869-L1871` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2804-L2805) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1869-L1871)

```diff
-       destroy() {
-         var rr;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (rr = this.domLayer) || void 0 === rr || rr.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       optInOut(xx) {
+         this.sKx._set(this._storageKey, xx ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1873-L1874` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2807-L2808) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1873-L1874)

```diff
-       getNotice(rr) {
-         return this.annotations.isHiddenAt(rr) ? "tabHidden" : this.videoLayer.failedAt(rr) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(rr) ? "videoGap" : null : "nothingToShow"
+       reset() {
+         this.sKx._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1876-L1891` → after: `L2810-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2810-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2810-L2831) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1876-L1891)

```diff
-       applySkips() {
-         var rr;
-         if (!this.clock.playing) return;
-         const Wr = this.clock.timeMs(),
-           or = this.timeline.nextPlayableTime(Wr);
-         if (null === or) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const mr = this.skipInactive ? this.annotations.inactiveRanges.find((rr => or >= rr.startMs && or < rr.endMs - 500)) : void 0,
-           xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.endMs) && void 0 !== rr ? rr : or;
-         xr !== Wr && this.seekToTime(xr)
-       }
-       seekToTime(rr) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, rr))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var rr;
-         null === (rr = this.domLayer) || void 0 === rr || rr.sync(this.clock.timeMs(), this.clock.playing)
+       get _storageKey() {
+         const {
+           token: xx,
+           opt_out_capturing_cookie_prefix: Ex,
+           consent_persistence_name: Hx
+         } = this._instance.config;
+         return Hx || (Ex ? Ex + xx : "__ph_opt_in_out_" + xx)
+       }
+       get _storedConsent() {
+         const xx = this.sKx._get(this._storageKey);
+         return kH(xx) ? 1 : hH(MH, xx) ? 0 : -1
+       }
+       get sKx() {
+         const xx = this._config.opt_out_capturing_persistence_type,
+           Ex = "localStorage" === xx ? co : oo,
+           Hx = Ex._is_supported() ? Ex : Ro;
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1893-L1894` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2833-L2834) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _getDnt() {
+         return !!this._config.respect_dnt && [null == CE ? void 0 : CE.doNotTrack, null == CE ? void 0 : CE.msDoNotTrack, oH.doNotTrack, null == CE ? void 0 : CE.globalPrivacyControl].some((xx => kH(xx)))
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1896-L1898` → after: `L2836-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2836-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2836-L2846) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1896-L1898)

```diff
-       emitState(rr) {
-         this.lastState = rr;
-         for (const Wr of this.listeners) Wr(rr)
+     };
+ 
+     function Qo(xx, Ex) {
+       var Hx;
+       const Kx = null == xx || null === (Hx = xx.config) || void 0 === Hx ? void 0 : Hx.get_current_url;
+       if (!uH(Kx)) return Ex;
+       try {
+         const xx = Kx(Ex);
+         return AH(xx) && xx ? xx : Ex
+       } catch (xx) {
+         return IB.error("Error in get_current_url, falling back to window.location.href", xx), Ex
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1905-L1913` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2851-L2852) · [Before (L1905-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1905-L1913)

```diff
-       let {
-         label: Wr,
-         held: or,
-         wide: mr = !1
-       } = rr;
-       return (0, Ur.jsx)("span", {
-         className: `brv-key${or?" brv-key-held":""}${mr?" brv-key-wide":""}`,
-         children: Wr
-       })
+       var Ex;
+       return xx instanceof Element && ("__POSTHOG_TOOLBAR__" === xx.id || !!(null === (Ex = xx.closest) || void 0 === Ex ? void 0 : Ex.call(xx, ".toolbar-global-fade-container")))
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1927-L1978` → after: `L2856-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2856-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2856-L2860) · [Before (L1927-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1927-L1978)

```diff
-       const [Wr, or] = (0, mr.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, mr.useEffect)((() => {
-         let Wr = 0,
-           mr = "";
-         const xr = () => {
-           Wr = requestAnimationFrame(xr);
-           const Vr = rr.timeline.toTime(rr.getPositionMs()),
-             {
-               actions: Zr,
-               keys: dr
-             } = rr.input,
-             Sr = function(rr, Wr) {
-               const or = gr(rr, Wr);
- ... (36 more removed lines; see GitHub link above)
+       return !!xx && 1 === xx.nodeType
+     }
+ 
+     function Do(xx, Ex) {
+       return !!xx && !!xx.tagName && xx.tagName.toLowerCase() === Ex.toLowerCase()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1982-L2053` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2864) · [Before (L1982-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L1982-L2053)

```diff
-       let {
-         controller: Wr,
-         labels: or
-       } = rr;
-       const {
-         bits: mr,
-         presses: xr
-       } = po(Wr), Vr = rr => function(rr, Wr) {
-         return 0 !== (rr & 1 << Zr.indexOf(Wr))
-       }(mr, rr);
-       return (0, Ur.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, Ur.jsx)("div", {
-           className: "brv-input-slot",
-           children: xr.map((rr => {
- ... (56 more removed lines; see GitHub link above)
+       return !!xx && 3 === xx.nodeType
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2075-L2084` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2868) · [Before (L2075-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2075-L2084)

```diff
-       let {
-         path: Wr
-       } = rr;
-       return (0, Ur.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Ur.jsx)("path", {
-           d: Wr
-         })
-       })
+       return !!xx && 11 === xx.nodeType && wo(xx.host)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2093-L2105` → after: `L2872-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2872-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2872-L2881) · [Before (L2093-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2093-L2105)

```diff
-       let {
-         label: Wr,
-         onClick: or,
-         children: mr
-       } = rr;
-       return (0, Ur.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: Wr,
-         "aria-label": Wr,
-         onClick: or,
-         children: mr
-       })
+       return xx ? PH(xx).split(/\s+/) : []
+     }
+ 
+     function go(xx, Ex) {
+       const Hx = function(xx) {
+         var Ex;
+         const Hx = null == zE || null === (Ex = zE.location) || void 0 === Ex ? void 0 : Ex.href;
+         return tH(Hx) ? void 0 : Qo(xx, Hx)
+       }(Ex);
+       return !!(Hx && xx && xx.some((xx => Hx.match(xx))))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2109-L2112` → after: `L2885-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2885-L2896) · [Before (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2109-L2112)

```diff
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === rr ? document.exitFullscreen() : rr.requestFullscreen()).catch((rr => {
-         console.warn("Couldn't toggle fullscreen.", rr)
-       }))
+       let Ex = "";
+       switch (typeof xx.className) {
+         case "string":
+           Ex = xx.className;
+           break;
+         case "object":
+           Ex = (xx.className && "baseVal" in xx.className ? xx.className.baseVal : null) || xx.getAttribute("class") || "";
+           break;
+         default:
+           Ex = ""
+       }
+       return qo(Ex)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2116-L2347` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2900) · [Before (L2116-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2116-L2347)

```diff
-       let {
-         data: Wr,
-         className: or,
-         autoPlay: xr = !1,
-         options: Vr,
-         labels: Zr = Lo,
-         onController: dr
-       } = rr;
-       const Rr = (0, mr.useRef)(null),
-         gr = (0, mr.useRef)(null),
-         Xr = (0, mr.useRef)(Vr);
-       Xr.current = Vr;
-       const nr = (0, mr.useRef)(xr);
-       nr.current = xr;
-       const Sr = (0, mr.useRef)(dr);
-       Sr.current = dr;
- ... (216 more removed lines; see GitHub link above)
+       return nH(xx) ? null : PH(xx).split(/(\s+)/).filter((xx => jf(xx))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2353-L2358` → after: `L2904-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2904-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2904-L2975) · [Before (L2353-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2353-L2358)

```diff
-       let {
-         gameAnalyticsId: Wr,
-         recordingId: or,
-         userContext: xr,
-         autoPlay: Vr
-       } = rr;
+       let Ex = "";
+       return vf(xx) && !Bf(xx) && xx.childNodes && xx.childNodes.length && UB(xx.childNodes, (function(xx) {
+         var Hx;
+         Fo(xx) && xx.textContent && (Ex += null !== (Hx = Io(xx.textContent)) && void 0 !== Hx ? Hx : "")
+       })), PH(Ex)
+     }
+ 
+     function Uo(xx) {
+       var Ex;
+       return tH(xx.target) ? xx.srcElement || null : (null === (Ex = xx.target) || void 0 === Ex ? void 0 : Ex.shadowRoot) ? xx.composedPath()[0] || null : xx.target || null
+     }
+     const ko = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function Mo(xx, Ex) {
+       const Hx = xx.matches || xx.matchesSelector || xx.msMatchesSelector || xx.mozMatchesSelector || xx.webkitMatchesSelector || xx.oMatchesSelector;
+       try {
+ ... (56 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2360-L2386` → after: `L2977-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2977-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2977-L2988) · [Before (L2360-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2360-L2386)

```diff
-         t: Zr
-       } = (0, Fr.v)(), [dr, Rr] = (0, mr.useState)({
-         status: "loading"
-       }), [gr, Xr] = (0, mr.useState)(0), nr = (0, mr.useMemo)((() => function(rr) {
-         return {
-           play: rr("studio:replayPlay"),
-           pause: rr("studio:replayPause"),
-           speed: rr("studio:replaySpeed"),
-           skipInactive: rr("studio:replaySkipIdle"),
-           fullscreen: rr("studio:replayFullscreen"),
-           tabHidden: rr("studio:replayTabHidden"),
-           videoFailed: rr("studio:replayVideoFailed"),
-           nothingToShow: rr("studio:replayNothingToShow"),
-           videoGap: rr("studio:replayVideoGap"),
-           error: rr("general:error"),
-           graphicsCrash: rr("studio:replayMarkerGraphicsCrash"),
- ... (11 more removed lines; see GitHub link above)
+         targetElementList: ox
+       } = rf(xx, !1);
+       return !(Kx && function(xx, Ex) {
+         let Hx, {
+           safeText: Kx,
+           ariaLabel: rx
+         } = Ex;
+         if (!0 === xx) Hx = Lo;
+         else {
+           if (!GH(xx)) return !1;
+           if (xx.length > Wo) return IB.error(`[PostHog] content_ignorelist array cannot exceed ${Wo} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           Hx = xx.map((xx => xx.toLowerCase()))
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2388-L2398` → after: `L2990-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2990-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L2990-L3001) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2388-L2398)

```diff
-       }(Zr)), [Zr]), Sr = (0, mr.useMemo)((() => ({
-         resourceHosts: wo,
-         loadTelemetryChunk: wr.B,
-         refreshUrls: async () => (0, wr.s)(await fo.c.getReplay(xr, Wr, or)),
-         segmentUrls: {
-           load: async rr => (await fo.c.getReplaySegmentUrls(xr, Wr, or, rr, [])).videoSegments,
-           maxSequences: kr.b
-         },
-         telemetryUrls: {
-           load: async rr => (await fo.c.getReplaySegmentUrls(xr, Wr, or, [], rr)).telemetrySegments,
-           maxSequences: kr.d
+         return Hx.some((xx => No(Kx, xx) || No(rx, xx)))
+       }(Kx, function(xx, Ex) {
+         for (const Hx of Ex)
+           if (Co(Hx)) return so(Hx);
+         for (const Hx of Ex) {
+           try {
+             if ("pointer" !== (null == zE ? void 0 : zE.getComputedStyle(Hx).getPropertyValue("cursor"))) break
+           } catch (xx) {
+             break
+           }
+           const Ex = so(Hx);
+           if (Ex.safeText || Ex.ariaLabel) return Ex
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2400-L2401` → after: `L3003-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3003-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3003-L3011) · [Before (L2400-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2400-L2401)

```diff
-       })), [Wr, or]);
-       return (0, mr.useEffect)((() => {
+         return so(xx)
+       }(xx, ox)) || Jo(ox, Hx))
+     }
+     const Kf = xx => !xx || Do(xx, "html") || !wo(xx),
+       rf = (xx, Ex) => {
+         if (!zE || Kf(xx)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2403-L2425` → after: `L3013-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3013-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3013-L3018) · [Before (L2403-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2403-L2425)

```diff
-         return Rr({
-           status: "loading"
-         }), (0, wr.C)({
-           getReplay: () => fo.c.getReplay(xr, Wr, or),
-           loadDomEvents: wr.z,
-           onPreparing: () => {
-             Rr({
-               status: "preparing"
-             })
-           },
-           wait: rr => new Promise((Wr => {
-             setTimeout(Wr, rr)
-           })),
-           isCancelled: () => rr
-         }).then((Wr => {
-           if (!rr && null !== Wr) {
- ... (7 more removed lines; see GitHub link above)
+         const Kx = [xx];
+         let rx = xx;
+         for (; rx.parentNode && !Do(rx, "body");) {
+           if (Xo(rx.parentNode)) {
+             Kx.push(rx.parentNode.host), rx = rx.parentNode.host;
+             continue
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2427-L2455` → after: `L3020-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3020-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3020-L3052) · [Before (L2427-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2427-L2455)

```diff
-         })).catch((Wr => {
-           console.error("Failed to load studio replay", Wr), rr || Rr({
-             status: "error",
-             message: (0, wr.n)(Wr, Zr("studio:replayLoadFailed"))
-           })
-         })), () => {
-           rr = !0
-         }
-       }), [Wr, or, gr]), "loading" === dr.status ? (0, Ur.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, Ur.jsx)(Cr.d, {})
-       }) : "preparing" === dr.status ? (0, Ur.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, Ur.jsx)(Cr.d, {}), Zr("studio:replayPreparing")]
-       }) : "error" === dr.status ? (0, Ur.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+           const vx = eo(rx);
+           if (!vx) break;
+           if (Ex || ko.indexOf(vx.tagName.toLowerCase()) > -1) Hx = !0;
+           else try {
+             const xx = zE.getComputedStyle(vx);
+             xx && "pointer" === xx.getPropertyValue("cursor") && (Hx = !0)
+           } catch (xx) {}
+           Kx.push(vx), rx = vx
+         }
+         return {
+           parentIsUsefulElement: Hx,
+           targetElementList: Kx
+         }
+       };
+ 
+     function vf(xx) {
+ ... (17 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2459-L2476` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3056) · [Before (L2459-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2459-L2476)

```diff
-       let {
-         onPlay: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, Fr.v)();
-       return (0, Ur.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": or("general:play"),
-         onClick: Wr,
-         children: (0, Ur.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, Ur.jsx)(fr.e, {
-             name: "play"
-           })
- ... (2 more removed lines; see GitHub link above)
+       return !!(Do(xx, "input") && !["button", "checkbox", "submit", "reset"].includes(xx.type) || Do(xx, "select") || Do(xx, "textarea") || "true" === xx.getAttribute("contenteditable"))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2478-L2503` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3058) · [Before (L2478-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2478-L2503)

```diff
-     const ho = wr.Q.replay,
-       co = wr.Q.filters,
-       bo = wr.Q.endedAt,
-       Go = {
-         newPlayers: "studio:replaysFilterNewPlayers",
-         quickQuits: "studio:replaysFilterQuickQuits",
-         neverMoved: "studio:replaysFilterNeverMoved",
-         leftAfterDying: "studio:replaysFilterLeftAfterDying",
-         unboundKeys: "studio:replaysFilterUnboundKeys",
-         lowFps: "studio:replaysFilterLowFps",
-         mobile: "studio:replaysFilterMobile",
-         chromebooks: "studio:replaysFilterChromebooks",
-         errors: "studio:replaysFilterErrors"
-       },
-       to = {
-         mobile: "studio:replayTagMobile",
- ... (10 more removed lines; see GitHub link above)
+     const of = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), ff = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, Tf = [16, 15, 14,  … [truncated]
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2506-L2535` → after: `L3061-L3067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3061-L3067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3061-L3067) · [Before (L2506-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2506-L2535)

```diff
-       let {
-         item: Wr,
-         selected: or,
-         onSelect: mr
-       } = rr;
-       const {
-         t: xr
-       } = (0, Fr.v)(), Zr = (0, wr.o)(Wr);
-       return (0, Ur.jsxs)("button", {
-         type: "button",
-         className: Vr()("StudioReplayListItem", {
-           StudioReplayListItemSelected: or
-         }),
-         onClick: mr,
-         children: [(0, Ur.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let Ex = 0,
+         Hx = !1;
+       for (let Kx = xx.length - 1; Kx >= 0; Kx--) {
+         let rx = xx.charCodeAt(Kx) - 48;
+         Hx && (rx *= 2, rx > 9 && (rx -= 9)), Ex += rx, Hx = !Hx
+       }
+       return Ex % 10 == 0
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2539-L2563` → after: `L3071-L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3071-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3071-L3101) · [Before (L2539-L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2539-L2563)

```diff
-       let {
-         gameAnalyticsId: Wr,
-         userContext: or,
-         availability: mr
-       } = rr;
-       const {
-         t: xr
-       } = (0, Fr.v)();
-       return "on" === mr ? (0, Ur.jsx)(vo, {
-         gameAnalyticsId: Wr,
-         userContext: or
-       }) : "failed" === mr ? (0, Ur.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, Ur.jsx)(fr.e, {
-           name: "face-dizzy"
-         }), xr("studio:replaysStartFailed"), (0, Ur.jsx)(Ar.cb, {
- ... (9 more removed lines; see GitHub link above)
+       let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (nH(xx)) return !1;
+       if (AH(xx)) {
+         if (xx = PH(xx), Ex ? of.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
+             let Ex;
+             for (ff.lastIndex = 0; Ex = ff.exec(xx);) {
+               const xx = Ex[2];
+               if (!xx) continue;
+               const Hx = xx.replace(/[- ]/g, "");
+               for (let Ex = 0; Hx.length > Ex; Ex++)
+                 for (const xx of Tf) {
+                   const Kx = Ex + xx;
+                   if (Hx.length >= Kx) {
+                     const xx = Hx.slice(Ex, Kx);
+                     if (of.test(xx) && Zf(xx)) return !0
+                   }
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2567-L2598` → after: `L3105-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3105-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3105-L3107) · [Before (L2567-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2567-L2598)

```diff
-       var Wr, or;
-       let {
-         gameAnalyticsId: xr,
-         userContext: Zr
-       } = rr;
-       const {
-         t: dr
-       } = (0, Fr.v)(), Rr = function(rr, Wr) {
-         const {
-           t: or
-         } = (0, Fr.v)(), [xr, Vr] = (0, mr.useState)({
-           status: "loading"
-         });
-         return (0, mr.useEffect)((() => {
-           let mr = !1;
-           return Vr({
- ... (16 more removed lines; see GitHub link above)
+       let Ex = yo(xx);
+       return Ex = `${Ex} ${Sf(xx)}`.trim(), jf(Ex) ? Ex : ""
+     }
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2600-L2604` → after: `L3109-L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3109-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3109-L3160) · [Before (L2600-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2600-L2604)

```diff
-       function hr(rr) {
-         rr === Dr && rr === zr || (kr.current = null, Qr.current = !0, Lr(!0), pr(rr), Xr((Wr => {
-           (0, ar.k)(Wr, ho, rr)
-         }), {
-           push: !0
+     function Sf(xx) {
+       let Ex = "";
+       return xx && xx.childNodes && xx.childNodes.length && UB(xx.childNodes, (function(xx) {
+         var Hx;
+         if (xx && "span" === (null === (Hx = xx.tagName) || void 0 === Hx ? void 0 : Hx.toLowerCase())) try {
+           const Hx = yo(xx);
+           Ex = `${Ex} ${Hx}`.trim(), xx.childNodes && xx.childNodes.length && (Ex = `${Ex} ${Sf(xx)}`.trim())
+         } catch (xx) {
+           IB.error("[AutoCapture]", xx)
+         }
+       })), Ex
+     }
+ 
+     function df(xx) {
+       return xx.replace(/"|\\"/g, '\\"')
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2608-L2611` → after: `L3178-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3178-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/301.js#L3178-L3245) · [Before (L2608-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/301.js#L2608-L2611)

```diff
-       function cr(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         zr !== Dr && (kr.current = zr), Xr((or => {
-           (0, ar.k)(or, ho, zr), (0, ar.k)(or, co, (0, wr.i)(rr)), Wr && (0, ar.k)(or, bo, null)
+     function bf(xx, Ex) {
+       let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const Kx = xx.config.segment;
+       if (!Kx) return Ex();
+       const {
+         analytics: rx,
+         filterProperties: vx
+       } = (xx => uH(xx.register))(Bx = Kx) ? {
+         analytics: Bx
+       } : Bx;
+       var Bx;
+       ! function(xx, Ex, Hx, Kx) {
+         const rx = Ex => {
+             const rx = () => Ex.anonymousId() || Ho();
+             xx.config.get_device_id = rx, Kx && Ex.id() && (xx.register({
+               distinct_id: Ex.id(),
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L5-L10` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L10) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L5-L10)

```diff
-   41862: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => OZ,
-       e: () => kZ,
-       g: () => hZ,
-       k: () => SR
+   41254: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       getBlockFaces: () => hx,
+       getIngameIconUrl: () => jx,
+       getItemIconUrl: () => Zx,
+       getItemTextureUrl: () => Px,
+       getParticleTextureUrl: () => Yx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L12-L282` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L18) · [Before (L12-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L282)

```diff
-     var mr, xr = Object.defineProperty,
-       Vr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? xr(rr, Wr, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: or
-       }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
-       Zr = Object.defineProperty,
-       dr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? Zr(rr, Wr, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: or
-       }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
-       Rr = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(Rr || {});
-     const gr = {
- ... (255 more removed lines; see GitHub link above)
+     var Kx = Hx(12135),
+       rx = Hx(41257),
+       vx = Hx(12044),
+       Bx = Hx(5616);
+     const ox = new Set,
+       fx = new Set;
+     let cx = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L285-L286` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L21-L23) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L285-L286)

```diff
-       const Wr = rr.type;
-       return rr.hasAttribute("data-rr-is-password") ? "password" : Wr ? fr(Wr) : null
+       ox.has(xx) || (ox.add(xx), fx.add(xx), cx ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${fx.size} names`, [...fx]), fx.clear(), cx = null
+       }), 1e3))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L292-L294` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L28-L30) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L292-L294)

```diff
-         or = new URL(rr, Wr ?? window.location.href)
-       } catch (xr) {
-         return null
+         return (0, vx.getDefaultTexture)(xx, Ex).url
+       } catch {
+         return Tx(xx), null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L326-L483` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L35-L37) · [Before (L326-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L326-L483)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? rr.replace(vr, "") : rr.replace(Ir, "$1")
-     }
- 
-     function Jr(rr, Wr) {
-       return function(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const mr = Array.from(Wr.childNodes),
-           xr = [];
-         let Vr = 0;
-         if (mr.length > 1 && rr && "string" === typeof rr) {
-           let Wr = Mr(rr, or);
-           const Zr = Wr.length / rr.length;
-           for (let dr = 1; dr < mr.length; dr++)
-             if (mr[dr].textContent && "string" === typeof mr[dr].textContent) {
-               const Rr = Mr(mr[dr].textContent, or),
-                 gr = 100;
- ... (142 more removed lines; see GitHub link above)
+       var Ex, Hx;
+       const vx = rx.o[xx];
+       if (!vx || vx.itemTexture || !vx.textureInfo) return null;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L485-L695` → after: `L39-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L39-L49) · [Before (L485-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L485-L695)

```diff
-         doc: or,
-         mirror: mr,
-         blockClass: xr,
-         blockSelector: Vr,
-         needsMask: Zr,
-         inlineStylesheet: dr,
-         maskInputOptions: gr = {},
-         maskTextFn: Xr,
-         maskInputFn: nr,
-         dataURLOptions: Sr = {},
-         inlineImages: Er,
-         recordCanvas: Br,
-         keepIframeSrcFn: Nr,
-         newlyAddedElement: Ur = !1,
-         cssCaptured: zr = !1
-       } = Wr, Dr = function(rr, Wr) {
- ... (195 more removed lines; see GitHub link above)
+         textureInfo: ox,
+         texturePerSide: fx
+       } = vx, cx = xx => {
+         return "string" === typeof(Ex = fx && Array.isArray(ox) ? ox[fx[xx]] : ox) ? px(Ex, Bx.i.BLOCK) : Ex && "object" === typeof Ex && "animTextures" in Ex ? px((0, Kx.o)(Ex), Bx.i.BLOCK) : null;
+         var Ex
+       }, Tx = cx(2);
+       return Tx ? {
+         top: Tx,
+         left: null !== (Ex = cx(4)) && void 0 !== Ex ? Ex : Tx,
+         right: null !== (Hx = cx(0)) && void 0 !== Hx ? Hx : Tx
+       } : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L699` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L53-L55) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L699)

```diff
-       return void 0 === rr || null === rr ? "" : rr.toLowerCase()
+       var Ex;
+       const Hx = rx.o[xx];
+       return px(null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.itemTexture) && void 0 !== Ex ? Ex : "string" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.textureInfo) ? Hx.textureInfo : xx, Bx.i.ITEM)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L703-L935` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L59-L60) · [Before (L703-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L703-L935)

```diff
-       return !0 === rr || "all" === rr ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === rr,
-         headMetaDescKeywords: "all" === rr,
-         headTitleMutations: "all" === rr
-       } : rr || {}
-     }
- 
-     function RW(rr, Wr) {
- ... (217 more removed lines; see GitHub link above)
+       var Ex, Hx;
+       return rx.o[xx] ? null !== (Ex = null === (Hx = hx(xx)) || void 0 === Hx ? void 0 : Hx.top) && void 0 !== Ex ? Ex : Px(xx) : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L962` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L64) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L962)

```diff
-       return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
+       return px(xx, Bx.i.ICON)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L966-L1744` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L68-L71) · [Before (L966-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L966-L1744)

```diff
-       if (rr.__esModule) return rr;
-       var Wr = rr.default;
-       if ("function" == typeof Wr) {
-         var or = function rr() {
-           return this instanceof rr ? Reflect.construct(Wr, arguments, this.constructor) : Wr.apply(this, arguments)
-         };
-         or.prototype = Wr.prototype
-       } else or = {};
-       return Object.defineProperty(or, "__esModule", {
-         value: !0
-       }), Object.keys(rr).forEach((function(Wr) {
-         var mr = Object.getOwnPropertyDescriptor(rr, Wr);
-         Object.defineProperty(or, Wr, mr.get ? mr : {
-           enumerable: !0,
-           get: function() {
-             return rr[Wr]
- ... (763 more removed lines; see GitHub link above)
+       try {
+         return Hx(5765)(`./${xx}.png`)
+       } catch {
+         return Tx(xx), null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1748-L3280` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L74-L78) · [Before (L1748-L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L1748-L3280)

```diff
- 
-     function co() {
-       if (eW) return tW;
-       eW = 1;
-       let {
-         SourceMapConsumer: rr,
-         SourceMapGenerator: Wr
-       } = zW, {
-         dirname: or,
-         relative: mr,
-         resolve: xr,
-         sep: Vr
-       } = zW, {
-         pathToFileURL: Zr
-       } = zW, dr = ho(), Rr = Boolean(rr && Wr), gr = Boolean(or && xr && mr && Vr);
-       return tW = class {
- ... (1517 more removed lines; see GitHub link above)
+   },
+   41290: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx
+     });
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3282-L11240` → after: `L80-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L80-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/302.js#L80-L235) · [Before (L3282-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/302.js#L3282-L11240)

```diff
-       script: "noscript",
-       altglyph: "altGlyph",
-       altglyphdef: "altGlyphDef",
-       altglyphitem: "altGlyphItem",
-       animatecolor: "animateColor",
-       animatemotion: "animateMotion",
-       animatetransform: "animateTransform",
-       clippath: "clipPath",
-       feblend: "feBlend",
-       fecolormatrix: "feColorMatrix",
-       fecomponenttransfer: "feComponentTransfer",
-       fecomposite: "feComposite",
-       feconvolvematrix: "feConvolveMatrix",
-       fediffuselighting: "feDiffuseLighting",
-       fedisplacementmap: "feDisplacementMap",
-       fedistantlight: "feDistantLight",
- ... (7943 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L7)

```diff
-   41864: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Sr,
-       installListedShaderPack: () => nr
+   41309: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       playDocsSound: () => fx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L21` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L32) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L21)

```diff
-     var mr = or(8783),
-       xr = or(5211),
-       Vr = or(1343),
-       Zr = or(8823),
-       dr = or(5205),
-       Rr = or(5199),
-       gr = or(8866),
-       Xr = or(8858);
-     async function nr(rr) {
-       const Wr = await (0, Zr.loadPageShaderPackCompiler)();
-       if (null === Wr) return {
-         kind: "failed",
-         reason: "compiler"
+     var Kx = Hx(7234),
+       rx = Hx(12032),
+       vx = Hx(1404),
+       Bx = Hx(12026);
+     const ox = new Map;
+ 
+     function fx(xx, Ex, Hx, fx, cx) {
+       let Tx, px = 0;
+       if (Ex) Tx = new Kx.Howl({
+         src: [`${vx.clientSideServerUrls.staticUrl}/sounds/music/${xx}.mp3`],
+         html5: !0,
+         volume: Hx
+       });
+       else {
+         const Ex = (0, rx.s)(xx);
+         px = Ex.ms / 1e3, Tx = ox.get(xx), Tx || (Tx = new Kx.Howl({
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L45` → after: `L34-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L34-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/303.js#L34-L71) · [Before (L23-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/303.js#L23-L45)

```diff
-       const or = await Sr(rr, Wr);
-       return "failed" === or.kind ? or : await (0, gr.saveShaderPack)(or.stored, Wr) ? ((0, Rr.e)(), or) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function Sr(rr, Wr) {
-       const or = await async function(rr) {
-         let {
-           packId: Wr,
-           sourceHash: or
-         } = rr;
-         try {
-           const rr = await fetch(`${Vr.clientSideServerUrls.s3Url}/${(0,mr.N)(Wr,or)}`, {
-             headers: {
-               Accept: "application/json"
- ... (7 more removed lines; see GitHub link above)
+       let Zx = !1;
+       const jx = xx => {
+           Zx || (Zx = !0, Tx.off("play", Yx, hx), Tx.off("end", Sx, hx), Tx.off("loaderror", Gx), Tx.off("playerror", dx, hx), Ex && Tx.unload(), cx.onEnd(xx))
+         },
+         Yx = () => {
+           cx.onPlay(Px())
+         },
+         Sx = () => {
+           jx(!1)
+         },
+         dx = (Ex, Hx) => {
+           console.error(`Could not play docs sound ${xx}`, Hx), jx(!0)
+         },
+         Gx = (Hx, Kx) => {
+           Ex || ox.get(xx) !== Tx || (ox.delete(xx), Tx.unload()), dx(Hx, Kx)
+         };
+ ... (22 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/304.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/304.js#L1)

```diff
- /*! For license information please see u5xdw.304.5592a97c.chunk.js.LICENSE.txt */
+ /*! For license information please see bvbs3a.304.52a62da5.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L5-L27` → after: `L5-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L5-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/304.js#L5-L4814) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/304.js#L5-L27)

```diff
-   41873: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       FirebaseError: () => mr.d,
-       SDK_VERSION: () => mr.g,
-       _DEFAULT_ENTRY_NAME: () => mr.i,
-       ZY: () => mr.j,
-       _addOrOverwriteComponent: () => mr.l,
-       _apps: () => mr.m,
-       _clearComponents: () => mr.q,
-       _components: () => mr.u,
-       _getProvider: () => mr.y,
-       _registerComponent: () => mr.z,
-       _removeServiceInstance: () => mr.A,
-       deleteApp: () => mr.C,
-       getApp: () => mr.I,
-       getApps: () => mr.F,
- ... (7 more removed lines; see GitHub link above)
+   43385: xx => {
+     xx.exports = function(xx) {
+       return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
+     }
+   },
+   43367: (xx, Ex, Hx) => {
+     var Kx = Hx(43369),
+       rx = Hx(43376),
+       vx = Hx(43385);
+     Hx.g.__TYPEDARRAY_POOL || (Hx.g.__TYPEDARRAY_POOL = {
+       UINT8: rx([32, 0]),
+       UINT16: rx([32, 0]),
+       UINT32: rx([32, 0]),
+       INT8: rx([32, 0]),
+       INT16: rx([32, 0]),
+       INT32: rx([32, 0]),
+ ... (4794 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (93 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L5)

```diff
-   41886: (rr, Wr, or) => {
+   41691: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L22-L30` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L7-L9) · [Before (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L22-L30)

```diff
-       f: () => Qr,
-       j: () => lr,
-       l: () => Lr,
-       n: () => dr,
-       p: () => Zr,
-       r: () => Ir,
-       s: () => kr,
-       v: () => Cr,
-       y: () => Or
+       g: () => jx,
+       i: () => cx,
+       m: () => fx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L32-L126` → after: `L11-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L11-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L11-L56) · [Before (L32-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L32-L126)

```diff
-     const mr = function(rr) {
-         const Wr = [];
-         let or = 0;
-         for (let mr = 0; mr < rr.length; mr++) {
-           let xr = rr.charCodeAt(mr);
-           xr < 128 ? Wr[or++] = xr : xr < 2048 ? (Wr[or++] = xr >> 6 | 192, Wr[or++] = 63 & xr | 128) : 55296 === (64512 & xr) && mr + 1 < rr.length && 56320 === (64512 & rr.charCodeAt(mr + 1)) ? (xr = 65536 + ((1023 & xr) << 10) + (1023 & rr.charCodeAt(++mr)), Wr[or++] = xr >> 1 … [truncated]
-         }
-         return Wr
-       },
-       xr = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (79 more removed lines; see GitHub link above)
+     var Kx = Hx(41466),
+       rx = Hx(41392),
+       vx = Hx(41614),
+       Bx = Hx(41509);
+     class ox {
+       get JC() {
+         return this._isDisposed
+       }
+       constructor(xx, Ex, Hx) {
+         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           cx = arguments.length > 7 ? arguments[7] : void 0,
+           Tx = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Bx.c)(), xx && xx.r_ ? this._engine = xx.r_().bS() : this._engine = xx, this._updatable = Hx, this._instanced = ox, this._divisor = cx || 1, this._label = Tx, Ex instanceof Kx.d ? (this._data = null, this._buffer = Ex) … [truncated]
+ ... (30 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L128-L131` → after: `L58-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L58-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L58-L70) · [Before (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L128-L131)

```diff
-       };
-     class Vr extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+       update(xx) {
+         this.create(xx)
+       }
+       updateDirectly(xx, Ex, Hx) {
+         let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, xx, Kx ? Ex : Ex * Float32Array.BYTES_PER_ELEMENT, Hx ? Hx * this.byteStride : void 0), this._data = 0 === Ex && void 0 === Hx ? xx : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L186-L189` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L74-L75) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L186-L189)

```diff
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((rr, Wr) => {
-           this.resolve = rr, this.reject = Wr
-         }))
+       get JC() {
+         return this._isDisposed
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L191-L193` → after: `L77-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L77-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L77-L119) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L191-L193)

```diff
-       wrapCallback(rr) {
-         return (Wr, or) => {
-           Wr ? this.reject(Wr) : this.resolve(or), "function" === typeof rr && (this.promise.catch((() => {})), 1 === rr.length ? rr(Wr) : rr(Wr, or))
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(xx) {
+         const Ex = 0 != xx;
+         this._instanceDivisor = xx, Ex !== this._instanced && (this._instanced = Ex, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const xx = this.getData();
+         return xx ? Array.isArray(xx) ? xx.length / (this.byteStride / 4) - this.byteOffset / 4 : (xx.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(xx, Ex, Hx, Kx, rx, Bx, px, hx, Px, Zx) {
+         let jx, Yx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+           Sx = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
+           dx = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
+           Gx = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L198-L199` → after: `L183-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L183-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L183-L205) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L198-L199)

```diff
-     function Br() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function cx(xx) {
+       switch (xx) {
+         case fx.UVKind:
+         case fx.UV2Kind:
+         case fx.UV3Kind:
+         case fx.UV4Kind:
+         case fx.UV5Kind:
+         case fx.UV6Kind:
+           return 2;
+         case fx.NormalKind:
+         case fx.PositionKind:
+           return 3;
+         case fx.ColorKind:
+         case fx.ColorInstanceKind:
+         case fx.MatricesIndicesKind:
+         case fx.MatricesIndicesExtraKind:
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L202-L203` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L208-L209) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L202-L203)

```diff
-     function Nr() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Br())
+     function Tx(xx) {
+       return xx instanceof Int8Array ? fx.BYTE : xx instanceof Uint8Array ? fx.UNSIGNED_BYTE : xx instanceof Int16Array ? fx.SHORT : xx instanceof Uint16Array ? fx.UNSIGNED_SHORT : xx instanceof Int32Array ? fx.INT : xx instanceof Uint32Array ? fx.UNSIGNED_INT : fx.FLOAT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L206-L208` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L212-L213) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L206-L208)

```diff
-     function Ur() {
-       const rr = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof rr && void 0 !== rr.id
+     function px(xx) {
+       return (0, vx.l)(xx)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L211-L212` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L216-L219) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L211-L212)

```diff
-     function zr() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function hx(xx, Ex, Hx, Kx, rx, Bx, ox, fx) {
+       (0, vx.f)(xx, Ex, Hx, Kx, rx, Bx, ox, ((xx, Ex) => {
+         for (let Hx = 0; Hx < Kx; Hx++) fx(xx[Hx], Ex + Hx)
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L215-L217` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L222-L223) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L215-L217)

```diff
-     function Dr() {
-       const rr = Br();
-       return rr.indexOf("MSIE ") >= 0 || rr.indexOf("Trident/") >= 0
+     function Px(xx, Ex, Hx, Kx, rx, Bx, ox, fx) {
+       return (0, vx.i)(xx, Ex, Hx, Kx, rx, Bx, ox, fx)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L221-L225` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L229) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L221-L225)

```diff
-       try {
-         return "object" === typeof indexedDB
-       } catch (rr) {
-         return !1
-       }
+       Zx || (Zx = !0, fx.DeduceStride = cx, fx.GetDataType = Tx, fx.GetTypeByteLength = px, fx.ForEach = hx, fx.GetFloatData = Px)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L228-L243` → after: `L244-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L244-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L244-L248) · [Before (L228-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L228-L243)

```diff
-     function Kr() {
-       return new Promise(((rr, Wr) => {
-         try {
-           let or = !0;
-           const mr = "validate-browser-context-for-indexeddb-analytics-module",
-             xr = self.indexedDB.open(mr);
-           xr.onsuccess = () => {
-             xr.result.close(), or || self.indexedDB.deleteDatabase(mr), rr(!0)
-           }, xr.onupgradeneeded = () => {
-             or = !1
-           }, xr.onerror = () => {
-             var rr;
-             Wr((null === (rr = xr.error) || void 0 === rr ? void 0 : rr.message) || "")
-           }
-         } catch (or) {
-           Wr(or)
+     function vx(xx, Ex, Hx, Kx) {
+       switch (Ex) {
+         case 5120: {
+           let Ex = xx.getInt8(Hx);
+           return Kx && (Ex = Math.max(Ex / 127, -1)), Ex
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L245-L271` → after: `L250-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L250-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L250-L271) · [Before (L245-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L245-L271)

```diff
-       }))
-     }
- 
-     function Lr() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class lr extends Error {
-       constructor(rr, Wr, or) {
-         super(Wr), this.code = rr, this.customData = or, this.name = "FirebaseError", Object.setPrototypeOf(this, lr.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Qr.prototype.create)
-       }
-     }
-     class Qr {
-       constructor(rr, Wr, or) {
-         this.service = rr, this.serviceName = Wr, this.errors = or
-       }
-       create(rr) {
- ... (11 more removed lines; see GitHub link above)
+         case 5121: {
+           let Ex = xx.getUint8(Hx);
+           return Kx && (Ex /= 255), Ex
+         }
+         case 5122: {
+           let Ex = xx.getInt16(Hx, !0);
+           return Kx && (Ex = Math.max(Ex / 32767, -1)), Ex
+         }
+         case 5123: {
+           let Ex = xx.getUint16(Hx, !0);
+           return Kx && (Ex /= 65535), Ex
+         }
+         case 5131:
+           return (0, rx.d)(xx.getUint16(Hx, !0));
+         case 5124:
+           return xx.getInt32(Hx, !0);
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L282-L292` → after: `L275-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L275-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L275-L302) · [Before (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L282-L292)

```diff
-     function Cr(rr, Wr) {
-       if (rr === Wr) return !0;
-       const or = Object.keys(rr),
-         mr = Object.keys(Wr);
-       for (const xr of or) {
-         if (!mr.includes(xr)) return !1;
-         const or = rr[xr],
-           Vr = Wr[xr];
-         if (Ar(or) && Ar(Vr)) {
-           if (!Cr(or, Vr)) return !1
-         } else if (or !== Vr) return !1
+     function Bx(xx, Ex, Hx, Kx, vx) {
+       switch (Ex) {
+         case 5120:
+           Kx && (vx = Math.round(127 * vx)), xx.setInt8(Hx, vx);
+           break;
+         case 5121:
+           Kx && (vx = Math.round(255 * vx)), xx.setUint8(Hx, vx);
+           break;
+         case 5122:
+           Kx && (vx = Math.round(32767 * vx)), xx.setInt16(Hx, vx, !0);
+           break;
+         case 5123:
+           Kx && (vx = Math.round(65535 * vx)), xx.setUint16(Hx, vx, !0);
+           break;
+         case 5131:
+           xx.setUint16(Hx, (0, rx.i)(vx), !0);
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L304-L308` → after: `L307-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L307-L321) · [Before (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L304-L308)

```diff
-       const Wr = [];
-       for (const [or, mr] of Object.entries(rr)) Array.isArray(mr) ? mr.forEach((rr => {
-         Wr.push(encodeURIComponent(or) + "=" + encodeURIComponent(rr))
-       })) : Wr.push(encodeURIComponent(or) + "=" + encodeURIComponent(mr));
-       return Wr.length ? "&" + Wr.join("&") : ""
+       switch (xx) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${xx}'`)
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L311-L316` → after: `L324-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L324-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L324-L334) · [Before (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L311-L316)

```diff
-     function wr(rr) {
-       const Wr = {};
-       return rr.replace(/^\?/, "").split("&").forEach((rr => {
-         if (rr) {
-           const [or, mr] = rr.split("=");
-           Wr[decodeURIComponent(or)] = decodeURIComponent(mr)
+     function fx(xx, Ex, Hx, Kx, rx, fx, cx, Tx) {
+       const px = new Array(Kx),
+         hx = new Array(Kx);
+       if (xx instanceof Array) {
+         let rx = Ex / 4;
+         const vx = Hx / 4;
+         for (let Ex = 0; Ex < fx; Ex += Kx) {
+           for (let Ex = 0; Ex < Kx; Ex++) px[Ex] = hx[Ex] = xx[rx + Ex];
+           Tx(hx, Ex);
+           for (let Ex = 0; Ex < Kx; Ex++) px[Ex] !== hx[Ex] && (xx[rx + Ex] = hx[Ex]);
+           rx += vx
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L318-L325` → after: `L336-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L336-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L336-L345) · [Before (L318-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L318-L325)

```diff
-       })), Wr
-     }
- 
-     function Or(rr) {
-       const Wr = rr.indexOf("?");
-       if (!Wr) return "";
-       const or = rr.indexOf("#", Wr);
-       return rr.substring(Wr, or > 0 ? or : void 0)
+       } else {
+         const Px = ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
+           Zx = ox(rx);
+         for (let xx = 0; xx < fx; xx += Kx) {
+           for (let xx = 0, Hx = Ex; xx < Kx; xx++, Hx += Zx) px[xx] = hx[xx] = vx(Px, rx, Hx, cx);
+           Tx(hx, xx);
+           for (let xx = 0, Hx = Ex; xx < Kx; xx++, Hx += Zx) px[xx] !== hx[xx] && Bx(Px, rx, Hx, cx, hx[xx]);
+           Ex += Hx
+         }
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L328-L373` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L348-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L348-L355) · [Before (L328-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L328-L373)

```diff
-     function kr(rr, Wr) {
-       const or = new hr(rr, Wr);
-       return or.subscribe.bind(or)
-     }
-     class hr {
-       constructor(rr, Wr) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Wr, this.task.then((() => {
-           rr(this)
-         })).catch((rr => {
-           this.error(rr)
-         }))
-       }
-       next(rr) {
-         this.forEachObserver((Wr => {
-           Wr.next(rr)
-         }))
- ... (30 more removed lines; see GitHub link above)
+     function cx(xx, Ex, Hx, rx, vx, Bx, cx, Tx) {
+       const px = Ex * ox(Hx),
+         hx = cx * Ex;
+       if (5126 !== Hx || vx !== px) {
+         const Kx = new Float32Array(hx);
+         return fx(xx, rx, vx, Ex, Hx, hx, Bx, ((xx, Hx) => {
+           for (let rx = 0; rx < Ex; rx++) Kx[Hx + rx] = xx[rx]
+         })), Kx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L375-L380` → after: `L357-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L357-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L357-L366) · [Before (L375-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L375-L380)

```diff
-       unsubscribeOne(rr) {
-         void 0 !== this.observers && void 0 !== this.observers[rr] && (delete this.observers[rr], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
-       }
-       forEachObserver(rr) {
-         if (!this.finalized)
-           for (let Wr = 0; Wr < this.observers.length; Wr++) this.sendOne(Wr, rr)
+       if (!(xx instanceof Array || xx instanceof Float32Array) || 0 !== rx || xx.length !== hx) {
+         if (xx instanceof Array) {
+           const Ex = rx / 4;
+           return xx.slice(Ex, Ex + hx)
+         }
+         if (ArrayBuffer.isView(xx)) {
+           const Ex = xx.byteOffset + rx;
+           return 0 !== (3 & Ex) && (Kx.d.Warn("Float array must be aligned to 4-bytes border"), Tx = !0), Tx ? new Float32Array(xx.buffer.slice(Ex, Ex + hx * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(xx.buffer, Ex, hx)
+         }
+         return new Float32Array(xx, rx, hx)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L382-L387` → after: `L368-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L368-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L368-L391) · [Before (L382-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L382-L387)

```diff
-       sendOne(rr, Wr) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[rr]) try {
-             Wr(this.observers[rr])
-           } catch (or) {
-             "undefined" !== typeof console && console.error && console.error(or)
+       return Tx ? xx.slice() : xx
+     }
+ 
+     function Tx(xx, Ex, Hx, rx, vx, Bx, cx) {
+       const Tx = ox(Hx),
+         px = function(xx) {
+           switch (xx) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L389` → after: `L393-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L393-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L393-L407) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L389)

```diff
-         }))
+         }(Hx),
+         hx = Bx * Ex;
+       if (Array.isArray(xx)) {
+         if (0 !== (3 & rx) || 0 !== (3 & vx)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
+         const Kx = rx / 4,
+           ox = vx / 4;
+         if (Kx + (Bx - 1) * ox + Ex > xx.length) throw new Error("Last accessed index is out of bounds.");
+         if (ox < Ex) throw new Error("Data stride cannot be smaller than the component size.");
+         if (ox !== Ex) {
+           const Kx = new px(hx);
+           return fx(xx, rx, vx, Ex, Hx, hx, !1, ((xx, Hx) => {
+             for (let rx = 0; rx < Ex; rx++) Kx[Hx + rx] = xx[rx]
+           })), Kx
+         }
+         return new px(xx.slice(Kx, Kx + hx))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L391-L394` → after: `L409-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L409-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L409-L420) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L391-L394)

```diff
-       close(rr) {
-         this.finalized || (this.finalized = !0, void 0 !== rr && (this.finalError = rr), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       let Px, Zx = rx;
+       ArrayBuffer.isView(xx) ? (Px = xx.buffer, Zx += xx.byteOffset) : Px = xx;
+       if (Zx + (Bx - 1) * vx + Ex * Tx > Px.byteLength) throw new Error("Last accessed byte is out of bounds.");
+       const jx = Ex * Tx;
+       if (vx < jx) throw new Error("Byte stride cannot be smaller than the component's byte size.");
+       if (vx !== jx) {
+         const xx = new px(hx),
+           Hx = new Uint8Array(Px, Zx),
+           Kx = new Uint8Array(xx.buffer),
+           rx = Ex * Tx;
+         for (let Ex = 0, ox = 0, fx = 0; Ex < Bx; Ex++, ox += vx, fx += rx) Kx.set(Hx.subarray(ox, ox + rx), fx);
+         return xx
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L398-L408` → after: `L425-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L425-L443) · [Before (L398-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L398-L408)

```diff
-     function cr() {}
-     const br = 1e3,
-       Gr = 2,
-       tr = 144e5,
-       er = .5;
- 
-     function Ir(rr) {
-       let Wr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gr;
-       const or = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : br) * Math.pow(Wr, rr),
-         mr = Math.round(er * or * (Math.random() - .5) * 2);
-       return Math.min(tr, or + mr)
+     function px(xx, Ex, Hx, rx, vx, Bx, cx, Tx) {
+       const px = Ex * ox(Hx),
+         hx = cx * Ex;
+       if (Tx.length !== hx) throw new Error("Output length is not valid");
+       if (5126 === Hx && vx === px)
+         if (xx instanceof Array) {
+           const Ex = rx / 4;
+           Tx.set(xx, Ex)
+         } else if (ArrayBuffer.isView(xx)) {
+         const Ex = xx.byteOffset + rx;
+         if (0 !== (3 & Ex)) return Kx.d.Warn("Float array must be aligned to 4-bytes border"), void Tx.set(new Float32Array(xx.buffer.slice(Ex, Ex + hx * Float32Array.BYTES_PER_ELEMENT)));
+         const Hx = new Float32Array(xx.buffer, Ex, hx);
+         Tx.set(Hx)
+       } else {
+         const Ex = new Float32Array(xx, rx, hx);
+         Tx.set(Ex)
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L412` → after: `L447-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L447-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L447-L450) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L412)

```diff
-       return rr && rr._delegate ? rr._delegate : rr
+       const Ex = xx.buffer;
+       if (Ex instanceof ArrayBuffer) return xx;
+       const Hx = new ArrayBuffer(xx.byteLength);
+       return new Uint8Array(Hx).set(new Uint8Array(Ex, xx.byteOffset, xx.byteLength)), Hx
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L415` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L453) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L415)

```diff
-   41880: (rr, Wr, or) => {
+   41466: (xx, Ex, Hx) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L417-L434` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L455) · [Before (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L417-L434)

```diff
-       d: () => Vr.j,
-       g: () => nW,
-       i: () => Pr,
-       j: () => oW,
-       l: () => mW,
-       m: () => rW,
-       q: () => dW,
-       u: () => WW,
-       y: () => VW,
-       z: () => xW,
-       A: () => ZW,
-       C: () => NW,
-       I: () => EW,
-       F: () => BW,
-       K: () => SW,
-       O: () => zW,
- ... (2 more removed lines; see GitHub link above)
+       d: () => Kx
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L436-L468` → after: `L457-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L457-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L457-L462) · [Before (L436-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L436-L468)

```diff
-     var mr = or(41884),
-       xr = or(41894),
-       Vr = or(41886);
-     let Zr, dr;
-     const Rr = new WeakMap,
-       gr = new WeakMap,
-       Xr = new WeakMap,
-       nr = new WeakMap,
-       Sr = new WeakMap;
-     let Er = {
-       get(rr, Wr, or) {
-         if (rr instanceof IDBTransaction) {
-           if ("done" === Wr) return gr.get(rr);
-           if ("objectStoreNames" === Wr) return rr.objectStoreNames || Xr.get(rr);
-           if ("store" === Wr) return or.objectStoreNames[1] ? void 0 : or.objectStore(or.objectStoreNames[0])
-         }
- ... (17 more removed lines; see GitHub link above)
+     class Kx {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = Kx._Counter++
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L471-L538` → after: `L465-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L465-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L465-L1085) · [Before (L471-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L471-L538)

```diff
- 
-     function Nr(rr) {
-       return "function" === typeof rr ? Br(rr) : (rr instanceof IDBTransaction && function(rr) {
-         if (gr.has(rr)) return;
-         const Wr = new Promise(((Wr, or) => {
-           const mr = () => {
-               rr.removeEventListener("complete", xr), rr.removeEventListener("error", Vr), rr.removeEventListener("abort", Vr)
-             },
-             xr = () => {
-               Wr(), mr()
-             },
-             Vr = () => {
-               or(rr.error || new DOMException("AbortError", "AbortError")), mr()
-             };
-           rr.addEventListener("complete", xr), rr.addEventListener("error", Vr), rr.addEventListener("abort", Vr)
-         }));
- ... (52 more removed lines; see GitHub link above)
+     Kx._Counter = 0
+   },
+   41782: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => jx
+     });
+     var Kx = Hx(41556),
+       rx = Hx(41563),
+       vx = Hx(41657),
+       Bx = Hx(41363),
+       ox = Hx(41527),
+       fx = Hx(41790),
+       cx = Hx(41392),
+       Tx = Hx(41432),
+       px = Hx(41792),
+       hx = Hx(41753),
+ ... (605 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L541` → after: `L1088-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L1088-L1092) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L541)

```diff
-         this.container = rr
+         this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
+       }
+       add(xx) {
+         const Ex = xx.getSimpleName();
+         this.attached[Ex] ? Kx.d.Warn("camera input of type " + Ex + " already exists on camera") : (this.attached[Ex] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(t … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L543-L550` → after: `L1094-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1094-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L1094-L1164) · [Before (L543-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L543-L550)

```diff
-       getPlatformInfoString() {
-         return this.container.getProviders().map((rr => {
-           if (function(rr) {
-               const Wr = rr.getComponent();
-               return "VERSION" === (null === Wr || void 0 === Wr ? void 0 : Wr.type)
-             }(rr)) {
-             const Wr = rr.getImmediate();
-             return `${Wr.library}/${Wr.version}`
+       remove(xx) {
+         for (const Ex in this.attached) {
+           const Hx = this.attached[Ex];
+           if (Hx === xx) return Hx.detachControl(), Hx.camera = null, delete this.attached[Ex], void this.rebuildInputCheck()
+         }
+       }
+       removeByType(xx) {
+         for (const Ex in this.attached) {
+           const Hx = this.attached[Ex];
+           Hx.getClassName() === xx && (Hx.detachControl(), Hx.camera = null, delete this.attached[Ex], this.rebuildInputCheck())
+         }
+       }
+       _addCheckInputs(xx) {
+         const Ex = this.checkInputs;
+         return () => {
+           Ex(), xx()
+ ... (55 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L622-L648` → after: `L1168-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1168-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L1168-L1222) · [Before (L622-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L622-L648)

```diff
- 
-     function mW(rr, Wr) {
-       rr.container.addOrOverwriteComponent(Wr)
-     }
- 
-     function xW(rr) {
-       const Wr = rr.name;
-       if (WW.has(Wr)) return ar.debug(`There were multiple attempts to register component ${Wr}.`), !1;
-       WW.set(Wr, rr);
-       for (const or of rW.values()) oW(or, rr);
-       return !0
-     }
- 
-     function VW(rr, Wr) {
-       const or = rr.container.getProvider("heartbeat").getImmediate({
-         optional: !0
- ... (11 more removed lines; see GitHub link above)
+   },
+   41806: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
+     });
+     var Kx = Hx(41527);
+     class rx {
+       constructor(xx, Ex, Hx) {
+         this._cameraPosition = Ex, this._behavior = Hx, this.activeInput = !1, this.speed = 1, this.qKx = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const xx = this._scene.bS().getDeltaTime(),
+           Ex = this._getEffectiveDeltaMs(xx);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.mC(0), this.rotationDeltaCurrentFrame.mC(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.jHx(this._calculateCurrentVelocity(this._p … [truncated]
+ ... (39 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L650-L663` → after: `L1224-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1224-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L1224-L1228) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L650-L663)

```diff
-     const RW = {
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
-       gW = new Vr.f("app", "Firebase", RW);
+   },
+   41810: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx
+     });
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L666` → after: `L1353-L29712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1353-L29712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L1353-L29712) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L666)

```diff
-         this._isDeleted = !1, this._options = Object.assign({}, rr), this._config = Object.assign({}, Wr), this._name = Wr.name, this._automaticDataCollectionEnabled = Wr.automaticDataCollectionEnabled, this._container = or, this.container.A_(new mr.f("app", (() => this), "PUBLIC … [truncated]
+         super(xx, Ex, Hx), this.input = new Tx.d({
+           translate: (xx, Ex, Hx) => {
+             this.panAccumulatedPixels.x += xx, this.panAccumulatedPixels.y += Ex, this.panAccumulatedPixels.z += Hx
+           },
+           rotate: (xx, Ex) => {
+             this.rotationAccumulatedPixels.x += xx, this.rotationAccumulatedPixels.y += Ex
+           }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+ ... (28344 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L668-L669` → after: `L29714-L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29714-L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29714-L29715) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       _prepareSkeleton(xx) {
+         this._skeletonsEnabled && xx.skeleton && (this._activeSkeletons.pushNoDuplicate(xx.skeleton) && (xx.skeleton.prepare(), this._activeBones.addCount(xx.skeleton.bones.length, !1)), xx.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(xx) && this.frameG … [truncated]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L671-L672` → after: `L29717-L29728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29717-L29728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29717-L29728) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(rr) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = rr
+       _activeMesh(xx, Ex) {
+         this._prepareSkeleton(Ex);
+         let Hx = xx.GHx || xx.SHx || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Ex.PJ;
+         if (Ex && Ex.lD && Ex.lD.length > 0) {
+           const Kx = this.getActiveSubMeshCandidates(Ex),
+             rx = Kx.length;
+           Hx = Hx || 1 === rx;
+           for (let vx = 0; vx < rx; vx++) {
+             const rx = Kx.data[vx];
+             this._evaluateSubMesh(rx, Ex, xx, Hx)
+           }
+         }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L674-L675` → after: `L29730-L29737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29730-L29737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29730-L29737) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       updateTransformMatrix(xx) {
+         const Ex = this.activeCamera;
+         if (Ex)
+           if (Ex._renderingMultiview) {
+             const Hx = Ex._rigCameras[0],
+               Kx = Ex._rigCameras[1];
+             this.setTransformMatrix(Hx.getViewMatrix(), Hx.getProjectionMatrix(xx), Kx.getViewMatrix(), Kx.getProjectionMatrix(xx))
+           } else this.setTransformMatrix(Ex.getViewMatrix(), Ex.getProjectionMatrix(xx))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L677-L678` → after: `L29739-L29741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29739-L29741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29739-L29741) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       _bindFrameBuffer(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (xx && xx._multiviewTexture ? xx._multiviewTexture._bindFrameBuffer() : xx && xx.outputRenderTarget ? xx.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L680-L681` → after: `L29743-L29748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29743-L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29743-L29748) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       _clearFrameBuffer(xx) {
+         if (xx && xx._multiviewTexture);
+         else if (xx && xx.outputRenderTarget && !xx._renderingMultiview) {
+           const Ex = xx.outputRenderTarget;
+           Ex.onClearObservable.hasObservers() ? Ex.onClearObservable.notifyObservers(this._engine) : Ex.skipInitialClear || xx.isRightCamera || (this.autoClear && this._engine.clear(Ex.clearColor || this._clearColor, !Ex._cleared, !0, !0), Ex._cleared = !0)
+         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L683-L684` → after: `L29750-L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29750-L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29750-L29811) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       _renderForCamera(xx, Ex) {
+         let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (xx && xx._skipRendering) return;
+         const rx = this._engine;
+         if (this._activeCamera = xx, !this.activeCamera) throw new Error("Active camera not set");
+         if (rx.setViewport(this.activeCamera.viewport), this.resetCachedMaterial(), this._renderId++, !this.prePass && Hx) {
+           let Ex = !0;
+           xx._renderingMultiview && xx.outputRenderTarget && (Ex = xx.outputRenderTarget.skipInitialClear, this.autoClear && (this._defaultFrameBufferCleared = !1, xx.outputRenderTarget.skipInitialClear = !1)), this._bindFrameBuffer(this._activeCamera), xx._renderingMultiview &&  … [truncated]
+         }
+         this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = xx.outputRenderTarget?.renderPassId ?? xx.renderPassId ?? 0, this._evaluateActiveMeshes();
+         for (let Kx = 0; Kx < this._softwareSkinnedMeshes.length; Kx++) {
+           const xx = this._softwareSkinnedMeshes.data[Kx];
+           xx.applySkeleton(xx.skeleton)
+         }
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), xx.customRenderTargets && xx.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(xx.customRenderTargets), Ex  … [truncated]
+         for (let Kx = 0, ox = this._gatherActiveCameraRenderTargetsStage; Kx < ox.length; Kx++) {
+ ... (46 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L686-L687` → after: `L29813-L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29813-L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29813-L29821) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       _processSubCameras(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === xx.cameraRigMode || xx._renderingMultiview) return xx._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(xx, void 0, Ex), void this.onAfterRenderCameraObservable.notifyObservers(xx);
+         if (xx._useMultiviewToSingleView) this._renderMultiviewToSingleView(xx);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(xx);
+           for (let Ex = 0; Ex < xx._rigCameras.length; Ex++) this._renderForCamera(xx._rigCameras[Ex], xx)
+         }
+         this._activeCamera = xx, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(xx)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L689-L690` → after: `L29823-L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29823-L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29823-L29840) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L689-L690)

```diff
-       set isDeleted(rr) {
-         this._isDeleted = rr
+       _checkIntersections() {
+         for (let xx = 0; xx < this._meshesForIntersections.length; xx++) {
+           const Ex = this._meshesForIntersections.data[xx];
+           if (Ex.actionManager)
+             for (let xx = 0; Ex.actionManager && xx < Ex.actionManager.actions.length; xx++) {
+               const Hx = Ex.actionManager.actions[xx];
+               if (12 === Hx.trigger || 13 === Hx.trigger) {
+                 const xx = Hx.getTriggerParameter(),
+                   Kx = xx.mesh ? xx.mesh : xx,
+                   rx = Kx.aKx(Ex, xx.usePreciseIntersection),
+                   vx = Ex._intersectionsInProgress.indexOf(Kx);
+                 rx && -1 === vx ? 12 === Hx.trigger ? (Hx._executeCurrent(Zx.CreateNew(Ex, void 0, Kx)), Ex._intersectionsInProgress.push(Kx)) : 13 === Hx.trigger && Ex._intersectionsInProgress.push(Kx) : !rx && vx > -1 && (13 === Hx.trigger && Hx._executeCurrent(Zx.CreateNew(Ex, … [truncated]
+                   const Ex = xx.mesh ? xx.mesh : xx;
+                   return Kx === Ex
+                 })) && 13 !== Hx.trigger || Ex._intersectionsInProgress.splice(vx, 1))
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L692-L695` → after: `L29842-L29857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29842-L29857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29842-L29857) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw gW.create("app-deleted", {
-           appName: this._name
-         })
+       _advancePhysicsEngineStep(xx) {}
+       _animate(xx) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let xx = Math.max(vH.MinDeltaTime, Math.min(this._engine.getDeltaTime(), vH.MaxDeltaTime)) + this._timeAccumulator;
+           const Ex = this._engine.getTimeStep(),
+             Hx = 1e3 / Ex / 1e3;
+           let Kx = 0;
+           const rx = this._engine.getLockstepMaxSteps();
+           let vx = Math.floor(xx / Ex);
+           for (vx = Math.min(vx, rx); xx > 0 && Kx < vx;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Ex * Hx, this._animate(Ex), this.onAfterAnimationsObservable.notifyObservers(this), this.CKx && this._advancePhysicsEngineStep(Ex), this.onAfterStep … [truncated]
+           this._timeAccumulator = xx < 0 ? 0 : xx
+         } else {
+           const xx = this.useConstantAnimationDeltaTime ? 16 : Math.max(vH.MinDeltaTime, Math.min(this._engine.getDeltaTime(), vH.MaxDeltaTime));
+           this._animationRatio = .06 * xx, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.CKx && this._advancePhysicsEngineStep(xx)
+         }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L697-L722` → after: `L29859-L29860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29859-L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29859-L29860) · [Before (L697-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L697-L722)

```diff
-     }
-     const nW = "9.23.0";
- 
-     function SW(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         or = rr;
-       if ("object" !== typeof Wr) {
-         Wr = {
-           name: Wr
-         }
-       }
-       const xr = Object.assign({
-           name: Pr,
-           automaticDataCollectionEnabled: !1
-         }, Wr),
-         Zr = xr.name;
- ... (10 more removed lines; see GitHub link above)
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L724-L756` → after: `L29862-L29867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29862-L29867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29862-L29867) · [Before (L724-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L724-L756)

```diff
-       const Rr = new mr.b(Zr);
-       for (const mr of WW.values()) Rr.A_(mr);
-       const gr = new XW(or, xr, Rr);
-       return rW.set(Zr, gr), gr
-     }
- 
-     function EW() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pr;
-       const Wr = rW.get(rr);
-       if (!Wr && rr === Pr && (0, Vr.C)()) return SW();
-       if (!Wr) throw gW.create("no-app", {
-         appName: rr
-       });
-       return Wr
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       _checkCameraRenderTarget(xx) {
+         if (xx?.outputRenderTarget && !xx?.isRigCamera && (xx.outputRenderTarget._cleared = !1), xx?.rigCameras?.length)
+           for (let Ex = 0; Ex < xx.rigCameras.length; ++Ex) {
+             const Hx = xx.rigCameras[Ex].outputRenderTarget;
+             Hx && (Hx._cleared = !1)
+           }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L758-L811` → after: `L29869-L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29869-L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29869-L29884) · [Before (L758-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L758-L811)

```diff
-       xW(new mr.f(`${Vr}-version`, (() => ({
-         library: Vr,
-         version: Wr
-       })), "VERSION"))
-     }
- 
-     function zW(rr, Wr) {
-       if (null !== rr && "function" !== typeof rr) throw gW.create("invalid-log-argument");
-       (0, xr.l)(rr, Wr)
-     }
- 
-     function DW(rr) {
-       (0, xr.i)(rr)
-     }
-     const pW = "firebase-heartbeat-store";
-     let KW = null;
- ... (38 more removed lines; see GitHub link above)
+       resetDrawCache(xx) {
+         if (this.meshes)
+           for (const Ex of this.meshes) Ex.resetDrawCache(xx)
+       }
+       _renderWithFrameGraph() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Ex = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, xx)
+           for (const Hx of this.cameras)
+             if (Hx.update(), 0 !== Hx.cameraRigMode)
+               for (let xx = 0; xx < Hx._rigCameras.length; xx++) Hx._rigCameras[xx].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(Ex)
+         } finally {
+           this._renderingMeshEvaluationDepth--
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L814-L858` → after: `L29887-L29911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29887-L29911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29887-L29911) · [Before (L814-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L814-L858)

```diff
-     }
- 
-     function QW(rr) {
-       return `${rr.name}!${rr.options.appId}`
-     }
-     class FW {
-       constructor(rr) {
-         this.container = rr, this._heartbeatsCache = null;
-         const Wr = this.container.getProvider("app").getImmediate();
-         this.Mxr = new CW(Wr), this._heartbeatsCachePromise = this.Mxr.read().then((rr => (this._heartbeatsCache = rr, rr)))
-       }
-       async triggerHeartbeat() {
-         const rr = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           Wr = aW();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== Wr && !this._heartbeatsCache.heartbeats.some((rr => rr.date === Wr))) return this._heartbeatsCache.heartbeats.push({
-           date: Wr,
- ... (29 more removed lines; see GitHub link above)
+       _renderWithFrameGraphAfterBeforeRender(xx) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const Ex = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Kx.e.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let xx = 0; xx < this._renderTargets.length; xx++) {
+             const Hx = this._renderTargets.data[xx],
+               Kx = Hx.activeCamera || Ex;
+             this._renderRenderTarget(Hx, Kx, !0, this.dumpNextRenderTargets)
+           }
+           Kx.e.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Hx = 0, Kx = this._beforeClearStage; Hx < Kx.length; Hx++) {
+           Kx[Hx].action()
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L860` → after: `L29913-L29915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29913-L29915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29913-L29915) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L860)

```diff
-               mr = mr.slice(1)
+             if (this.particlesEnabled) {
+               const xx = this._activeParticleSystems.length;
+               for (let Ex = 0; Ex < xx; Ex++) this._activeParticleSystems.data[Ex].animate()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L862-L864` → after: `L29917-L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29917-L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29917-L29921) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: or,
-               unsentEntries: mr
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let Kx = 0; Kx < Hx; Kx++) {
+               const Hx = Ex.data[Kx];
+               Hx._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Hx.isBlocked || (this._totalVertices.addCount(Hx.getTotalVertices(), !1), Hx.isReady() && Hx.isEnabled() && !Hx.mp.hasAZeroComponent && (Hx.computeWorldMatrix(xx), Hx.actionManager && Hx.actionManager.hasSpe … [truncated]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L866-L897` → after: `L29923-L29928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29923-L29928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29923-L29928) · [Before (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L866-L897)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           mr = (0, Vr.p)(JSON.stringify({
-             version: 2,
-             heartbeats: Wr
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = rr, or.length > 0 ? (this._heartbeatsCache.heartbeats = or, await this.Mxr.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Mxr.overwrite(this._heartbeatsCache)), mr
-       }
-     }
- 
-     function aW() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class CW {
-       constructor(rr) {
-         this.app = rr, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
- ... (16 more removed lines; see GitHub link above)
+             if (this.particlesEnabled)
+               for (let xx = 0; xx < this.mD.length; xx++) {
+                 const Ex = this.mD[xx];
+                 if (!Ex.isStarted() || !Ex.emitter) continue;
+                 const Hx = Ex.emitter;
+                 Hx.position && !Hx.isEnabled() || (this._activeParticleSystems.push(Ex), Ex.animate())
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L904-L905` → after: `L29932-L29939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29932-L29939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29932-L29939) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L904-L905)

```diff
-         return {
-           heartbeats: []
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, xx._shouldRender()) {
+           if (this._renderId++, this.activeCamera = Ex, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), xx.render(Hx, Kx)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L908-L915` → after: `L29943-L29951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29943-L29951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29943-L29951) · [Before (L908-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L908-L915)

```diff
-       async overwrite(rr) {
-         var Wr;
-         if (await this._canUseIndexedDBPromise) {
-           const or = await this.read();
-           return lW(this.app, {
-             lastSentHeartbeatDate: null !== (Wr = rr.lastSentHeartbeatDate) && void 0 !== Wr ? Wr : or.lastSentHeartbeatDate,
-             heartbeats: rr.heartbeats
-           })
+       render() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.JC) return;
+         const Hx = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(xx, Ex)
+         } finally {
+           this._renderingMeshEvaluationDepth = Hx
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L918-L925` → after: `L29954-L29995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR29954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L29954-L29995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L29954-L29995) · [Before (L918-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L918-L925)

```diff
-       async add(rr) {
-         var Wr;
-         if (await this._canUseIndexedDBPromise) {
-           const or = await this.read();
-           return lW(this.app, {
-             lastSentHeartbeatDate: null !== (Wr = rr.lastSentHeartbeatDate) && void 0 !== Wr ? Wr : or.lastSentHeartbeatDate,
-             heartbeats: [...or.heartbeats, ...rr.heartbeats]
-           })
+       _renderFrame(xx, Ex) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Yx.c.r_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const Hx of this.activeCameras) this._checkCameraRenderTarget(Hx);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let Hx = 0, Kx = this._beforeCameraUpdateStage; Hx < Kx.length; Hx++) {
+           Kx[Hx].action()
+         }
+         if (xx)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let Hx = 0; Hx < this.activeCameras.length; Hx++) {
+               const xx = this.activeCameras[Hx];
+               if (xx.update(), 0 !== xx.cameraRigMode)
+                 for (let Ex = 0; Ex < xx._rigCameras.length; Ex++) xx._rigCameras[Ex].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let Hx = 0; Hx < this.activeCamera._rigCameras.length; Hx++) this.activeCamera._rigCameras[Hx].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(xx, Ex);
+ ... (26 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L928-L947` → after: `L30010-L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30010-L30011) · [Before (L928-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L928-L947)

```diff
-     }
- 
-     function AW(rr) {
-       return (0, Vr.p)(JSON.stringify({
-         version: 2,
-         heartbeats: rr
-       })).length
-     }
-     var fW;
-     fW = "", xW(new mr.f("platform-logger", (rr => new lr(rr)), "PRIVATE")), xW(new mr.f("heartbeat", (rr => new FW(rr)), "PRIVATE")), UW(Qr, Fr, fW), UW(Qr, Fr, "esm2017"), UW("fire-js", "")
-   },
-   41884: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => dr,
-       f: () => xr
-     });
- ... (4 more removed lines; see GitHub link above)
+       freezeMaterials() {
+         for (let xx = 0; xx < this.materials.length; xx++) this.materials[xx].freeze()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L949-L950` → after: `L30013-L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30013-L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30013-L30014) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L949-L950)

```diff
-       setInstantiationMode(rr) {
-         return this.instantiationMode = rr, this
+       unfreezeMaterials() {
+         for (let xx = 0; xx < this.materials.length; xx++) this.materials[xx].unfreeze()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L952-L953` → after: `L30016-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30016-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30016-L30051) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L952-L953)

```diff
-       setMultipleInstances(rr) {
-         return this.multipleInstances = rr, this
+       dispose() {
+         if (this.JC) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const xx of this._activeAnimatables) xx.onAnimationEndObservable.clear(), xx.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const xx = this._activeRequests.slice();
+         for (const vx of xx) vx.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.h_.notifyObservers(this)
+         } catch (rx) {
+           xH.d.Error("An error occurred while calling onDisposeObservable!", rx)
+         }
+         this.detachControl();
+ ... (20 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L955-L956` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30053-L30057) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L955-L956)

```diff
-       setServiceProps(rr) {
-         return this.serviceProps = rr, this
+       _disposeList(xx, Ex) {
+         const Hx = xx.slice(0);
+         Ex = Ex ?? (xx => xx.dispose());
+         for (const Kx of Hx) Ex(Kx);
+         xx.length = 0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L958-L959` → after: `L30059-L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30059-L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30059-L30060) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L958-L959)

```diff
-       setInstanceCreatedCallback(rr) {
-         return this.onInstanceCreated = rr, this
+       get JC() {
+         return this._isDisposed
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L961-L965` → after: `L30062-L30066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30062-L30066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30062-L30066) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L961-L965)

```diff
-     }
-     const Vr = "[DEFAULT]";
-     class Zr {
-       constructor(rr, Wr) {
-         this.name = rr, this.container = Wr, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       clearCachedVertexData() {
+         for (let xx = 0; xx < this.meshes.length; xx++) {
+           const Ex = this.meshes[xx].geometry;
+           Ex && Ex.clearCachedData()
+         }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L967-L976` → after: `L30068-L30070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30068-L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30068-L30070) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L967-L976)

```diff
-       get(rr) {
-         const Wr = this.normalizeInstanceIdentifier(rr);
-         if (!this.instancesDeferred.has(Wr)) {
-           const rr = new mr.d;
-           if (this.instancesDeferred.set(Wr, rr), this.isInitialized(Wr) || this.shouldAutoInitialize()) try {
-             const or = this.getOrInitializeService({
-               instanceIdentifier: Wr
-             });
-             or && rr.resolve(or)
-           } catch (or) {}
+       cleanCachedTextureBuffer() {
+         for (const xx of this.textures) {
+           xx._buffer && (xx._buffer = null)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L980-L986` → after: `L30073-L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30073-L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30073-L30083) · [Before (L980-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L980-L986)

```diff
-       getImmediate(rr) {
-         var Wr;
-         const or = this.normalizeInstanceIdentifier(null === rr || void 0 === rr ? void 0 : rr.identifier),
-           mr = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.optional) && void 0 !== Wr && Wr;
-         if (!this.isInitialized(or) && !this.shouldAutoInitialize()) {
-           if (mr) return null;
-           throw Error(`Service ${this.name} is not available`)
+       getWorldExtends(xx) {
+         const Ex = new Tx.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Hx = new Tx.m(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         xx = xx || (() => !0);
+         const Kx = this.meshes.filter(xx);
+         for (const rx of Kx) {
+           if (rx.computeWorldMatrix(!0), !rx.lD || 0 === rx.lD.length || rx.infiniteDistance) continue;
+           const xx = rx.v_(),
+             Kx = xx.boundingBox.minimumWorld,
+             vx = xx.boundingBox.maximumWorld;
+           Tx.m.CheckExtends(Kx, Ex, Hx), Tx.m.CheckExtends(vx, Ex, Hx)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L988-L1019` → after: `L30085-L30090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30085-L30090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30085-L30090) · [Before (L988-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L988-L1019)

```diff
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: or
-           })
-         } catch (xr) {
-           if (mr) return null;
-           throw xr
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(rr) {
-         if (rr.name !== this.name) throw Error(`Mismatching Component ${rr.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = rr, this.shouldAutoInitialize()) {
- ... (16 more removed lines; see GitHub link above)
+         return Ex.x === Number.MAX_VALUE ? {
+           min: Tx.m.Zero(),
+           max: Tx.m.Zero()
+         } : {
+           min: Ex,
+           max: Hx
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1022-L1024` → after: `L30093-L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30093-L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30093-L30094) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1022-L1024)

```diff
-       clearInstance() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
-         this.instancesDeferred.delete(rr), this.instancesOptions.delete(rr), this.instances.delete(rr)
+       createPickingRay(xx, Ex, Hx, Kx) {
+         throw (0, ax.j)("Ray")
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1026-L1028` → after: `L30096-L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30096-L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30096-L30097) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1026-L1028)

```diff
-       async delete() {
-         const rr = Array.from(this.instances.values());
-         await Promise.all([...rr.filter((rr => "INTERNAL" in rr)).map((rr => rr.INTERNAL.delete())), ...rr.filter((rr => "_delete" in rr)).map((rr => rr._delete()))])
+       createPickingRayToRef(xx, Ex, Hx, Kx, rx) {
+         throw (0, ax.j)("Ray")
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1030-L1031` → after: `L30099-L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30099-L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30099-L30100) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       createPickingRayInCameraSpace(xx, Ex, Hx) {
+         throw (0, ax.j)("Ray")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1033-L1035` → after: `L30102-L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30102-L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30102-L30103) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1033-L1035)

```diff
-       isInitialized() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
-         return this.instances.has(rr)
+       createPickingRayInCameraSpaceToRef(xx, Ex, Hx, Kx) {
+         throw (0, ax.j)("Ray")
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1037-L1039` → after: `L30105-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30105-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30105-L30107) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1037-L1039)

```diff
-       getOptions() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
-         return this.instancesOptions.get(rr) || {}
+       PP(xx, Ex, Hx, Kx, rx, vx) {
+         const Bx = (0, ax.j)("Ray", !0);
+         return Bx && xH.d.Warn(Bx), new Px.b
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1041-L1053` → after: `L30109-L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30109-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30109-L30146) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1041-L1053)

```diff
-       initialize() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: Wr = {}
-         } = rr, or = this.normalizeInstanceIdentifier(rr.instanceIdentifier);
-         if (this.isInitialized(or)) throw Error(`${this.name}(${or}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const mr = this.getOrInitializeService({
-           instanceIdentifier: or,
-           options: Wr
-         });
-         for (const [xr, Vr] of this.instancesDeferred.entries()) {
-           or === this.normalizeInstanceIdentifier(xr) && Vr.resolve(mr)
+       pickWithBoundingInfo(xx, Ex, Hx, Kx, rx) {
+         const vx = (0, ax.j)("Ray", !0);
+         return vx && xH.d.Warn(vx), new Px.b
+       }
+       pickWithRay(xx, Ex, Hx, Kx) {
+         throw (0, ax.j)("Ray")
+       }
+       multiPick(xx, Ex, Hx, Kx, rx) {
+         throw (0, ax.j)("Ray")
+       }
+       multiPickWithRay(xx, Ex, Hx) {
+         throw (0, ax.j)("Ray")
+       }
+       setPointerOverMesh(xx, Ex, Hx) {
+         this._inputManager.setPointerOverMesh(xx, Ex, Hx)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1057-L1064` → after: `L30150-L30219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30150-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30150-L30219) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1057-L1064)

```diff
-       rS(rr, Wr) {
-         var or;
-         const mr = this.normalizeInstanceIdentifier(Wr),
-           xr = null !== (or = this.onInitCallbacks.get(mr)) && void 0 !== or ? or : new Set;
-         xr.add(rr), this.onInitCallbacks.set(mr, xr);
-         const Vr = this.instances.get(mr);
-         return Vr && rr(Vr, mr), () => {
-           xr.delete(rr)
+       getMeshesByTags(xx, Ex) {
+         return this._getByTags(this.meshes, xx, Ex)
+       }
+       getCamerasByTags(xx, Ex) {
+         return this._getByTags(this.cameras, xx, Ex)
+       }
+       getLightsByTags(xx, Ex) {
+         return this._getByTags(this.lights, xx, Ex)
+       }
+       getMaterialByTags(xx, Ex) {
+         return this._getByTags(this.materials, xx, Ex).concat(this._getByTags(this.multiMaterials, xx, Ex))
+       }
+       getTransformNodesByTags(xx, Ex) {
+         return this._getByTags(this.transformNodes, xx, Ex)
+       }
+       setRenderingOrder(xx) {
+ ... (54 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1067-L1072` → after: `L30223-L30227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30223-L30227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30223-L30227) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(rr, Wr) {
-         const or = this.onInitCallbacks.get(Wr);
-         if (or)
-           for (const xr of or) try {
-             xr(rr, Wr)
-           } catch (mr) {}
+       _requestFile(xx, Ex, Hx, Kx, rx, vx, Bx) {
+         const ox = (0, ix.t)(xx, Ex, Hx, Kx ? this.offlineProvider : void 0, rx, vx, Bx);
+         return this._activeRequests.push(ox), ox.onCompleteObservable.add((xx => {
+           this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
+         })), ox
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1074-L1086` → after: `L30229-L30236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30229-L30236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30229-L30236) · [Before (L1074-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1074-L1086)

```diff
-       getOrInitializeService(rr) {
-         let {
-           instanceIdentifier: Wr,
-           options: or = {}
-         } = rr, mr = this.instances.get(Wr);
-         if (!mr && this.component && (mr = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (xr = Wr, xr === Vr ? void 0 : xr),
-             options: or
-           }), this.instances.set(Wr, mr), this.instancesOptions.set(Wr, or), this.invokeOnInitCallbacks(mr, Wr), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, Wr, mr)
-         } catch (Zr) {}
-         var xr;
-         return mr || null
+       async _requestFileAsync(xx, Ex, Hx, Kx, rx) {
+         return await new Promise(((vx, Bx) => {
+           this._requestFile(xx, (xx => {
+             vx(xx)
+           }), Ex, Hx, Kx, (xx => {
+             Bx(xx)
+           }), rx)
+         }))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1088-L1090` → after: `L30238-L30242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30238-L30242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30238-L30242) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
-         return this.component ? this.component.multipleInstances ? rr : Vr : rr
+       _readFile(xx, Ex, Hx, Kx, rx) {
+         const vx = (0, ix.o)(xx, Ex, Hx, Kx, rx);
+         return this._activeRequests.push(vx), vx.onCompleteObservable.add((xx => {
+           this._activeRequests.splice(this._activeRequests.indexOf(xx), 1)
+         })), vx
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1092-L1093` → after: `L30244-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30244-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30244-L30251) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       async _readFileAsync(xx, Ex, Hx) {
+         return await new Promise(((Kx, rx) => {
+           this._readFile(xx, (xx => {
+             Kx(xx)
+           }), Ex, Hx, (xx => {
+             rx(xx)
+           }))
+         }))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1095-L1098` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30253-L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30253-L30254) · [Before (L1095-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1095-L1098)

```diff
-     }
-     class dr {
-       constructor(rr) {
-         this.name = rr, this.providers = new Map
+       getPerfCollector() {
+         throw (0, ax.j)("performanceViewerSceneExtension")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1100-L1103` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30256-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30256-L30257) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1100-L1103)

```diff
-       A_(rr) {
-         const Wr = this.getProvider(rr.name);
-         if (Wr.isComponentSet()) throw new Error(`Component ${rr.name} has already been registered with ${this.name}`);
-         Wr.setComponent(rr)
+       setActiveCameraByID(xx) {
+         return this.setActiveCameraById(xx)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1105-L1106` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30259-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30259-L30260) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(rr) {
-         this.getProvider(rr.name).isComponentSet() && this.providers.delete(rr.name), this.A_(rr)
+       getMaterialByID(xx) {
+         return this.getMaterialById(xx)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1108-L1111` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30262-L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30262-L30263) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1108-L1111)

```diff
-       getProvider(rr) {
-         if (this.providers.has(rr)) return this.providers.get(rr);
-         const Wr = new Zr(rr, this);
-         return this.providers.set(rr, Wr), Wr
+       getLastMaterialByID(xx) {
+         return this.getLastMaterialById(xx)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1113-L1114` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30265-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30265-L30266) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       getTextureByUniqueID(xx) {
+         return this.getTextureByUniqueId(xx)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1116-L1156` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30268-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30268-L30269) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1116-L1156)

```diff
-     }
-   },
-   41894: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => xr,
-       h: () => gr,
-       i: () => Xr,
-       l: () => nr
-     });
-     const mr = [];
-     var xr;
-     ! function(rr) {
-       rr[rr.DEBUG = 0] = "DEBUG", rr[rr.VERBOSE = 1] = "VERBOSE", rr[rr.INFO = 2] = "INFO", rr[rr.WARN = 3] = "WARN", rr[rr.ERROR = 4] = "ERROR", rr[rr.SILENT = 5] = "SILENT"
-     }(xr || (xr = {}));
-     const Vr = {
-         debug: xr.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       getCameraByID(xx) {
+         return this.getCameraById(xx)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1158-L1159` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30271-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30271-L30272) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       getCameraByUniqueID(xx) {
+         return this.getCameraByUniqueId(xx)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1161-L1163` → after: `L30274-L30275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30274-L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30274-L30275) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1161-L1163)

```diff
-       set logLevel(rr) {
-         if (!(rr in xr)) throw new TypeError(`Invalid value "${rr}" assigned to \`logLevel\``);
-         this._logLevel = rr
+       getBoneByID(xx) {
+         return this.getBoneById(xx)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1165-L1166` → after: `L30277-L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30277-L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30277-L30278) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1165-L1166)

```diff
-       setLogLevel(rr) {
-         this._logLevel = "string" === typeof rr ? Vr[rr] : rr
+       getLightByID(xx) {
+         return this.getLightById(xx)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1168-L1169` → after: `L30280-L30281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30280-L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30280-L30281) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       getLightByUniqueID(xx) {
+         return this.getLightByUniqueId(xx)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1171-L1173` → after: `L30283-L30284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30283-L30284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30283-L30284) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1171-L1173)

```diff
-       set logHandler(rr) {
-         if ("function" !== typeof rr) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = rr
+       getParticleSystemByID(xx) {
+         return this.getParticleSystemById(xx)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1175-L1176` → after: `L30286-L30287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30286-L30287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30286-L30287) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       getGeometryByID(xx) {
+         return this.getGeometryById(xx)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1178-L1179` → after: `L30289-L30290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30289-L30290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30289-L30290) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1178-L1179)

```diff
-       set userLogHandler(rr) {
-         this._userLogHandler = rr
+       getMeshByID(xx) {
+         return this.getMeshById(xx)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1181-L1183` → after: `L30292-L30293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30292-L30293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30292-L30293) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1181-L1183)

```diff
-       debug() {
-         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
-         this._userLogHandler && this._userLogHandler(this, xr.DEBUG, ...Wr), this._logHandler(this, xr.DEBUG, ...Wr)
+       getMeshByUniqueID(xx) {
+         return this.getMeshByUniqueId(xx)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1185-L1187` → after: `L30295-L30296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30295-L30296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30295-L30296) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1185-L1187)

```diff
-       log() {
-         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
-         this._userLogHandler && this._userLogHandler(this, xr.VERBOSE, ...Wr), this._logHandler(this, xr.VERBOSE, ...Wr)
+       getLastMeshByID(xx) {
+         return this.getLastMeshById(xx)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1189-L1191` → after: `L30298-L30299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30298-L30299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30298-L30299) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1189-L1191)

```diff
-       info() {
-         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
-         this._userLogHandler && this._userLogHandler(this, xr.INFO, ...Wr), this._logHandler(this, xr.INFO, ...Wr)
+       getMeshesByID(xx) {
+         return this.getMeshesById(xx)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1193-L1195` → after: `L30301-L30302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30301-L30302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30301-L30302) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1193-L1195)

```diff
-       warn() {
-         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
-         this._userLogHandler && this._userLogHandler(this, xr.WARN, ...Wr), this._logHandler(this, xr.WARN, ...Wr)
+       getTransformNodeByID(xx) {
+         return this.getTransformNodeById(xx)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1197-L1199` → after: `L30304-L30317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30304-L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30304-L30317) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1197-L1199)

```diff
-       error() {
-         for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
-         this._userLogHandler && this._userLogHandler(this, xr.ERROR, ...Wr), this._logHandler(this, xr.ERROR, ...Wr)
+       getTransformNodeByUniqueID(xx) {
+         return this.getTransformNodeByUniqueId(xx)
+       }
+       getTransformNodesByID(xx) {
+         return this.getTransformNodesById(xx)
+       }
+       getNodeByID(xx) {
+         return this.getNodeById(xx)
+       }
+       getLastEntryByID(xx) {
+         return this.getLastEntryById(xx)
+       }
+       getLastSkeletonByID(xx) {
+         return this.getLastSkeletonById(xx)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1203-L1206` → after: `L30323-L30354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30323-L30354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30323-L30354) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1203-L1206)

```diff
-     function Xr(rr) {
-       mr.forEach((Wr => {
-         Wr.setLogLevel(rr)
-       }))
+     function oH() {
+       BH || (BH = !0, (0, EH.f)("BABYLON.Scene", vH))
+     }(sx = vH.prototype).sortActiveAnimatables ?? (sx.sortActiveAnimatables = (0, ax.h)("Scene", "sortActiveAnimatables")), (xE = vH.prototype).beginWeightedAnimation ?? (xE.beginWeightedAnimation = (0, ax.h)("Scene", "beginWeightedAnimation")), (EE = vH.prototype).beginAnimation … [truncated]
+   },
+   41719: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       g: () => rx
+     });
+     class Kx {}
+     Kx.NAME_EFFECTLAYER = "EffectLayer", Kx.NAME_LAYER = "Layer", Kx.NAME_LENSFLARESYSTEM = "LensFlareSystem", Kx.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", Kx.NAME_PARTICLESYSTEM = "ParticleSystem", Kx.NAME_GAMEPAD = "Gamepad", Kx.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class rx extends Array {
+       constructor(xx) {
+         super(...xx)
+       }
+       static Create() {
+ ... (16 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1209-L1231` → after: `L30365-L30368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L30365-L30368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/305.js#L30365-L30368) · [Before (L1209-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/305.js#L1209-L1231)

```diff
-     function nr(rr, Wr) {
-       for (const or of mr) {
-         let mr = null;
-         Wr && Wr.level && (mr = Vr[Wr.level]), or.userLogHandler = null === rr ? null : function(Wr, or) {
-           for (var Vr = arguments.length, Zr = new Array(Vr > 2 ? Vr - 2 : 0), dr = 2; dr < Vr; dr++) Zr[dr - 2] = arguments[dr];
-           const Rr = Zr.map((rr => {
-             if (null == rr) return null;
-             if ("string" === typeof rr) return rr;
-             if ("number" === typeof rr || "boolean" === typeof rr) return rr.toString();
-             if (rr instanceof Error) return rr.message;
-             try {
-               return JSON.stringify(rr)
-             } catch (Wr) {
-               return null
-             }
-           })).filter((rr => rr)).join(" ");
- ... (7 more removed lines; see GitHub link above)
+     function Kx(xx, Ex, Hx, Kx, rx, vx) {
+       function Bx(xx) {
+         if (void 0 !== xx && "function" !== typeof xx) throw new TypeError("Function expected");
+         return xx
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L5-L18)

```diff
-   41896: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       getAnalytics: () => TW,
-       getGoogleAnalyticsClientId: () => iW,
-       initializeAnalytics: () => YW,
-       isSupported: () => sW,
-       logEvent: () => oo,
-       setAnalyticsCollectionEnabled: () => ro,
-       setConsent: () => mo,
-       setCurrentScreen: () => yW,
-       setDefaultEventParameters: () => Wo,
-       setUserId: () => PW,
-       setUserProperties: () => jW,
-       settings: () => HW
+   41770: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Qx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L20-L310` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L51) · [Before (L20-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L20-L310)

```diff
-     var mr = or(41880),
-       xr = or(41894),
-       Vr = or(41886),
-       Zr = or(41884);
-     let dr, Rr;
-     const gr = new WeakMap,
-       Xr = new WeakMap,
-       nr = new WeakMap,
-       Sr = new WeakMap,
-       Er = new WeakMap;
-     let Br = {
-       get(rr, Wr, or) {
-         if (rr instanceof IDBTransaction) {
-           if ("done" === Wr) return Xr.get(rr);
-           if ("objectStoreNames" === Wr) return rr.objectStoreNames || nr.get(rr);
-           if ("store" === Wr) return or.objectStoreNames[1] ? void 0 : or.objectStore(or.objectStoreNames[0])
- ... (275 more removed lines; see GitHub link above)
+     var Kx = Hx(41556),
+       rx = Hx(41563),
+       vx = Hx(41527),
+       Bx = Hx(41774),
+       ox = Hx(41814),
+       fx = Hx(41736),
+       cx = Hx(41636);
+     let Tx = (() => {
+       var xx;
+       let Ex, Hx, Bx, ox, Tx, px, hx, Px, Zx, jx, Yx, Sx = [],
+         dx = [],
+         Gx = [],
+         ux = [],
+         ax = [],
+         Rx = [],
+         tx = [],
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L312-L370` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L53-L55) · [Before (L312-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L312-L370)

```diff
-               }
-               const or = {
-                   fid: Wr.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 mr = async function(rr, Wr) {
-                   try {
-                     const or = await async function(rr, Wr) {
-                       let {
-                         appConfig: or,
-                         heartbeatServiceProvider: mr
-                       } = rr, {
-                         fid: xr
-                       } = Wr;
-                       const Vr = hr(or),
- ... (43 more removed lines; see GitHub link above)
+               } else if (-1 !== this.keysUp.indexOf(Hx.keyCode) || -1 !== this.keysDown.indexOf(Hx.keyCode) || -1 !== this.keysLeft.indexOf(Hx.keyCode) || -1 !== this.keysRight.indexOf(Hx.keyCode) || -1 !== this.keysUpward.indexOf(Hx.keyCode) || -1 !== this.keysDownward.indexOf(H … [truncated]
+               const Ex = this._keys.indexOf(Hx.keyCode);
+               Ex >= 0 && this._keys.splice(Ex, 1), xx || Hx.preventDefault()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L372-L376` → after: `L57-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L57-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L57-L75) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L372-L376)

```diff
-             return 1 === Wr.registrationStatus ? {
-               installationEntry: Wr,
-               registrationPromise: mW(rr)
-             } : {
-               installationEntry: Wr
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const xx = this.camera,
+               Ex = xx.movement.input,
+               Hx = Ex.getEntry("keyboard", "translate"),
+               Kx = Ex.getEntry("keyboard", "rotate"),
+               rx = Kx?.sensitivity ?? 1,
+               Bx = xx._localDirection.jHx(0, 0, 0);
+             for (let vx = 0; vx < this._keys.length; vx++) {
+               const Ex = this._keys[vx]; - 1 !== this.keysLeft.indexOf(Ex) ? Bx.x -= 1 : -1 !== this.keysUp.indexOf(Ex) ? Bx.z += 1 : -1 !== this.keysRight.indexOf(Ex) ? Bx.x += 1 : -1 !== this.keysDown.indexOf(Ex) ? Bx.z -= 1 : -1 !== this.keysUpward.indexOf(Ex) ? Bx.y += 1 : -1 … [truncated]
+             }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L439-L495` → after: `L78-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L78-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L78-L220) · [Before (L439-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L439-L495)

```diff
-         },
-         Rr = {
-           method: "POST",
-           headers: Vr,
-           body: JSON.stringify(dr)
-         },
-         gr = await er((() => fetch(xr, Rr)));
-       if (gr.ok) {
-         return cr(await gr.json())
-       }
-       throw await br("Generate Auth Token", gr)
-     }
-     async function dW(rr) {
-       let Wr, or = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const mr = await WW(rr.appConfig, (mr => {
-         if (!gW(mr)) throw Or.create("not-registered");
- ... (41 more removed lines; see GitHub link above)
+         }
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const xx = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * xx
+         }
+       }, (() => {
+         const vx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (127 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L497` → after: `L222-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L222-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L222-L261) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L497)

```diff
-           }(rr, or), or
+           },
+           metadata: vx
+         }, Ix, lx), (0, Kx.g)(null, null, Yx, {
+           kind: "field",
+           name: "keysRotateDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: xx => "keysRotateDown" in xx,
+             get: xx => xx.keysRotateDown,
+             set: (xx, Ex) => {
+               xx.keysRotateDown = Ex
+             }
+           },
+           metadata: vx
+         }, yx, Ux), vx && Object.defineProperty(xx, Symbol.metadata, {
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L499-L509` → after: `L263-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L263-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L263-L321) · [Before (L499-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L499-L509)

```diff
-       }));
-       return Wr ? await Wr : mr.authToken
-     }
- 
-     function RW(rr) {
-       return WW(rr, (rr => {
-         if (!gW(rr)) throw Or.create("not-registered");
-         const Wr = rr.authToken;
-         return 1 === (or = Wr).requestStatus && or.requestTime + ar < Date.now() ? Object.assign(Object.assign({}, rr), {
-           authToken: {
-             requestStatus: 0
+         constructor() {
+           let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = xx, this.buttons = (0, Kx.j)(this, vx, [0, 1, 2]), this.angularSensibility = ((0, Kx.j)(this, Bx), (0, Kx.j)(this, ox, 2e3)), this._pointerInput = (0, Kx.j)(this, fx), this._previousPosition = null, this.onPointerMovedObservable = new px.b, this._all … [truncated]
+         }
+         attachControl(xx) {
+           xx = cx.e.BackCompatCameraNoPreventDefault(arguments);
+           const Ex = this.camera.bS(),
+             Hx = Ex.getInputElement();
+           this._pointerInput || (this._pointerInput = Kx => {
+             const rx = Kx.event,
+               vx = "touch" === rx.pointerType;
+             if (!this.touchEnabled && vx) return;
+             if (Kx.type !== hx.c.POINTERMOVE && -1 === this.buttons.indexOf(rx.button)) return;
+             const Bx = rx.target;
+             if (Kx.type === hx.c.POINTERDOWN) {
+               if (vx && -1 !== this._activePointerId || !vx && -1 !== this._currentActiveButton) return;
+ ... (43 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L511-L549` → after: `L323-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L323-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L323-L342) · [Before (L511-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L511-L549)

```diff
-         }) : rr;
-         var or
-       }))
-     }
- 
-     function gW(rr) {
-       return void 0 !== rr && 2 === rr.registrationStatus
-     }
-     async function XW(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const or = rr;
-       await async function(rr) {
-         const {
-           registrationPromise: Wr
-         } = await oW(rr);
-         Wr && await Wr
- ... (23 more removed lines; see GitHub link above)
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const cx = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Ex = [(0, rx.H)()], Hx = [(0, rx.H)()], (0, Kx.g)(null, null, Ex, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L551-L640` → after: `L344-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L344-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L344-L702) · [Before (L551-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L551-L640)

```diff
-           }(Wr);
-         return {
-           app: Wr,
-           appConfig: or,
-           heartbeatServiceProvider: (0, mr.y)(Wr, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       BW = rr => {
-         const Wr = rr.getProvider("app").getImmediate(),
-           or = (0, mr.y)(Wr, SW).getImmediate();
-         return {
-           getId: () => async function(rr) {
-             const Wr = rr,
-               {
-                 installationEntry: or,
- ... (74 more removed lines; see GitHub link above)
+           },
+           metadata: cx
+         }, vx, Bx), (0, Kx.g)(null, null, Hx, {
+           kind: "field",
+           name: "angularSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: xx => "angularSensibility" in xx,
+             get: xx => xx.angularSensibility,
+             set: (xx, Ex) => {
+               xx.angularSensibility = Ex
+             }
+           },
+           metadata: cx
+         }, ox, fx), cx && Object.defineProperty(xx, Symbol.metadata, {
+ ... (343 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L642-L659` → after: `L704-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L704-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L704-L713) · [Before (L642-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L642-L659)

```diff
-                 }
-                 0 === Vr.length && (Vr = Object.values(Wr)), await Promise.all(Vr), rr("event", mr, xr || {})
-               } catch (Vr) {
-                 zW.error(Vr)
-               }
-             }(rr, Wr, or, mr, xr)
-           } else if ("config" === xr) {
-             const [xr, Vr] = Zr;
-             await async function(rr, Wr, or, mr, xr, Vr) {
-               const Zr = mr[xr];
-               try {
-                 if (Zr) await Wr[Zr];
-                 else {
-                   const rr = (await LW(or)).find((rr => rr.measurementId === xr));
-                   rr && await Wr[rr.appId]
-                 }
- ... (2 more removed lines; see GitHub link above)
+                 } else if (Hx.type === hx.c.POINTERUP) {
+                 xx || Kx.preventDefault();
+                 const Hx = this._pointerPressed.indexOf(Kx.pointerId);
+                 if (-1 === Hx) return;
+                 if (this._pointerPressed.splice(Hx, 1), 0 != Hx) return;
+                 Ex = null, this._offsetX = null, this._offsetY = null
+               } else if (Hx.type === hx.c.POINTERMOVE) {
+                 if (xx || Kx.preventDefault(), !Ex) return;
+                 if (0 != this._pointerPressed.indexOf(Kx.pointerId)) return;
+                 this._offsetX = Kx.clientX - Ex.x, this._offsetY = -(Kx.clientY - Ex.y)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L661-L674` → after: `L715-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L715-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L715-L747) · [Before (L661-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L661-L674)

```diff
-               rr("config", xr, Vr)
-             }(rr, Wr, or, mr, xr, Vr)
-           } else if ("consent" === xr) {
-             const [Wr] = Zr;
-             rr("consent", "update", Wr)
-           } else if ("get" === xr) {
-             const [Wr, or, mr] = Zr;
-             rr("get", Wr, or, mr)
-           } else if ("set" === xr) {
-             const [Wr] = Zr;
-             rr("set", Wr)
-           } else rr(xr, ...Zr)
-         } catch (Rr) {
-           zW.error(Rr)
+             }), this._observer = this.camera.r_()._inputManager._addCameraPointerObserver(this._pointerInput, hx.c.POINTERDOWN | hx.c.POINTERUP | hx.c.POINTERMOVE), this._onLostFocus) {
+             const xx = this.camera.bS().getInputElement();
+             xx && xx.addEventListener("blur", this._onLostFocus)
+           }
+         }
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.r_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const xx = this.camera.bS().getInputElement();
+               xx && xx.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L677-L682` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L797-L798) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L677-L682)

```diff
-     }
-     const FW = new class {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = rr, this.intervalMillis = Wr
+       addKeyboard() {
+         return this.add(new Tx), this
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L684-L685` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L800-L802) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L684-L685)

```diff
-       getThrottleMetadata(rr) {
-         return this.throttleMetadata[rr]
+       addMouse() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new Px(xx), this.add(this._mouseInput)), this
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L687-L688` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L804-L805) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L687-L688)

```diff
-       setThrottleMetadata(rr, Wr) {
-         this.throttleMetadata[rr] = Wr
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L690-L691` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L807-L808) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L690-L691)

```diff
-       deleteThrottleMetadata(rr) {
-         delete this.throttleMetadata[rr]
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new Sx, this.add(this._mouseWheelInput)), this
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L693-L758` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L810-L811) · [Before (L693-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L693-L758)

```diff
-     };
- 
-     function aW(rr) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": rr
-       })
-     }
-     async function CW(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FW,
-         or = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: mr,
-         apiKey: xr,
-         measurementId: Vr
-       } = rr.options;
- ... (50 more removed lines; see GitHub link above)
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L760-L779` → after: `L813-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L813-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L813-L836) · [Before (L760-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L760-L779)

```diff
-       try {
-         const Wr = await async function(rr) {
-           var Wr;
-           const {
-             appId: or,
-             apiKey: mr
-           } = rr, xr = {
-             method: "GET",
-             headers: aW(mr)
-           }, Vr = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", or), Zr = await fetch(Vr, xr);
-           if (200 !== Zr.status && 304 !== Zr.status) {
-             let rr = "";
-             try {
-               const or = await Zr.json();
-               (null === (Wr = or.error) || void 0 === Wr ? void 0 : Wr.message) && (rr = or.error.message)
-             } catch (dr) {}
- ... (4 more removed lines; see GitHub link above)
+       addTouch() {
+         return this.add(new dx), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(Gx = tx.prototype).addDeviceOrientation ?? (Gx.addDeviceOrientation = (0, Rx.h)("FreeCameraInputsManager", "addDeviceOrientation")), (ux = tx.prototype).addVirtualJoystick ?? (ux.addVirtualJoystick = (0, Rx.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ax = tx.prot … [truncated]
+     var Ax = Hx(41448),
+       bx = Hx(41552);
+     let Qx = (() => {
+         var xx;
+         let Ex, Hx, ox, fx, Tx = Bx.c,
+           px = [],
+           hx = [],
+           Px = [],
+           Zx = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L781-L795` → after: `L838-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L838-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L838-L1072) · [Before (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L781-L795)

```diff
-           return Zr.json()
-         }(rr);
-         return Zr.deleteThrottleMetadata(Rr), Wr
-       } catch (Xr) {
-         const Wr = Xr;
-         if (! function(rr) {
-             if (!(rr instanceof Vr.j) || !rr.customData) return !1;
-             const Wr = Number(rr.customData.httpStatus);
-             return 429 === Wr || 500 === Wr || 503 === Wr || 504 === Wr
-           }(Wr)) {
-           if (Zr.deleteThrottleMetadata(Rr), gr) return zW.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${gr} provided in the "measurementId" field in the local Firebase config. [${null===Wr||void 0===Wr?void 0:Wr.me … [truncated]
-             appId: Rr,
-             measurementId: gr
-           };
-           throw Xr
+           set angularSensibility(xx) {
+             const Ex = this.inputs.attached.mouse;
+             Ex && (Ex.angularSensibility = xx)
+           }
+           get keysUp() {
+             const xx = this.inputs.attached.keyboard;
+             return xx ? xx.keysUp : []
+           }
+           set keysUp(xx) {
+             const Ex = this.inputs.attached.keyboard;
+             Ex && (Ex.keysUp = xx)
+           }
+           get keysUpward() {
+             const xx = this.inputs.attached.keyboard;
+             return xx ? xx.keysUpward : []
+           }
+ ... (219 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L804-L807` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1075-L1076) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L804-L807)

```diff
-     }
-     class fW {
-       constructor() {
-         this.listeners = []
+       get shaderPath() {
+         return this._shaderPath
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L809-L810` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1078-L1079) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L809-L810)

```diff
-       addEventListener(rr) {
-         this.listeners.push(rr)
+       set shaderPath(xx) {
+         this._shaderPath = xx
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L812-L813` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1081-L1082) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((rr => rr()))
+       get options() {
+         return this._options
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L815-L855` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1084-L1085) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L815-L855)

```diff
-     }
-     let wW, OW;
- 
-     function kW(rr) {
-       OW = rr
-     }
- 
-     function hW(rr) {
-       wW = rr
-     }
-     async function cW(rr, Wr, or, mr, xr, Zr, dr) {
-       var Rr;
-       const gr = CW(rr);
-       gr.then((Wr => {
-         or[Wr.measurementId] = Wr.appId, rr.options.measurementId && Wr.measurementId !== rr.options.measurementId && zW.warn(`The measurement ID in the local Firebase config (${rr.options.measurementId}) does not match the measurement ID fetched from the server (${Wr.measurement … [truncated]
-       })).catch((rr => zW.error(rr))), Wr.push(gr);
- ... (25 more removed lines; see GitHub link above)
+       get isMultiview() {
+         return this._multiview
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L857-L858` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1087-L1088) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L857-L858)

```diff
-       _delete() {
-         return delete GW[this.app.options.appId], Promise.resolve()
+       getClassName() {
+         return "ShaderMaterial"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L860-L908` → after: `L1090-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1090-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1090-L1348) · [Before (L860-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L860-L908)

```diff
-     }
-     let GW = {},
-       tW = [];
-     const eW = {};
-     let IW, vW, MW = "dataLayer",
-       JW = "gtag",
-       qW = !1;
- 
-     function HW(rr) {
-       if (qW) throw pW.create("already-initialized");
-       rr.dataLayerName && (MW = rr.dataLayerName), rr.gtagName && (JW = rr.gtagName)
-     }
- 
-     function uW(rr, Wr, or) {
-       ! function() {
-         const rr = [];
- ... (33 more removed lines; see GitHub link above)
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
+       }
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
+       }
+       _checkUniform(xx) {
+         -1 === this._options.uniforms.indexOf(xx) && this._options.uniforms.push(xx)
+       }
+       setTexture(xx, Ex) {
+         return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._textures[xx] = Ex, this
+       }
+       setInternalTexture(xx, Ex) {
+         return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._internalTextures[xx] = Ex, this
+       }
+       removeTexture(xx) {
+ ... (243 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L910-L911` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1350-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1350-L1351) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L910-L911)

```diff
-         }(GW, tW, eW, MW, JW);
-         vW = rr, IW = Wr, qW = !0
+         }
+         this._afterBind(Ex, vx, Kx)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L913-L942` → after: `L1353-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1353-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1353-L1373) · [Before (L913-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L913-L942)

```diff
-       GW[mr] = cW(rr, tW, eW, Wr, IW, MW, or);
-       return new bW(rr)
-     }
- 
-     function TW() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.I)();
-       rr = (0, Vr.J)(rr);
-       const Wr = (0, mr.y)(rr, NW);
-       return Wr.isInitialized() ? Wr.getImmediate() : YW(rr)
-     }
- 
-     function YW(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const or = (0, mr.y)(rr, NW);
-       if (or.isInitialized()) {
-         const rr = or.getImmediate();
- ... (14 more removed lines; see GitHub link above)
+       getActiveTextures() {
+         const xx = super.getActiveTextures();
+         for (const Ex in this._textures) xx.push(this._textures[Ex]);
+         for (const Ex in this._textureArrays) {
+           const Hx = this._textureArrays[Ex];
+           for (let Ex = 0; Ex < Hx.length; Ex++) xx.push(Hx[Ex])
+         }
+         return xx
+       }
+       hasTexture(xx) {
+         if (super.hasTexture(xx)) return !0;
+         for (const Hx in this._textures)
+           if (this._textures[Hx] === xx) return !0;
+         const Ex = xx.getInternalTexture();
+         for (const Hx in this._internalTextures)
+           if (this._internalTextures[Hx] === Ex) return !0;
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L946-L1008` → after: `L1477-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1477-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1477-L1497) · [Before (L946-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L946-L1008)

```diff
- 
-     function yW(rr, Wr, or) {
-       rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr) {
-         if (mr && mr.global) return rr("set", {
-           screen_name: or
-         }), Promise.resolve();
-         rr("config", await Wr, {
-           update: !0,
-           screen_name: or
-         })
-       }(vW, GW[rr.app.options.appId], Wr, or).catch((rr => zW.error(rr)))
-     }
-     async function iW(rr) {
-       return rr = (0, Vr.J)(rr), async function(rr, Wr) {
-         const or = await Wr;
-         return new Promise(((Wr, mr) => {
- ... (47 more removed lines; see GitHub link above)
+     Sx.SnippetUrl = "https://snippet.babylonjs.com";
+     var dx, Gx, ux = Hx(41432);
+     class ax extends vx.e {
+       _isShaderMaterial(xx) {
+         return !!xx && "ShaderMaterial" === xx.getClassName()
+       }
+       constructor(xx) {
+         let Ex = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           vx = arguments.length > 5 ? arguments[5] : void 0,
+           Bx = arguments.length > 6 ? arguments[6] : void 0,
+           ox = arguments.length > 7 ? arguments[7] : void 0;
+         super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Ex, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = vx, this.useVertexAlpha = Bx, this.color = new  … [truncated]
+         const fx = {
+           attributes: [rx.m.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1010-L1013` → after: `L1499-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1499-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1499-L1503) · [Before (L1010-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L1010-L1013)

```diff
-           const xr = await Wr;
-           rr("event", or, Object.assign(Object.assign({}, mr), {
-             send_to: xr
-           }))
+           this.r_().bS().isWebGPU && !ax.ForceGLSL && (this._shaderLanguage = 1), fx.shaderLanguage = this._shaderLanguage, fx.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([Hx.e(362).then((() => Hx(54360))), Hx.e(365).then((() => Hx(54365)))]) : await Promise.all([Hx.e(352).then((() => Hx(54367))), Hx.e(355).then((() => Hx(54373)))])
+           };
+           const xx = new Sx("colorShader", this.r_(), "color", fx, !1);
+           xx.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(xx)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1015-L1019` → after: `L1505-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1505-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1505-L1570) · [Before (L1015-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L1015-L1019)

```diff
-       }(vW, GW[rr.app.options.appId], Wr, or, mr).catch((rr => zW.error(rr)))
-     }
- 
-     function mo(rr) {
-       vW ? vW("consent", "update", rr) : kW(rr)
+       }
+       getClassName() {
+         return "LinesMesh"
+       }
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
+       }
+       set material(xx) {
+         const Ex = this.material;
+         if (Ex === xx) return;
+         const Hx = Ex && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(xx), Hx && Ex?.dispose()
+       }
+       _setInternalMaterial(xx) {
+         this._setMaterial(xx), this.material && (this.material.fillMode = ox.e.LineListDrawMode, this.material.disableLighting = !0)
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1021-L1037` → after: `L1572-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1572-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1572-L1578) · [Before (L1021-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L1021-L1037)

```diff
-     const xo = "@firebase/analytics",
-       Vo = "0.10.0";
-     (0, mr.z)(new Zr.f(NW, ((rr, Wr) => {
-       let {
-         options: or
-       } = Wr;
-       return uW(rr.getProvider("app").getImmediate(), rr.getProvider("installations-internal").getImmediate(), or)
-     }), "PUBLIC")), (0, mr.z)(new Zr.f("analytics-internal", (function(rr) {
-       try {
-         const Wr = rr.getProvider(NW).getImmediate();
-         return {
-           logEvent: (rr, or, mr) => oo(Wr, rr, or, mr)
-         }
-       } catch (Wr) {
-         throw pW.create("interop-component-reg-failed", {
-           reason: Wr
- ... (1 more removed lines; see GitHub link above)
+     ax.ForceGLSL = !1;
+     class Rx extends Bx.b {
+       constructor(xx, Ex) {
+         super(xx, Ex), this.intersectionThreshold = Ex.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1039` → after: `L1580-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1580-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/306.js#L1580-L1585) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/306.js#L1039)

```diff
-     }), "PRIVATE")), (0, mr.S)(xo, Vo), (0, mr.S)(xo, Vo, "esm2017")
+     }
+     let tx = !1;
+ 
+     function Ax() {
+       tx || (tx = !0, vx.e._LinesMeshParser = (xx, Ex) => ax.Parse(xx, Ex))
+     }(dx = ax.prototype).enableEdgesRendering ?? (dx.enableEdgesRendering = (0, ux.h)("LinesMesh", "enableEdgesRendering")), (Gx = Rx.prototype).enableEdgesRendering ?? (Gx.enableEdgesRendering = (0, ux.h)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L5-L139` → after: `L4-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L151) · [Before (L5-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L5-L139)

```diff
-     41900: (rr, Wr, or) => {
-         or.r(Wr), or.d(Wr, {
-           ActionCodeOperation: () => Sr,
-           ActionCodeURL: () => iW,
-           AuthCredential: () => eW,
-           AuthErrorCodes: () => zr,
-           EmailAuthCredential: () => uW,
-           EmailAuthProvider: () => jW,
-           FacebookAuthProvider: () => mo,
-           FactorId: () => Rr,
-           GithubAuthProvider: () => Vo,
-           GoogleAuthProvider: () => xo,
-           OAuthCredential: () => YW,
-           OAuthProvider: () => oo,
-           OperationType: () => nr,
-           PhoneAuthCredential: () => yW,
- ... (119 more removed lines; see GitHub link above)
+   41998: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => yH
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx);
+     const Bx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       ox = 3e3;
+ 
+     function fx(xx) {
+       return xx.down && xx.inPlay && !xx.bound
+     }
+ 
+     function cx(xx, Ex) {
+       let Hx = 0,
+ ... (132 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L141-L142` → after: `L153-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L153-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L153-L170) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L141-L142)

```diff
- 
-         function Er() {
+           return vx(), () => {
+             cancelAnimationFrame(Kx)
+           }
+         }), [xx])
+       }(Ex, nx, Rx), (0, Kx.useEffect)((() => {
+         const xx = Rx.current,
+           Ex = new ResizeObserver((() => {
+             Ax(xx.clientWidth)
+           }));
+         return Ex.observe(xx), () => {
+           Ex.disconnect()
+         }
+       }), []);
+       const Dx = (0, Kx.useMemo)((() => 0 === tx ? null : function(xx, Ex, Hx) {
+           const Kx = Math.max(1, Math.min(Hx, Math.floor(Ex.durationMs / Zx))),
+             rx = Ex.durationMs / Kx,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L144-L581` → after: `L172-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L172-L184) · [Before (L144-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L144-L581)

```diff
-             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
-           }
-         }
-         const Br = function() {
-             return {
-               "admin-restricted-operation": "This operation is restricted to administrators only.",
-               "argument-error": "",
-               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
-               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
-               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
-               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
-               "cordova-not-ready": "Cordova framework is not ready.",
-               "cors-unsupported": "This browser is not supported.",
-               "credential-already-in-use": "This credential is already associated with a different user account.",
-               "custom-token-mismatch": "The custom token corresponds to a different audience.",
-               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
- ... (422 more removed lines; see GitHub link above)
+             bucketMs: rx,
+             fps: vx.map((xx => 0 === xx ? null : 1e3 * xx / rx))
+           }
+         }(Hx, hx, Math.round(tx))), [Hx, hx, tx]),
+         Fx = Ex.lowFps,
+         Xx = (0, Kx.useMemo)((() => null === Dx ? null : (xx, Ex, Hx, Kx) => {
+           ! function(xx, Ex, Hx, Kx, rx, vx) {
+             xx.clearRect(0, 0, Hx, Kx);
+             const Bx = Hx / Ex.fps.length;
+             Ex.fps.forEach(((Ex, Hx) => {
+               if (null === Ex) return;
+               const ox = Math.max(1, Math.min(Ex, jx) / jx * Kx);
+               xx.fillStyle = Ex < rx ? vx.lowFps : vx.fps, xx.fillRect(Hx * Bx, Kx - ox, Math.max(1, Bx), ox)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L583-L732` → after: `L186-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L186-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L186-L200) · [Before (L583-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L583-L732)

```diff
-           }
-           clearNetworkTimeout() {
-             clearTimeout(this.timer)
-           }
-         }
- 
-         function qr(rr, Wr, or) {
-           const mr = {
-             appName: rr.name
-           };
-           or.email && (mr.email = or.email), or.phoneNumber && (mr.phoneNumber = or.phoneNumber);
-           const xr = Lr(rr, Wr, mr);
-           return xr.customData._tokenResponse = or, xr
-         }
- 
-         function Hr(rr) {
- ... (134 more removed lines; see GitHub link above)
+           }(xx, Dx, Ex, Hx, Fx, {
+             fps: Gx(Kx, "--brv-fps"),
+             lowFps: Gx(Kx, "--brv-low-fps")
+           })
+         }), [Dx, Fx]),
+         qx = (0, Kx.useMemo)((() => {
+           if (0 === tx || !rx.inputRecorded) return null;
+           const xx = function(xx, Ex, Hx) {
+             const Kx = Math.max(1, Ex.durationMs) / Hx,
+               rx = new Array(Hx).fill(0),
+               vx = new Array(Hx).fill(0);
+             for (const Bx of xx) {
+               if (!Bx.down || !Ex.contains(Bx.atMs)) continue;
+               const xx = Math.min(Hx - 1, Math.floor(Ex.toPosition(Bx.atMs) / Kx));
+               rx[xx]++, fx(Bx) && vx[xx]++
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L830-L832` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L203-L204) · [Before (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L830-L832)

```diff
-               refreshToken: this.refreshToken,
-               accessToken: this.accessToken,
-               expirationTime: this.expirationTime
+               presses: rx,
+               unbound: vx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L834-L920` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L206-L218) · [Before (L834-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L834-L920)

```diff
-           }
-           _assign(rr) {
-             this.accessToken = rr.accessToken, this.refreshToken = rr.refreshToken, this.expirationTime = rr.expirationTime
-           }
-           _clone() {
-             return Object.assign(new WW, this.toJSON())
-           }
-           _performRefresh() {
-             return Cr("not implemented")
-           }
-         }
- 
-         function oW(rr, Wr) {
-           ar("string" === typeof rr || "undefined" === typeof rr, "internal-error", {
-             appName: Wr
-           })
- ... (71 more removed lines; see GitHub link above)
+           }(rx.keys, hx, Math.max(1, Math.round(tx)));
+           return (Ex, Hx, Kx, rx) => {
+             ! function(xx, Ex, Hx, Kx, rx) {
+               xx.clearRect(0, 0, Hx, Kx);
+               const vx = Hx / Ex.presses.length;
+               Ex.presses.forEach(((Hx, Bx) => {
+                 if (0 === Hx) return;
+                 const ox = Ex.unbound[Bx] > 0;
+                 xx.globalAlpha = ox ? 1 : Math.min(1, .35 + .15 * Hx), xx.fillStyle = ox ? rx.unbound : rx.presses, xx.fillRect(Bx * vx, 0, Math.max(ox ? 2 : 1, vx), Kx)
+               })), xx.globalAlpha = 1
+             }(Ex, xx, Hx, Kx, {
+               presses: Gx(rx, "--brv-key-press"),
+               unbound: Gx(rx, "--brv-key-unbound")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L923-L1312` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L221-L224) · [Before (L923-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L923-L1312)

```diff
-           get refreshToken() {
-             return this.stsTokenManager.refreshToken || ""
-           }
-           static _fromJSON(rr, Wr) {
-             var or, mr, xr, Vr, Zr, dr, Rr, gr;
-             const Xr = null !== (or = Wr.displayName) && void 0 !== or ? or : void 0,
-               nr = null !== (mr = Wr.email) && void 0 !== mr ? mr : void 0,
-               Sr = null !== (xr = Wr.phoneNumber) && void 0 !== xr ? xr : void 0,
-               Er = null !== (Vr = Wr.photoURL) && void 0 !== Vr ? Vr : void 0,
-               Br = null !== (Zr = Wr.tenantId) && void 0 !== Zr ? Zr : void 0,
-               Nr = null !== (dr = Wr._redirectEventId) && void 0 !== dr ? dr : void 0,
-               Ur = null !== (Rr = Wr.createdAt) && void 0 !== Rr ? Rr : void 0,
-               zr = null !== (gr = Wr.lastLoginAt) && void 0 !== gr ? gr : void 0,
-               {
-                 uid: Dr,
-                 emailVerified: pr,
- ... (374 more removed lines; see GitHub link above)
+         }), [rx, hx, tx]),
+         gx = (0, Kx.useMemo)((() => function(xx) {
+           const Ex = [];
+           for (const Kx of xx) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1314-L1348` → after: `L226-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L226-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L226-L243) · [Before (L1314-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L1314-L1348)

```diff
-             const or = await this.assertedPersistence.getCurrentUser();
-             let mr = or,
-               xr = !1;
-             if (rr && this.config.authDomain) {
-               await this.getOrInitRedirectPersistenceManager();
-               const or = null === (Wr = this.redirectUser) || void 0 === Wr ? void 0 : Wr._redirectEventId,
-                 Vr = null === mr || void 0 === mr ? void 0 : mr._redirectEventId,
-                 Zr = await this.tryRedirectSignIn(rr);
-               or && or !== Vr || !(null === Zr || void 0 === Zr ? void 0 : Zr.user) || (mr = Zr.user, xr = !0)
-             }
-             if (!mr) return this.directlySetCurrentUser(null);
-             if (!mr._redirectEventId) {
-               if (xr) try {
-                 await this.beforeStateQueue.runMiddleware(mr)
-               } catch (Vr) {
-                 mr = or, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Vr)))
- ... (19 more removed lines; see GitHub link above)
+             if (!fx(Kx)) continue;
+             let xx = Ex.at(-1);
+             (void 0 === xx || Kx.atMs - xx.endMs > ox) && (xx = {
+               startMs: Kx.atMs,
+               endMs: Kx.atMs,
+               counts: new Map
+             }, Ex.push(xx)), xx.endMs = Kx.atMs, xx.counts.set(Kx.code, (null !== (Hx = xx.counts.get(Kx.code)) && void 0 !== Hx ? Hx : 0) + 1)
+           }
+           return Ex.map((xx => {
+             let {
+               startMs: Ex,
+               endMs: Hx,
+               counts: Kx
+             } = xx;
+             return {
+               startMs: Ex,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3070-L3363` → after: `L246-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L246-L303) · [Before (L3070-L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3070-L3363)

```diff
-         }
-         async function Gm(rr, Wr, or) {
-           const mr = cm(rr, !0).put({
-             [km]: Wr,
-             value: or
-           });
-           return new hm(mr).toPromise()
-         }
- 
-         function tm(rr, Wr) {
-           const or = cm(rr, !0).delete(Wr);
-           return new hm(or).toPromise()
-         }
-         class em {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
- ... (278 more removed lines; see GitHub link above)
+         }(rx.keys.filter((xx => hx.contains(xx.atMs))))), [rx.keys, hx]),
+         Vx = xx => hx.toPosition(xx) / wx * 100,
+         Ix = xx => Vx(xx) / 100 * tx,
+         lx = xx => {
+           const Ex = Rx.current.getBoundingClientRect();
+           return {
+             px: xx - Ex.left,
+             positionMs: Math.max(0, Math.min(Ex.width, xx - Ex.left)) / Ex.width * wx
+           }
+         },
+         yx = null === bx || 0 === tx ? null : {
+           px: bx,
+           positionMs: Math.max(0, Math.min(tx, bx)) / tx * wx
+         },
+         Ux = null === yx || null === Dx ? null : function(xx, Ex) {
+           const Hx = Math.max(0, Math.min(xx.fps.length - 1, Math.floor(Ex / xx.bucketMs))),
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3365-L3375` → after: `L305-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L305-L312) · [Before (L3365-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3365-L3375)

```diff
-             }
-           }
-           assertNotDestroyed() {
-             ar(!this.destroyed, this.auth, "internal-error")
-           }
-           async makeRenderPromise() {
-             if (await this.init(), !this.widgetId) {
-               let rr = this.container;
-               if (!this.isInvisible) {
-                 const Wr = document.createElement("div");
-                 rr.appendChild(Wr), rr = Wr
+             }, xx.startMs)
+           })), cx.map((xx => {
+             const Ex = Vx(xx.startMs);
+             return (0, Yx.jsx)("div", {
+               className: "brv-seekbar-video-gap",
+               style: {
+                 left: `${Ex}%`,
+                 width: Vx(xx.endMs) - Ex + "%"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3377` → after: `L314-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L314-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L314-L320) · [Before (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3377)

```diff
-               this.widgetId = this.getAssertedRecaptcha().render(rr, this.parameters)
+             }, xx.startMs)
+           })), (0, Yx.jsx)("div", {
+             className: "brv-seekbar-progress"
+           }), null !== yx && (0, Yx.jsx)("div", {
+             className: "brv-seekbar-hover",
+             style: {
+               left: yx.px
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3379-L3412` → after: `L322-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L322-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L322-L478) · [Before (L3379-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3379-L3412)

```diff
-             return this.widgetId
-           }
-           async init() {
-             ar(wr() && !fm(), this.auth, "internal-error"), await
-             function() {
-               let rr = null;
-               return new Promise((Wr => {
-                 "complete" !== document.readyState ? (rr = () => Wr(), window.addEventListener("load", rr)) : Wr()
-               })).catch((Wr => {
-                 throw rr && window.removeEventListener("load", rr), Wr
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const rr = await async function(rr) {
-               return (await er(rr, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
-             }(this.auth);
-             ar(rr, this.auth, "internal-error"), this.parameters.sitekey = rr
- ... (18 more removed lines; see GitHub link above)
+           })]
+         }), rx.inputRecorded && (0, Yx.jsx)(ax, {
+           draw: qx,
+           className: "brv-seekbar-input"
+         }), (0, Yx.jsx)("div", {
+           className: "brv-seekbar-markers",
+           children: vx.map(((xx, Ex) => {
+             var Hx;
+             const Kx = Vx(xx.atMs),
+               rx = void 0 !== xx.endMs;
+             return (0, Yx.jsx)("div", {
+               className: `brv-marker brv-marker-${xx.kind}${rx?" brv-marker-range":""}`,
+               style: {
+                 left: `${Kx}%`,
+                 width: rx ? Vx(null !== (Hx = xx.endMs) && void 0 !== Hx ? Hx : xx.atMs) - Kx + "%" : void 0
+               }
+ ... (141 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3414-L3418` → after: `L480-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L480-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L480-L522) · [Before (L3414-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3414-L3418)

```diff
-         async function rx(rr, Wr, or) {
-           const xr = (0, mr.J)(rr);
-           await po(!1, xr, "phone");
-           const Vr = await ox(xr.auth, Wr, (0, mr.J)(or));
-           return new Pm(Vr, (rr => Fo(xr, rr)))
+         this.samples.sort(((xx, Ex) => xx.domMs - Ex.domMs))
+       }
+       toEpoch(xx) {
+         return xx + this.offsetAtDom(xx)
+       }
+       toDom(xx) {
+         return xx - this.offsetAtDom(xx)
+       }
+       offsetAtDom(xx) {
+         var Ex, Hx;
+         let Kx = 0,
+           rx = this.samples.length - 1;
+         for (; Kx < rx;) {
+           const Ex = Math.ceil((Kx + rx) / 2);
+           this.samples[Ex].domMs <= xx ? Kx = Ex : rx = Ex - 1
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3420-L3423` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L524-L532) · [Before (L3420-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3420-L3423)

```diff
-         async function Wx(rr, Wr, or) {
-           const xr = (0, mr.J)(rr),
-             Vr = await ox(xr.auth, Wr, (0, mr.J)(or));
-           return new Pm(Vr, (rr => ao(xr, rr)))
+         return Hx
+       }(function(xx) {
+         const Ex = [];
+         for (const Hx of xx) {
+           const xx = Ex.at(-1);
+           void 0 !== xx && Hx.atMs - xx.endMs <= 5e3 ? xx.endMs = Hx.atMs : Ex.push({
+             startMs: Hx.atMs,
+             endMs: Hx.atMs
+           })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3425` → after: `L534-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L534-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L534-L607) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3425)

```diff
-         async function ox(rr, Wr, or) {
+         return Ex
+       }(xx), Vx([...Ex, ...Hx])).filter((xx => xx.endMs - xx.startMs >= 1e3))
+     }
+ 
+     function ix(xx) {
+       var Ex, Hx, Kx;
+       return xx.type === gx.d.IncrementalSnapshot ? Jx.has(null !== (Hx = null === (Kx = xx.data) || void 0 === Kx ? void 0 : Kx.source) && void 0 !== Hx ? Hx : -1) : xx.type === gx.d.Custom && (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.tag) === ex
+     }
+     const zx = {
+         [gx.i.MouseDown]: "mouse",
+         [gx.i.TouchStart]: "touch"
+       },
+       Nx = {
+         [gx.i.MouseUp]: "mouse",
+         [gx.i.TouchEnd]: "touch",
+         [gx.i.TouchCancel]: "touch"
+ ... (58 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3427-L3472` → after: `L609-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L609-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L609-L927) · [Before (L3427-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3427-L3472)

```diff
-           const xr = await or.verify();
-           try {
-             let Vr;
-             if (ar("string" === typeof xr, rr, "argument-error"), ar(or.type === sm, rr, "argument-error"), Vr = "string" === typeof Wr ? {
-                 phoneNumber: Wr
-               } : Wr, "session" in Vr) {
-               const Wr = Vr.session;
-               if ("phoneNumber" in Vr) {
-                 ar("enroll" === Wr.type, rr, "internal-error");
-                 const or = await
-                 function(rr, Wr) {
-                   return er(rr, "POST", "/v2/accounts/mfaEnrollment:start", tr(rr, Wr))
-                 }(rr, {
-                   idToken: Wr.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: Vr.phoneNumber,
- ... (30 more removed lines; see GitHub link above)
+           const xx = null === (Kx = Bx.data) || void 0 === Kx ? void 0 : Kx.tag,
+             rx = void 0 === xx ? void 0 : Ox[xx];
+           void 0 !== rx && Hx.push({
+             kind: rx,
+             atMs: Ex.toEpoch(Bx.timestamp)
+           })
+         } else if (Bx.type === gx.d.Plugin) {
+         var rx, vx;
+         const xx = Bx.data;
+         "rrweb/console@1" !== (null === xx || void 0 === xx ? void 0 : xx.plugin) || "error" !== (null === (rx = xx.payload) || void 0 === rx ? void 0 : rx.level) && "assert" !== (null === (vx = xx.payload) || void 0 === vx ? void 0 : vx.level) || Hx.push({
+           kind: "error",
+           atMs: Ex.toEpoch(Bx.timestamp)
+         })
+       }
+       return Hx
+     }
+ ... (303 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3498` → after: `L930-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L930-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L930-L935) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3498)

```diff
-           static credentialFromTaggedObject(rr) {
+           return Vx(rx).filter((xx => xx.endMs - xx.startMs >= Kx))
+         }(this.activity.Ph, Ex, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(xx) {
+           const {
+             timeline: Ex
+           } = xx;
+           return [...EE(xx.domEvents, xx.domClock), ...xx.telemetry.events.filter((xx => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3500` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L937) · [Before (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3500)

```diff
-               _tokenResponse: Wr
+               event: Ex
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3502-L3505` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L939-L942) · [Before (L3502-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3502-L3505)

```diff
-             if (!Wr) return null;
-             const {
-               phoneNumber: or,
-               temporaryProof: mr
+             return "contextLost" === Ex
+           })).map((xx => {
+             let {
+               atMs: Ex
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3507-L3585` → after: `L944-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L944-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L944-L972) · [Before (L3507-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3507-L3585)

```diff
-             return or && mr ? yW._fromTokenResponse(or, mr) : null
-           }
-         }
- 
-         function Vx(rr, Wr) {
-           return Wr ? VW(Wr) : (ar(rr._popupRedirectResolver, rr, "argument-error"), rr._popupRedirectResolver)
-         }
-         xx.PROVIDER_ID = "phone", xx.PHONE_SIGN_IN_METHOD = "phone";
-         class Zx extends eW {
-           constructor(rr) {
-             super("custom", "custom"), this.params = rr
-           }
-           _getIdTokenResponse(rr) {
-             return TW(rr, this._buildIdpRequest())
-           }
-           _linkToIdToken(rr, Wr) {
- ... (63 more removed lines; see GitHub link above)
+             return {
+               kind: "graphicsCrash",
+               atMs: Ex
+             }
+           })), ...xx.hidden.map((xx => ({
+             kind: "hidden",
+             atMs: xx.startMs,
+             endMs: xx.endMs
+           }))), ...xx.extraMarkers].filter((xx => xx.atMs >= Ex.startMs && xx.atMs <= Ex.endMs && (Ex.contains(xx.atMs) || Ex.contains(xx.atMs - 1)))).sort(((xx, Ex) => xx.atMs - Ex.atMs))
+         }({
+           domEvents: this.data.domEvents,
+           domClock: this.domClock,
+           telemetry: xx,
+           extraMarkers: this.data.markers,
+           hidden: Ex,
+           timeline: this.timeline
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3587-L3600` → after: `L974-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L974-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L974-L998) · [Before (L3587-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3587-L3600)

```diff
-             if (Vr) return void this.reject(Vr);
-             const dr = {
-               auth: this.auth,
-               requestUri: Wr,
-               sessionId: or,
-               tenantId: xr || void 0,
-               postBody: mr || void 0,
-               user: this.user,
-               bypassAuthState: this.bypassAuthState
-             };
-             try {
-               this.resolve(await this.getIdpTask(Zr)(dr))
-             } catch (Rr) {
-               this.reject(Rr)
+             this.record(xx), Ex && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Kx)
+             })))
+           }
+         }
+       }
+       settle(xx) {
+         const Ex = xx.iframe.contentDocument;
+         if (null === Ex || void 0 === Ex || !Ex.documentElement.classList.contains("rrweb-paused")) return;
+         const Hx = xx.getMetaData().startTime + xx.getCurrentTime();
+         ! function(xx, Ex, Hx, Kx) {
+           for (const rx of xx) {
+             const xx = rx.effect,
+               vx = Hx.get(Ex.getId(xx.target)),
+               Bx = void 0 === vx ? 1 / 0 : Kx - vx,
+               ox = Math.min(Math.max(Bx, Number(rx.currentTime)), Number(xx.getComputedTiming().endTime));
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3602-L3618` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1000-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1000-L1002) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3602-L3618)

```diff
-           }
-           onError(rr) {
-             this.reject(rr)
-           }
-           getIdpTask(rr) {
-             switch (rr) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return dx;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return gx;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return Rx;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             of xx.data.removes) this.addedAt.delete(Ex);
+           for (const {
+               node: Ex
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3620-L3667` → after: `L1004-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1004-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1004-L1193) · [Before (L3620-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3620-L3667)

```diff
-           }
-           resolve(rr) {
-             Ar(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(rr), this.unregisterAndCleanUp()
-           }
-           reject(rr) {
-             Ar(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(rr), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const nx = new kr(2e3, 1e4);
-         async function Sx(rr, Wr, or) {
-           const mr = kW(rr);
-           Qr(rr, Wr, ro);
-           const xr = Vx(mr, or);
- ... (32 more removed lines; see GitHub link above)
+             of xx.data.adds) this.addedAt.set(Ex.id, xx.timestamp)
+         }
+       }
+     }
+     const ZE = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
+       jE = new Set(["srcset", "imagesrcset"]),
+       YE = new Set(["to", "from", "by", "values"]),
+       SE = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
+       dE = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
+       GE = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
+       uE = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
+       aE = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
+       RE = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
+       tE = /^data:image\/(?!svg)/i,
+       AE = "about:invalid";
+ 
+ ... (174 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3669-L3709` → after: `L1195-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1195-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1195-L1237) · [Before (L3669-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3669-L3709)

```diff
-             return (null === (rr = this.authWindow) || void 0 === rr ? void 0 : rr.associatedEvent) || null
-           }
-           cancel() {
-             this.reject(Lr(this.auth, "cancelled-popup-request"))
-           }
-           cleanUp() {
-             this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Nx.currentPopupAction = null
-           }
-           pollUserCancellation() {
-             const rr = () => {
-               var Wr, or;
-               (null === (or = null === (Wr = this.authWindow) || void 0 === Wr ? void 0 : Wr.window) || void 0 === or ? void 0 : or.closed) ? this.pollId = window.setTimeout((() => {
-                 this.pollId = null, this.reject(Lr(this.auth, "popup-closed-by-user"))
-               }), 8e3): this.pollId = window.setTimeout(rr, nx.get())
-             };
-             rr()
- ... (25 more removed lines; see GitHub link above)
+             const xx = rx.attributes._cssText,
+               vx = Ex.get(rx.id);
+             "string" !== typeof xx || void 0 === vx || Hx.has(vx) || Hx.set(vx, xx)
+           }
+       }
+       return Hx
+     }
+ 
+     function LE(xx, Ex, Hx) {
+       var Kx;
+       if ("string" === typeof xx) {
+         if (!Ex) return xx;
+         const Kx = function(xx) {
+           return xx.replace(ME, "$1-webkit-mask-clip: $3; $2")
+         }(xx);
+         return null === Hx.pointer ? Kx : function(xx, Ex) {
+ ... (27 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3794-L3811` → after: `L1240-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1240-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1240-L1482) · [Before (L3794-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3794-L3811)

```diff
-           unregisterConsumer(rr) {
-             this.consumers.delete(rr)
-           }
-           onEvent(rr) {
-             if (this.hasEventBeenHandled(rr)) return !1;
-             let Wr = !1;
-             return this.consumers.forEach((or => {
-               this.isEventForConsumer(rr, or) && (Wr = !0, this.sendToConsumer(rr, or), this.saveEventToCache(rr))
-             })), this.hasHandledPotentialRedirect || ! function(rr) {
-               switch (rr.type) {
-                 case "signInViaRedirect":
-                 case "linkViaRedirect":
-                 case "reauthViaRedirect":
-                   return !0;
-                 case "unknown":
-                   return kx(rr);
- ... (2 more removed lines; see GitHub link above)
+         }(xx, Hx),
+         {
+           id: vx
+         } = rx,
+         Bx = "number" === typeof vx && Hx.styleTextIds.has(vx);
+       let ox = null;
+       for (const [fx, cx] of Object.entries(rx)) {
+         const xx = LE(cx, JE.has(fx) || Bx && ("textContent" === fx || "value" === fx), Hx);
+         xx !== cx && (ox ??= {
+           ...rx
+         }, ox[fx] = xx)
+       }
+       return null !== (Kx = ox) && void 0 !== Kx ? Kx : rx
+     }
+     const OE = "brv-styles",
+       WE = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+ ... (227 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3813-L3838` → after: `L1484-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1484-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1484-L1632) · [Before (L3813-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3813-L3838)

```diff
-             }(rr) || (this.hasHandledPotentialRedirect = !0, Wr || (this.queuedRedirectEvent = rr, Wr = !0)), Wr
-           }
-           sendToConsumer(rr, Wr) {
-             var or;
-             if (rr.error && !kx(rr)) {
-               const mr = (null === (or = rr.error.code) || void 0 === or ? void 0 : or.split("auth/")[1]) || "internal-error";
-               Wr.onError(Lr(this.auth, mr))
-             } else Wr.onAuthEvent(rr)
-           }
-           isEventForConsumer(rr, Wr) {
-             const or = null === Wr.eventId || !!rr.eventId && rr.eventId === Wr.eventId;
-             return Wr.filter.includes(rr.type) && or
-           }
-           hasEventBeenHandled(rr) {
-             return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ox(rr))
-           }
- ... (10 more removed lines; see GitHub link above)
+               return Hx
+             }(Ex, Hx), {
+               type: "video/mp4"
+             })
+           }(Kx);
+         return null !== rx && Kx.length === Ex.length && this.remember(rH(xx, Ex.length), rx), rx
+       }
+       remember(xx, Ex) {
+         this.blobs.delete(xx), this.blobs.set(xx, Ex), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
+       }
+     }
+ 
+     function rH(xx, Ex) {
+       return `${xx}/${Ex}`
+     }
+ 
+ ... (133 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3840-L3841` → after: `L1634-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1634-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1634-L1638) · [Before (L3840-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3840-L3841)

```diff
-             type: Wr,
-             error: or
+             targetS: Ex,
+             currentS: Hx,
+             playing: Kx,
+             speed: rx,
+             frameDurationS: vx
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3843-L3861` → after: `L1640-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1640-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1640-L1936) · [Before (L3843-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3843-L3861)

```diff
-           return "unknown" === Wr && "auth/no-auth-event" === (null === or || void 0 === or ? void 0 : or.code)
-         }
-         const hx = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           cx = /^https?/;
-         async function bx(rr) {
-           if (rr.config.emulator) return;
-           const {
-             authorizedDomains: Wr
-           } = await async function(rr) {
-             return er(rr, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(rr);
-           for (const mr of Wr) try {
-             if (Gx(mr)) return
-           } catch (or) {}
-           Kr(rr, "unauthorized-domain")
-         }
- ... (3 more removed lines; see GitHub link above)
+           const Bx = Hx - Ex;
+           if (!Kx) return Math.abs(Bx) > vx / 2 ? {
+             kind: "seek",
+             mediaTimeS: Ex
+           } : {
+             kind: "none"
+           };
+           if (Math.abs(Bx) > fH(rx)) return {
+             kind: "seek",
+             mediaTimeS: Ex
+           };
+           if (Math.abs(Bx) < vx / 4) return {
+             kind: "rate",
+             playbackRate: cH(rx)
+           };
+           const ox = rx - Bx / .5;
+ ... (281 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3863-L3897` → after: `L1938-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1938-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1938-L1953) · [Before (L3863-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3863-L3897)

```diff
-               protocol: or,
-               hostname: mr
-             } = new URL(Wr);
-           if (rr.startsWith("chrome-extension://")) {
-             const xr = new URL(rr);
-             return "" === xr.hostname && "" === mr ? "chrome-extension:" === or && rr.replace("chrome-extension://", "") === Wr.replace("chrome-extension://", "") : "chrome-extension:" === or && xr.hostname === mr
-           }
-           if (!cx.test(or)) return !1;
-           if (hx.test(rr)) return mr === rr;
-           const xr = rr.replace(/\./g, "\\.");
-           return new RegExp("^(.+\\." + xr + "|" + xr + ")$", "i").test(mr)
-         }
-         const tx = new kr(3e4, 6e4);
- 
-         function ex() {
-           const rr = Am().___jsl;
- ... (19 more removed lines; see GitHub link above)
+               actions: Bx,
+               keys: ox
+             } = xx.input,
+             hx = function(xx, Ex) {
+               const Hx = cx(xx, Ex);
+               return Hx < 0 ? 0 : xx[Hx].bits
+             }(Bx, vx),
+             Px = function(xx, Ex, Hx, Kx) {
+               const rx = Math.floor(Ex / Hx) * Hx,
+                 vx = new Map;
+               for (let Bx = cx(xx, rx + Hx); Bx >= 0 && xx[Bx].atMs >= rx; Bx--) {
+                 const Ex = xx[Bx];
+                 if (!Ex.down || !Ex.inPlay || Ex.atMs === rx + Hx) continue;
+                 const Kx = {
+                     code: Ex.code,
+                     unbound: fx(Ex)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3899-L3910` → after: `L1955-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1955-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1955-L1960) · [Before (L3899-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3899-L3910)

```diff
-                   timeout: tx.get()
-                 })
-               }
-               if (null === (xr = null === (mr = Am().gapi) || void 0 === mr ? void 0 : mr.iframes) || void 0 === xr ? void 0 : xr.Iframe) Wr(gapi.iframes.getContext());
-               else {
-                 if (!(null === (Vr = Am().gapi) || void 0 === Vr ? void 0 : Vr.load)) {
-                   const Wr = CW("iframefcb");
-                   return Am()[Wr] = () => {
-                     gapi.load ? Zr() : or(Lr(rr, "network-request-failed"))
-                   }, aW(`https://apis.google.com/js/api.js?onload=${Wr}`).catch((rr => or(rr)))
-                 }
-                 Zr()
+                   ox = Tx(Kx),
+                   cx = vx.get(ox);
+                 void 0 === cx ? vx.set(ox, {
+                   key: Kx,
+                   presses: 1
+                 }) : cx.presses++
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3912-L3913` → after: `L1962-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1962-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L1962-L2049) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3912-L3913)

```diff
-             })).catch((rr => {
-               throw Ix = null, rr
+               return [...vx].sort(((xx, Ex) => px([xx[0], xx[1].presses], [Ex[0], Ex[1].presses]))).slice(0, Kx).map((xx => {
+                 let [, {
+                   key: Ex
+                 }] = xx;
+                 return Ex
+               }))
+             }(ox, vx, ZH, jH),
+             Zx = `${hx};${Px.map((xx=>Tx(xx))).join(",")}`;
+           Zx !== Kx && (Kx = Zx, Hx({
+             bits: hx,
+             presses: Px
+           }))
+         };
+         return rx(), () => {
+           cancelAnimationFrame(Ex)
+         }
+ ... (72 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3915-L3926` → after: `L2051-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L2051-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L2051-L2259) · [Before (L3915-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3915-L3926)

```diff
-           }(rr), Ix
-         }
-         const Mx = new kr(5e3, 15e3),
-           Jx = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
+           })]
+         })]
+       })
+     }
+     const uH = {
+       play: "Play (space)",
+       pause: "Pause (space)",
+       speed: "Playback speed",
+       skipInactive: "Skip idle",
+       fullscreen: "Fullscreen (F)",
+       tabHidden: "They switched to another tab.",
+       videoFailed: "The video couldn't load.",
+       nothingToShow: "Nothing was recorded here.",
+       videoGap: "The game's video wasn't recorded here.",
+       error: "Error",
+       graphicsCrash: "The game's graphics crashed",
+ ... (193 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3928-L3946` → after: `L2261-L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L2261-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L2261-L2386) · [Before (L3928-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3928-L3946)

```diff
-           qx = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function Hx(rr) {
-           const Wr = rr.config;
-           ar(Wr.authDomain, rr, "auth-domain-config-required");
-           const or = Wr.emulator ? hr(Wr, "emulator/auth/iframe") : `https://${rr.config.authDomain}/__/auth/iframe`,
-             Vr = {
-               apiKey: Wr.apiKey,
-               appName: rr.name,
-               v: xr.g
-             },
-             Zr = qx.get(rr.config.apiHost);
- ... (3 more removed lines; see GitHub link above)
+           children: [null !== jx && null !== jx.notice && (0, Yx.jsx)("div", {
+             className: "brv-overlay",
+             children: Bx[jx.notice]
+           }), null !== Px && Gx && tx && (0, Yx.jsx)(GH, {
+             controller: Px,
+             labels: Bx
+           })]
+         }), null !== Px && null !== jx && (0, Yx.jsxs)(Yx.Fragment, {
+           children: [(0, Yx.jsx)(Rx, {
+             controller: Px,
+             frames: Px.frames,
+             input: Px.input,
+             markers: Px.markers,
+             inactiveRanges: Px.inactiveRanges,
+             videoGaps: Px.videoGaps,
+             labels: Bx
+ ... (110 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3948-L3961` → after: `L2388-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L2388-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L2388-L2425) · [Before (L3948-L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3948-L3961)

```diff
-         const ux = {
-           location: "yes",
-           resizable: "yes",
-           statusbar: "yes",
-           toolbar: "no"
-         };
-         class Tx {
-           constructor(rr) {
-             this.window = rr, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (rr) {}
+       }(Bx)), [Bx]), hx = (0, Kx.useMemo)((() => ({
+         resourceHosts: nH,
+         loadTelemetryChunk: Dx.E,
+         refreshUrls: async () => (0, Dx.w)(await QH.c.getReplay(rx, Ex, Hx)),
+         segmentUrls: {
+           load: async xx => (await QH.c.getReplaySegmentUrls(rx, Ex, Hx, xx, [])).videoSegments,
+           maxSequences: Xx.b
+         },
+         telemetryUrls: {
+           load: async xx => (await QH.c.getReplaySegmentUrls(rx, Ex, Hx, [], xx)).telemetrySegments,
+           maxSequences: Xx.g
+         }
+       })), [Ex, Hx]);
+       return (0, Kx.useEffect)((() => {
+         let xx = !1;
+         return fx({
+ ... (22 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3963-L3975` → after: `L2427-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L2427-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L2427-L2696) · [Before (L3963-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3963-L3975)

```diff
-         }
- 
-         function Yx(rr, Wr, or) {
-           let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const Zr = Math.max((window.screen.availHeight - Vr) / 2, 0).toString(),
-             dr = Math.max((window.screen.availWidth - xr) / 2, 0).toString();
-           let Rr = "";
-           const gr = Object.assign(Object.assign({}, ux), {
-               width: xr.toString(),
-               height: Vr.toString(),
-               top: Zr,
-               left: dr
+         })).catch((Ex => {
+           console.error("Failed to load studio replay", Ex), xx || fx({
+             status: "error",
+             message: (0, Dx.p)(Ex, Bx("studio:replayLoadFailed"))
+           })
+         })), () => {
+           xx = !0
+         }
+       }), [Ex, Hx, cx]), "loading" === ox.status ? (0, Yx.jsx)("div", {
+         className: "StudioReplaysMessage",
+         children: (0, Yx.jsx)(Qx.d, {})
+       }) : "preparing" === ox.status ? (0, Yx.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [(0, Yx.jsx)(Qx.d, {}), Bx("studio:replayPreparing")]
+       }) : "error" === ox.status ? (0, Yx.jsxs)("div", {
+         className: "StudioReplaysMessage",
+ ... (254 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L3977-L4026` → after: `L2698-L2715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L2698-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/307.js#L2698-L2715) · [Before (L3977-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/307.js#L3977-L4026)

```diff
-             Xr = (0, mr.N)().toLowerCase();
-           or && (Rr = EW(Xr) ? "_blank" : or), nW(Xr) && (Wr = Wr || "http://localhost", gr.scrollbars = "yes");
-           const nr = Object.entries(gr).reduce(((rr, Wr) => {
-             let [or, mr] = Wr;
-             return `${rr}${or}=${mr},`
-           }), "");
-           if (function() {
-               var rr;
-               return DW(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)()) && !!(null === (rr = window.navigator) || void 0 === rr ? void 0 : rr.standalone)
-             }(Xr) && "_self" !== Rr) return function(rr, Wr) {
-             const or = document.createElement("a");
-             or.href = rr, or.target = Wr;
-             const mr = document.createEvent("MouseEvent");
-             mr.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), or.dispatchEvent(mr)
-           }(Wr || "", Rr), new Tx(null);
-           const Sr = window.open(Wr || "", Rr, nr);
- ... (34 more removed lines; see GitHub link above)
+             children: [!yx && (0, Yx.jsx)(wH, {
+               gameAnalyticsId: rx,
+               recordingId: Sx,
+               userContext: Bx,
+               autoPlay: ux
+             }, Sx), yx && (0, Yx.jsx)(DH, {
+               onPlay: () => {
+                 qx(Sx)
+               }
+             })]
+           })]
+         })]
+       })
+     }
+   }
+ };
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   41910: (rr, Wr, or) => {
+   42005: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L84-L93` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L8) · [Before (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L84-L93)

```diff
-       dc: () => Pr,
-       de: () => vW,
-       e: () => Qr,
-       eb: () => iW,
-       ed: () => oW,
-       eg: () => vo,
-       fe: () => rW,
-       gc: () => ir,
-       gf: () => qo,
-       hd: () => ar,
+       f: () => wB,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L95-L143` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10) · [Before (L95-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L95-L143)

```diff
-       ib: () => PW,
-       id: () => Kr,
-       ie: () => jr,
-       ig: () => Ko,
-       jc: () => WW,
-       jf: () => Jo,
-       k: () => Xo,
-       l: () => Ro,
-       lc: () => NW,
-       ld: () => mr,
-       le: () => Jr,
-       lf: () => Rm,
-       mb: () => Yr,
-       mc: () => Tr,
-       mg: () => Uo,
-       n: () => dr,
- ... (33 more removed lines; see GitHub link above)
+       k: () => Tf
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L145-L570` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L31) · [Before (L145-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L145-L570)

```diff
-     const mr = -2147483648,
-       xr = 12,
-       Vr = 12,
-       Zr = 4095,
-       dr = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       Rr = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (410 more removed lines; see GitHub link above)
+     var Kx, rx = Object.defineProperty,
+       vx = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? rx(xx, Ex, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Hx
+       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
+       Bx = Object.defineProperty,
+       ox = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? Bx(xx, Ex, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Hx
+       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
+       fx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(fx || {});
+     const cx = {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L573-L574` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L34-L37) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L573-L574)

```diff
-         BYTES: 4,
-         LZ: (rr, Wr) => rr.getUint16(Wr + 0, !0)
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L576-L628` → after: `L39-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L39-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L39-L92) · [Before (L576-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L576-L628)

```diff
-       MW = {
-         BYTES: 360,
-         eye: (rr, Wr, or) => rr.getFloat64(Wr + 0 + 8 * or, !0),
-         localPos: (rr, Wr, or) => rr.getFloat64(Wr + 24 + 8 * or, !0),
-         Zor: (rr, Wr, or) => rr.getFloat64(Wr + 48 + 8 * or, !0),
-         viewProj: (rr, Wr, or) => rr.getFloat32(Wr + 72 + 4 * or, !0),
-         origin: (rr, Wr, or) => rr.getInt32(Wr + 136 + 4 * or, !0),
-         heading: (rr, Wr) => rr.getFloat32(Wr + 148, !0),
-         pitch: (rr, Wr) => rr.getFloat32(Wr + 152, !0),
-         tanHalfFovX: (rr, Wr) => rr.getFloat32(Wr + 156, !0),
-         tanHalfFovY: (rr, Wr) => rr.getFloat32(Wr + 160, !0),
-         viewportCss: (rr, Wr, or) => rr.getFloat32(Wr + 164 + 4 * or, !0),
-         localVel: (rr, Wr, or) => rr.getFloat32(Wr + 172 + 4 * or, !0),
-         actionDir: (rr, Wr, or) => rr.getFloat32(Wr + 184 + 4 * or, !0),
-         localId: (rr, Wr) => rr.getInt32(Wr + 196, !0),
-         playerFlags: (rr, Wr) => rr.getUint32(Wr + 200, !0),
- ... (37 more removed lines; see GitHub link above)
+       px = {},
+       hx = {};
+ 
+     function Px(xx) {
+       if (px[xx]) return px[xx];
+       const Ex = globalThis[xx],
+         Hx = Ex.prototype,
+         Kx = xx in cx ? cx[xx] : void 0,
+         rx = Boolean(Kx && Kx.every((xx => {
+           var Ex, Kx;
+           return Boolean(null == (Kx = null == (Ex = Object.getOwnPropertyDescriptor(Hx, xx)) ? void 0 : Ex.get) ? void 0 : Kx.toString().includes("[native code]"))
+         }))),
+         vx = xx in Tx ? Tx[xx] : void 0,
+         Bx = Boolean(vx && vx.every((xx => {
+           var Ex;
+           return "function" === typeof Hx[xx] && (null == (Ex = Hx[xx]) ? void 0 : Ex.toString().includes("[native code]"))
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L630-L635` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L94-L95) · [Before (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L630-L635)

```diff
-       JW = {
-         BYTES: 16,
-         voxelsPtr: (rr, Wr) => rr.getUint32(Wr + 0, !0),
-         version: (rr, Wr) => rr.getUint32(Wr + 4, !0),
-         generation: (rr, Wr) => rr.getUint32(Wr + 8, !0),
-         held: (rr, Wr) => rr.getUint32(Wr + 12, !0)
+       childNodes: function(xx) {
+         return jx("Node", xx, "childNodes")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L637-L645` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L97-L98) · [Before (L637-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L637-L645)

```diff
-       qW = {
-         BYTES: 64,
-         listener: (rr, Wr, or) => rr.getFloat64(Wr + 0 + 8 * or, !0),
-         forward: (rr, Wr, or) => rr.getFloat32(Wr + 24 + 4 * or, !0),
-         up: (rr, Wr, or) => rr.getFloat32(Wr + 36 + 4 * or, !0),
-         dropped: (rr, Wr) => rr.getUint32(Wr + 48, !0),
-         unfollowed: (rr, Wr) => rr.getUint32(Wr + 52, !0),
-         underwater: (rr, Wr) => rr.getUint32(Wr + 56, !0),
-         waterNear: (rr, Wr) => rr.getUint32(Wr + 60, !0)
+       parentNode: function(xx) {
+         return jx("Node", xx, "parentNode")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L647-L651` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L100-L101) · [Before (L647-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L647-L651)

```diff
-       HW = {
-         BYTES: 8,
-         item: (rr, Wr) => rr.getUint16(Wr + 0, !0),
-         amount: (rr, Wr) => rr.getUint16(Wr + 2, !0),
-         attrVersion: (rr, Wr) => rr.getUint32(Wr + 4, !0)
+       parentElement: function(xx) {
+         return jx("Node", xx, "parentElement")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L653-L664` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L103-L104) · [Before (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L653-L664)

```diff
-       uW = {
-         BYTES: 76,
-         version: (rr, Wr) => rr.getUint32(Wr + 0, !0),
-         state: (rr, Wr) => rr.getUint8(Wr + 4),
-         cameraMode: (rr, Wr) => rr.getUint8(Wr + 5),
-         yn: (rr, Wr) => rr.getUint32(Wr + 8, !0),
-         totalTicks: (rr, Wr) => rr.getUint32(Wr + 12, !0),
-         speed: (rr, Wr) => rr.getFloat32(Wr + 16, !0),
-         markIn: (rr, Wr) => rr.getUint32(Wr + 20, !0),
-         markOut: (rr, Wr) => rr.getUint32(Wr + 24, !0),
-         editVersion: (rr, Wr) => rr.getUint32(Wr + 28, !0),
-         drops: (rr, Wr, or) => rr.getUint32(Wr + 32 + 4 * or, !0)
+       textContent: function(xx) {
+         return jx("Node", xx, "textContent")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L666-L671` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L106-L107) · [Before (L666-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L666-L671)

```diff
-       TW = {
-         BYTES: 6,
-         flags: (rr, Wr) => rr.getUint8(Wr + 0),
-         harvestType: (rr, Wr) => rr.getUint8(Wr + 1),
-         harvestLevel: (rr, Wr) => rr.getUint8(Wr + 2),
-         attachedTop: (rr, Wr) => rr.getUint16(Wr + 4, !0)
+       firstChild: function(xx) {
+         return jx("Node", xx, "firstChild")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L673-L677` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L109-L110) · [Before (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L673-L677)

```diff
-       YW = {
-         BYTES: 3,
-         flags: (rr, Wr) => rr.getUint8(Wr + 0),
-         harvests: (rr, Wr) => rr.getUint8(Wr + 1),
-         level: (rr, Wr) => rr.getUint8(Wr + 2)
+       lastChild: function(xx) {
+         return jx("Node", xx, "lastChild")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L679-L682` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L112-L113) · [Before (L679-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L679-L682)

```diff
-       sW = {
-         BYTES: 12,
-         item: (rr, Wr) => rr.getUint32(Wr + 0, !0),
-         amount: (rr, Wr) => rr.getFloat64(Wr + 4, !0)
+       nextSibling: function(xx) {
+         return jx("Node", xx, "nextSibling")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L684-L689` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L115-L116) · [Before (L684-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L684-L689)

```diff
-       yW = {
-         BYTES: 16,
-         recipes: (rr, Wr) => rr.getUint32(Wr + 0, !0),
-         ingredients: (rr, Wr) => rr.getUint32(Wr + 4, !0),
-         craftAllTimes: (rr, Wr) => rr.getUint32(Wr + 8, !0),
-         flags: (rr, Wr) => rr.getUint32(Wr + 12, !0)
+       previousSibling: function(xx) {
+         return jx("Node", xx, "previousSibling")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L691-L697` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L118-L119) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L691-L697)

```diff
-       iW = {
-         BYTES: 10,
-         item: (rr, Wr) => rr.getUint16(Wr + 0, !0),
-         recipe: (rr, Wr) => rr.getUint16(Wr + 2, !0),
-         produces: (rr, Wr) => rr.getUint16(Wr + 4, !0),
-         requires: (rr, Wr) => rr.getUint16(Wr + 6, !0),
-         flags: (rr, Wr) => rr.getUint8(Wr + 8)
+       contains: function(xx, Ex) {
+         return Sx("Node", xx, "contains")(Ex)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L699-L702` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L121-L122) · [Before (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L699-L702)

```diff
-       PW = {
-         BYTES: 4,
-         amount: (rr, Wr) => rr.getUint16(Wr + 0, !0),
-         items: (rr, Wr) => rr.getUint16(Wr + 2, !0)
+       getRootNode: function(xx) {
+         return Sx("Node", xx, "getRootNode")()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L704-L708` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L124-L125) · [Before (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L704-L708)

```diff
-       jW = {
-         BYTES: 8,
-         amount: (rr, Wr) => rr.getUint32(Wr + 0, !0),
-         item: (rr, Wr) => rr.getUint16(Wr + 4, !0),
-         from: (rr, Wr) => rr.getUint16(Wr + 6, !0)
+       host: function(xx) {
+         return xx && "host" in xx ? jx("ShadowRoot", xx, "host") : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L710-L719` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L127-L128) · [Before (L710-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L710-L719)

```diff
-       ro = {
-         BYTES: 16,
-         serverId: (rr, Wr) => rr.getInt32(Wr + 0, !0),
-         len: (rr, Wr) => rr.getUint32(Wr + 4, !0),
-         kind: (rr, Wr) => rr.getUint16(Wr + 8, !0),
-         variation: (rr, Wr) => rr.getUint16(Wr + 10, !0),
-         pose: (rr, Wr) => rr.getUint8(Wr + 12),
-         meta: (rr, Wr) => rr.getUint8(Wr + 13),
-         mesh: (rr, Wr) => rr.getUint8(Wr + 14),
-         flags: (rr, Wr) => rr.getUint8(Wr + 15)
+       styleSheets: function(xx) {
+         return xx.styleSheets
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L721-L748` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L130-L131) · [Before (L721-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L721-L748)

```diff
-       Wo = {
-         BYTES: 104,
-         terrainOpaque: (rr, Wr) => rr.getUint32(Wr + 0, !0),
-         terrainTransparent: (rr, Wr) => rr.getUint32(Wr + 4, !0),
-         terrainPack: (rr, Wr) => rr.getUint32(Wr + 8, !0),
-         earthSky: (rr, Wr) => rr.getUint32(Wr + 12, !0),
-         skyMeshes: (rr, Wr) => rr.getUint32(Wr + 16, !0),
-         regular: (rr, Wr) => rr.getUint32(Wr + 20, !0),
-         thin: (rr, Wr) => rr.getUint32(Wr + 24, !0),
-         line: (rr, Wr) => rr.getUint32(Wr + 28, !0),
-         text: (rr, Wr) => rr.getUint32(Wr + 32, !0),
-         particles: (rr, Wr) => rr.getUint32(Wr + 36, !0),
-         terrainParts: (rr, Wr) => rr.getUint32(Wr + 40, !0),
-         terrainCompiling: (rr, Wr) => rr.getUint32(Wr + 44, !0),
-         ringCopiesMax: (rr, Wr) => rr.getUint32(Wr + 48, !0),
-         ringBusyWrites: (rr, Wr) => rr.getUint32(Wr + 52, !0),
- ... (12 more removed lines; see GitHub link above)
+       shadowRoot: function(xx) {
+         return xx && "shadowRoot" in xx ? jx("Element", xx, "shadowRoot") : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L750-L755` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L133-L134) · [Before (L750-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L750-L755)

```diff
-       oo = {
-         BYTES: 16,
-         fov: (rr, Wr) => rr.getFloat32(Wr + 0, !0),
-         baseFov: (rr, Wr) => rr.getFloat32(Wr + 4, !0),
-         aspect: (rr, Wr) => rr.getFloat32(Wr + 8, !0),
-         bodyHeading: (rr, Wr) => rr.getFloat32(Wr + 12, !0)
+       querySelector: function(xx, Ex) {
+         return jx("Element", xx, "querySelector")(Ex)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L757-L761` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L136-L137) · [Before (L757-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L757-L761)

```diff
-       mo = {
-         BYTES: 32,
-         eye: (rr, Wr, or) => rr.getFloat64(Wr + 0 + 8 * or, !0),
-         heading: (rr, Wr) => rr.getFloat32(Wr + 24, !0),
-         pitch: (rr, Wr) => rr.getFloat32(Wr + 28, !0)
+       querySelectorAll: function(xx, Ex) {
+         return jx("Element", xx, "querySelectorAll")(Ex)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L763-L771` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L139-L141) · [Before (L763-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L763-L771)

```diff
-       xo = {
-         BYTES: 48,
-         feet: (rr, Wr, or) => rr.getFloat64(Wr + 0 + 8 * or, !0),
-         eyeHeight: (rr, Wr) => rr.getFloat32(Wr + 24, !0),
-         heading: (rr, Wr) => rr.getFloat32(Wr + 28, !0),
-         headingIsDrawn: (rr, Wr) => rr.getUint32(Wr + 32, !0),
-         pitch: (rr, Wr) => rr.getFloat32(Wr + 36, !0),
-         lookHeading: (rr, Wr) => rr.getFloat32(Wr + 40, !0),
-         armourWorn: (rr, Wr) => rr.getUint32(Wr + 44, !0)
+       nowTimestamp: dx,
+       mutationObserverCtor: function() {
+         return [Px("MutationObserver").constructor, hx.MutationObserver ?? (() => {})]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L773-L857` → after: `L143-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L143-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L143-L158) · [Before (L773-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L773-L857)

```diff
-       Vo = 32,
-       Zo = 63,
-       Ro = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (69 more removed lines; see GitHub link above)
+       patch: function(xx, Ex, Hx) {
+         try {
+           if (!(Ex in xx)) return () => {};
+           const Kx = xx[Ex],
+             rx = Hx(Kx);
+           return "function" === typeof rx && (rx.prototype = rx.prototype || {}, Object.defineProperties(rx, {
+             __rrweb_original__: {
+               enumerable: !1,
+               value: Kx
+             }
+           })), xx[Ex] = rx, () => {
+             xx[Ex] = Kx
+           }
+         } catch {
+           return () => {}
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L917` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L163) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L917)

```diff
-       return no.buffer !== rr.buffer && (no = new Uint8Array(rr.buffer)), no
+       return xx.nodeType === xx.ELEMENT_NODE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L920-L923` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L166-L168) · [Before (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L920-L923)

```diff
-     function Eo(rr, Wr, or) {
-       const mr = rr.vn(66, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint8(mr + 0, or), !0
+     function ax(xx) {
+       const Ex = xx && "host" in xx && "mode" in xx && Gx.host(xx) || null;
+       return Boolean(Ex && "shadowRoot" in Ex && Gx.shadowRoot(Ex) === xx)
```
