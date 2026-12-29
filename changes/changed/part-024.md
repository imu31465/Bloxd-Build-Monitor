# Changed — Bundle Modifications Report (Part 024 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `24 / 93` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 77. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1183-L1197` → after: `L1502-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1502-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1502-L1535) · [Before (L1183-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1183-L1197)

```diff
-     function Rf(ZZ) {
-       const fZ = new Map;
-       tf(ZZ, (ZZ => {
-         const QZ = Tf(ZZ);
-         null !== QZ && fZ.set(ZZ.id, QZ)
-       }));
-       const QZ = new Map;
-       for (const sZ of ZZ) {
-         const ZZ = sZ.data;
-         if (sZ.type === tZ.b.IncrementalSnapshot && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.source) === tZ.e.Mutation)
-           for (const sZ of null !== (aZ = ZZ.attributes) && void 0 !== aZ ? aZ : []) {
-             var aZ;
-             const ZZ = sZ.attributes._cssText,
-               GZ = fZ.get(sZ.id);
-             "string" !== typeof ZZ || void 0 === GZ || QZ.has(GZ) || QZ.set(GZ, ZZ)
+     function vO(hh, bh) {
+       var Bh;
+       if (hh.length > 8192 && ck.test(hh)) return pk;
+       const {
+         address: xh,
+         suffix: Vh
+       } = bh.stripPunctuation ? function(hh) {
+         let bh = hh.length;
+         for (; bh > 0 && ".,;:!?)]}'".includes(hh[bh - 1]);) bh--;
+         return {
+           address: hh.slice(0, bh),
+           suffix: hh.slice(bh)
+         }
+       }(hh) : {
+         address: hh,
+         suffix: ""
+ ... (18 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1199-L1200` → after: `L1537-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1537-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1537-L1552) · [Before (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1199-L1200)

```diff
-       }
-       return QZ
+         }(kh.hash);
+       if (bO(Oh) || bO(Zh.head) || bO(null !== (Bh = Zh.tail) && void 0 !== Bh ? Bh : "")) return pk + Vh;
+       let Rh = !1;
+       (kh.username || kh.password) && (kh.username = pk, kh.password = "", Rh = !0);
+       const nh = xO(Oh, bh.allowNestedUrls);
+       nh.changed && (kh.search = nh.serialized, Rh = !0);
+       const oh = VO(Zh.head, bh.allowNestedUrls),
+         Wh = null === Zh.tail ? null : (Th = Zh.tail, oh.lastFieldSensitive ? {
+           value: "" === Th ? "" : pk,
+           lastFieldSensitive: !0
+         } : VO(Th, bh.allowNestedUrls));
+       var Th;
+       const Hh = null === Wh ? oh.value : `${oh.value}?${Wh.value}`;
+       Hh !== kh.hash.slice(1) && (kh.hash = Hh, Rh = !0);
+       const th = vh ? null != Wh ? Wh : oh : nh;
+       return (Rh ? RO(kh.toString()) : xh) + (th.lastFieldSensitive ? "" : Vh)
```

#### 79. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1203-L1206` → after: `L1555-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1555-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1555-L1556) · [Before (L1203-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1203-L1206)

```diff
-     function mf(ZZ, fZ, QZ) {
-       var aZ;
-       if ("string" === typeof ZZ) {
-         if (!fZ) return ZZ;
+     function ZO(hh, bh) {
+       return hh.replace(Fk, (Bh => function(hh, bh) {
```

#### 80. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1208` → after: `L1558-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1558-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1558-L1574) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1208)

```diff
-           return ZZ.replace(Of, "$1-webkit-mask-clip: $3; $2")
+           if (!hh.includes("://")) return [];
+           const bh = [...hh.matchAll(Dk)].map((hh => hh.index)),
+             Bh = [],
+             xh = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let Vh = 0,
+             kh = !1,
+             Oh = "";
+           for (let vh = 0; hh.length > vh && bh.length > Vh; vh++) {
+             bh[Vh] === vh && (vh > 0 && "=" !== Oh && Bh.push(vh), Vh++);
+             const Zh = hh[vh];
+             OO(Zh, xh, Oh) ? (Oh = Zh, kh = !0) : kh && "=&".includes(Zh) && (Oh = Zh)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1210-L1218` → after: `L1576-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1576-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1576-L1598) · [Before (L1210-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1210-L1218)

```diff
-         return null === QZ.pointer ? aZ : function(ZZ, fZ) {
-           return ZZ.replace(Df, (ZZ => ZZ.replace(Yf, ((ZZ, QZ, aZ) => {
-             const sZ = QZ.toLowerCase(),
-               GZ = Pf[fZ][sZ];
-             if (void 0 === aZ) return "none" === GZ ? Vf : kf;
-             const pZ = aZ.toLowerCase();
-             return Uf[sZ].includes(pZ) ? pZ === GZ ? kf : Vf : ZZ
-           }))))
-         }(aZ, QZ.pointer)
+         if (0 === Bh.length) return vO(hh, bh);
+         let xh = "",
+           Vh = 0;
+         for (const kh of Bh) xh += vO(hh.slice(Vh, kh), KV(KV({}, bh), {}, {
+           stripPunctuation: !1
+         })), Vh = kh;
+         return xh + vO(hh.slice(Vh), bh)
+       }(Bh, KV(KV({}, bh), {}, {
+         stripPunctuation: bh.stripPunctuation && Bh.length !== hh.length
+       }))))
+     }
+ 
+     function RO(hh) {
+       return hh.replace(Nk, pk)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1220-L1226` → after: `L1600-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1600-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1600-L1617) · [Before (L1220-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1220-L1226)

```diff
-       if (Array.isArray(ZZ)) {
-         let fZ = !1;
-         const aZ = ZZ.map((ZZ => {
-           const aZ = mf(ZZ, !1, QZ);
-           return fZ ||= aZ !== ZZ, aZ
-         }));
-         return fZ ? aZ : ZZ
+       return bh % 10 == 0
+     }
+ 
+     function oO(hh) {
+       const bh = [];
+       for (let kh = Mk.exec(hh); null !== kh; kh = Mk.exec(hh)) bh.push({
+         digits: kh[0],
+         start: kh.index,
+         end: kh.index + kh[0].length
+       });
+       let Bh = "",
+         xh = 0,
+         Vh = 0;
+       for (; bh.length > Vh;) {
+         let kh = "",
+           Oh = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1228-L1264` → after: `L1619-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1619-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1619-L1656) · [Before (L1228-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1228-L1264)

```diff
-       if (null === ZZ || "object" !== typeof ZZ) return ZZ;
-       const sZ = function(ZZ, fZ) {
-           const QZ = ZZ.attributes,
-             aZ = Tf(ZZ),
-             sZ = null !== aZ && void 0 === (null === QZ || void 0 === QZ ? void 0 : QZ._cssText) ? fZ.sheets.get(aZ) : void 0;
-           return void 0 === sZ ? ZZ : {
-             ...ZZ,
-             attributes: {
-               ...QZ,
-               _cssText: sZ
-             }
-           }
-         }(ZZ, QZ),
-         {
-           id: GZ
-         } = sZ,
- ... (21 more removed lines; see GitHub link above)
+       return Bh + hh.slice(xh)
+     }
+     const WO = {}.propertyIsEnumerable;
+ 
+     function TO(hh, bh) {
+       try {
+         return fO(hh, bh, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (hh) {
+         return []
+       }
+     }
+ 
+     function HO(hh, bh, Bh, xh) {
+ ... (22 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1266-L1277` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1658-L1659) · [Before (L1266-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1266-L1277)

```diff
-           return ZZ.map((ZZ => {
-             if (ZZ.type !== tZ.b.FullSnapshot && ZZ.type !== tZ.b.IncrementalSnapshot) return ZZ;
-             const fZ = mf(ZZ.data, !1, QZ);
-             return fZ === ZZ.data ? ZZ : {
-               ...ZZ,
-               data: fZ
-             }
-           }))
-         }(function(ZZ, fZ) {
-           const QZ = {
-             hosts: fZ,
-             styleTextIds: Hf(ZZ)
+           if (typeof BigInt > "u") return {
+             stringValue: String(hh)
```

#### 85. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1279-L1334` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1661-L1670) · [Before (L1279-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1279-L1334)

```diff
-           return ZZ.map((ZZ => ZZ.type === tZ.b.Meta ? ZZ : {
-             ...ZZ,
-             data: Ef("data", ZZ.data, QZ)
-           }))
-         }(fZ, GZ), QZ);
-         return new jf(ZZ, rZ, aZ, sZ, pZ, yZ)
-       }
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         var pZ, yZ, rZ, NZ;
-         this.domClock = QZ, this.canvasSelectors = aZ, this.videoLayer = sZ, this.replayer = void 0, this.pausedAnimations = new Kf, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pZ = n … [truncated]
-           root: ZZ,
-           speed: 1,
-           skipInactive: !1,
-           mouseTail: !1,
-           showWarning: !1,
-           triggerFocus: !1,
- ... (40 more removed lines; see GitHub link above)
+           const Bh = BigInt(hh).toString();
+           return hh >= 0x8000000000000000 || -0x8000000000000000 > hh ? (null == bh || bh.debug(`Attribute ${Bh} is outside the int64 range; encoding it as a string`), {
+             stringValue: Bh
+           }) : {
+             intValue: Bh
+           }
+         }
+         return {
+           doubleValue: hh
+         }
```

#### 86. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1336-L1341` → after: `L1672-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1672-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1672-L1703) · [Before (L1336-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1336-L1341)

```diff
-       placeVideoOverCanvas() {
-         const ZZ = this.replayer.iframe.contentDocument,
-           fZ = null === ZZ ? null : function(ZZ, fZ) {
-             for (const QZ of fZ) {
-               const fZ = ZZ.querySelector(QZ);
-               if (null !== fZ) return fZ
+       if ("string" == typeof hh) return {
+         stringValue: xV(hh)
+       };
+       if ("function" == typeof hh) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof hh) return {
+         stringValue: String(hh)
+       };
+       if ("object" == typeof hh && null !== hh) {
+         if (Bh.ancestors.has(hh)) return {
+           stringValue: "[Circular]"
+         };
+         if (xh >= 20) return {
+           stringValue: bV
+         };
+ ... (16 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1343-L1364` → after: `L1705-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1705-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1705-L1712) · [Before (L1343-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1343-L1364)

```diff
-             return null
-           }(ZZ, this.canvasSelectors),
-           QZ = this.videoLayer.element;
-         null !== fZ ? (QZ.previousSibling !== fZ && fZ.after(QZ), QZ.style.display = "", QZ.style.left = `${fZ.offsetLeft}px`, QZ.style.top = `${fZ.offsetTop}px`, QZ.style.width = `${fZ.offsetWidth}px`, QZ.style.height = `${fZ.offsetHeight}px`) : QZ.style.display = "none"
-       }
-     }
-     const Bf = {
-       width: 1280,
-       height: 720
-     };
-     class ZQ {
-       constructor(ZZ, fZ) {
-         this.root = ZZ, this.onViewportChanged = fZ, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ZZ.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(ZZ)
-       }
- ... (6 more removed lines; see GitHub link above)
+           } : {
+             kvlistValue: {
+               values: fO(hh, bh, Bh, xh + 1)
+             }
+           }
+         } finally {
+           Bh.ancestors.delete(hh)
+         }
```

#### 88. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1366-L1373` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1714-L1715) · [Before (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1366-L1373)

```diff
-       fit() {
-         var ZZ;
-         const fZ = null !== (ZZ = this.viewport) && void 0 !== ZZ ? ZZ : Bf,
-           QZ = this.root.getBoundingClientRect(),
-           aZ = Math.min(QZ.width / fZ.width, QZ.height / fZ.height),
-           sZ = (QZ.width - fZ.width * aZ) / 2,
-           GZ = (QZ.height - fZ.height * aZ) / 2;
-         this.element.style.transform = `translate(${sZ}px, ${GZ}px) scale(${aZ})`
+       return {
+         stringValue: xV(String(hh))
```

#### 89. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1376-L1405` → after: `L1718-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1718-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1718-L1730) · [Before (L1376-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1376-L1405)

```diff
-     class fQ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qf;
-         this.urls = void 0, this.urls = new sf(ZZ, "video URLs", fZ, QZ)
-       }
-       reset(ZZ) {
-         this.urls.reset(ZZ.flatMap((ZZ => {
-           var fZ;
-           return null !== (fZ = function(ZZ) {
-             return "url" in ZZ ? null === ZZ.url ? null : {
-               sequence: ZZ.sequence,
-               url: ZZ.url
-             } : void 0 === ZZ.partUrls ? null : {
-               sequence: ZZ.sequence,
-               partUrls: ZZ.partUrls
- ... (14 more removed lines; see GitHub link above)
+ 
+     function tO(hh, bh, Bh, xh) {
+       const Vh = [],
+         kh = Math.min(hh.length, 1e3);
+       let Oh = 0;
+       for (; kh > Oh && Bh.remainingNodes > 0; Oh++) try {
+         const kh = Oh in hh ? hh[Oh] : void 0;
+         if (pB(kh)) continue;
+         Vh.push(HO(kh, bh, Bh, xh))
+       } catch (hh) {
+         Vh.push({
+           stringValue: BV
+         })
```

#### 90. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1408` → after: `L1736-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1736-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1736-L1737) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1408)

```diff
-     async function QQ(ZZ, fZ, QZ) {
+ 
+     function fO(hh, bh, Bh, xh) {
```

#### 91. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1410-L1416` → after: `L1739-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1739-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1739-L1748) · [Before (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1410-L1416)

```diff
-       let sZ = ZZ.length,
-         GZ = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, ZZ.length)
-       }, (() => (async () => {
-         for (; GZ < sZ;) {
-           const yZ = GZ++;
+       for (const kh in hh)
+         if (WO.call(hh, kh)) {
+           if (!kh) {
+             null == bh || bh.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (Vh.length >= 1e3 || 0 >= Bh.remainingNodes) {
+             null == bh || bh.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
```

#### 92. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1418` → after: `L1750-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1750-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1750-L1755) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1418)

```diff
-             aZ[yZ] = await fZ(ZZ[yZ], QZ)
+             const Oh = hh[kh];
+             if (LB(Oh) || iB(Oh)) continue;
+             Vh.push({
+               key: xV(kh),
+               value: HO(Oh, bh, Bh, xh)
+             })
```

#### 93. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1420-L1421` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1757-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1757-L1762) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1420-L1421)

```diff
-             if (QZ.aborted) throw pZ;
-             console.warn(`Replay video part ${yZ} failed to load; playing the parts before it.`, pZ), sZ = Math.min(sZ, yZ)
+             Vh.push({
+               key: xV(kh),
+               value: {
+                 stringValue: BV
+               }
+             })
```

#### 94. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1423-L1424` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1764) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1423-L1424)

```diff
-         }
-       })()))), aZ.slice(0, sZ)
+         } return Vh
```

#### 95. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1427-L1493` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1767-L1777) · [Before (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1427-L1493)

```diff
-     function aQ(ZZ) {
-       const fZ = [];
-       let QZ = 0;
-       for (const gZ of ZZ) fZ.push(QZ), QZ += gZ.byteLength;
-       let aZ = 0;
-       const sZ = QZ => {
-           for (; fZ[aZ] > QZ;) aZ--;
-           for (; aZ + 1 < fZ.length && fZ[aZ + 1] <= QZ;) aZ++;
-           return ZZ[aZ][QZ - fZ[aZ]]
-         },
-         GZ = ZZ => sZ(ZZ) * 2 ** 24 + 65536 * sZ(ZZ + 1) + 256 * sZ(ZZ + 2) + sZ(ZZ + 3);
-       let pZ = 0,
-         yZ = !1,
-         rZ = !1,
-         NZ = 0;
-       for (; pZ + 8 <= QZ;) {
- ... (51 more removed lines; see GitHub link above)
+     function XO(hh, bh, Bh) {
+       return KV(KV(KV(KV({}, VV({}, hh.resourceAttributes)), {}, {
+         "service.name": hh.serviceName || "unknown_service"
+       }, hh.environment && {
+         "deployment.environment": hh.environment
+       }), hh.serviceVersion && {
+         "service.version": hh.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": bh,
+         "telemetry.sdk.version": Bh
+       })
```

#### 96. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1497` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1782-L1785) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1497)

```diff
-       return `${ZZ}/${fZ}`
+       const Bh = VV({}, hh),
+         xh = {};
+       for (const Vh of KO)({}).hasOwnProperty.call(Bh, Vh) && (xh[Vh] = Bh[Vh], delete Bh[Vh]);
+       return [...TO(Bh, bh), ...TO(xh, bh)]
```

#### 97. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1501-L1510` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1830-L1834) · [Before (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1501-L1510)

```diff
-       const fZ = function(ZZ) {
-         return ZZ.map(((fZ, QZ) => {
-           const aZ = ZZ[QZ + 1];
-           return void 0 === aZ ? fZ.endMs : Math.min(fZ.endMs, aZ.startMs)
-         }))
-       }(ZZ);
-       return ZZ.map(((ZZ, QZ) => ({
-         ...ZZ,
-         endMs: fZ[QZ]
-       }))).filter((ZZ => ZZ.endMs > ZZ.startMs))
+       try {
+         return xV(String(hh))
+       } catch (hh) {
+         return BV
+       }
```

#### 98. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1513-L1522` → after: `L1837-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1837-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1837-L1870) · [Before (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1513-L1522)

```diff
-     function rQ(ZZ, fZ) {
-       let QZ = 0,
-         aZ = ZZ.length - 1;
-       for (; QZ <= aZ;) {
-         const sZ = QZ + aZ >> 1,
-           GZ = ZZ[sZ];
-         if (fZ < GZ.startMs) aZ = sZ - 1;
-         else {
-           if (!(fZ >= GZ.endMs)) return GZ;
-           QZ = sZ + 1
+     function YO(hh, bh, Bh, xh) {
+       const Vh = hh.level || "info",
+         {
+           text: kh,
+           number: Oh
+         } = lO[Vh] || CO,
+         vh = function() {
+           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(hh) + "000000"
+         }(dB(xh) ? xh : void 0),
+         Zh = {};
+       bh.distinctId && (Zh.posthogDistinctId = bh.distinctId), bh.sessionId && (Zh.sessionId = bh.sessionId), bh.windowId && (Zh["window.id"] = bh.windowId), pB(bh.sessionStartTimestamp) || (Zh.sessionStartTimestamp = String(bh.sessionStartTimestamp)), pB(bh.lastActivityTimestamp … [truncated]
+       const Rh = KV({}, Zh),
+         nh = hh.attributes;
+       if (nh) {
+         let hh = [];
+ ... (18 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1525` → after: `L1873-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1873-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1873-L1883) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1525)

```diff
-       return null
+       const oh = {
+         timeUnixNano: vh,
+         observedTimeUnixNano: vh,
+         severityNumber: Oh,
+         severityText: kh,
+         body: {
+           stringValue: iO(hh.body)
+         },
+         attributes: TO(Rh, Bh)
+       };
+       return hh.trace_id && (oh.traceId = hh.trace_id), hh.span_id && (oh.spanId = hh.span_id), iB(hh.trace_flags) || (oh.flags = hh.trace_flags), oh
```

#### 100. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1528-L1529` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1886-L1887) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1528-L1529)

```diff
-     function NQ(ZZ, fZ) {
-       return (fZ - ZZ.startMs) / 1e3
+     function QO(hh, bh, Bh) {
+       return XO(hh, bh, Bh)
```

#### 101. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1532-L1533` → after: `L1890-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1890-L1904) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1532-L1533)

```diff
-     function gQ(ZZ) {
-       return Math.max(.4, .1 * ZZ)
+     function LO(hh, bh, Bh, xh) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: mO(bh)
+           },
+           scopeLogs: [{
+             scope: {
+               name: Bh,
+               version: xh
+             },
+             logRecords: hh
+           }]
+         }]
+       }
```

#### 102. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1535-L1560` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1906-L1908) · [Before (L1535-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1535-L1560)

```diff
- 
-     function IQ(ZZ) {
-       return Math.max(.0625, Math.min(16, ZZ))
-     }
-     class CQ {
-       constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         this.still = fZ, this.clock = QZ, this.frameDurationS = aZ, this.wallNowMs = sZ, this.onLoadFailed = pZ, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new GQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = yQ(ZZ), this.segmentUrls = new fQ(GZ), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
- ... (10 more removed lines; see GitHub link above)
+     var pO = class {
+       constructor(hh) {
+         this._onFire = hh, this._firesAt = 0
```

#### 103. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1562-L1564` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1910-L1911) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1562-L1564)

```diff
-       failedAt(ZZ) {
-         const fZ = rQ(this.segments, ZZ);
-         return null !== fZ && this.failed.has(fZ.sequence)
+       get pending() {
+         return !!this._timer
```

#### 104. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1566-L1568` → after: `L1913-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1913-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1913-L1916) · [Before (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1566-L1568)

```diff
-       replaceSegments(ZZ, fZ) {
-         for (const QZ of this.slots.values()) this.release(QZ);
-         this.slots.clear(), this.failed.clear(), this.segments = yQ(ZZ), this.segmentUrls.reset(this.segments), this.still = fZ
+       arm(hh) {
+         this.clear(), this._firesAt = Date.now() + hh, this._timer = WV((() => {
+           this._timer = void 0, this._onFire()
+         }), hh)
```

#### 105. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1570-L1590` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1918-L1919) · [Before (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1570-L1590)

```diff
-       update(ZZ) {
-         var fZ, QZ;
-         this.segmentUrls.update(this.segments, ZZ, this.clock.speed);
-         const aZ = rQ(this.segments, ZZ),
-           sZ = function(ZZ, fZ) {
-             const QZ = ZZ.find((ZZ => ZZ.startMs > fZ));
-             return void 0 === QZ ? null : QZ.startMs - fZ <= ("parts" in QZ ? 15e3 : 8e3) ? QZ : null
-           }(this.segments, ZZ);
-         this.evictExcept([aZ, sZ, null !== (fZ = null === (QZ = this.shown) || void 0 === QZ ? void 0 : QZ.segment) && void 0 !== fZ ? fZ : null]), null !== sZ && this.getSlot(sZ), this.showStill(null === aZ ? function(ZZ, fZ, QZ) {
-           if (null === fZ) return null;
-           const aZ = ZZ.at(-1);
-           return void 0 === aZ ? QZ >= fZ.atMs - 1e4 ? fZ : null : QZ >= aZ.endMs && Math.abs(fZ.atMs - aZ.endMs) <= 1e4 ? fZ : null
-         }(this.segments, this.still, ZZ) : null);
-         const GZ = null === aZ ? null : this.getSlot(aZ);
-         if (null !== GZ) {
-           this.sync(GZ, NQ(GZ.segment, ZZ)), GZ.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !GZ.video.seeking && this.show(GZ);
- ... (5 more removed lines; see GitHub link above)
+       armNoEarlierThan(hh) {
+         this._timer && Date.now() + hh <= this._firesAt || this.arm(hh)
```

#### 106. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1592-L1606` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1921-L1922) · [Before (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1592-L1606)

```diff
-       getSyncStats() {
-         const {
-           frames: ZZ,
-           sumAbsDriftMs: fZ,
-           maxAbsDriftMs: QZ,
-           withinOneFrame: aZ,
-           seeks: sZ
-         } = this.stats;
-         return {
-           frames: ZZ,
-           meanAbsDriftMs: 0 === ZZ ? 0 : fZ / ZZ,
-           maxAbsDriftMs: QZ,
-           withinOneFrame: 0 === ZZ ? 1 : aZ / ZZ,
-           seeks: sZ
-         }
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
```

#### 107. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1608-L1615` → after: `L1924-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1924-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1924-L1940) · [Before (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1608-L1615)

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
+     function dO() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function IO(hh, bh, Bh, xh) {
+       const Vh = Math.min(Math.max(0, bh - 1), 6),
+         kh = hh * Math.pow(2, Vh);
+       return Math.round((void 0 === xh ? kh : Math.min(kh, Math.max(xh, hh))) * Bh)
+     }
+     var JO = class {
+       constructor(hh, bh, Bh, xh, Vh) {
+         let kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           Oh = arguments.length > 6 ? arguments[6] : void 0;
+         var vh;
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1617-L1618` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1942-L1943) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(ZB.LogsQueue, [])
```

#### 109. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1620-L1622` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1945-L1946) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1620-L1622)

```diff
-       destroy() {
-         for (const ZZ of this.slots.values()) this.release(ZZ);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 110. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1624-L1684` → after: `L1948-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1948-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1948-L1959) · [Before (L1624-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1624-L1684)

```diff
-       sync(ZZ, fZ) {
-         const {
-           video: QZ
-         } = ZZ;
-         if (QZ.seeking) return;
-         const {
-           playing: aZ,
-           speed: sZ
-         } = this.clock, GZ = aZ && sZ < 16, pZ = function(ZZ) {
-           let {
-             targetS: fZ,
-             currentS: QZ,
-             playing: aZ,
-             speed: sZ,
-             frameDurationS: GZ
-           } = ZZ;
- ... (45 more removed lines; see GitHub link above)
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(hh, bh) {
+         var Bh;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == hh ? void 0 : hh.body)) return;
+         const xh = this._runBeforeSend(hh);
+         if (null === xh) return;
+         if (!xh.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
```

#### 111. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1686-L1690` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1961) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1686-L1690)

```diff
-           segment: ZZ,
-           video: sZ,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
+           record: YO(xh, null !== (Bh = null == bh ? void 0 : bh.context) && void 0 !== Bh ? Bh : this._getContext(), this._logger, null == bh ? void 0 : bh.occurredAtMs)
```

#### 112. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1692-L1708` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1963) · [Before (L1692-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1692-L1708)

```diff
-         return null !== QZ ? this.playBlob(GZ, QZ) : null !== aZ && ("url" in aZ ? sZ.src = aZ.url : this.loadParts(GZ, aZ.partUrls)), sZ.addEventListener("seeked", (() => {
-           if (null !== GZ.seekStartedWallMs) {
-             const ZZ = (this.wallNowMs() - GZ.seekStartedWallMs) / 1e3;
-             this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ZZ), GZ.seekStartedWallMs = null
-           }
-         })), sZ.addEventListener("loadeddata", (() => {
-           this.slots.get(ZZ.sequence) === GZ && this.failed.delete(ZZ.sequence)
-         })), sZ.addEventListener("error", (() => {
-           this.slots.get(ZZ.sequence) === GZ && (console.error(`Replay video segment ${ZZ.sequence} failed to load.`, sZ.error), this.markFailed(ZZ))
-         })), this.watchFrames(GZ), this.element.appendChild(sZ), this.slots.set(ZZ.sequence, GZ), GZ
-       }
-       loadParts(ZZ, fZ) {
-         this.blobs.load(ZZ.segment.sequence, fZ, ZZ.abort.signal).then((fZ => {
-           if (this.slots.get(ZZ.segment.sequence) === ZZ) return null === fZ ? (console.error(`Replay video segment ${ZZ.segment.sequence} has no playable parts.`), void this.markFailed(ZZ.segment)) : void this.playBlob(ZZ, fZ)
-         }), (fZ => {
-           this.slots.get(ZZ.segment.sequence) === ZZ && (console.error(`Replay video segment ${ZZ.segment.sequence} failed to load.`, fZ), this.markFailed(ZZ.segment))
- ... (1 more removed lines; see GitHub link above)
+         this._onReady((() => this._enqueue(Vh)))
```

#### 113. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1710-L1714` → after: `L1965-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1965-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1965-L1977) · [Before (L1710-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1710-L1714)

```diff
-       playBlob(ZZ, fZ) {
-         ZZ.objectUrl = URL.createObjectURL(fZ), ZZ.video.src = ZZ.objectUrl
-       }
-       markFailed(ZZ) {
-         this.failed.add(ZZ.sequence), this.onLoadFailed()
+       _runBeforeSend(hh) {
+         const bh = this._config.beforeSend;
+         if (!bh) return hh;
+         const Bh = mB(bh) ? bh : [bh];
+         let xh = hh;
+         for (const Vh of Bh) try {
+           const hh = Vh(xh);
+           if (!hh) return this._logger.info("Log was rejected in beforeSend function"), null;
+           xh = hh
+         } catch (hh) {
+           return this._logger.error("Error in beforeSend function for log:", hh), null
+         }
+         return xh
```

#### 114. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1716-L1720` → after: `L1979-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1979-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L1979-L2017) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1716-L1720)

```diff
-       showStill(ZZ) {
-         const fZ = null !== ZZ && ZZ.url !== this.failedStillUrl ? ZZ : null;
-         null !== fZ && this.stillImage.getAttribute("src") !== fZ.url && (this.stillImage.src = fZ.url);
-         const QZ = null !== fZ && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         QZ !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", QZ), this.stillShown = QZ)
+       _checkRateLimit() {
+         if (void 0 === this._maxLogsPerInterval) return !0;
+         const hh = Date.now(),
+           bh = hh - this._intervalWindowStart;
+         return this._rateCapWindowMs > bh && bh >= 0 || (this._intervalWindowStart = hh, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`capture … [truncated]
+       }
+       flush() {
+         var hh = this;
+         return eB((function*() {
+           if (!hh._instance.isDisabled) return hh._flushPromise || (hh._flushPromise = hh._flushInner().finally((() => {
+             hh._flushPromise = null
+           }))), hh._flushPromise
+         }))()
+       }
+       _flushInner() {
+         var hh = this;
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1722-L1724` → after: `L2019-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2019-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2019-L2026) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1722-L1724)

```diff
-       show(ZZ) {
-         var fZ;
-         this.shown !== ZZ && (null === (fZ = this.shown) || void 0 === fZ || fZ.video.classList.remove("brv-video-shown"), null === ZZ || void 0 === ZZ || ZZ.video.classList.add("brv-video-shown"), this.shown = ZZ)
+       _persistQueueAdvance(hh) {
+         var bh = this;
+         return eB((function*() {
+           var Bh;
+           const xh = Math.max(0, hh - bh._evictedSinceAdvance),
+             Vh = null !== (Bh = bh._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== Bh ? Bh : [];
+           bh._instance.setPersistedProperty(ZB.LogsQueue, Vh.slice(xh)), yield bh._waitForStoragePersist()
+         }))()
```

#### 116. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1726-L1727` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2028-L2029) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1726-L1727)

```diff
-       evictExcept(ZZ) {
-         for (const [fZ, QZ] of this.slots) ZZ.includes(QZ.segment) || (this.release(QZ), this.slots.delete(fZ))
+       _buildResourceAttributes() {
+         return QO(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 117. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1729-L1730` → after: `L2031-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2031-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2031-L2062) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1729-L1730)

```diff
-       release(ZZ) {
-         this.shown === ZZ && (this.shown = null), ZZ.abort.abort(), ZZ.video.pause(), ZZ.video.removeAttribute("src"), ZZ.video.load(), ZZ.video.remove(), null !== ZZ.objectUrl && URL.revokeObjectURL(ZZ.objectUrl)
+       _enqueue(hh) {
+         var bh;
+         if (this._instance.optedOut) return;
+         const Bh = null !== (bh = this._instance.getPersistedProperty(ZB.LogsQueue)) && void 0 !== bh ? bh : [];
+         this._maxQueueSize > Bh.length || (Bh.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Bh.push(hh), this._instance.setPersistedProperty(ZB.LogsQueue, Bh), this._maxBufferSize > Bh.length || this._retryAfter.isOpen()  … [truncated]
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
+       }
+       _nextFlushDelay() {
+         return Math.max(IO(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _hasQueuedRecords() {
+         const hh = this._instance.getPersistedProperty(ZB.LogsQueue);
+         return !!hh && hh.length > 0
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1732-L1756` → after: `L2064-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2064-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2064-L2071) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1732-L1756)

```diff
-       watchFrames(ZZ) {
-         const {
-           video: fZ
-         } = ZZ;
-         if ("function" !== typeof fZ.requestVideoFrameCallback) return;
-         const QZ = (aZ, sZ) => {
-           if (!this.slots.has(ZZ.segment.sequence)) return;
-           const GZ = fZ.ownerDocument.defaultView,
-             pZ = null === GZ ? 0 : GZ.performance.timeOrigin - performance.timeOrigin,
-             yZ = NQ(ZZ.segment, this.clock.timeAtWall(sZ.expectedDisplayTime + pZ)),
-             rZ = this.lastPresented,
-             NZ = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== rZ && rZ.slot === ZZ && NZ && this.clock.playing && sZ.mediaTime > rZ.mediaTimeS) {
-             const ZZ = Math.abs(function(ZZ, fZ, QZ) {
-               return QZ < ZZ ? 1e3 * (QZ - ZZ) : 1e3 * Math.max(0, QZ - fZ)
-             }(rZ.mediaTimeS, sZ.mediaTime, rZ.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (hh => {
+           this._consecutiveFlushFailures++, this._flushJitter = dO(), this._logger.error("PostHog logs flush failed:", hh)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+         }))
```

#### 119. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1759-L1798` → after: `L2079-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2079-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2079-L2099) · [Before (L1759-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1759-L1798)

```diff
-     const KQ = 1 / 30,
-       vQ = ["#noa-canvas", "#noa-container"];
-     class uQ {
-       constructor(ZZ, fZ) {
-         var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
-         let gZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.oC);
-           const ZZ = performance.now();
-           this.applySkips();
-           const fZ = this.clock.timeMs();
-           this.annotations.update(fZ, this.clock.speed), this.videoLayer.update(fZ), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(fZ)) : this.domLayer.update(fZ, this.clock.playing, ZZ);
-           const QZ = this.getState();
-           (null === this.lastState || function(ZZ, fZ) {
-             return Object.keys(ZZ).some((QZ => "positionMs" === QZ ? Math.floor(ZZ.positionMs / 1e3) !== Math.floor(fZ.positionMs / 1e3) : ZZ[QZ] !== fZ[QZ]))
-           }(QZ, this.lastState)) && this.emitState(QZ)
- ... (24 more removed lines; see GitHub link above)
+ 
+     function NO(hh, bh, Bh, xh) {
+       let Vh = "";
+       return xh && (Vh = Object.keys(xh).sort().map((hh => `${JSON.stringify(hh)}:${JSON.stringify(xh[hh])}`)).join(",")), `${hh}\0${bh}\0${null!=Bh?Bh:""}\0${Vh}`
+     }
+     var gO = class {
+       constructor(hh, bh, Bh) {
+         this._instance = hh, this._config = bh, this._logger = Bh, this._series = new Map, this._flushTimer = new pO((() => this.flush().catch((hh => {
+           this._logger.error("Metrics flush failed:", hh)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new OV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
+       }
+       count(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Bh = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: hh,
+ ... (5 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1800-L1801` → after: `L2101-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2101-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2101-L2108) · [Before (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1800-L1801)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       gauge(hh, bh, Bh) {
+         this._capture({
+           name: hh,
+           type: "gauge",
+           value: bh,
+           unit: null == Bh ? void 0 : Bh.unit,
+           attributes: null == Bh ? void 0 : Bh.attributes
+         })
```

#### 121. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1803-L1804` → after: `L2110-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2110-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2110-L2117) · [Before (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1803-L1804)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
+       histogram(hh, bh, Bh) {
+         this._capture({
+           name: hh,
+           type: "histogram",
+           value: bh,
+           unit: null == Bh ? void 0 : Bh.unit,
+           attributes: null == Bh ? void 0 : Bh.attributes
+         })
```

#### 122. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1806-L1807` → after: `L2119-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2119-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2119-L2167) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1806-L1807)

```diff
-       get frames() {
-         return this.annotations.frames
+       flush() {
+         var hh = this;
+         const bh = this._flushPromise,
+           Bh = function() {
+             var Bh = eB((function*() {
+               bh && (yield bh.catch((() => {}))), yield hh._doFlush()
+             }));
+             return function() {
+               return Bh.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === Bh && (this._flushPromise = null)
+           }));
+         return this._flushPromise = Bh, Bh
+       }
+       drainWindow() {
+ ... (33 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1809-L1810` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2169-L2170) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1809-L1810)

```diff
-       get input() {
-         return this.annotations.input
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 124. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1812-L1814` → after: `L2172-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2172-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2172-L2196) · [Before (L1812-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1812-L1814)

```diff
-       subscribe(ZZ) {
-         return this.listeners.add(ZZ), ZZ(this.getState()), () => {
-           this.listeners.delete(ZZ)
+       _fold(hh, bh) {
+         switch (hh.type) {
+           case "count":
+             var Bh;
+             hh.total = (null !== (Bh = hh.total) && void 0 !== Bh ? Bh : 0) + bh;
+             break;
+           case "gauge":
+             hh.last = bh;
+             break;
+           case "histogram": {
+             hh.hist || (hh.hist = {
+               count: 0,
+               sum: 0,
+               min: bh,
+               max: bh,
+               bucketCounts: new Array(SO.length + 1).fill(0)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1817-L1827` → after: `L2199-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2199-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2199-L2328) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1817-L1827)

```diff
-       getState() {
-         const ZZ = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(ZZ),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(ZZ),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       _runBeforeSend(hh) {
+         const bh = this._config.beforeSend;
+         if (!bh) return hh;
+         const Bh = mB(bh) ? bh : [bh];
+         let xh = hh;
+         for (const Vh of Bh) try {
+           const hh = Vh(xh);
+           if (!hh) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           xh = hh
+         } catch (hh) {
+           return this._logger.error("Error in beforeSend function for metric:", hh), null
+         }
+         return xh
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+ ... (114 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1830-L1831` → after: `L2331-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2331-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2331-L2463) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+     };
+     const FO = function(hh) {
+         let {
+           debugEnabled: bh
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Bh = {
+           _log(Bh) {
+             let xh;
+             try {
+               xh = typeof window > "u" ? void 0 : window
+             } catch (hh) {
+               return
+             }
+             for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
+             xh && (Vh.DEBUG || xh.POSTHOG_DEBUG || bh) && !iB(xh.console) && xh.console && ("__rrweb_original__" in xh.console[Bh] ? xh.console[Bh].__rrweb_original__ : xh.console[Bh])(hh, ...Oh)
+           },
+ ... (117 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1833-L1834` → after: `L2465-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2465-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2465-L2538) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+     };
+     Math.trunc || (Math.trunc = function(hh) {
+       return 0 > hh ? Math.ceil(hh) : Math.floor(hh)
+     }), Number.isInteger || (Number.isInteger = function(hh) {
+       return dB(hh) && isFinite(hh) && Math.floor(hh) === hh
+     });
+     var EO = class hh {
+         constructor(hh) {
+           if (this.bytes = hh, 16 !== hh.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(bh, Bh, xh, Vh) {
+           if (!Number.isInteger(bh) || !Number.isInteger(Bh) || !Number.isInteger(xh) || !Number.isInteger(Vh) || 0 > bh || 0 > Bh || 0 > xh || 0 > Vh || bh > 0xffffffffffff || Bh > 4095 || xh > 1073741823 || Vh > 4294967295) throw new RangeError("invalid field value");
+           const kh = new Uint8Array(16);
+           return kh[0] = bh / Math.pow(2, 40), kh[1] = bh / Math.pow(2, 32), kh[2] = bh / Math.pow(2, 24), kh[3] = bh / Math.pow(2, 16), kh[4] = bh / 256, kh[5] = bh, kh[6] = 112 | Bh >>> 8, kh[7] = Bh, kh[8] = 128 | xh >>> 24, kh[9] = xh >>> 16, kh[10] = xh >>> 8, kh[11] = xh, k … [truncated]
+         }
+         toString() {
+ ... (58 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1836-L1837` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2540-L2541) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 129. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1839-L1840` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2543-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2543-L2621) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+     };
+     let Bv;
+     const xv = () => Vv().toString(),
+       Vv = () => (Bv || (Bv = new uO)).generate();
+     let kv = "";
+     const Ov = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let vv = null;
+     const Zv = {
+       _is_supported() {
+         if (!LB(vv)) return vv;
+         if (vv = !1, ub) try {
+           const hh = `__ph_cookie_support_${xv()}`;
+           Zv._set(hh, "xyz"), vv = '"xyz"' === MO(hh), Zv._remove(hh)
+         } catch (xh) {
+           vv = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1842-L1843` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2623-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2623-L2779) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+     };
+     let Rv = null;
+     const nv = {
+         _is_supported() {
+           if (!LB(Rv)) return Rv;
+           let hh = !0;
+           if (iB(Ab)) hh = !1;
+           else try {
+             const bh = "__mplssupport__";
+             nv._set(bh, "xyz"), '"xyz"' !== nv._get(bh) && (hh = !1), nv._remove(bh)
+           } catch (Vh) {
+             hh = !1
+           }
+           return hh || sO.error("localStorage unsupported; falling back to cookie store"), Rv = hh, hh
+         },
+         _error(hh) {
+ ... (141 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1845-L1846` → after: `L2781-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2781-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2781-L2784) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+     };
+     var Qv = class {
+       constructor(hh) {
+         this._instance = hh
```

#### 132. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1848-L1849` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2786-L2787) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1848-L1849)

```diff
-       seekToPosition(ZZ) {
-         this.seekToTime(this.timeline.toTime(ZZ))
+       get _config() {
+         return this._instance.config
```

#### 133. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1851-L1852` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2789-L2790) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1851-L1852)

```diff
-       seekBy(ZZ) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ZZ)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 134. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1854-L1855` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2792-L2793) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1854-L1855)

```diff
-       stepFrame(ZZ) {
-         this.clock.pause(), this.seekBy(ZZ * KQ * 1e3)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 135. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1857-L1859` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2795-L2796) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1857-L1859)

```diff
-       setSpeed(ZZ) {
-         var fZ;
-         this.clock.setSpeed(ZZ), null === (fZ = this.domLayer) || void 0 === fZ || fZ.setSpeed(ZZ), this.emit()
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 136. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1861-L1862` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2798-L2799) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1861-L1862)

```diff
-       setSkipInactive(ZZ) {
-         this.skipInactive = ZZ, this.emit()
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 137. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1864-L1867` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2801-L2802) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1864-L1867)

```diff
-       goToChapter(ZZ) {
-         const fZ = this.clock.timeMs(),
-           QZ = 1 === ZZ ? this.chapters.find((ZZ => ZZ.startMs > fZ + 500)) : this.chapters.findLast((ZZ => ZZ.startMs < fZ - 2e3));
-         void 0 !== QZ && this.seekToTime(QZ.startMs)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 138. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1869-L1871` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2804-L2805) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1869-L1871)

```diff
-       destroy() {
-         var ZZ;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       optInOut(hh) {
+         this.JBh._set(this._storageKey, hh ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 139. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1873-L1874` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2807-L2808) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1873-L1874)

```diff
-       getNotice(ZZ) {
-         return this.annotations.isHiddenAt(ZZ) ? "tabHidden" : this.videoLayer.failedAt(ZZ) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ZZ) ? "videoGap" : null : "nothingToShow"
+       reset() {
+         this.JBh._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 140. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1876-L1891` → after: `L2810-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2810-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2810-L2831) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1876-L1891)

```diff
-       applySkips() {
-         var ZZ;
-         if (!this.clock.playing) return;
-         const fZ = this.clock.timeMs(),
-           QZ = this.timeline.nextPlayableTime(fZ);
-         if (null === QZ) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const aZ = this.skipInactive ? this.annotations.inactiveRanges.find((ZZ => QZ >= ZZ.startMs && QZ < ZZ.endMs - 500)) : void 0,
-           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.endMs) && void 0 !== ZZ ? ZZ : QZ;
-         sZ !== fZ && this.seekToTime(sZ)
-       }
-       seekToTime(ZZ) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ZZ))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var ZZ;
-         null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.sync(this.clock.timeMs(), this.clock.playing)
+       get _storageKey() {
+         const {
+           token: hh,
+           opt_out_capturing_cookie_prefix: bh,
+           consent_persistence_name: Bh
+         } = this._instance.config;
+         return Bh || (bh ? bh + hh : "__ph_opt_in_out_" + hh)
+       }
+       get _storedConsent() {
+         const hh = this.JBh._get(this._storageKey);
+         return cB(hh) ? 1 : WB(DB, hh) ? 0 : -1
+       }
+       get JBh() {
+         const hh = this._config.opt_out_capturing_persistence_type,
+           bh = "localStorage" === hh ? nv : Zv,
+           Bh = bh._is_supported() ? bh : Cv;
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1893-L1894` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2833-L2834) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _getDnt() {
+         return !!this._config.respect_dnt && [null == Eb ? void 0 : Eb.doNotTrack, null == Eb ? void 0 : Eb.msDoNotTrack, vB.doNotTrack, null == Eb ? void 0 : Eb.globalPrivacyControl].some((hh => cB(hh)))
```

#### 142. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1896-L1898` → after: `L2836-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2836-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2836-L2846) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1896-L1898)

```diff
-       emitState(ZZ) {
-         this.lastState = ZZ;
-         for (const fZ of this.listeners) fZ(ZZ)
+     };
+ 
+     function Lv(hh, bh) {
+       var Bh;
+       const xh = null == hh || null === (Bh = hh.config) || void 0 === Bh ? void 0 : Bh.get_current_url;
+       if (!wB(xh)) return bh;
+       try {
+         const hh = xh(bh);
+         return YB(hh) && hh ? hh : bh
+       } catch (hh) {
+         return sO.error("Error in get_current_url, falling back to window.location.href", hh), bh
```

#### 143. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1905-L1913` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2851-L2852) · [Before (L1905-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1905-L1913)

```diff
-       let {
-         label: fZ,
-         held: QZ,
-         wide: aZ = !1
-       } = ZZ;
-       return (0, qZ.jsx)("span", {
-         className: `brv-key${QZ?" brv-key-held":""}${aZ?" brv-key-wide":""}`,
-         children: fZ
-       })
+       var bh;
+       return hh instanceof Element && ("__POSTHOG_TOOLBAR__" === hh.id || !!(null === (bh = hh.closest) || void 0 === bh ? void 0 : bh.call(hh, ".toolbar-global-fade-container")))
```

#### 144. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1927-L1978` → after: `L2856-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2856-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2856-L2860) · [Before (L1927-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1927-L1978)

```diff
-       const [fZ, QZ] = (0, aZ.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, aZ.useEffect)((() => {
-         let fZ = 0,
-           aZ = "";
-         const sZ = () => {
-           fZ = requestAnimationFrame(sZ);
-           const GZ = ZZ.timeline.toTime(ZZ.getPositionMs()),
-             {
-               actions: pZ,
-               keys: yZ
-             } = ZZ.input,
-             CZ = function(ZZ, fZ) {
-               const QZ = NZ(ZZ, fZ);
- ... (36 more removed lines; see GitHub link above)
+       return !!hh && 1 === hh.nodeType
+     }
+ 
+     function Iv(hh, bh) {
+       return !!hh && !!hh.tagName && hh.tagName.toLowerCase() === bh.toLowerCase()
```

#### 145. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1982-L2053` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2864) · [Before (L1982-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L1982-L2053)

```diff
-       let {
-         controller: fZ,
-         labels: QZ
-       } = ZZ;
-       const {
-         bits: aZ,
-         presses: sZ
-       } = nQ(fZ), GZ = ZZ => function(ZZ, fZ) {
-         return 0 !== (ZZ & 1 << pZ.indexOf(fZ))
-       }(aZ, ZZ);
-       return (0, qZ.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, qZ.jsx)("div", {
-           className: "brv-input-slot",
-           children: sZ.map((ZZ => {
- ... (56 more removed lines; see GitHub link above)
+       return !!hh && 3 === hh.nodeType
```

#### 146. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2075-L2084` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2868) · [Before (L2075-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2075-L2084)

```diff
-       let {
-         path: fZ
-       } = ZZ;
-       return (0, qZ.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, qZ.jsx)("path", {
-           d: fZ
-         })
-       })
+       return !!hh && 11 === hh.nodeType && dv(hh.host)
```

#### 147. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2093-L2105` → after: `L2872-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2872-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2872-L2881) · [Before (L2093-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2093-L2105)

```diff
-       let {
-         label: fZ,
-         onClick: QZ,
-         children: aZ
-       } = ZZ;
-       return (0, qZ.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: fZ,
-         "aria-label": fZ,
-         onClick: QZ,
-         children: aZ
-       })
+       return hh ? TB(hh).split(/\s+/) : []
+     }
+ 
+     function Nv(hh, bh) {
+       const Bh = function(hh) {
+         var bh;
+         const Bh = null == Ab || null === (bh = Ab.location) || void 0 === bh ? void 0 : bh.href;
+         return iB(Bh) ? void 0 : Lv(hh, Bh)
+       }(bh);
+       return !!(Bh && hh && hh.some((hh => Bh.match(hh))))
```

#### 148. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2109-L2112` → after: `L2885-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2885-L2896) · [Before (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2109-L2112)

```diff
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === ZZ ? document.exitFullscreen() : ZZ.requestFullscreen()).catch((ZZ => {
-         console.warn("Couldn't toggle fullscreen.", ZZ)
-       }))
+       let bh = "";
+       switch (typeof hh.className) {
+         case "string":
+           bh = hh.className;
+           break;
+         case "object":
+           bh = (hh.className && "baseVal" in hh.className ? hh.className.baseVal : null) || hh.getAttribute("class") || "";
+           break;
+         default:
+           bh = ""
+       }
+       return av(bh)
```

#### 149. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2116-L2347` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2900) · [Before (L2116-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2116-L2347)

```diff
-       let {
-         data: fZ,
-         className: QZ,
-         autoPlay: sZ = !1,
-         options: GZ,
-         labels: pZ = cQ,
-         onController: yZ
-       } = ZZ;
-       const rZ = (0, aZ.useRef)(null),
-         NZ = (0, aZ.useRef)(null),
-         gZ = (0, aZ.useRef)(GZ);
-       gZ.current = GZ;
-       const IZ = (0, aZ.useRef)(sZ);
-       IZ.current = sZ;
-       const CZ = (0, aZ.useRef)(yZ);
-       CZ.current = yZ;
- ... (216 more removed lines; see GitHub link above)
+       return pB(hh) ? null : TB(hh).split(/(\s+)/).filter((hh => TZ(hh))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2353-L2358` → after: `L2904-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2904-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2904-L2975) · [Before (L2353-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2353-L2358)

```diff
-       let {
-         gameAnalyticsId: fZ,
-         recordingId: QZ,
-         userContext: sZ,
-         autoPlay: GZ
-       } = ZZ;
+       let bh = "";
+       return VZ(hh) && !kZ(hh) && hh.childNodes && hh.childNodes.length && cO(hh.childNodes, (function(hh) {
+         var Bh;
+         Jv(hh) && hh.textContent && (bh += null !== (Bh = Fv(hh.textContent)) && void 0 !== Bh ? Bh : "")
+       })), TB(bh)
+     }
+ 
+     function qv(hh) {
+       var bh;
+       return iB(hh.target) ? hh.srcElement || null : (null === (bh = hh.target) || void 0 === bh ? void 0 : bh.shadowRoot) ? hh.composedPath()[0] || null : hh.target || null
+     }
+     const zv = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function cv(hh, bh) {
+       const Bh = hh.matches || hh.matchesSelector || hh.msMatchesSelector || hh.mozMatchesSelector || hh.webkitMatchesSelector || hh.oMatchesSelector;
+       try {
+ ... (56 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2360-L2386` → after: `L2977-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2977-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2977-L2988) · [Before (L2360-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2360-L2386)

```diff
-         t: pZ
-       } = (0, AZ.J)(), [yZ, rZ] = (0, aZ.useState)({
-         status: "loading"
-       }), [NZ, gZ] = (0, aZ.useState)(0), IZ = (0, aZ.useMemo)((() => function(ZZ) {
-         return {
-           play: ZZ("studio:replayPlay"),
-           pause: ZZ("studio:replayPause"),
-           speed: ZZ("studio:replaySpeed"),
-           skipInactive: ZZ("studio:replaySkipIdle"),
-           fullscreen: ZZ("studio:replayFullscreen"),
-           tabHidden: ZZ("studio:replayTabHidden"),
-           videoFailed: ZZ("studio:replayVideoFailed"),
-           nothingToShow: ZZ("studio:replayNothingToShow"),
-           videoGap: ZZ("studio:replayVideoGap"),
-           error: ZZ("general:error"),
-           graphicsCrash: ZZ("studio:replayMarkerGraphicsCrash"),
- ... (11 more removed lines; see GitHub link above)
+         targetElementList: vh
+       } = xZ(hh, !1);
+       return !(xh && function(hh, bh) {
+         let Bh, {
+           safeText: xh,
+           ariaLabel: Vh
+         } = bh;
+         if (!0 === hh) Bh = Gv;
+         else {
+           if (!mB(hh)) return !1;
+           if (hh.length > Pv) return sO.error(`[PostHog] content_ignorelist array cannot exceed ${Pv} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           Bh = hh.map((hh => hh.toLowerCase()))
```

#### 152. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2388-L2398` → after: `L2990-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2990-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L2990-L3001) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2388-L2398)

```diff
-       }(pZ)), [pZ]), CZ = (0, aZ.useMemo)((() => ({
-         resourceHosts: MQ,
-         loadTelemetryChunk: MZ.x,
-         refreshUrls: async () => (0, MZ.q)(await eQ.d.getReplay(sZ, fZ, QZ)),
-         segmentUrls: {
-           load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, ZZ, [])).videoSegments,
-           maxSequences: dZ.e
-         },
-         telemetryUrls: {
-           load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, [], ZZ)).telemetrySegments,
-           maxSequences: dZ.k
+         return Bh.some((hh => Av(xh, hh) || Av(Vh, hh)))
+       }(xh, function(hh, bh) {
+         for (const Bh of bh)
+           if (Mv(Bh)) return Ev(Bh);
+         for (const Bh of bh) {
+           try {
+             if ("pointer" !== (null == Ab ? void 0 : Ab.getComputedStyle(Bh).getPropertyValue("cursor"))) break
+           } catch (hh) {
+             break
+           }
+           const bh = Ev(Bh);
+           if (bh.safeText || bh.ariaLabel) return bh
```

#### 153. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2400-L2401` → after: `L3003-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3003-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3003-L3011) · [Before (L2400-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2400-L2401)

```diff
-       })), [fZ, QZ]);
-       return (0, aZ.useEffect)((() => {
+         return Ev(hh)
+       }(hh, vh)) || Dv(vh, Bh))
+     }
+     const BZ = hh => !hh || Iv(hh, "html") || !dv(hh),
+       xZ = (hh, bh) => {
+         if (!Ab || BZ(hh)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
```

#### 154. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2403-L2425` → after: `L3013-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3013-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3013-L3018) · [Before (L2403-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2403-L2425)

```diff
-         return rZ({
-           status: "loading"
-         }), (0, MZ.y)({
-           getReplay: () => eQ.d.getReplay(sZ, fZ, QZ),
-           loadDomEvents: MZ.u,
-           onPreparing: () => {
-             rZ({
-               status: "preparing"
-             })
-           },
-           wait: ZZ => new Promise((fZ => {
-             setTimeout(fZ, ZZ)
-           })),
-           isCancelled: () => ZZ
-         }).then((fZ => {
-           if (!ZZ && null !== fZ) {
- ... (7 more removed lines; see GitHub link above)
+         const xh = [hh];
+         let Vh = hh;
+         for (; Vh.parentNode && !Iv(Vh, "body");) {
+           if (Sv(Vh.parentNode)) {
+             xh.push(Vh.parentNode.host), Vh = Vh.parentNode.host;
+             continue
```

#### 155. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2427-L2455` → after: `L3020-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3020-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3020-L3052) · [Before (L2427-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2427-L2455)

```diff
-         })).catch((fZ => {
-           console.error("Failed to load studio replay", fZ), ZZ || rZ({
-             status: "error",
-             message: (0, MZ.m)(fZ, pZ("studio:replayLoadFailed"))
-           })
-         })), () => {
-           ZZ = !0
-         }
-       }), [fZ, QZ, NZ]), "loading" === yZ.status ? (0, qZ.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, qZ.jsx)(SZ.d, {})
-       }) : "preparing" === yZ.status ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, qZ.jsx)(SZ.d, {}), pZ("studio:replayPreparing")]
-       }) : "error" === yZ.status ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+           const kh = jv(Vh);
+           if (!kh) break;
+           if (bh || zv.indexOf(kh.tagName.toLowerCase()) > -1) Bh = !0;
+           else try {
+             const hh = Ab.getComputedStyle(kh);
+             hh && "pointer" === hh.getPropertyValue("cursor") && (Bh = !0)
+           } catch (hh) {}
+           xh.push(kh), Vh = kh
+         }
+         return {
+           parentIsUsefulElement: Bh,
+           targetElementList: xh
+         }
+       };
+ 
+     function VZ(hh) {
+ ... (17 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2459-L2476` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3056) · [Before (L2459-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2459-L2476)

```diff
-       let {
-         onPlay: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, AZ.J)();
-       return (0, qZ.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": QZ("general:play"),
-         onClick: fZ,
-         children: (0, qZ.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, qZ.jsx)(eZ.d, {
-             name: "play"
-           })
- ... (2 more removed lines; see GitHub link above)
+       return !!(Iv(hh, "input") && !["button", "checkbox", "submit", "reset"].includes(hh.type) || Iv(hh, "select") || Iv(hh, "textarea") || "true" === hh.getAttribute("contenteditable"))
```

#### 157. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2478-L2504` → after: `L3058-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3058-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3058-L3063) · [Before (L2478-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2478-L2504)

```diff
-     var EQ = QZ(1581);
-     const tQ = MZ.L.replay,
-       iQ = MZ.L.filters,
-       HQ = MZ.L.endedAt,
-       PQ = {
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
-       UQ = {
- ... (11 more removed lines; see GitHub link above)
+     const OZ = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       vZ = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       ZZ = [16, 15, 14, 13],
+       RZ = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       nZ = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       oZ = /[0-9A-Za-z_]/;
```

#### 158. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2507-L2536` → after: `L3066-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3066-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3066-L3072) · [Before (L2507-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2507-L2536)

```diff
-       let {
-         item: fZ,
-         selected: QZ,
-         onSelect: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, AZ.J)(), pZ = (0, MZ.o)(fZ);
-       return (0, qZ.jsxs)("button", {
-         type: "button",
-         className: GZ()("StudioReplayListItem", {
-           StudioReplayListItemSelected: QZ
-         }),
-         onClick: aZ,
-         children: [(0, qZ.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let bh = 0,
+         Bh = !1;
+       for (let xh = hh.length - 1; xh >= 0; xh--) {
+         let Vh = hh.charCodeAt(xh) - 48;
+         Bh && (Vh *= 2, Vh > 9 && (Vh -= 9)), bh += Vh, Bh = !Bh
+       }
+       return bh % 10 == 0
```

#### 159. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2540-L2564` → after: `L3076-L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3076-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3076-L3106) · [Before (L2540-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2540-L2564)

```diff
-       let {
-         gameAnalyticsId: fZ,
-         userContext: QZ,
-         availability: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, AZ.J)();
-       return "on" === aZ ? (0, qZ.jsx)(DQ, {
-         gameAnalyticsId: fZ,
-         userContext: QZ
-       }) : "failed" === aZ ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, qZ.jsx)(eZ.d, {
-           name: "face-dizzy"
-         }), sZ("studio:replaysStartFailed"), (0, qZ.jsx)(LZ.U, {
- ... (9 more removed lines; see GitHub link above)
+       let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (pB(hh)) return !1;
+       if (YB(hh)) {
+         if (hh = TB(hh), bh ? OZ.test((hh || "").replace(/[- ]/g, "")) : function(hh) {
+             let bh;
+             for (vZ.lastIndex = 0; bh = vZ.exec(hh);) {
+               const hh = bh[2];
+               if (!hh) continue;
+               const Bh = hh.replace(/[- ]/g, "");
+               for (let bh = 0; Bh.length > bh; bh++)
+                 for (const hh of ZZ) {
+                   const xh = bh + hh;
+                   if (Bh.length >= xh) {
+                     const hh = Bh.slice(bh, xh);
+                     if (OZ.test(hh) && WZ(hh)) return !0
+                   }
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2568-L2599` → after: `L3110-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3110-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3110-L3112) · [Before (L2568-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2568-L2599)

```diff
-       var fZ, QZ;
-       let {
-         gameAnalyticsId: sZ,
-         userContext: pZ
-       } = ZZ;
-       const {
-         t: yZ
-       } = (0, AZ.J)(), rZ = function(ZZ, fZ) {
-         const {
-           t: QZ
-         } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)({
-           status: "loading"
-         });
-         return (0, aZ.useEffect)((() => {
-           let aZ = !1;
-           return GZ({
- ... (16 more removed lines; see GitHub link above)
+       let bh = sv(hh);
+       return bh = `${bh} ${tZ(hh)}`.trim(), TZ(bh) ? bh : ""
+     }
```

#### 161. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2601-L2605` → after: `L3114-L3165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3114-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3114-L3165) · [Before (L2601-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2601-L2605)

```diff
-       function EZ(ZZ) {
-         ZZ === hZ && ZZ === zZ || (dZ.current = null, bZ.current = !0, JZ(!0), oZ(ZZ), gZ((fZ => {
-           (0, WZ.i)(fZ, tQ, ZZ)
-         }), {
-           push: !0
+     function tZ(hh) {
+       let bh = "";
+       return hh && hh.childNodes && hh.childNodes.length && cO(hh.childNodes, (function(hh) {
+         var Bh;
+         if (hh && "span" === (null === (Bh = hh.tagName) || void 0 === Bh ? void 0 : Bh.toLowerCase())) try {
+           const Bh = sv(hh);
+           bh = `${bh} ${Bh}`.trim(), hh.childNodes && hh.childNodes.length && (bh = `${bh} ${tZ(hh)}`.trim())
+         } catch (hh) {
+           sO.error("[AutoCapture]", hh)
+         }
+       })), bh
+     }
+ 
+     function fZ(hh) {
+       return hh.replace(/"|\\"/g, '\\"')
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2609-L2612` → after: `L3183-L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L3183-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/336.js#L3183-L3250) · [Before (L2609-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/336.js#L2609-L2612)

```diff
-       function tZ(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         zZ !== hZ && (dZ.current = zZ), gZ((QZ => {
-           (0, WZ.i)(QZ, tQ, zZ), (0, WZ.i)(QZ, iQ, (0, MZ.g)(ZZ)), fZ && (0, WZ.i)(QZ, HQ, null)
+     function iZ(hh, bh) {
+       let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const xh = hh.config.segment;
+       if (!xh) return bh();
+       const {
+         analytics: Vh,
+         filterProperties: kh
+       } = (hh => wB(hh.register))(Oh = xh) ? {
+         analytics: Oh
+       } : Oh;
+       var Oh;
+       ! function(hh, bh, Bh, xh) {
+         const Vh = bh => {
+             const Vh = () => bh.anonymousId() || xv();
+             hh.config.get_device_id = Vh, xh && bh.id() && (hh.register({
+               distinct_id: bh.id(),
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L4-L6) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L5-L10)

```diff
-   44380: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => tp,
-       e: () => ip,
-       g: () => Hp,
-       k: () => Kr
+   43416: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       playDocsSound: () => Zh
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L12-L8385` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L8-L11) · [Before (L12-L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L12-L8385)

```diff
-     var aZ, sZ = Object.defineProperty,
-       GZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? sZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
-       pZ = Object.defineProperty,
-       yZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? pZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
-       rZ = (ZZ => (ZZ[ZZ.Document = 0] = "Document", ZZ[ZZ.DocumentType = 1] = "DocumentType", ZZ[ZZ.Element = 2] = "Element", ZZ[ZZ.Text = 3] = "Text", ZZ[ZZ.CDATA = 4] = "CDATA", ZZ[ZZ.Comment = 5] = "Comment", ZZ))(rZ || {});
-     const NZ = {
- ... (8358 more removed lines; see GitHub link above)
+     var xh = Bh(8465),
+       Vh = Bh(14148),
+       kh = Bh(1473),
+       Oh = Bh(14134);
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8490-L8530` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L14-L19) · [Before (L8490-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L8490-L8530)

```diff
-     function Jy(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = [],
-         yZ = Object.getOwnPropertyNames(ZZ);
-       for (const rZ of yZ)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(rZ)) try {
-           if ("function" !== typeof ZZ[rZ]) continue;
-           const yZ = fp(ZZ, rZ, (function(ZZ) {
-             return function() {
-               for (var pZ = arguments.length, yZ = new Array(pZ), NZ = 0; NZ < pZ; NZ++) yZ[NZ] = arguments[NZ];
-               const gZ = ZZ.apply(this, yZ);
-               if (qy(gZ, GZ, this), "tagName" in this.canvas && !Cp(this.canvas, aZ, sZ, !0)) {
-                 const ZZ = hy(yZ, GZ, this),
-                   aZ = {
-                     type: fZ,
-                     property: rZ,
-                     args: ZZ
- ... (25 more removed lines; see GitHub link above)
+     function Zh(hh, bh, Bh, Zh, Rh) {
+       let nh, oh = 0;
+       if (bh) nh = new xh.Howl({
+         src: [`${kh.clientSideServerUrls.staticUrl}/sounds/music/${hh}.mp3`],
+         html5: !0,
+         volume: Bh
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8532-L8901` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L21-L32) · [Before (L8532-L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L8532-L8901)

```diff
- 
-     function Ay(ZZ) {
-       let fZ;
-       try {
-         if (fZ = by && (self.URL || self.webkitURL).createObjectURL(by), !fZ) throw "";
-         const QZ = new Worker(fZ, {
-           name: null == ZZ ? void 0 : ZZ.name
-         });
-         return QZ.addEventListener("error", (() => {
-           (self.URL || self.webkitURL).revokeObjectURL(fZ)
-         })), QZ
-       } catch (QZ) {
-         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(cy), {
-           name: null == ZZ ? void 0 : ZZ.name
-         })
-       } finally {
- ... (354 more removed lines; see GitHub link above)
+       else {
+         const bh = (0, Vh.r)(hh);
+         oh = bh.ms / 1e3, nh = vh.get(hh), nh || (nh = new xh.Howl({
+           src: [...bh.src],
+           volume: 1
+         }), vh.set(hh, nh))
+       }
+       const Wh = bh ? nh.play() : nh.play(Oh.c);
+       (0, Oh.f)(nh, Bh, Wh), Zh > 0 && nh.seek(Zh, Wh);
+       const Th = () => {
+         const hh = nh.duration();
+         return bh || hh > 0 ? hh : oh
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8904-L8910` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L36) · [Before (L8904-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L8904-L8910)

```diff
-           ey({
-             type: tp.IncrementalSnapshot,
-             data: {
-               source: ip.Mutation,
-               ...ZZ
-             }
-           })
+           Hh || (Hh = !0, nh.off("play", fh, Wh), nh.off("end", Xh, Wh), nh.off("loaderror", mh), nh.off("playerror", Kh, Wh), bh && nh.unload(), Rh.onEnd(hh))
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8912-L8980` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L38-L39) · [Before (L8912-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L8912-L8980)

```diff
-         YZ = ZZ => ey({
-           type: tp.IncrementalSnapshot,
-           data: {
-             source: ip.Scroll,
-             ...ZZ
-           }
-         }),
-         OZ = ZZ => ey({
-           type: tp.IncrementalSnapshot,
-           data: {
-             source: ip.CanvasMutation,
-             ...ZZ
-           }
-         }),
-         FZ = new Sy({
-           mutationCb: DZ,
- ... (53 more removed lines; see GitHub link above)
+         fh = () => {
+           Rh.onPlay(Th())
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8982-L9261` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L41-L42) · [Before (L8982-L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L8982-L9261)

```diff
-         mirror: Ey
-       });
-       My = function() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!JZ) return;
-         ey({
-           type: tp.Meta,
-           data: {
-             href: window.location.href,
-             width: gp(),
-             height: Np()
-           }
-         }, ZZ), FZ.reset(), mZ.init(), xp.forEach((ZZ => ZZ.lock()));
-         const fZ = function(ZZ, fZ) {
-           const {
-             mirror: QZ = new WZ,
- ... (264 more removed lines; see GitHub link above)
+         Xh = () => {
+           th(!1)
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L9263-L11197` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L44-L48) · [Before (L9263-L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L9263-L11197)

```diff
-         sZ = ZZ.performance && ZZ.performance.now ? ZZ.performance.now.bind(ZZ.performance) : Date.now;
-       const GZ = (pZ = ZZ.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(pZ) ? 1 : 0);
-       var pZ;
- 
-       function yZ(ZZ, fZ) {
-         this.scrollLeft = ZZ, this.scrollTop = fZ
-       }
- 
-       function rZ(ZZ) {
-         if (null === ZZ || "object" !== typeof ZZ || void 0 === ZZ.behavior || "auto" === ZZ.behavior || "instant" === ZZ.behavior) return !0;
-         if ("object" === typeof ZZ && "smooth" === ZZ.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + ZZ.behavior + " is not a valid value for enumeration ScrollBehavior.")
-       }
- 
-       function NZ(ZZ, fZ) {
-         return "Y" === fZ ? ZZ.clientHeight + GZ < ZZ.scrollHeight : "X" === fZ ? ZZ.clientWidth + GZ < ZZ.scrollWidth : void 0
- ... (1919 more removed lines; see GitHub link above)
+         Kh = (bh, Bh) => {
+           console.error(`Could not play docs sound ${hh}`, Bh), th(!0)
+         },
+         mh = (Bh, xh) => {
+           bh || vh.get(hh) !== nh || (vh.delete(hh), nh.unload()), Kh(Bh, xh)
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L11199-L11239` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/337.js#L50-L71) · [Before (L11199-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/337.js#L11199-L11239)

```diff
-         this.tailPositions.push(ZZ), GZ(), setTimeout((() => {
-           this.tailPositions = this.tailPositions.filter((fZ => fZ !== ZZ)), GZ()
-         }), sZ / this.speedService.state.context.timer.speed)
-       }
-       hoverElements(ZZ) {
-         var fZ;
-         null == (fZ = this.lastHoveredRootNode || this.iframe.contentDocument) || fZ.querySelectorAll(".\\:hover").forEach((ZZ => {
-           ZZ.classList.remove(":hover")
-         })), this.lastHoveredRootNode = ZZ.getRootNode();
-         let QZ = ZZ;
-         for (; QZ;) QZ.classList && QZ.classList.add(":hover"), QZ = QZ.parentElement
-       }
-       isUserInteraction(ZZ) {
-         return ZZ.type === tp.IncrementalSnapshot && (ZZ.data.source > ip.Mutation && ZZ.data.source <= ip.Input)
-       }
-       backToNormal() {
- ... (25 more removed lines; see GitHub link above)
+       return nh.on("play", fh, Wh), nh.once("end", Xh, Wh), nh.once("loaderror", mh), nh.once("playerror", Kh, Wh), {
+         pause: () => {
+           nh.pause(Wh)
+         },
+         resume: () => {
+           nh.play(Wh)
+         },
+         seek: hh => {
+           const bh = Th(),
+             Bh = Math.max(hh, 0);
+           nh.seek(bh > 0 ? Math.min(Bh, bh) : Bh, Wh)
+         },
+         mC: () => {
+           const hh = nh.seek(Wh);
+           return "number" === typeof hh ? Math.max(0, hh) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L37` → after: `L4-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/338.js#L4-L30257) · [Before (L4-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/338.js#L4-L37)

```diff
-   44394: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PRESET_SOURCES: () => aZ
-     });
-     const aZ = {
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
- ... (18 more removed lines; see GitHub link above)
+   44036: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       e: () => Rh,
+       g: () => Zh
+     });
+     var xh = Bh(43834),
+       Vh = Bh(43759),
+       kh = Bh(43977),
+       Oh = Bh(43863);
+     class vh {
+       get lBh() {
+         return this._isDisposed
+       }
+       constructor(hh, bh, Bh) {
+         let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (30238 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/339.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/339.js#L5)

```diff
-   44404: (ZZ, fZ, QZ) => {
+   44289: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/339.js#L6) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/339.js#L7-L24)

```diff
-       FirebaseError: () => aZ.e,
-       SDK_VERSION: () => aZ.h,
-       _DEFAULT_ENTRY_NAME: () => aZ.l,
-       _addComponent: () => aZ.o,
-       _addOrOverwriteComponent: () => aZ.r,
-       _apps: () => aZ.u,
-       _clearComponents: () => aZ.x,
-       _components: () => aZ.B,
-       _getProvider: () => aZ.C,
-       _registerComponent: () => aZ.D,
-       _removeServiceInstance: () => aZ.E,
-       deleteApp: () => aZ.F,
-       getApp: () => aZ.M,
-       getApps: () => aZ.I,
-       initializeApp: () => aZ.P,
-       onLog: () => aZ.Q,
- ... (2 more removed lines; see GitHub link above)
+       default: () => qB
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L26-L27` → after: `L8-L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L8-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/339.js#L8-L2712) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/339.js#L26-L27)

```diff
-     var aZ = QZ(44409);
-     (0, aZ.S)("firebase", "9.23.0", "app")
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh);
+     const Oh = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       vh = 3e3;
+ 
+     function Zh(hh) {
+       return hh.down && hh.inPlay && !hh.bound
+     }
+ 
+     function Rh(hh, bh) {
+       let Bh = 0,
+         xh = hh.length;
+       for (; Bh < xh;) {
+         const Vh = Bh + xh >> 1;
+         hh[Vh].atMs <= bh ? Bh = Vh + 1 : xh = Vh
+ ... (2689 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see vulf6.340.661ad5b7.chunk.js.LICENSE.txt */
+ /*! For license information please see vzkonn.340.43cf295e.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L5)

```diff
-   44420: (ZZ, fZ, QZ) => {
+   44297: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7-L21` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L7-L8) · [Before (L7-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L7-L21)

```diff
-       $: () => WZ,
-       A: () => kZ,
-       B: () => dZ,
-       F: () => SZ,
-       I: () => XZ,
-       M: () => IZ,
-       P: () => gZ,
-       R: () => CZ,
-       U: () => VZ,
-       X: () => vZ,
-       Z: () => qZ,
-       d: () => KZ,
-       db: () => hZ,
-       fb: () => oZ,
-       gb: () => uZ,
+       e: () => dO,
+       g: () => IO,
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L23-L30` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10) · [Before (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L23-L30)

```diff
-       jb: () => zZ,
-       k: () => cZ,
-       lb: () => MZ,
-       o: () => JZ,
-       pb: () => eZ,
-       rb: () => nZ,
-       s: () => yZ,
-       w: () => pZ
+       j: () => ZZ
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L32-L39` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L12-L31) · [Before (L32-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L32-L39)

```diff
-     const aZ = function(ZZ) {
-         const fZ = [];
-         let QZ = 0;
-         for (let aZ = 0; aZ < ZZ.length; aZ++) {
-           let sZ = ZZ.charCodeAt(aZ);
-           sZ < 128 ? fZ[QZ++] = sZ : sZ < 2048 ? (fZ[QZ++] = sZ >> 6 | 192, fZ[QZ++] = 63 & sZ | 128) : 55296 === (64512 & sZ) && aZ + 1 < ZZ.length && 56320 === (64512 & ZZ.charCodeAt(aZ + 1)) ? (sZ = 65536 + ((1023 & sZ) << 10) + (1023 & ZZ.charCodeAt(++aZ)), fZ[QZ++] = sZ >> 1 … [truncated]
-         }
-         return fZ
+     var xh, Vh = Object.defineProperty,
+       kh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Vh(hh, bh, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Bh
+       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
+       Oh = Object.defineProperty,
+       vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Oh(hh, bh, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Bh
+       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
+       Zh = (hh => (hh[hh.Document = 0] = "Document", hh[hh.DocumentType = 1] = "DocumentType", hh[hh.Element = 2] = "Element", hh[hh.Text = 3] = "Text", hh[hh.CDATA = 4] = "CDATA", hh[hh.Comment = 5] = "Comment", hh))(Zh || {});
+     const Rh = {
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L42-L131` → after: `L34-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L34-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L34-L67) · [Before (L42-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L42-L131)

```diff
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(ZZ, fZ) {
-           if (!Array.isArray(ZZ)) throw Error("encodeByteArray takes an array as a parameter");
-           this.init_();
-           const QZ = fZ ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
- ... (74 more removed lines; see GitHub link above)
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
+       },
+       oh = {},
+       Wh = {};
+ 
+     function Th(hh) {
+       if (oh[hh]) return oh[hh];
+       const bh = globalThis[hh],
+         Bh = bh.prototype,
+         xh = hh in Rh ? Rh[hh] : void 0,
+         Vh = Boolean(xh && xh.every((hh => {
+           var bh, xh;
+           return Boolean(null == (xh = null == (bh = Object.getOwnPropertyDescriptor(Bh, hh)) ? void 0 : bh.get) ? void 0 : xh.toString().includes("[native code]"))
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L134-L138` → after: `L70-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L70-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L70-L92) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L134-L138)

```diff
-     const pZ = function(ZZ) {
-         return function(ZZ) {
-           const fZ = aZ(ZZ);
-           return sZ.encodeByteArray(fZ, !0)
-         }(ZZ).replace(/\./g, "")
+     const Hh = {};
+ 
+     function th(hh, bh, Bh) {
+       var xh, Vh;
+       const kh = null == (xh = Hh[hh]) ? void 0 : xh[Bh];
+       if (kh) return kh.call(bh);
+       const Oh = Th(hh),
+         vh = null == (Vh = Object.getOwnPropertyDescriptor(Oh, Bh)) ? void 0 : Vh.get;
+       return vh ? ((Hh[hh] || (Hh[hh] = {}))[Bh] = vh, vh.call(bh)) : bh[Bh]
+     }
+     const fh = {};
+ 
+     function Xh(hh, bh, Bh) {
+       const xh = `${hh}.${String(Bh)}`;
+       if (fh[xh]) return fh[xh].bind(bh);
+       const Vh = Th(hh)[Bh];
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L140-L171` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L94-L95) · [Before (L140-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L140-L171)

```diff
-       yZ = function(ZZ) {
-         try {
-           return sZ.decodeString(ZZ, !0)
-         } catch (fZ) {
-           console.error("base64Decode failed: ", fZ)
-         }
-         return null
-       };
-     const rZ = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof QZ.g) return QZ.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       NZ = () => {
-         try {
- ... (16 more removed lines; see GitHub link above)
+       childNodes: function(hh) {
+         return th("Node", hh, "childNodes")
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L173-L175` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L97-L98) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L173-L175)

```diff
-       gZ = ZZ => {
-         var fZ, QZ;
-         return null === (QZ = null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ.emulatorHosts) || void 0 === QZ ? void 0 : QZ[ZZ]
+       parentNode: function(hh) {
+         return th("Node", hh, "parentNode")
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L177-L179` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L100-L101) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L177-L179)

```diff
-       IZ = () => {
-         var ZZ;
-         return null === (ZZ = NZ()) || void 0 === ZZ ? void 0 : ZZ.config
+       parentElement: function(hh) {
+         return th("Node", hh, "parentElement")
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L181-L193` → after: `L103-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L103-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L103-L157) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L181-L193)

```diff
-       CZ = ZZ => {
-         var fZ;
-         return null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ[`_${ZZ}`]
-       };
-     class KZ {
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((ZZ, fZ) => {
-           this.resolve = ZZ, this.reject = fZ
-         }))
-       }
-       wrapCallback(ZZ) {
-         return (fZ, QZ) => {
-           fZ ? this.reject(fZ) : this.resolve(QZ), "function" === typeof ZZ && (this.promise.catch((() => {})), 1 === ZZ.length ? ZZ(fZ) : ZZ(fZ, QZ))
+       textContent: function(hh) {
+         return th("Node", hh, "textContent")
+       },
+       firstChild: function(hh) {
+         return th("Node", hh, "firstChild")
+       },
+       lastChild: function(hh) {
+         return th("Node", hh, "lastChild")
+       },
+       nextSibling: function(hh) {
+         return th("Node", hh, "nextSibling")
+       },
+       previousSibling: function(hh) {
+         return th("Node", hh, "previousSibling")
+       },
+       contains: function(hh, bh) {
+ ... (39 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L196-L204` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L160) · [Before (L196-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L196-L204)

```diff
-     }
- 
-     function vZ() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function uZ() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(vZ())
-     }
+     };
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L206-L208` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L162-L163) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L206-L208)

```diff
-     function qZ() {
-       const ZZ = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof ZZ && void 0 !== ZZ.id
+     function wh(hh) {
+       return hh.nodeType === hh.ELEMENT_NODE
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L211-L212` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L166-L168) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L211-L212)

```diff
-     function zZ() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function lh(hh) {
+       const bh = hh && "host" in hh && "mode" in hh && mh.host(hh) || null;
+       return Boolean(bh && "shadowRoot" in bh && mh.shadowRoot(bh) === hh)
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L215-L217` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L171-L172) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L215-L217)

```diff
-     function hZ() {
-       const ZZ = vZ();
-       return ZZ.indexOf("MSIE ") >= 0 || ZZ.indexOf("Trident/") >= 0
+     function Ch(hh) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(hh)
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L220` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L175) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L220)

```diff
-     function oZ() {
+     function ih(hh) {
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L222` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L177-L182) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L222)

```diff
-         return "object" === typeof indexedDB
+         const Bh = hh.rules || hh.cssRules;
+         if (!Bh) return null;
+         let xh = hh.href;
+         !xh && hh.ownerNode && (xh = hh.ownerNode.baseURI);
+         const Vh = Array.from(Bh, (hh => Yh(hh, xh))).join("");
+         return (bh = Vh).includes(" background-clip: text;") && !bh.includes(" -webkit-background-clip: text;") && (bh = bh.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), bh
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L224` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L184) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L224)

```diff
-         return !1
+         return null
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L228-L229` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L189-L193) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L228-L229)

```diff
-     function nZ() {
-       return new Promise(((ZZ, fZ) => {
+     function Yh(hh, bh) {
+       if (function(hh) {
+           return "styleSheet" in hh
+         }(hh)) {
+         let bh;
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L231-L241` → after: `L195-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L195-L202) · [Before (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L231-L241)

```diff
-           let QZ = !0;
-           const aZ = "validate-browser-context-for-indexeddb-analytics-module",
-             sZ = self.indexedDB.open(aZ);
-           sZ.onsuccess = () => {
-             sZ.result.close(), QZ || self.indexedDB.deleteDatabase(aZ), ZZ(!0)
-           }, sZ.onupgradeneeded = () => {
-             QZ = !1
-           }, sZ.onerror = () => {
-             var ZZ;
-             fZ((null === (ZZ = sZ.error) || void 0 === ZZ ? void 0 : ZZ.message) || "")
-           }
+           bh = ih(hh.styleSheet) || function(hh) {
+             const {
+               cssText: bh
+             } = hh;
+             if (bh.split('"').length < 3) return bh;
+             const Bh = ["@import", `url(${JSON.stringify(hh.href)})`];
+             return "" === hh.layerName ? Bh.push("layer") : hh.layerName && Bh.push(`layer(${hh.layerName})`), hh.supportsText && Bh.push(`supports(${hh.supportsText})`), hh.media.length && Bh.push(hh.media.mediaText), Bh.join(" ") + ";"
+           }(hh)
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L243` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L204) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L243)

```diff
-           fZ(QZ)
+           bh = hh.cssText
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L245-L253` → after: `L206-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L206-L214) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L245-L253)

```diff
-       }))
-     }
- 
-     function JZ() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class cZ extends Error {
-       constructor(ZZ, fZ, QZ) {
-         super(fZ), this.code = ZZ, this.customData = QZ, this.name = "FirebaseError", Object.setPrototypeOf(this, cZ.prototype), Error.captureStackTrace && Error.captureStackTrace(this, bZ.prototype.create)
+         return hh.styleSheet.href ? sh(bh, hh.styleSheet.href) : bh
+       } {
+         let Bh = hh.cssText;
+         return function(hh) {
+           return "selectorText" in hh
+         }(hh) && hh.selectorText.includes(":") && (Bh = function(hh) {
+           const bh = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
+           return hh.replace(bh, "$1\\$2")
+         }(Bh)), bh ? sh(Bh, bh) : Bh
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L257-L271` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L218-L219) · [Before (L257-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L257-L271)

```diff
-       constructor(ZZ, fZ, QZ) {
-         this.service = ZZ, this.serviceName = fZ, this.errors = QZ
-       }
-       create(ZZ) {
-         const fZ = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           QZ = `${this.service}/${ZZ}`,
-           aZ = this.errors[ZZ],
-           sZ = aZ ? function(ZZ, fZ) {
-             return ZZ.replace(AZ, ((ZZ, QZ) => {
-               const aZ = fZ[QZ];
-               return null != aZ ? String(aZ) : `<${QZ}?>`
-             }))
-           }(aZ, fZ) : "Error",
-           GZ = `${this.serviceName}: ${sZ} (${QZ}).`;
-         return new cZ(QZ, GZ, fZ)
+       constructor() {
+         vh(this, "idNodeMap", new Map), vh(this, "nodeMetaMap", new WeakMap)
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L273-L292` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L221-L224) · [Before (L273-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L273-L292)

```diff
-     }
-     const AZ = /\{\$([^}]+)}/g;
- 
-     function WZ(ZZ) {
-       for (const fZ in ZZ)
-         if (Object.prototype.hasOwnProperty.call(ZZ, fZ)) return !1;
-       return !0
-     }
- 
-     function SZ(ZZ, fZ) {
-       if (ZZ === fZ) return !0;
-       const QZ = Object.keys(ZZ),
-         aZ = Object.keys(fZ);
-       for (const sZ of QZ) {
-         if (!aZ.includes(sZ)) return !1;
-         const QZ = ZZ[sZ],
- ... (4 more removed lines; see GitHub link above)
+       getId(hh) {
+         var bh;
+         if (!hh) return -1;
+         return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L294-L338` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L226-L227) · [Before (L294-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L294-L338)

```diff
-       for (const sZ of aZ)
-         if (!QZ.includes(sZ)) return !1;
-       return !0
-     }
- 
-     function LZ(ZZ) {
-       return null !== ZZ && "object" === typeof ZZ
-     }
- 
-     function eZ(ZZ) {
-       const fZ = [];
-       for (const [QZ, aZ] of Object.entries(ZZ)) Array.isArray(aZ) ? aZ.forEach((ZZ => {
-         fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(ZZ))
-       })) : fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(aZ));
-       return fZ.length ? "&" + fZ.join("&") : ""
-     }
- ... (29 more removed lines; see GitHub link above)
+       getNode(hh) {
+         return this.idNodeMap.get(hh) || null
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L340-L343` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L229-L230) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L340-L343)

```diff
-       next(ZZ) {
-         this.forEachObserver((fZ => {
-           fZ.next(ZZ)
-         }))
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L345-L348` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L232-L233) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L345-L348)

```diff
-       error(ZZ) {
-         this.forEachObserver((fZ => {
-           fZ.error(ZZ)
-         })), this.close(ZZ)
+       getMeta(hh) {
+         return this.nodeMetaMap.get(hh) || null
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L350-L353` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L235-L237) · [Before (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L350-L353)

```diff
-       complete() {
-         this.forEachObserver((ZZ => {
-           ZZ.complete()
-         })), this.close()
+       removeNodeFromMap(hh) {
+         const bh = this.getId(hh);
+         this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L355-L373` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L239-L240) · [Before (L355-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L355-L373)

```diff
-       subscribe(ZZ, fZ, QZ) {
-         let aZ;
-         if (void 0 === ZZ && void 0 === fZ && void 0 === QZ) throw new Error("Missing Observer.");
-         aZ = function(ZZ, fZ) {
-           if ("object" !== typeof ZZ || null === ZZ) return !1;
-           for (const QZ of fZ)
-             if (QZ in ZZ && "function" === typeof ZZ[QZ]) return !0;
-           return !1
-         }(ZZ, ["next", "error", "complete"]) ? ZZ : {
-           next: ZZ,
-           error: fZ,
-           complete: QZ
-         }, void 0 === aZ.next && (aZ.next = tZ), void 0 === aZ.error && (aZ.error = tZ), void 0 === aZ.complete && (aZ.complete = tZ);
-         const sZ = this.unsubscribeOne.bind(this, this.observers.length);
-         return this.finalized && this.task.then((() => {
-           try {
- ... (3 more removed lines; see GitHub link above)
+       has(hh) {
+         return this.idNodeMap.has(hh)
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L375-L376` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L242-L243) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L375-L376)

```diff
-       unsubscribeOne(ZZ) {
-         void 0 !== this.observers && void 0 !== this.observers[ZZ] && (delete this.observers[ZZ], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       hasNode(hh) {
+         return this.nodeMetaMap.has(hh)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L380` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L245-L247) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L378-L380)

```diff
-       forEachObserver(ZZ) {
-         if (!this.finalized)
-           for (let fZ = 0; fZ < this.observers.length; fZ++) this.sendOne(fZ, ZZ)
+       add(hh, bh) {
+         const Bh = bh.id;
+         this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L382-L389` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L249-L255) · [Before (L382-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L382-L389)

```diff
-       sendOne(ZZ, fZ) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[ZZ]) try {
-             fZ(this.observers[ZZ])
-           } catch (QZ) {
-             "undefined" !== typeof console && console.error && console.error(QZ)
-           }
-         }))
+       replace(hh, bh) {
+         const Bh = this.getNode(hh);
+         if (Bh) {
+           const hh = this.nodeMetaMap.get(Bh);
+           hh && this.nodeMetaMap.set(bh, hh)
+         }
+         this.idNodeMap.set(hh, bh)
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L391-L394` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L257-L258) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L391-L394)

```diff
-       close(ZZ) {
-         this.finalized || (this.finalized = !0, void 0 !== ZZ && (this.finalError = ZZ), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L398-L412` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L262-L263) · [Before (L398-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L398-L412)

```diff
-     function tZ() {}
-     const iZ = 1e3,
-       HZ = 2,
-       PZ = 144e5,
-       UZ = .5;
- 
-     function kZ(ZZ) {
-       let fZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HZ;
-       const QZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iZ) * Math.pow(fZ, ZZ),
-         aZ = Math.round(UZ * QZ * (Math.random() - .5) * 2);
-       return Math.min(PZ, QZ + aZ)
-     }
- 
-     function VZ(ZZ) {
-       return ZZ && ZZ._delegate ? ZZ._delegate : ZZ
+     function Lh() {
+       return new Qh
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L459-L469` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L267-L276) · [Before (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L459-L469)

```diff
-       return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (yZ || (yZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return ZZ.apply(zZ(this), QZ), qZ(rZ.get(this))
-       } : function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return qZ(ZZ.apply(zZ(this), QZ))
-       } : function(fZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         const GZ = ZZ.call(zZ(this), fZ, ...aZ);
-         return gZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), qZ(GZ)
-       }
+       let {
+         element: bh,
+         maskInputOptions: Bh,
+         tagName: xh,
+         type: Vh,
+         value: kh,
+         maskInputFn: Oh
+       } = hh, vh = kh || "";
+       const Zh = Vh && dh(Vh);
+       return (Bh[xh.toLowerCase()] || Zh && Bh[Zh]) && (vh = Oh ? Oh(vh, bh) : "*".repeat(vh.length)), vh
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L473-L489` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L280) · [Before (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L473-L489)

```diff
-       return "function" === typeof ZZ ? vZ(ZZ) : (ZZ instanceof IDBTransaction && function(ZZ) {
-         if (NZ.has(ZZ)) return;
-         const fZ = new Promise(((fZ, QZ) => {
-           const aZ = () => {
-               ZZ.removeEventListener("complete", sZ), ZZ.removeEventListener("error", GZ), ZZ.removeEventListener("abort", GZ)
-             },
-             sZ = () => {
-               fZ(), aZ()
-             },
-             GZ = () => {
-               QZ(ZZ.error || new DOMException("AbortError", "AbortError")), aZ()
-             };
-           ZZ.addEventListener("complete", sZ), ZZ.addEventListener("error", GZ), ZZ.addEventListener("abort", GZ)
-         }));
-         NZ.set(ZZ, fZ)
-       }(ZZ), fZ = ZZ, (pZ || (pZ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ZZ => fZ instanceof ZZ)) ? new Proxy(ZZ, KZ) : ZZ);
- ... (1 more removed lines; see GitHub link above)
+       return hh.toLowerCase()
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L493-L532` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L285-L286) · [Before (L493-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L493-L532)

```diff
-       if (ZZ instanceof IDBRequest) return function(ZZ) {
-         const fZ = new Promise(((fZ, QZ) => {
-           const aZ = () => {
-               ZZ.removeEventListener("success", sZ), ZZ.removeEventListener("error", GZ)
-             },
-             sZ = () => {
-               fZ(qZ(ZZ.result)), aZ()
-             },
-             GZ = () => {
-               QZ(ZZ.error), aZ()
-             };
-           ZZ.addEventListener("success", sZ), ZZ.addEventListener("error", GZ)
-         }));
-         return fZ.then((fZ => {
-           fZ instanceof IDBCursor && rZ.set(fZ, ZZ)
-         })).catch((() => {})), CZ.set(fZ, ZZ), fZ
- ... (24 more removed lines; see GitHub link above)
+       const bh = hh.type;
+       return hh.hasAttribute("data-rr-is-password") ? "password" : bh ? dh(bh) : null
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L617` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L292) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L617)

```diff
-         ZZ.container.HfZ(fZ)
+         Bh = new URL(hh, bh ?? window.location.href)
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L619` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L294) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L619)

```diff
-         WZ.debug(`Component ${fZ.name} failed to register with FirebaseApp ${ZZ.name}`, QZ)
+         return null
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L624` → after: `L305-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L305-L319) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L624)

```diff
-       ZZ.container.addOrOverwriteComponent(fZ)
+       return (hh || "").replace(ah, ((hh, Bh, xh, Vh, kh, Oh) => {
+         const vh = xh || kh || Oh,
+           Zh = Bh || Vh || "";
+         if (!vh) return hh;
+         if (Nh.test(vh) || gh.test(vh)) return `url(${Zh}${vh}${Zh})`;
+         if (Fh.test(vh)) return `url(${Zh}${vh}${Zh})`;
+         if ("/" === vh[0]) return `url(${Zh}${function(hh){let bh="";return bh=hh.indexOf("//")>-1?hh.split("/").slice(0,3).join("/"):hh.split("/")[0],bh=bh.split("?")[0],bh}(bh)+vh}${Zh})`;
+         const Rh = vh.split("#")[0],
+           nh = vh.substring(Rh.length),
+           oh = bh.split("#")[0].split("/"),
+           Wh = Rh.split("/");
+         oh.pop();
+         for (const bh of Wh) "." !== bh && (".." === bh ? oh.pop() : oh.push(bh));
+         return `url(${Zh}${oh.join("/")}${nh}${Zh})`
+       }))
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L628-L639` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L326) · [Before (L628-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L628-L639)

```diff
-       const fZ = ZZ.name;
-       if (ff.has(fZ)) return WZ.debug(`There were multiple attempts to register component ${fZ}.`), !1;
-       ff.set(fZ, ZZ);
-       for (const QZ of Zf.values()) Qf(QZ, ZZ);
-       return !0
-     }
- 
-     function Gf(ZZ, fZ) {
-       const QZ = ZZ.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return QZ && QZ.triggerHeartbeat(), ZZ.container.getProvider(fZ)
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? hh.replace(ch, "") : hh.replace(zh, "$1")
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L643-L705` → after: `L330-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L330-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L330-L375) · [Before (L643-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L643-L705)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jZ;
-       Gf(ZZ, fZ).clearInstance(QZ)
-     }
- 
-     function yf() {
-       ff.clear()
-     }
-     const rf = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
- ... (47 more removed lines; see GitHub link above)
+       return function(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const xh = Array.from(bh.childNodes),
+           Vh = [];
+         let kh = 0;
+         if (xh.length > 1 && hh && "string" === typeof hh) {
+           let bh = Dh(hh, Bh);
+           const Oh = bh.length / hh.length;
+           for (let vh = 1; vh < xh.length; vh++)
+             if (xh[vh].textContent && "string" === typeof xh[vh].textContent) {
+               const Zh = Dh(xh[vh].textContent, Bh),
+                 Rh = 100;
+               let nh = 3;
+               for (; nh < Zh.length && (Zh[nh].match(/[a-zA-Z0-9]/) || -1 !== Zh.indexOf(Zh.substring(0, nh), 1)); nh++);
+               for (; nh < Zh.length; nh++) {
+                 let oh = Zh.substring(0, nh),
+ ... (30 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L707-L727` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L377-L378) · [Before (L707-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L707-L727)

```diff
-       }
-       const sZ = Object.assign({
-           name: jZ,
-           automaticDataCollectionEnabled: !1
-         }, fZ),
-         pZ = sZ.name;
-       if ("string" !== typeof pZ || !pZ) throw Nf.create("bad-app-name", {
-         appName: String(pZ)
-       });
-       if (QZ || (QZ = (0, GZ.M)()), !QZ) throw Nf.create("no-options");
-       const yZ = Zf.get(pZ);
-       if (yZ) {
-         if ((0, GZ.F)(QZ, yZ.options) && (0, GZ.F)(sZ, yZ.config)) return yZ;
-         throw Nf.create("duplicate-app", {
-           appName: pZ
-         })
- ... (5 more removed lines; see GitHub link above)
+         return Vh.push(hh), Vh
+       }(hh, bh).join("/* rr_split */")
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L731-L737` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L384) · [Before (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L731-L737)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jZ;
-       const fZ = Zf.get(ZZ);
-       if (!fZ && ZZ === jZ && (0, GZ.M)()) return Cf();
-       if (!fZ) throw Nf.create("no-app", {
-         appName: ZZ
-       });
-       return fZ
+       return eh++
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L740-L745` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L391-L392) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L740-L745)

```diff
-     function vf() {
-       return Array.from(Zf.values())
-     }
-     async function uf(ZZ) {
-       const fZ = ZZ.name;
-       Zf.has(fZ) && (Zf.delete(fZ), await Promise.all(ZZ.container.getProviders().map((ZZ => ZZ.delete()))), ZZ.isDeleted = !0)
+     function Eh(hh, bh) {
+       return bh && "" !== bh.trim() ? hb(hh, bh) : bh
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L748-L761` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L395-L396) · [Before (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L748-L761)

```diff
-     function qf(ZZ, fZ, QZ) {
-       var sZ;
-       let GZ = null !== (sZ = BZ[ZZ]) && void 0 !== sZ ? sZ : ZZ;
-       QZ && (GZ += `-${QZ}`);
-       const pZ = GZ.match(/\s|\//),
-         yZ = fZ.match(/\s|\//);
-       if (pZ || yZ) {
-         const ZZ = [`Unable to register library "${GZ}" with version "${fZ}":`];
-         return pZ && ZZ.push(`library name "${GZ}" contains illegal characters (whitespace or "/")`), pZ && yZ && ZZ.push("and"), yZ && ZZ.push(`version name "${fZ}" contains illegal characters (whitespace or "/")`), void WZ.warn(ZZ.join(" "))
-       }
-       sf(new aZ.g(`${GZ}-version`, (() => ({
-         library: GZ,
-         version: fZ
-       })), "VERSION"))
+     function uh(hh) {
+       return Boolean("svg" === hh.tagName || hh.ownerSVGElement)
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L765-L766` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L400-L404) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L765-L766)

```diff
-       if (null !== ZZ && "function" !== typeof ZZ) throw Nf.create("invalid-log-argument");
-       (0, sZ.i)(ZZ, fZ)
+       let Bh = Mh.get(hh);
+       if (Bh || (Bh = hh.createElement("a"), Mh.set(hh, Bh)), bh) {
+         if (bh.startsWith("blob:") || bh.startsWith("data:")) return bh
+       } else bh = "";
+       return Bh.setAttribute("href", bh), Bh.href
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L769-L772` → after: `L407-L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L407-L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L407-L6311) · [Before (L769-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L769-L772)

```diff
-     function hf(ZZ) {
-       (0, sZ.h)(ZZ)
-     }
-     const of = "firebase-heartbeat-store";
+     function bb(hh, bh, Bh, xh) {
+       return xh ? "src" === Bh || "href" === Bh && ("use" !== bh || "#" !== xh[0]) || "xlink:href" === Bh && "#" !== xh[0] || "background" === Bh && ["table", "td", "th"].includes(bh) ? Eh(hh, xh) : "srcset" === Bh ? function(hh, bh) {
+         if ("" === bh.trim()) return bh;
+         let Bh = 0;
+ 
+         function xh(hh) {
+           let xh;
+           const Vh = hh.exec(bh.substring(Bh));
+           return Vh ? (xh = Vh[0], Bh += xh.length, xh) : ""
+         }
+         const Vh = [];
+         for (; xh(Ah), !(Bh >= bh.length);) {
+           let kh = xh(Uh);
+           if ("," === kh.slice(-1)) kh = Eh(hh, kh.substring(0, kh.length - 1)), Vh.push(kh);
+           else {
+             let xh = "";
+ ... (5889 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L776` → after: `L9253-L9988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9253-L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L9253-L9988) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L776)

```diff
-       return nf || (nf = function(ZZ, fZ) {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
+         bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
+       if ("scrollBehavior" in bh.documentElement.style && !0 !== hh.__forceSmoothScrollPolyfill__) return;
+       const Bh = hh.HTMLElement || hh.Element,
+         xh = {
+           scroll: hh.scroll || hh.scrollTo,
+           scrollBy: hh.scrollBy,
+           elementScroll: Bh.prototype.scroll || vh,
+           scrollIntoView: Bh.prototype.scrollIntoView
+         },
+         Vh = hh.performance && hh.performance.now ? hh.performance.now.bind(hh.performance) : Date.now;
+       const kh = (Oh = hh.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Oh) ? 1 : 0);
+       var Oh;
+ 
+       function vh(hh, bh) {
+         this.scrollLeft = hh, this.scrollTop = bh
+ ... (720 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L778-L796` → after: `L9990-L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR9990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L9990-L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L9990-L10015) · [Before (L778-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L778-L796)

```diff
-           blocked: QZ,
-           upgrade: aZ,
-           blocking: sZ,
-           terminated: GZ
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const pZ = indexedDB.open(ZZ, fZ),
-           yZ = qZ(pZ);
-         return aZ && pZ.addEventListener("upgradeneeded", (ZZ => {
-           aZ(qZ(pZ.result), ZZ.oldVersion, ZZ.newVersion, qZ(pZ.transaction), ZZ)
-         })), QZ && pZ.addEventListener("blocked", (ZZ => QZ(ZZ.oldVersion, ZZ.newVersion, ZZ))), yZ.then((ZZ => {
-           GZ && ZZ.addEventListener("close", (() => GZ())), sZ && ZZ.addEventListener("versionchange", (ZZ => sZ(ZZ.oldVersion, ZZ.newVersion, ZZ)))
-         })).catch((() => {})), yZ
-       }("firebase-heartbeat-database", 1, {
-         upgrade: (ZZ, fZ) => {
-           if (0 === fZ) ZZ.createObjectStore(of)
-         }
- ... (3 more removed lines; see GitHub link above)
+           time: bh,
+           target: Bh,
+           mediaState: xh
+         } = hh;
+         if (xh.isPlaying) {
+           const hh = (bh - xh.lastInteractionTimeOffset) / 1e3 * xh.playbackRate,
+             Vh = "duration" in Bh && Bh.duration;
+           if (Number.isNaN(Vh)) return void this.waitForMetadata(Bh);
+           let kh = xh.currentTimeAtLastInteraction + hh;
+           Bh.loop && !1 !== Vh && (kh %= Vh), Bh.currentTime = kh
+         } else Bh.pause(), Bh.currentTime = xh.currentTimeAtLastInteraction
+       }
+       waitForMetadata(hh) {
+         if (this.metadataCallbackMap.has(hh)) return;
+         if (!("addEventListener" in hh)) return;
+         const bh = () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L798` → after: `L10017-L10124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10017-L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10017-L10124) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L798)

```diff
-       }))), nf
+       }
+       getMediaStateFromMutation(hh) {
+         let {
+           target: bh,
+           timeOffset: Bh,
+           mutation: xh
+         } = hh;
+         const Vh = this.mediaMap.get(bh),
+           {
+             type: kh,
+             playbackRate: Oh,
+             currentTime: vh,
+             muted: Zh,
+             volume: Rh,
+             loop: nh
+           } = xh;
+ ... (92 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L800-L811` → after: `L10126-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10126-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10126-L10144) · [Before (L800-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L800-L811)

```diff
-     async function bf(ZZ, fZ) {
-       try {
-         const QZ = (await Jf()).transaction(of, "readwrite"),
-           aZ = QZ.objectStore(of);
-         await aZ.put(fZ, Af(ZZ)), await QZ.done
-       } catch (QZ) {
-         if (QZ instanceof GZ.k) WZ.warn(QZ.message);
-         else {
-           const ZZ = Nf.create("idb-set", {
-             originalErrorMessage: null === QZ || void 0 === QZ ? void 0 : QZ.message
-           });
-           WZ.warn(ZZ.message)
+     const VZ = function(hh) {
+         return {
+           all: hh = hh || new Map,
+           on: function(bh, Bh) {
+             var xh = hh.get(bh);
+             xh ? xh.push(Bh) : hh.set(bh, [Bh])
+           },
+           off: function(bh, Bh) {
+             var xh = hh.get(bh);
+             xh && (Bh ? xh.splice(xh.indexOf(Bh) >>> 0, 1) : hh.set(bh, []))
+           },
+           emit: function(bh, Bh) {
+             var xh = hh.get(bh);
+             xh && xh.slice().map((function(hh) {
+               hh(Bh)
+             })), (xh = hh.get("*")) && xh.slice().map((function(hh) {
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L813-L814` → after: `L10146-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10146-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10146-L10153) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L813-L814)

```diff
-       }
-     }
+       },
+       kZ = "[replayer]",
+       OZ = {
+         duration: 500,
+         lineCap: "round",
+         lineWidth: 3,
+         strokeStyle: "red"
+       };
```

#### 54. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L817` → after: `L10156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10156) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L817)

```diff
-       return `${ZZ.name}!${ZZ.options.appId}`
+       return hh.type == dO.IncrementalSnapshot && (hh.data.source == IO.TouchMove || hh.data.source == IO.MouseInteraction && hh.data.type == JO.TouchStart)
```

#### 55. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L820-L845` → after: `L10159-L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10159-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10159-L10164) · [Before (L820-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L820-L845)

```diff
-       constructor(ZZ) {
-         this.container = ZZ, this._heartbeatsCache = null;
-         const fZ = this.container.getProvider("app").getImmediate();
-         this.PfZ = new Lf(fZ), this._heartbeatsCachePromise = this.PfZ.read().then((ZZ => (this._heartbeatsCache = ZZ, ZZ)))
-       }
-       async triggerHeartbeat() {
-         const ZZ = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           fZ = Sf();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== fZ && !this._heartbeatsCache.heartbeats.some((ZZ => ZZ.date === fZ))) return this._heartbeatsCache.heartbeats.push({
-           date: fZ,
-           agent: ZZ
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((ZZ => {
-           const fZ = new Date(ZZ.date).valueOf();
-           return Date.now() - fZ <= 2592e6
-         })), this.PfZ.overwrite(this._heartbeatsCache)
-       }
- ... (10 more removed lines; see GitHub link above)
+       constructor(hh, bh) {
+         var Bh = this;
+         if (kh(this, "wrapper"), kh(this, "iframe"), kh(this, "UNSAFE_replayCanvas", !1), kh(this, "service"), kh(this, "speedService"), kh(this, "config"), kh(this, "usingVirtualDom", !1), kh(this, "virtualDom", new ik), kh(this, "mouse"), kh(this, "mouseTail", null), kh(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const bh of [this.mouseTail, this.iframe]) bh && (bh.setAttribute("width", String(hh.width)), bh.setAttribute("height", String(hh.height)))
+           })), kh(this, "applyEventsSynchronously", (hh => {
```

#### 56. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L847-L858` → after: `L10166-L10173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10166-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10166-L10173) · [Before (L847-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L847-L858)

```diff
-               const ZZ = QZ.find((ZZ => ZZ.agent === sZ.agent));
-               if (ZZ) {
-                 if (ZZ.dates.push(sZ.date), ef(QZ) > fZ) {
-                   ZZ.dates.pop();
-                   break
-                 }
-               } else if (QZ.push({
-                   agent: sZ.agent,
-                   dates: [sZ.date]
-                 }), ef(QZ) > fZ) {
-                 QZ.pop();
-                 break
+               switch (bh.type) {
+                 case dO.DomContentLoaded:
+                 case dO.Load:
+                   continue;
+                 case dO.FullSnapshot:
+                 case dO.Meta:
+                 case dO.Plugin:
+                 case dO.IncrementalSnapshot:
```

#### 57. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L860` → after: `L10175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10175) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L860)

```diff
-               aZ = aZ.slice(1)
+               this.getCastFn(bh, !0)()
```

#### 58. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L862-L864` → after: `L10177-L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10177-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10177-L10221) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: QZ,
-               unsentEntries: aZ
+           })), kh(this, "getCastFn", (function(hh) {
+             let bh, xh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             switch (hh.type) {
+               case dO.DomContentLoaded:
+               case dO.Load:
+                 break;
+               case dO.Custom:
+                 bh = () => {
+                   Bh.emitter.emit(gO.CustomEvent, hh)
+                 };
+                 break;
+               case dO.Meta:
+                 bh = () => Bh.emitter.emit(gO.Resize, {
+                   width: hh.data.width,
+                   height: hh.data.height
+                 });
+ ... (29 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L866-L890` → after: `L10223-L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10223-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10223-L10295) · [Before (L866-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L866-L890)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           aZ = (0, GZ.w)(JSON.stringify({
-             version: 2,
-             heartbeats: fZ
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = ZZ, QZ.length > 0 ? (this._heartbeatsCache.heartbeats = QZ, await this.PfZ.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.PfZ.overwrite(this._heartbeatsCache)), aZ
-       }
-     }
- 
-     function Sf() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class Lf {
-       constructor(ZZ) {
-         this.app = ZZ, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
- ... (9 more removed lines; see GitHub link above)
+             return () => {
+               bh && bh();
+               for (const bh of Bh.config.plugins || []) bh.handler && bh.handler(hh, xh, {
+                 replayer: Bh
+               });
+               Bh.service.send({
+                 type: "CAST_EVENT",
+                 payload: {
+                   event: hh
+                 }
+               });
+               const Vh = Bh.service.state.context.events.length - 1;
+               if (!Bh.config.liveMode && hh === Bh.service.state.context.events[Vh]) {
+                 const bh = () => {
+                   Vh < Bh.service.state.context.events.length - 1 || (Bh.backToNormal(), Bh.service.send("END"), Bh.emitter.emit(gO.Finish))
+                 };
+ ... (57 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L892-L897` → after: `L10297-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10297-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10297-L10367) · [Before (L892-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L892-L897)

```diff
-               if (fZ instanceof GZ.k) WZ.warn(fZ.message);
-               else {
-                 const ZZ = Nf.create("idb-get", {
-                   originalErrorMessage: null === fZ || void 0 === fZ ? void 0 : fZ.message
-                 });
-                 WZ.warn(ZZ.message)
+               this.warn(hh)
+             }
+             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
+               for (const hh in this.legacy_missingNodeRetryMap) try {
+                 const bh = this.legacy_missingNodeRetryMap[hh],
+                   xh = wk(bh.node, this.mirror, this.virtualDom.mirror);
+                 Kk(xh, bh.node, Bh, this.virtualDom.mirror), bh.node = xh
+               } catch (bh) {
+                 this.warn(bh)
+               }
+             this.constructedStyleMutations.forEach((hh => {
+               this.applyStyleSheetMutation(hh)
+             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((hh => {
+               this.applyAdoptedStyleSheet(hh)
+             })), this.adoptedStyleSheets = []
+           }
+ ... (55 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L903-L914` → after: `L10371-L10385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10371-L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10371-L10385) · [Before (L903-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L903-L914)

```diff
-         }
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(ZZ) {
-         var fZ;
-         if (await this._canUseIndexedDBPromise) {
-           const QZ = await this.read();
-           return bf(this.app, {
-             lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
-             heartbeats: ZZ.heartbeats
+         }, {
+           actions: {
+             setSpeed: (hh, bh) => {
+               "payload" in bh && hh.timer.setSpeed(bh.payload.speed)
+             },
+             recordSpeed: qv({
+               normalSpeed: hh => hh.timer.speed
+             }),
+             restoreSpeed: hh => {
+               hh.timer.setSpeed(hh.normalSpeed)
+             }
+           }
+         })), this.speedService.start(), this.speedService.subscribe((hh => {
+           this.emitter.emit(gO.StateChange, {
+             speed: hh
```

#### 62. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L918-L926` → after: `L10413-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10413-L10414) · [Before (L918-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L918-L926)

```diff
-       async add(ZZ) {
-         var fZ;
-         if (await this._canUseIndexedDBPromise) {
-           const QZ = await this.read();
-           return bf(this.app, {
-             lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
-             heartbeats: [...QZ.heartbeats, ...ZZ.heartbeats]
-           })
-         }
+       get timer() {
+         return this.service.state.context.timer
```

#### 63. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L928-L947` → after: `L10416-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10416-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10416-L10420) · [Before (L928-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L928-L947)

```diff
-     }
- 
-     function ef(ZZ) {
-       return (0, GZ.w)(JSON.stringify({
-         version: 2,
-         heartbeats: ZZ
-       })).length
-     }
-     var Mf;
-     Mf = "", sf(new aZ.g("platform-logger", (ZZ => new cZ(ZZ)), "PRIVATE")), sf(new aZ.g("heartbeat", (ZZ => new Wf(ZZ)), "PRIVATE")), qf(bZ, AZ, Mf), qf(bZ, AZ, "esm2017"), qf("fire-js", "")
-   },
-   44412: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
-       g: () => sZ
-     });
- ... (4 more removed lines; see GitHub link above)
+       on(hh, bh) {
+         return this.emitter.on(hh, bh), this
+       }
+       off(hh, bh) {
+         return this.emitter.off(hh, bh), this
```

#### 64. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L949-L950` → after: `L10422-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10422-L10430) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L949-L950)

```diff
-       setInstantiationMode(ZZ) {
-         return this.instantiationMode = ZZ, this
+       setConfig(hh) {
+         Object.keys(hh).forEach((bh => {
+           hh[bh], this.config[bh] = hh[bh]
+         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof hh.speed && this.speedService.send({
+           type: "SET_SPEED",
+           payload: {
+             speed: hh.speed
+           }
+         }), "undefined" !== typeof hh.mouseTail && (!1 === hh.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L952-L953` → after: `L10432-L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10432-L10439) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L952-L953)

```diff
-       setMultipleInstances(ZZ) {
-         return this.multipleInstances = ZZ, this
+       getMetaData() {
+         const hh = this.service.state.context.events[0],
+           bh = this.service.state.context.events[this.service.state.context.events.length - 1];
+         return {
+           startTime: hh.timestamp,
+           endTime: bh.timestamp,
+           totalTime: bh.timestamp - hh.timestamp
+         }
```

#### 66. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L955-L956` → after: `L10441-L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10441-L10442) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L955-L956)

```diff
-       setServiceProps(ZZ) {
-         return this.serviceProps = ZZ, this
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
```

#### 67. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L958-L959` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10444-L10449) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L958-L959)

```diff
-       setInstanceCreatedCallback(ZZ) {
-         return this.onInstanceCreated = ZZ, this
+       getTimeOffset() {
+         const {
+           baselineTime: hh,
+           events: bh
+         } = this.service.state.context;
+         return hh - bh[0].timestamp
```

#### 68. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L961-L978` → after: `L10451-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10451-L10452) · [Before (L961-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L961-L978)

```diff
-     }
-     const GZ = "[DEFAULT]";
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.name = ZZ, this.container = fZ, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(ZZ) {
-         const fZ = this.normalizeInstanceIdentifier(ZZ);
-         if (!this.instancesDeferred.has(fZ)) {
-           const ZZ = new aZ.d;
-           if (this.instancesDeferred.set(fZ, ZZ), this.isInitialized(fZ) || this.shouldAutoInitialize()) try {
-             const QZ = this.getOrInitializeService({
-               instanceIdentifier: fZ
-             });
-             QZ && ZZ.resolve(QZ)
-           } catch (QZ) {}
- ... (2 more removed lines; see GitHub link above)
+       getMirror() {
+         return this.mirror
```

#### 69. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L980-L995` → after: `L10454-L10464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10454-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10454-L10464) · [Before (L980-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L980-L995)

```diff
-       getImmediate(ZZ) {
-         var fZ;
-         const QZ = this.normalizeInstanceIdentifier(null === ZZ || void 0 === ZZ ? void 0 : ZZ.identifier),
-           aZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.optional) && void 0 !== fZ && fZ;
-         if (!this.isInitialized(QZ) && !this.shouldAutoInitialize()) {
-           if (aZ) return null;
-           throw Error(`Service ${this.name} is not available`)
-         }
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: QZ
-           })
-         } catch (sZ) {
-           if (aZ) return null;
-           throw sZ
-         }
+       play() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         var bh, Bh;
+         this.service.state.matches("paused") || this.service.send({
+           type: "PAUSE"
+         }), this.service.send({
+           type: "PLAY",
+           payload: {
+             timeOffset: hh
+           }
+         }), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.remove("rrweb-paused"), this.emitter.emit(gO.Start)
```

#### 70. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L997-L998` → after: `L10466-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10466-L10472) · [Before (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L997-L998)

```diff
-       getComponent() {
-         return this.component
+       pause(hh) {
+         var bh, Bh;
+         void 0 === hh && this.service.state.matches("playing") && this.service.send({
+           type: "PAUSE"
+         }), "number" === typeof hh && (this.play(hh), this.service.send({
+           type: "PAUSE"
+         })), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.add("rrweb-paused"), this.emitter.emit(gO.Pause)
```

#### 71. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1000-L1018` → after: `L10474-L10485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10474-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10474-L10485) · [Before (L1000-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1000-L1018)

```diff
-       setComponent(ZZ) {
-         if (ZZ.name !== this.name) throw Error(`Mismatching Component ${ZZ.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = ZZ, this.shouldAutoInitialize()) {
-           if (function(ZZ) {
-               return "EAGER" === ZZ.instantiationMode
-             }(ZZ)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: GZ
-             })
-           } catch (fZ) {}
-           for (const [ZZ, QZ] of this.instancesDeferred.entries()) {
-             const aZ = this.normalizeInstanceIdentifier(ZZ);
-             try {
-               const ZZ = this.getOrInitializeService({
-                 instanceIdentifier: aZ
- ... (3 more removed lines; see GitHub link above)
+       resume() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(hh), this.emitter.emit(gO.Resume)
+       }
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gO.Destroy)
+       }
+       startLive(hh) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: hh
```

#### 72. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1020` → after: `L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10487) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1020)

```diff
-         }
+         })
```

#### 73. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1022-L1024` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10489-L10496) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1022-L1024)

```diff
-       clearInstance() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         this.instancesDeferred.delete(ZZ), this.instancesOptions.delete(ZZ), this.instances.delete(ZZ)
+       addEvent(hh) {
+         const bh = this.config.unpackFn ? this.config.unpackFn(hh) : hh;
+         vZ(bh) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: bh
+           }
+         })))
```

#### 74. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1026-L1028` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10498-L10499) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1026-L1028)

```diff
-       async delete() {
-         const ZZ = Array.from(this.instances.values());
-         await Promise.all([...ZZ.filter((ZZ => "INTERNAL" in ZZ)).map((ZZ => ZZ.INTERNAL.delete())), ...ZZ.filter((ZZ => "_delete" in ZZ)).map((ZZ => ZZ._delete()))])
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 75. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1030-L1031` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10501-L10502) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 76. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1033-L1035` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10504-L10505) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1033-L1035)

```diff
-       isInitialized() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.instances.has(ZZ)
+       resetCache() {
+         this.cache = MB()
```

#### 77. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1037-L1039` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10507-L10519) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1037-L1039)

```diff
-       getOptions() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.instancesOptions.get(ZZ) || {}
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var bh;
+           if (!hh.root.isConnected) throw new Error(EB);
+           const Bh = hh.root.ownerDocument.createElement("iframe");
+           for (const [Vh, kh] of Object.entries(hh.iframeAttributes || {})) "sandbox" !== Vh && Bh.setAttribute(Vh, kh);
+           Bh.setAttribute("sandbox", "allow-same-origin"), hh.root.appendChild(Bh);
+           const xh = Bh.contentDocument;
+           if (!xh || !Bh.contentWindow) throw null == (bh = Bh.parentNode) || bh.removeChild(Bh), new Error(EB);
+           return uB.add(xh), Bh
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Iv(this.iframe.contentWindow, this.iframe.contentDocument), TO(this.iframe.contentWindow))
```

#### 78. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1041-L1042` → after: `L10521-L10550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10521-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10521-L10550) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1041-L1042)

```diff
-       initialize() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       rebuildFullSnapshot(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const Bh = [],
+           xh = new Set,
+           Vh = (bh, Vh) => {
+             if ("DIALOG" === bh.nodeName && xh.add(bh), this.collectIframeAndAttachDocument(Bh, bh), this.mediaManager.isSupportedMediaElement(bh)) {
+               const {
+                 events: Bh
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(bh, hh.timestamp - Bh[0].timestamp, this.mirror)
+             }
+             for (const hh of this.config.plugins || []) hh.onBuild && hh.onBuild(bh, {
+               id: Vh,
+               replayer: this
+ ... (14 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1044-L1053` → after: `L10552-L10618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10552-L10618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10552-L10618) · [Before (L1044-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1044-L1053)

```diff
-           options: fZ = {}
-         } = ZZ, QZ = this.normalizeInstanceIdentifier(ZZ.instanceIdentifier);
-         if (this.isInitialized(QZ)) throw Error(`${this.name}(${QZ}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const aZ = this.getOrInitializeService({
-           instanceIdentifier: QZ,
-           options: fZ
-         });
-         for (const [sZ, GZ] of this.instancesDeferred.entries()) {
-           QZ === this.normalizeInstanceIdentifier(sZ) && GZ.resolve(aZ)
+           documentElement: kh,
+           head: Oh
+         } = this.iframe.contentDocument;
+         this.insertStyleRules(kh, Oh), xh.forEach((hh => BZ(hh))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(gO.FullsnapshotRebuilded, hh), bh || this.waitForStylesheetLoad … [truncated]
+       }
+       insertStyleRules(hh, bh) {
+         var Bh;
+         const xh = (Vh = this.config.blockClass, [`.${Vh} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var Vh;
+         if (this.config.pauseAnimation && xh.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), xh.length)
+           if (this.usingVirtualDom) {
+             const Bh = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(Bh, qk(Bh, this.virtualDom.unserializedId)), hh.insertBefore(Bh, bh), Bh.rules.push({
+               source: IO.StyleSheetRule,
+               adds: xh.map(((hh, bh) => ({
+                 rule: hh,
+ ... (51 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1057` → after: `L10621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10621) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1057)

```diff
-       onInit(ZZ, fZ) {
+       waitForStylesheetLoad() {
```

#### 81. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1059-L1064` → after: `L10623-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10623-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10623-L10642) · [Before (L1059-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1059-L1064)

```diff
-         const aZ = this.normalizeInstanceIdentifier(fZ),
-           sZ = null !== (QZ = this.onInitCallbacks.get(aZ)) && void 0 !== QZ ? QZ : new Set;
-         sZ.add(ZZ), this.onInitCallbacks.set(aZ, sZ);
-         const GZ = this.instances.get(aZ);
-         return GZ && ZZ(GZ, aZ), () => {
-           sZ.delete(ZZ)
+         const bh = null == (hh = this.iframe.contentDocument) ? void 0 : hh.head;
+         if (bh) {
+           const hh = new Set;
+           let Bh, xh = this.service.state;
+           const Vh = () => {
+             xh = this.service.state
+           };
+           this.emitter.on(gO.Start, Vh), this.emitter.on(gO.Pause, Vh);
+           const kh = () => {
+             this.emitter.off(gO.Start, Vh), this.emitter.off(gO.Pause, Vh)
+           };
+           bh.querySelectorAll('link[rel="stylesheet"]').forEach((bh => {
+             bh.sheet || (hh.add(bh), bh.addEventListener("load", (() => {
+               hh.delete(bh), 0 === hh.size && -1 !== Bh && (xh.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gO.LoadStylesheetEnd), Bh && clearTimeout(Bh), kh())
+             })))
+           })), hh.size > 0 && (this.service.send({
+ ... (4 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1067-L1072` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10645-L10653) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(ZZ, fZ) {
-         const QZ = this.onInitCallbacks.get(fZ);
-         if (QZ)
-           for (const sZ of QZ) try {
-             sZ(ZZ, fZ)
-           } catch (aZ) {}
+       async preloadAllImages() {
+         const hh = [];
+         for (const bh of this.service.state.context.events)
+           if (bh.type === dO.IncrementalSnapshot && bh.data.source === IO.CanvasMutation) {
+             hh.push(this.deserializeAndPreloadCanvasEvents(bh.data, bh));
+             ("commands" in bh.data ? bh.data.commands : [bh.data]).forEach((hh => {
+               this.preloadImages(hh, bh)
+             }))
+           } return Promise.all(hh)
```

#### 83. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1074-L1086` → after: `L10655-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10655-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10655-L10687) · [Before (L1074-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1074-L1086)

```diff
-       getOrInitializeService(ZZ) {
-         let {
-           instanceIdentifier: fZ,
-           options: QZ = {}
-         } = ZZ, aZ = this.instances.get(fZ);
-         if (!aZ && this.component && (aZ = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (sZ = fZ, sZ === GZ ? void 0 : sZ),
-             options: QZ
-           }), this.instances.set(fZ, aZ), this.instancesOptions.set(fZ, QZ), this.invokeOnInitCallbacks(aZ, fZ), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, fZ, aZ)
-         } catch (pZ) {}
-         var sZ;
-         return aZ || null
+       preloadImages(hh, bh) {
+         if ("drawImage" === hh.property && "string" === typeof hh.args[0] && !this.imageMap.has(bh)) {
+           const hh = document.createElement("canvas"),
+             bh = hh.getContext("2d"),
+             Bh = null == bh ? void 0 : bh.createImageData(hh.width, hh.height);
+           null == bh || bh.putImageData(Bh, 0, 0)
+         }
+       }
+       async deserializeAndPreloadCanvasEvents(hh, bh) {
+         if (!this.canvasEventMap.has(bh)) {
+           const Bh = {
+             isUnchanged: !0
+           };
+           if ("commands" in hh) {
+             const xh = await Promise.all(hh.commands.map((async hh => {
+               const bh = await Promise.all(hh.args.map(Mv(this.imageMap, null, Bh)));
+ ... (17 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1088-L1090` → after: `L10689-L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10689-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10689-L10850) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.component ? this.component.multipleInstances ? ZZ : GZ : ZZ
+       applyIncremental(hh, bh) {
+         var Bh, xh, Vh;
+         const {
+           data: kh
+         } = hh;
+         switch (kh.source) {
+           case IO.Mutation:
+             try {
+               this.applyMutation(kh, bh)
+             } catch (Oh) {
+               this.warn(`Exception in mutation ${Oh.message||Oh}`, kh)
+             }
+             break;
+           case IO.Drag:
+           case IO.TouchMove:
+           case IO.MouseMove:
+ ... (146 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1092-L1093` → after: `L10852-L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L10852-L11020) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       applyMutation(hh, bh) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && bh && (this.usingVirtualDom = !0, Fk(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const Zh in this.legacy_missingNodeRetryMap) try {
+             const hh = this.legacy_missingNodeRetryMap[Zh],
+               bh = gk(hh.node, this.virtualDom, this.mirror);
+             bh && (hh.node = bh)
+           } catch (vh) {
+             this.warn(vh)
+           }
+         const Bh = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         hh.removes = hh.removes.filter((bh => !!Bh.getNode(bh.id) || (this.warnNodeNotFound(hh, bh.id), !1))), hh.removes.forEach((bh => {
+           var xh;
+           const Vh = Bh.getNode(bh.id);
+           if (!Vh) return;
+           let kh = Bh.getNode(bh.parentId);
+           if (!kh) return this.warnNodeNotFound(hh, bh.parentId);
+ ... (153 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1095-L1098` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11022-L11043) · [Before (L1095-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1095-L1098)

```diff
-     }
-     class yZ {
-       constructor(ZZ) {
-         this.name = ZZ, this.providers = new Map
+       applyScroll(hh, bh) {
+         var Bh, xh;
+         const Vh = this.mirror.getNode(hh.id);
+         if (!Vh) return this.debugNodeNotFound(hh, hh.id);
+         const kh = this.mirror.getMeta(Vh);
+         if (Vh === this.iframe.contentDocument) null == (Bh = this.iframe.contentWindow) || Bh.scrollTo({
+           top: hh.y,
+           left: hh.x,
+           behavior: bh ? "auto" : "smooth"
+         });
+         else if ((null == kh ? void 0 : kh.type) === FO.Document) null == (xh = Vh.defaultView) || xh.scrollTo({
+           top: hh.y,
+           left: hh.x,
+           behavior: bh ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1100-L1103` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11045-L11050) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1100-L1103)

```diff
-       HfZ(ZZ) {
-         const fZ = this.getProvider(ZZ.name);
-         if (fZ.isComponentSet()) throw new Error(`Component ${ZZ.name} has already been registered with ${this.name}`);
-         fZ.setComponent(ZZ)
+       applyInput(hh) {
+         const bh = this.mirror.getNode(hh.id);
+         if (!bh) return this.debugNodeNotFound(hh, hh.id);
+         try {
+           bh.checked = hh.isChecked, bh.value = hh.text
+         } catch (Bh) {}
```

#### 88. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1105-L1106` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11052-L11078) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(ZZ) {
-         this.getProvider(ZZ.name).isComponentSet() && this.providers.delete(ZZ.name), this.HfZ(ZZ)
+       applySelection(hh) {
+         try {
+           const bh = new Set,
+             Bh = hh.eW.map((hh => {
+               let {
+                 start: Bh,
+                 startOffset: xh,
+                 end: Vh,
+                 endOffset: kh
+               } = hh;
+               const Oh = this.mirror.getNode(Bh),
+                 vh = this.mirror.getNode(Vh);
+               if (!Oh || !vh) return;
+               const Zh = new Range;
+               Zh.setStart(Oh, xh), Zh.setEnd(vh, kh);
+               const Rh = Oh.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1108-L1111` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11080-L11083) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1108-L1111)

```diff
-       getProvider(ZZ) {
-         if (this.providers.has(ZZ)) return this.providers.get(ZZ);
-         const fZ = new pZ(ZZ, this);
-         return this.providers.set(ZZ, fZ), fZ
+       applyStyleSheetMutation(hh) {
+         var bh;
+         let Bh = null;
+         hh.styleId ? Bh = this.styleMirror.getStyle(hh.styleId) : hh.id && (Bh = (null == (bh = this.mirror.getNode(hh.id)) ? void 0 : bh.sheet) || null), Bh && (hh.source === IO.StyleSheetRule ? this.applyStyleSheetRule(hh, Bh) : hh.source === IO.StyleDeclaration && this.applySt … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1113-L1114` → after: `L11085-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11085-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11085-L11122) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       applyStyleSheetRule(hh, bh) {
+         var Bh, xh, Vh, kh;
+         if (null == (Bh = hh.adds) || Bh.forEach((hh => {
+             let {
+               rule: Bh,
+               index: xh
+             } = hh;
+             try {
+               if (Array.isArray(xh)) {
+                 const {
+                   positions: hh,
+                   index: Vh
+                 } = lO(xh), kh = wO(bh.cssRules, hh);
+                 null == kh || kh.insertRule(Bh, Vh)
+               } else {
+                 const hh = void 0 === xh ? void 0 : Math.min(xh, bh.cssRules.length);
+ ... (22 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1116-L1156` → after: `L11124-L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11124-L11132) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1116-L1156)

```diff
-     }
-   },
-   44425: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       e: () => NZ,
-       h: () => gZ,
-       i: () => IZ
-     });
-     const aZ = [];
-     var sZ;
-     ! function(ZZ) {
-       ZZ[ZZ.DEBUG = 0] = "DEBUG", ZZ[ZZ.VERBOSE = 1] = "VERBOSE", ZZ[ZZ.INFO = 2] = "INFO", ZZ[ZZ.WARN = 3] = "WARN", ZZ[ZZ.ERROR = 4] = "ERROR", ZZ[ZZ.SILENT = 5] = "SILENT"
-     }(sZ || (sZ = {}));
-     const GZ = {
-         debug: sZ.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       applyStyleDeclaration(hh, bh) {
+         if (hh.set) {
+           const Bh = wO(bh.rules, hh.index);
+           (null == Bh ? void 0 : Bh.style) && Bh.style.setProperty(hh.set.property, hh.set.value, hh.set.priority)
+         }
+         if (hh.remove) {
+           const Bh = wO(bh.rules, hh.index);
+           (null == Bh ? void 0 : Bh.style) && Bh.style.removeProperty(hh.remove.property)
+         }
```

#### 92. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1158-L1159` → after: `L11134-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11134-L11154) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       applyAdoptedStyleSheet(hh) {
+         var bh;
+         const Bh = this.mirror.getNode(hh.id);
+         if (!Bh) return;
+         null == (bh = hh.styles) || bh.forEach((hh => {
+           var bh;
+           let xh = null,
+             Vh = null;
+           if (mO(Bh) ? Vh = (null == (bh = Bh.ownerDocument) ? void 0 : bh.defaultView) || null : "#document" === Bh.nodeName && (Vh = Bh.defaultView), Vh) try {
+             xh = new Vh.CSSStyleSheet, this.styleMirror.add(xh, hh.styleId), this.applyStyleSheetRule({
+               source: IO.StyleSheetRule,
+               adds: hh.rules
+             }, xh)
+           } catch (kh) {}
+         }));
+         let xh = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1161-L1163` → after: `L11156-L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11156-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11156-L11174) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1161-L1163)

```diff
-       set logLevel(ZZ) {
-         if (!(ZZ in sZ)) throw new TypeError(`Invalid value "${ZZ}" assigned to \`logLevel\``);
-         this._logLevel = ZZ
+       legacy_resolveMissingNode(hh, bh, Bh, xh) {
+         const {
+           previousId: Vh,
+           nextId: kh
+         } = xh, Oh = Vh && hh[Vh], vh = kh && hh[kh];
+         if (Oh) {
+           const {
+             node: xh,
+             mutation: Vh
+           } = Oh;
+           bh.insertBefore(xh, Bh), delete hh[Vh.node.id], delete this.legacy_missingNodeRetryMap[Vh.node.id], (Vh.previousId || Vh.nextId) && this.legacy_resolveMissingNode(hh, bh, xh, Vh)
+         }
+         if (vh) {
+           const {
+             node: xh,
+             mutation: Vh
+ ... (3 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1165-L1166` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11176-L11185) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1165-L1166)

```diff
-       setLogLevel(ZZ) {
-         this._logLevel = "string" === typeof ZZ ? GZ[ZZ] : ZZ
+       moveAndHover(hh, bh, Bh, xh, Vh) {
+         const kh = this.mirror.getNode(Bh);
+         if (!kh) return this.debugNodeNotFound(Vh, Bh);
+         const Oh = KO(kh, this.iframe),
+           vh = hh * Oh.absoluteScale + Oh.x,
+           Zh = bh * Oh.absoluteScale + Oh.y;
+         this.mouse.style.left = `${vh}px`, this.mouse.style.top = `${Zh}px`, xh || this.drawMouseTail({
+           x: vh,
+           y: Zh
+         }), this.hoverElements(kh)
```

#### 95. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1168-L1169` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11187-L11201) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       drawMouseTail(hh) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: bh,
+           lineWidth: Bh,
+           strokeStyle: xh,
+           duration: Vh
+         } = !0 === this.config.mouseTail ? OZ : Object.assign({}, OZ, this.config.mouseTail), kh = () => {
+           if (!this.mouseTail) return;
+           const hh = this.mouseTail.getContext("2d");
+           hh && this.tailPositions.length && (hh.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), hh.beginPath(), hh.lineWidth = Bh, hh.lineCap = bh, hh.strokeStyle = xh, hh.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((bh => h … [truncated]
+         };
+         this.tailPositions.push(hh), kh(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((bh => bh !== hh)), kh()
+         }), Vh / this.speedService.state.context.timer.speed)
```

#### 96. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1171-L1173` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11203-L11209) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1171-L1173)

```diff
-       set logHandler(ZZ) {
-         if ("function" !== typeof ZZ) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = ZZ
+       hoverElements(hh) {
+         var bh;
+         null == (bh = this.lastHoveredRootNode || this.iframe.contentDocument) || bh.querySelectorAll(".\\:hover").forEach((hh => {
+           hh.classList.remove(":hover")
+         })), this.lastHoveredRootNode = hh.getRootNode();
+         let Bh = hh;
+         for (; Bh;) Bh.classList && Bh.classList.add(":hover"), Bh = Bh.parentElement
```

#### 97. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1175-L1176` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11211-L11212) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       isUserInteraction(hh) {
+         return hh.type === dO.IncrementalSnapshot && (hh.data.source > IO.Mutation && hh.data.source <= IO.Input)
```

#### 98. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1178-L1179` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11214-L11219) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1178-L1179)

```diff
-       set userLogHandler(ZZ) {
-         this._userLogHandler = ZZ
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(gO.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 99. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1181-L1183` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11221-L11222) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1181-L1183)

```diff
-       debug() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.DEBUG, ...fZ), this._logHandler(this, sZ.DEBUG, ...fZ)
+       warnNodeNotFound(hh, bh) {
+         this.warn(`Node with id '${bh}' not found. `, hh)
```

#### 100. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1185-L1187` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11224-L11225) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1185-L1187)

```diff
-       log() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.VERBOSE, ...fZ), this._logHandler(this, sZ.VERBOSE, ...fZ)
+       warnCanvasMutationFailed(hh, bh) {
+         this.warn("Has error on canvas update", bh, "canvas mutation:", hh)
```

#### 101. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1189-L1191` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11227-L11228) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1189-L1191)

```diff
-       info() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.INFO, ...fZ), this._logHandler(this, sZ.INFO, ...fZ)
+       debugNodeNotFound(hh, bh) {
+         this.debug(`Node with id '${bh}' not found. `, hh)
```

#### 102. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1199` → after: `L11231-L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11231-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11231-L11234) · [Before (L1194-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1194-L1199)

```diff
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.WARN, ...fZ), this._logHandler(this, sZ.WARN, ...fZ)
-       }
-       error() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.ERROR, ...fZ), this._logHandler(this, sZ.ERROR, ...fZ)
+         if (this.config.showWarning) {
+           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+           this.config.logger.warn(kZ, ...bh)
+         }
```

#### 103. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1201-L1230` → after: `L11236-L11239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11236-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/340.js#L11236-L11239) · [Before (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/340.js#L1201-L1230)

```diff
-     }
- 
-     function gZ(ZZ) {
-       aZ.forEach((fZ => {
-         fZ.setLogLevel(ZZ)
-       }))
-     }
- 
-     function IZ(ZZ, fZ) {
-       for (const QZ of aZ) {
-         let aZ = null;
-         fZ && fZ.level && (aZ = GZ[fZ.level]), QZ.userLogHandler = null === ZZ ? null : function(fZ, QZ) {
-           for (var GZ = arguments.length, pZ = new Array(GZ > 2 ? GZ - 2 : 0), yZ = 2; yZ < GZ; yZ++) pZ[yZ - 2] = arguments[yZ];
-           const rZ = pZ.map((ZZ => {
-             if (null == ZZ) return null;
-             if ("string" === typeof ZZ) return ZZ;
- ... (14 more removed lines; see GitHub link above)
+       debug() {
+         if (this.config.showDebug) {
+           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+           this.config.logger.log(kZ, ...bh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/341.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/341.js#L5)

```diff
-   44434: (ZZ, fZ, QZ) => {
+   44324: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L7-L18` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/341.js#L6) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/341.js#L7-L18)

```diff
-       getAnalytics: () => lf,
-       getGoogleAnalyticsClientId: () => Bf,
-       initializeAnalytics: () => xf,
-       isSupported: () => wf,
-       logEvent: () => sQ,
-       setAnalyticsCollectionEnabled: () => QQ,
-       setConsent: () => GQ,
-       setCurrentScreen: () => jf,
-       setDefaultEventParameters: () => aQ,
-       setUserId: () => ZQ,
-       setUserProperties: () => fQ,
-       settings: () => Rf
+       PRESET_SOURCES: () => xh
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L20-L37` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/341.js#L8-L15) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/341.js#L20-L37)

```diff
-     var aZ = QZ(44409),
-       sZ = QZ(44425),
-       GZ = QZ(44420),
-       pZ = QZ(44412);
-     let yZ, rZ;
-     const NZ = new WeakMap,
-       gZ = new WeakMap,
-       IZ = new WeakMap,
-       CZ = new WeakMap,
-       KZ = new WeakMap;
-     let vZ = {
-       get(ZZ, fZ, QZ) {
-         if (ZZ instanceof IDBTransaction) {
-           if ("done" === fZ) return gZ.get(ZZ);
-           if ("objectStoreNames" === fZ) return ZZ.objectStoreNames || IZ.get(ZZ);
-           if ("store" === fZ) return QZ.objectStoreNames[1] ? void 0 : QZ.objectStore(QZ.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     const xh = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L39-L136` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/341.js#L17-L26) · [Before (L39-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/341.js#L39-L136)

```diff
-       set: (ZZ, fZ, QZ) => (ZZ[fZ] = QZ, !0),
-       has: (ZZ, fZ) => ZZ instanceof IDBTransaction && ("done" === fZ || "store" === fZ) || fZ in ZZ
-     };
- 
-     function uZ(ZZ) {
-       return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (rZ || (rZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return ZZ.apply(hZ(this), QZ), zZ(NZ.get(this))
-       } : function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return zZ(ZZ.apply(hZ(this), QZ))
-       } : function(fZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         const GZ = ZZ.call(hZ(this), fZ, ...aZ);
-         return IZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), zZ(GZ)
-       }
- ... (82 more removed lines; see GitHub link above)
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L138-L675` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/341.js#L28-L37) · [Before (L138-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/341.js#L138-L675)

```diff
-       XZ = new GZ.h("installations", "Installations", MZ);
- 
-     function dZ(ZZ) {
-       return ZZ instanceof GZ.k && ZZ.code.includes("request-failed")
-     }
- 
-     function EZ(ZZ) {
-       let {
-         projectId: fZ
-       } = ZZ;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${fZ}/installations`
-     }
- 
-     function tZ(ZZ) {
-       return {
-         token: ZZ.token,
- ... (522 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/342.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/342.js#L1)

```diff
- /*! For license information please see vulf6.342.6f56b7d3.chunk.js.LICENSE.txt */
+ /*! For license information please see vzkonn.342.dd6406d1.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5-L4026` → after: `L5-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L5-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/342.js#L5-L31) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/342.js#L5-L4026)

```diff
-     44439: (ZZ, fZ, QZ) => {
-         QZ.r(fZ), QZ.d(fZ, {
-           ActionCodeOperation: () => CZ,
-           ActionCodeURL: () => Bf,
-           AuthCredential: () => Vf,
-           AuthErrorCodes: () => zZ,
-           EmailAuthCredential: () => mf,
-           EmailAuthProvider: () => fQ,
-           FacebookAuthProvider: () => GQ,
-           FactorId: () => rZ,
-           GithubAuthProvider: () => yQ,
-           GoogleAuthProvider: () => pQ,
-           OAuthCredential: () => xf,
-           OAuthProvider: () => sQ,
-           OperationType: () => IZ,
-           PhoneAuthCredential: () => jf,
- ... (4006 more removed lines; see GitHub link above)
+   44332: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       FirebaseError: () => xh.e,
+       SDK_VERSION: () => xh.h,
+       _DEFAULT_ENTRY_NAME: () => xh.l,
+       _addComponent: () => xh.p,
+       _addOrOverwriteComponent: () => xh.t,
+       _apps: () => xh.w,
+       _clearComponents: () => xh.x,
+       _components: () => xh.B,
+       _getProvider: () => xh.D,
+       _registerComponent: () => xh.G,
+       _removeServiceInstance: () => xh.H,
+       deleteApp: () => xh.K,
+       getApp: () => xh.P,
+       getApps: () => xh.N,
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L9` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L5-L30) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L4-L9)

```diff
-   44442: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       VenatusHashedEmailId: () => IZ,
-       hashEmailForVenatus: () => gZ,
-       normaliseEmailForVenatus: () => NZ,
-       startVenatusHashedEmailId: () => CZ
+   44351: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => Sh,
+       D: () => Lh,
+       F: () => Jh,
+       H: () => oh,
+       L: () => nh,
+       O: () => Wh,
+       P: () => ch,
+       R: () => Hh,
+       T: () => fh,
+       V: () => Qh,
+       Z: () => Kh,
+       b: () => Th,
+       bb: () => mh,
+       db: () => th,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L11-L16` → after: `L32-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L32-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L32-L274) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L11-L16)

```diff
-     var aZ = QZ(1082),
-       sZ = QZ(1203),
-       GZ = QZ(1743),
-       pZ = QZ(6634),
-       yZ = QZ(23),
-       rZ = QZ(1428);
+     const xh = function(hh) {
+         const bh = [];
+         let Bh = 0;
+         for (let xh = 0; xh < hh.length; xh++) {
+           let Vh = hh.charCodeAt(xh);
+           Vh < 128 ? bh[Bh++] = Vh : Vh < 2048 ? (bh[Bh++] = Vh >> 6 | 192, bh[Bh++] = 63 & Vh | 128) : 55296 === (64512 & Vh) && xh + 1 < hh.length && 56320 === (64512 & hh.charCodeAt(xh + 1)) ? (Vh = 65536 + ((1023 & Vh) << 10) + (1023 & hh.charCodeAt(++xh)), bh[Bh++] = Vh >> 1 … [truncated]
+         }
+         return bh
+       },
+       Vh = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (227 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L19-L21` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L277-L279) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L19-L21)

```diff
-       const fZ = ZZ.trim().toLowerCase(),
-         QZ = fZ.lastIndexOf("@");
-       return "gmail.com" !== fZ.slice(QZ + 1) ? fZ : `${fZ.slice(0,QZ).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       for (const bh in hh)
+         if (Object.prototype.hasOwnProperty.call(hh, bh)) return !1;
+       return !0
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L23-L25` → after: `L281-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L281-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L281-L648) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L23-L25)

```diff
-     async function gZ(ZZ) {
-       const fZ = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(NZ(ZZ)));
-       return (0, pZ.f)(new Uint8Array(fZ))
+ 
+     function Lh(hh, bh) {
+       if (hh === bh) return !0;
+       const Bh = Object.keys(hh),
+         xh = Object.keys(bh);
+       for (const Vh of Bh) {
+         if (!xh.includes(Vh)) return !1;
+         const Bh = hh[Vh],
+           kh = bh[Vh];
+         if (ph(Bh) && ph(kh)) {
+           if (!Lh(Bh, kh)) return !1
+         } else if (Bh !== kh) return !1
+       }
+       for (const Vh of xh)
+         if (!Bh.includes(Vh)) return !1;
+       return !0
+ ... (352 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L29` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L666) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L29)

```diff
-         this.firebaseSdk = ZZ, this.setHashedEmail = fZ, this.clearHashedEmail = QZ, this.sentHash = null, this.latestUpdate = 0
+         this._isDeleted = !1, this._options = Object.assign({}, hh), this._config = Object.assign({}, bh), this._name = bh.name, this._automaticDataCollectionEnabled = bh.automaticDataCollectionEnabled, this._container = Bh, this.container.IBh(new xh.g("app", (() => this), "PUBLI … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L31-L35` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L668-L669) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L31-L35)

```diff
-       async onLogin(ZZ) {
-         const fZ = ++this.latestUpdate,
-           QZ = (0, aZ.h)(sZ.q, ZZ) ? await this.emailOf(ZZ) : null,
-           GZ = null === QZ ? null : await gZ(QZ);
-         fZ === this.latestUpdate && GZ !== this.sentHash && (this.sentHash = GZ, null === GZ ? this.clearHashedEmail() : this.setHashedEmail(GZ))
+       get automaticDataCollectionEnabled() {
+         return this.checkDestroyed(), this._automaticDataCollectionEnabled
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L37-L40` → after: `L671-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L671-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L671-L706) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L37-L40)

```diff
-       async emailOf(ZZ) {
-         var fZ, QZ;
-         const aZ = null !== (fZ = await (null === (QZ = await this.firebaseSdk()) || void 0 === QZ ? void 0 : QZ.getCurrentUserEmail(ZZ))) && void 0 !== fZ ? fZ : null;
-         return null === aZ && console.warn(`AD: The ${ZZ} login has no email to hash for Venatus`), aZ
+       set automaticDataCollectionEnabled(hh) {
+         this.checkDestroyed(), this._automaticDataCollectionEnabled = hh
+       }
+       get name() {
+         return this.checkDestroyed(), this._name
+       }
+       get options() {
+         return this.checkDestroyed(), this._options
+       }
+       get config() {
+         return this.checkDestroyed(), this._config
+       }
+       get container() {
+         return this._container
+       }
+       get isDeleted() {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L45-L60` → after: `L731-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L731-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/343.js#L731-L1232) · [Before (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/343.js#L45-L60)

```diff
-       const ZZ = new IZ((() => GZ.bloxdSdkManager.firebase()), (ZZ => {
-           window.__VM.push(((fZ, QZ) => {
-             QZ.Instances.userIdentityManager.setUserHashedUserEmail(ZZ), console.log("AD: Gave Venatus the hashed email ID", ZZ)
-           }))
-         }), (() => {
-           window.__VM.push(((ZZ, fZ) => {
-             fZ.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         fZ = fZ => {
-           ZZ.onLogin(fZ.type).catch((ZZ => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", ZZ)
-           }))
-         },
-         QZ = rZ.userContextManager.peekCurrentUserContext();
-       null !== QZ && fZ(QZ), yZ.l.subscribe("userContextUpdated", fZ)
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eh;
+       const bh = hb.get(hh);
+       if (!bh && hh === Eh && (0, kh.H)()) return Wb();
+       if (!bh) throw Rb.create("no-app", {
+         appName: hh
+       });
+       return bh
+     }
+ 
+     function Hb() {
+       return Array.from(hb.values())
+     }
+     async function tb(hh) {
+       const bh = hh.name;
+       hb.has(bh) && (hb.delete(bh), await Promise.all(hh.container.getProviders().map((hh => hh.delete()))), hh.isDeleted = !0)
+     }
+ ... (486 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L145` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L5-L18) · [Before (L4-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L4-L145)

```diff
-   44456: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       $d: () => BZ,
-       $f: () => VQ,
-       Ae: () => uQ,
-       Af: () => sa,
-       B: () => lf,
-       Bb: () => aQ,
-       Bd: () => rZ,
-       Bg: () => vQ,
-       Cb: () => Kf,
-       Cd: () => gZ,
-       Cg: () => qQ,
-       Dc: () => If,
-       Df: () => pa,
-       Eb: () => yf,
- ... (126 more removed lines; see GitHub link above)
+   44365: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getAnalytics: () => Pb,
+       getGoogleAnalyticsClientId: () => Mb,
+       initializeAnalytics: () => rb,
+       isSupported: () => Ub,
+       logEvent: () => BB,
+       setAnalyticsCollectionEnabled: () => hB,
+       setConsent: () => xB,
+       setCurrentScreen: () => Ab,
+       setDefaultEventParameters: () => bB,
+       setUserId: () => Eb,
+       setUserProperties: () => ub,
+       settings: () => Gb
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L147-L805` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L20-L41) · [Before (L147-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L147-L805)

```diff
-     const aZ = -2147483648,
-       sZ = 12,
-       GZ = 12,
-       pZ = 4095,
-       yZ = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       rZ = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (643 more removed lines; see GitHub link above)
+     var xh = Bh(44341),
+       Vh = Bh(44359),
+       kh = Bh(44351),
+       Oh = Bh(44348);
+     let vh, Zh;
+     const Rh = new WeakMap,
+       nh = new WeakMap,
+       oh = new WeakMap,
+       Wh = new WeakMap,
+       Th = new WeakMap;
+     let Hh = {
+       get(hh, bh, Bh) {
+         if (hh instanceof IDBTransaction) {
+           if ("done" === bh) return nh.get(hh);
+           if ("objectStoreNames" === bh) return hh.objectStoreNames || oh.get(hh);
+           if ("store" === bh) return Bh.objectStoreNames[1] ? void 0 : Bh.objectStore(Bh.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L807-L861` → after: `L43-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L43-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L43-L53) · [Before (L807-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L807-L861)

```diff
-     function gQ(ZZ, fZ, QZ, aZ, sZ) {
-       var GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ;
-       switch (ZZ) {
-         case 32:
-           return 4 === aZ && (null === (GZ = sZ.tickEnd) || void 0 === GZ || GZ.call(sZ, zf.oC(fZ, QZ)), !0);
-         case 33:
-           return 12 === aZ && (null === (pZ = sZ.entitySpawned) || void 0 === pZ || pZ.call(sZ, hf.serverId(fZ, QZ), hf.index(fZ, QZ), hf.kind(fZ, QZ)), !0);
-         case 34:
-           return 12 === aZ && (null === (yZ = sZ.entityDespawned) || void 0 === yZ || yZ.call(sZ, hf.serverId(fZ, QZ), hf.index(fZ, QZ), hf.kind(fZ, QZ)), !0);
-         case 39:
-           return !(aZ < 20) && (null === (rZ = sZ.changeBlockFail) || void 0 === rZ || rZ.call(sZ, of.pos(fZ, QZ, 0), of.pos(fZ, QZ, 1), of.pos(fZ, QZ, 2), of.actual(fZ, QZ), of.dataLen(fZ, QZ), QZ + 20, aZ - 20), !0);
-         case 46:
-           return 0 === aZ && (null === (NZ = sZ.changeBlockFailEnd) || void 0 === NZ || NZ.call(sZ), !0);
-         case 48:
-           return 20 === aZ && (null === (gZ = sZ.inventoryEvent) || void 0 === gZ || gZ.call(sZ, nf.what(fZ, QZ), nf.value(fZ, QZ), nf.pos(fZ, QZ, 0), nf.pos(fZ, QZ, 1), nf.pos(fZ, QZ, 2), nf.block(fZ, QZ)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function th(hh) {
+       return hh !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Zh || (Zh = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(hh) ? function() {
+         for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
+         return hh.apply(Kh(this), Bh), Xh(Rh.get(this))
+       } : function() {
+         for (var bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
+         return Xh(hh.apply(Kh(this), Bh))
+       } : function(bh) {
+         for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
+         const kh = hh.call(Kh(this), bh, ...xh);
+         return oh.set(kh, bh.sort ? bh.sort() : [bh]), Xh(kh)
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L923` → after: `L58-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L58-L74) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L923)

```diff
-       return CQ.buffer !== ZZ.buffer && (CQ = new Uint8Array(ZZ.buffer)), CQ
+       return "function" === typeof hh ? th(hh) : (hh instanceof IDBTransaction && function(hh) {
+         if (nh.has(hh)) return;
+         const bh = new Promise(((bh, Bh) => {
+           const xh = () => {
+               hh.removeEventListener("complete", Vh), hh.removeEventListener("error", kh), hh.removeEventListener("abort", kh)
+             },
+             Vh = () => {
+               bh(), xh()
+             },
+             kh = () => {
+               Bh(hh.error || new DOMException("AbortError", "AbortError")), xh()
+             };
+           hh.addEventListener("complete", Vh), hh.addEventListener("error", kh), hh.addEventListener("abort", kh)
+         }));
+         nh.set(hh, bh)
+       }(hh), bh = hh, (vh || (vh = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((hh => bh instanceof hh)) ? new Proxy(hh, Hh) : hh);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L926-L929` → after: `L77-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L77-L97) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L926-L929)

```diff
-     function vQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(66, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function Xh(hh) {
+       if (hh instanceof IDBRequest) return function(hh) {
+         const bh = new Promise(((bh, Bh) => {
+           const xh = () => {
+               hh.removeEventListener("success", Vh), hh.removeEventListener("error", kh)
+             },
+             Vh = () => {
+               bh(Xh(hh.result)), xh()
+             },
+             kh = () => {
+               Bh(hh.error), xh()
+             };
+           hh.addEventListener("success", Vh), hh.addEventListener("error", kh)
+         }));
+         return bh.then((bh => {
+           bh instanceof IDBCursor && Rh.set(bh, hh)
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L932-L935` → after: `L104-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L104-L117) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L932-L935)

```diff
-     function uQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(67, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Ch(hh, bh) {
+       if (!(hh instanceof IDBDatabase) || bh in hh || "string" !== typeof bh) return;
+       if (lh.get(bh)) return lh.get(bh);
+       const Bh = bh.replace(/FromIndex$/, ""),
+         xh = bh !== Bh,
+         Vh = wh.includes(Bh);
+       if (!(Bh in (xh ? IDBIndex : IDBObjectStore).prototype) || !Vh && !mh.includes(Bh)) return;
+       const kh = async function(hh) {
+         const bh = this.transaction(hh, Vh ? "readwrite" : "readonly");
+         let kh = bh.store;
+         for (var Oh = arguments.length, vh = new Array(Oh > 1 ? Oh - 1 : 0), Zh = 1; Zh < Oh; Zh++) vh[Zh - 1] = arguments[Zh];
+         return xh && (kh = kh.index(vh.shift())), (await Promise.all([kh[Bh](...vh), Vh && bh.done]))[0]
+       };
+       return lh.set(bh, kh), kh
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L938-L941` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L140-L141) · [Before (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L938-L941)

```diff
-     function qQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(68, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function Sh(hh) {
+       return hh instanceof kh.i && hh.code.includes("request-failed")
```

#### 8. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L944-L948` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L144-L148) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L944-L948)

```diff
-     function zQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(69, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function ah(hh) {
+       let {
+         projectId: bh
+       } = hh;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${bh}/installations`
```

#### 9. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L951-L955` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L151-L158) · [Before (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L951-L955)

```diff
-     function hQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(128, fZ, 4 + sZ.length);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint8(GZ + 0, QZ), pZ.setUint16(GZ + 2, aZ, !0), KQ(pZ).set(sZ, pZ.byteOffset + GZ + 4), !0
+     function Nh(hh) {
+       return {
+         token: hh.token,
+         requestStatus: 2,
+         expiresIn: (bh = hh.expiresIn, Number(bh.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var bh
```

#### 10. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L957-L961` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L160-L167) · [Before (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L957-L961)

```diff
- 
-     function oQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(131, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setInt32(aZ + 0, QZ, !0), !0
+     async function gh(hh, bh) {
+       const Bh = (await bh.json()).error;
+       return Jh.create("request-failed", {
+         requestName: hh,
+         serverCode: Bh.code,
+         serverMessage: Bh.message,
+         serverStatus: Bh.status
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L964-L967` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L170-L178) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L964-L967)

```diff
-     function nQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(132, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Fh(hh) {
+       let {
+         apiKey: bh
+       } = hh;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": bh
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L970-L973` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L181-L188) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L970-L973)

```diff
-     function JQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(133, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function sh(hh, bh) {
+       let {
+         refreshToken: Bh
+       } = bh;
+       const xh = Fh(hh);
+       return xh.append("Authorization", function(hh) {
+         return `${ph} ${hh}`
+       }(Bh)), xh
```

#### 13. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L975-L979` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L190-L192) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L975-L979)

```diff
- 
-     function cQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(144, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     async function qh(hh) {
+       const bh = await hh();
+       return bh.status >= 500 && bh.status < 600 ? hh() : bh
```

#### 14. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L982-L986` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L195-L198) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L982-L986)

```diff
-     function bQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(145, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setInt32(GZ + 4, aZ, !0), pZ.setInt32(GZ + 8, sZ, !0), !0
+     function zh(hh) {
+       return new Promise((bh => {
+         setTimeout(bh, hh)
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L989-L993` → after: `L202-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L202-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L202-L214) · [Before (L989-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L989-L993)

```diff
-     function AQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(256, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint16(sZ + 0, QZ, !0), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function Dh() {
+       try {
+         const hh = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(hh), hh[0] = 112 + hh[0] % 16;
+         const bh = function(hh) {
+           const bh = (Bh = hh, btoa(String.fromCharCode(...Bh)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var Bh;
+           return bh.substr(0, 22)
+         }(hh);
+         return ch.test(bh) ? bh : ""
+       } catch (hh) {
+         return ""
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L996-L999` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L217-L218) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L996-L999)

```diff
-     function WQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(258, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function jh(hh) {
+       return `${hh.appName}!${hh.appId}`
```

#### 17. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1002-L1009` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L222-L232) · [Before (L1002-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1002-L1009)

```diff
-     function SQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(320, fZ, 48 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint16(NZ + 4, aZ, !0), gZ.setUint16(NZ + 6, sZ, !0), gZ.setUint32(NZ + 8, GZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 12 + 8 * IZ, pZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 36 + 4 * IZ, yZ[IZ], !0);
-       return KQ(gZ).set(rZ, gZ.byteOffset + NZ + 48), !0
+     function Gh(hh, bh) {
+       const Bh = jh(hh);
+       yh(Bh, bh),
+         function(hh, bh) {
+           const Bh = rh();
+           Bh && Bh.postMessage({
+             key: hh,
+             fid: bh
+           });
+           Uh()
+         }(Bh, bh)
```

#### 18. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1012-L1019` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L235-L238) · [Before (L1012-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1012-L1019)

```diff
-     function LQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(321, fZ, 48 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setInt32(NZ + 4, aZ, !0), gZ.setUint16(NZ + 8, sZ, !0), gZ.setUint16(NZ + 10, GZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 12 + 8 * IZ, pZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 36 + 4 * IZ, yZ[IZ], !0);
-       return KQ(gZ).set(rZ, gZ.byteOffset + NZ + 48), !0
+     function yh(hh, bh) {
+       const Bh = eh.get(hh);
+       if (Bh)
+         for (const xh of Bh) xh(bh)
```

#### 19. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1022-L1029` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L242-L245) · [Before (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1022-L1029)

```diff
-     function eQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = ZZ.KC(322, fZ, 44 + pZ.length);
-       if (yZ < 0) return !1;
-       const rZ = ZZ.view;
-       rZ.setUint32(yZ + 0, QZ, !0), rZ.setUint32(yZ + 4, aZ, !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat64(yZ + 8 + 8 * NZ, sZ[NZ], !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat32(yZ + 32 + 4 * NZ, GZ[NZ], !0);
-       return KQ(rZ).set(pZ, rZ.byteOffset + yZ + 44), !0
+     function rh() {
+       return !Ph && "BroadcastChannel" in self && (Ph = new BroadcastChannel("[Firebase] FID Change"), Ph.onmessage = hh => {
+         yh(hh.data.key, hh.data.fid)
+       }), Ph
```

#### 20. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1032-L1035` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L248-L249) · [Before (L1032-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1032-L1035)

```diff
-     function MQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(323, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Uh() {
+       0 === eh.size && Ph && (Ph.close(), Ph = null)
```

#### 21. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1038-L1044` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L254-L273) · [Before (L1038-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1038-L1044)

```diff
-     function XQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(324, fZ, 32 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       yZ.setUint32(pZ + 0, QZ, !0), yZ.setUint32(pZ + 4, aZ, !0);
-       for (let rZ = 0; rZ < 3; rZ++) yZ.setFloat64(pZ + 8 + 8 * rZ, sZ[rZ], !0);
-       return KQ(yZ).set(GZ, yZ.byteOffset + pZ + 32), !0
+     function Eh() {
+       return Mh || (Mh = function(hh, bh) {
+         let {
+           blocked: Bh,
+           upgrade: xh,
+           blocking: Vh,
+           terminated: kh
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Oh = indexedDB.open(hh, bh),
+           vh = Xh(Oh);
+         return xh && Oh.addEventListener("upgradeneeded", (hh => {
+           xh(Xh(Oh.result), hh.oldVersion, hh.newVersion, Xh(Oh.transaction))
+         })), Bh && Oh.addEventListener("blocked", (() => Bh())), vh.then((hh => {
+           kh && hh.addEventListener("close", (() => kh())), Vh && hh.addEventListener("versionchange", (() => Vh()))
+         })).catch((() => {})), vh
+       }("firebase-installations-database", 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1046-L1048` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L275-L280) · [Before (L1046-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1046-L1048)

```diff
- 
-     function dQ(ZZ, fZ) {
-       return !(ZZ.KC(325, fZ, 0) < 0)
+     async function uh(hh, bh) {
+       const Bh = jh(hh),
+         xh = (await Eh()).transaction(Ah, "readwrite"),
+         Vh = xh.objectStore(Ah),
+         kh = await Vh.get(Bh);
+       return await Vh.put(bh, Bh), await xh.done, kh && kh.fid === bh.fid || Gh(hh, bh.fid), bh
```

#### 23. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1050-L1055` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L282-L285) · [Before (L1050-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1050-L1055)

```diff
- 
-     function EQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(384, fZ, 16);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setUint32(pZ + 0, QZ, !0), yZ.setUint32(pZ + 4, aZ, !0), yZ.setFloat32(pZ + 8, sZ, !0), yZ.setFloat32(pZ + 12, GZ, !0), !0
+     async function hb(hh) {
+       const bh = jh(hh),
+         Bh = (await Eh()).transaction(Ah, "readwrite");
+       await Bh.objectStore(Ah).delete(bh), await Bh.done
```

#### 24. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1057-L1064` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L287-L293) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1057-L1064)

```diff
- 
-     function tQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = ZZ.KC(385, fZ, 36 + pZ.length);
-       if (yZ < 0) return !1;
-       const rZ = ZZ.view;
-       rZ.setUint32(yZ + 0, QZ, !0), rZ.setUint32(yZ + 4, aZ, !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat64(yZ + 8 + 8 * NZ, sZ[NZ], !0);
-       return rZ.setUint32(yZ + 32, GZ, !0), KQ(rZ).set(pZ, rZ.byteOffset + yZ + 36), !0
+     async function bb(hh, bh) {
+       const Bh = jh(hh),
+         xh = (await Eh()).transaction(Ah, "readwrite"),
+         Vh = xh.objectStore(Ah),
+         kh = await Vh.get(Bh),
+         Oh = bh(kh);
+       return void 0 === Oh ? await Vh.delete(Bh) : await Vh.put(Oh, Bh), await xh.done, !Oh || kh && kh.fid === Oh.fid || Gh(hh, Oh.fid), Oh
```

#### 25. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1066-L1074` → after: `L295-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L295-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L295-L386) · [Before (L1066-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1066-L1074)

```diff
- 
-     function iQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(386, fZ, 56 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint8(NZ + 4, aZ);
-       for (let IZ = 0; IZ < 4; IZ++) gZ.setFloat32(NZ + 8 + 4 * IZ, sZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 24 + 8 * IZ, GZ[IZ], !0);
-       return gZ.setUint32(NZ + 48, pZ, !0), gZ.setUint32(NZ + 52, yZ, !0), KQ(gZ).set(rZ, gZ.byteOffset + NZ + 56), !0
+     async function Bb(hh) {
+       let bh;
+       const Bh = await bb(hh.appConfig, (Bh => {
+         const xh = function(hh) {
+             const bh = hh || {
+               fid: Dh(),
+               registrationStatus: 0
+             };
+             return kb(bh)
+           }(Bh),
+           Vh = function(hh, bh) {
+             if (0 === bh.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: bh,
+                   registrationPromise: Promise.reject(Jh.create("app-offline"))
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1076-L1086` → after: `L388-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L388-L398) · [Before (L1076-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1076-L1086)

```diff
- 
-     function HQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(387, fZ, 56);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint16(NZ + 4, aZ, !0), gZ.setUint8(NZ + 6, sZ);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 8 + 8 * IZ, GZ[IZ], !0);
-       for (let IZ = 0; IZ < 2; IZ++) gZ.setFloat32(NZ + 32 + 4 * IZ, pZ[IZ], !0);
-       gZ.setFloat32(NZ + 40, yZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 44 + 4 * IZ, rZ[IZ], !0);
-       return !0
+     async function xb(hh) {
+       let bh = await Vb(hh.appConfig);
+       for (; 1 === bh.registrationStatus;) await zh(100), bh = await Vb(hh.appConfig);
+       if (0 === bh.registrationStatus) {
+         const {
+           installationEntry: bh,
+           registrationPromise: Bh
+         } = await Bb(hh);
+         return Bh || bh
+       }
+       return bh
```

#### 27. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1089-L1092` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L401-L405) · [Before (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1089-L1092)

```diff
-     function PQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(388, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Vb(hh) {
+       return bb(hh, (hh => {
+         if (!hh) throw Jh.create("installation-not-found");
+         return kb(hh)
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1095-L1099` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L408-L413) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1095-L1099)

```diff
-     function UQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(389, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setInt32(sZ + 0, QZ, !0), GZ.setFloat32(sZ + 4, aZ, !0), !0
+     function kb(hh) {
+       return 1 === (bh = hh).registrationStatus && bh.registrationTime + Qh < Date.now() ? {
+         fid: hh.fid,
+         registrationStatus: 0
+       } : hh;
+       var bh
```

#### 29. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1101-L1106` → after: `L415-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L415-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L415-L449) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1101-L1106)

```diff
- 
-     function kQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(390, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setInt32(sZ + 0, QZ, !0), GZ.setFloat32(sZ + 4, aZ, !0), !0
+     async function Ob(hh, bh) {
+       let {
+         appConfig: Bh,
+         heartbeatServiceProvider: xh
+       } = hh;
+       const Vh = function(hh, bh) {
+           let {
+             fid: Bh
+           } = bh;
+           return `${ah(hh)}/${Bh}/authTokens:generate`
+         }(Bh, bh),
+         kh = sh(Bh, bh),
+         Oh = xh.getImmediate({
+           optional: !0
+         });
+       if (Oh) {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1108-L1113` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L451-L500) · [Before (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1108-L1113)

```diff
- 
-     function VQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(391, fZ, 12);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setFloat32(pZ + 0, QZ, !0), yZ.setFloat32(pZ + 4, aZ, !0), yZ.setUint8(pZ + 8, sZ), yZ.setUint8(pZ + 9, GZ), !0
+     async function vb(hh) {
+       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const xh = await bb(hh.appConfig, (xh => {
+         if (!Rb(xh)) throw Jh.create("not-registered");
+         const Vh = xh.authToken;
+         if (!Bh && function(hh) {
+             return 2 === hh.requestStatus && ! function(hh) {
+               const bh = Date.now();
+               return bh < hh.creationTime || hh.creationTime + hh.expiresIn < bh + dh
+             }(hh)
+           }(Vh)) return xh;
+         if (1 === Vh.requestStatus) return bh = async function(hh, bh) {
+           let Bh = await Zb(hh.appConfig);
+           for (; 1 === Bh.authToken.requestStatus;) await zh(100), Bh = await Zb(hh.appConfig);
+           const xh = Bh.authToken;
+           return 0 === xh.requestStatus ? vb(hh, bh) : xh
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1116-L1119` → after: `L503-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L503-L513) · [Before (L1116-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1116-L1119)

```diff
-     function DQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(392, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Zb(hh) {
+       return bb(hh, (hh => {
+         if (!Rb(hh)) throw Jh.create("not-registered");
+         const bh = hh.authToken;
+         return 1 === (Bh = bh).requestStatus && Bh.requestTime + Qh < Date.now() ? Object.assign(Object.assign({}, hh), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : hh;
+         var Bh
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1122-L1126` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L516-L517) · [Before (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1122-L1126)

```diff
-     function YQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(393, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint32(GZ + 0, QZ, !0), pZ.setUint16(GZ + 4, aZ, !0), pZ.setFloat32(GZ + 8, sZ, !0), !0
+     function Rb(hh) {
+       return void 0 !== hh && 2 === hh.registrationStatus
```

#### 33. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1128-L1137` → after: `L519-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L519-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L519-L528) · [Before (L1128-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1128-L1137)

```diff
- 
-     function OQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ) {
-       const KZ = ZZ.KC(394, fZ, 60 + CZ.length);
-       if (KZ < 0) return !1;
-       const vZ = ZZ.view;
-       vZ.setUint32(KZ + 0, QZ, !0), vZ.setUint16(KZ + 4, aZ, !0), vZ.setUint8(KZ + 6, sZ), vZ.setUint8(KZ + 7, GZ);
-       for (let uZ = 0; uZ < 3; uZ++) vZ.setFloat64(KZ + 8 + 8 * uZ, pZ[uZ], !0);
-       vZ.setFloat32(KZ + 32, yZ, !0), vZ.setInt32(KZ + 36, rZ, !0);
-       for (let uZ = 0; uZ < 3; uZ++) vZ.setFloat32(KZ + 40 + 4 * uZ, NZ[uZ], !0);
-       return vZ.setFloat32(KZ + 52, gZ, !0), vZ.setFloat32(KZ + 56, IZ, !0), KQ(vZ).set(CZ, vZ.byteOffset + KZ + 60), !0
+     async function nb(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Bh = hh;
+       await async function(hh) {
+         const {
+           registrationPromise: bh
+         } = await Bb(hh);
+         bh && await bh
+       }(Bh);
+       return (await vb(Bh, bh)).token
```

#### 34. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1140-L1143` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L531-L534) · [Before (L1140-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1140-L1143)

```diff
-     function FQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(398, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function ob(hh) {
+       return Jh.create("missing-app-config-values", {
+         valueName: hh
+       })
```

#### 35. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1146-L1150` → after: `L594-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L594-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L594-L601) · [Before (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1146-L1150)

```diff
-     function TQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(399, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint32(GZ + 0, QZ, !0), pZ.setUint32(GZ + 4, aZ, !0), pZ.setFloat32(GZ + 8, sZ, !0), !0
+     function wb(hh) {
+       if (!hh.startsWith(fb)) {
+         const bh = mb.create("invalid-gtag-resource", {
+           gtagURL: hh
+         });
+         return Xb.warn(bh.message), ""
+       }
+       return hh
```

#### 36. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1153-L1158` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L604-L605) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1153-L1158)

```diff
-     function RQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(400, fZ, 128);
-       if (aZ < 0) return !1;
-       const sZ = ZZ.view;
-       for (let GZ = 0; GZ < 32; GZ++) sZ.setFloat32(aZ + 0 + 4 * GZ, QZ[GZ], !0);
-       return !0
+     function lb(hh) {
+       return Promise.all(hh.map((hh => hh.catch((hh => hh)))))
```

#### 37. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1161-L1164` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L608-L617) · [Before (L1161-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1161-L1164)

```diff
-     function mQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(448, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setFloat32(aZ + 0, QZ, !0), !0
+     function Cb(hh, bh) {
+       const Bh = function(hh, bh) {
+           let Bh;
+           return window.trustedTypes && (Bh = window.trustedTypes.createPolicy(hh, bh)), Bh
+         }("firebase-js-sdk-policy", {
+           createScriptURL: wb
+         }),
+         xh = document.createElement("script"),
+         Vh = `${fb}?l=${hh}&id=${bh}`;
+       xh.src = Bh ? null === Bh || void 0 === Bh ? void 0 : Bh.createScriptURL(Vh) : Vh, xh.async = !0, document.head.appendChild(xh)
```

#### 38. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1168-L1172` → after: `L621-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L621-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L621-L676) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1168-L1172)

```diff
-       const sZ = ZZ.KC(450, fZ, 12);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 2; pZ++) GZ.setFloat32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setUint8(sZ + 8, aZ), !0
+       return async function(Vh) {
+         try {
+           for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
+           if ("event" === Vh) {
+             const [xh, Vh] = Oh;
+             await async function(hh, bh, Bh, xh, Vh) {
+               try {
+                 let kh = [];
+                 if (Vh && Vh.send_to) {
+                   let hh = Vh.send_to;
+                   Array.isArray(hh) || (hh = [hh]);
+                   const xh = await lb(Bh);
+                   for (const Bh of hh) {
+                     const hh = xh.find((hh => hh.measurementId === Bh)),
+                       Vh = hh && bh[hh.appId];
+                     if (!Vh) {
+ ... (40 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1175-L1179` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L695-L699) · [Before (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1175-L1179)

```diff
-     function xQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(452, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setFloat32(sZ + 0, QZ, !0), GZ.setUint8(sZ + 4, aZ), !0
+     function Qb(hh) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": hh
+       })
```

#### 40. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1181-L1186` → after: `L701-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L701-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L701-L814) · [Before (L1181-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1181-L1186)

```diff
- 
-     function wQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(454, fZ, 4);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint8(GZ + 0, QZ), pZ.setUint8(GZ + 1, aZ), pZ.setUint8(GZ + 2, sZ), !0
+     async function Lb(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb,
+         Bh = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: xh,
+         apiKey: Vh,
+         measurementId: kh
+       } = hh.options;
+       if (!xh) throw mb.create("no-app-id");
+       if (!Vh) {
+         if (kh) return {
+           measurementId: kh,
+           appId: xh
+         };
+         throw mb.create("no-api-key")
+       }
+ ... (98 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1189-L1194` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L818-L819) · [Before (L1189-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1189-L1194)

```diff
-     function jQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(455, fZ, 40);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 9; pZ++) GZ.setInt32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setUint32(sZ + 36, aZ, !0), !0
+     function Sb(hh) {
+       Jb = hh
```

#### 42. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1197-L1201` → after: `L822-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L822-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L822-L859) · [Before (L1197-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1197-L1201)

```diff
-     function BQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(456, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setFloat32(sZ + 0, QZ, !0), GZ.setUint8(sZ + 4, aZ), !0
+     function ab(hh) {
+       Ib = hh
+     }
+     async function Nb(hh, bh, Bh, xh, Vh, Oh, vh) {
+       var Zh;
+       const Rh = Lb(hh);
+       Rh.then((bh => {
+         Bh[bh.measurementId] = bh.appId, hh.options.measurementId && bh.measurementId !== hh.options.measurementId && Xb.warn(`The measurement ID in the local Firebase config (${hh.options.measurementId}) does not match the measurement ID fetched from the server (${bh.measurement … [truncated]
+       })).catch((hh => Xb.error(hh))), bh.push(Rh);
+       const nh = async function() {
+         if (!(0, kh.bb)()) return Xb.warn(mb.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, kh.mb)()
+         } catch (hh) {
+ ... (22 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1204-L1210` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L868-L870) · [Before (L1204-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1204-L1210)

```diff
-     function Za(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(457, fZ, 16);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       for (let yZ = 0; yZ < 3; yZ++) pZ.setInt32(GZ + 0 + 4 * yZ, QZ[yZ], !0);
-       for (let yZ = 0; yZ < 3; yZ++) pZ.setInt8(GZ + 12 + 1 * yZ, aZ[yZ]);
-       return pZ.setUint8(GZ + 15, sZ), !0
+     function Gb(hh) {
+       if (eb) throw mb.create("already-initialized");
+       hh.dataLayerName && (Db = hh.dataLayerName), hh.gtagName && (jb = hh.gtagName)
```

#### 44. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1213-L1218` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L873-L914) · [Before (L1213-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1213-L1218)

```diff
-     function fa(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(458, fZ, 16);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 3; pZ++) GZ.setFloat32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setFloat32(sZ + 12, aZ, !0), !0
+     function yb(hh, bh, Bh) {
+       ! function() {
+         const hh = [];
+         if ((0, kh.T)() && hh.push("This is a browser extension environment."), (0, kh.m)() || hh.push("Cookies are not available."), hh.length > 0) {
+           const bh = hh.map(((hh, bh) => `(${bh+1}) ${hh}`)).join(" "),
+             Bh = mb.create("invalid-analytics-context", {
+               errorInfo: bh
+             });
+           Xb.warn(Bh.message)
+         }
+       }();
+       const xh = hh.options.appId;
+       if (!xh) throw mb.create("no-app-id");
+       if (!hh.options.apiKey) {
+         if (!hh.options.measurementId) throw mb.create("no-api-key");
+         Xb.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${hh.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1221-L1225` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L917-L921) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1221-L1225)

```diff
-     function Qa(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(459, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setUint32(GZ + 4, aZ, !0), pZ.setUint8(GZ + 8, sZ), !0
+     function Pb() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xh.P)();
+       hh = (0, kh.P)(hh);
+       const bh = (0, xh.D)(hh, tb);
+       return bh.isInitialized() ? bh.getImmediate() : rb(hh)
```

#### 46. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1228-L1232` → after: `L924-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L924-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L924-L944) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1228-L1232)

```diff
-     function aa(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(530, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function rb(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Bh = (0, xh.D)(hh, tb);
+       if (Bh.isInitialized()) {
+         const hh = Bh.getImmediate();
+         if ((0, kh.D)(bh, Bh.getOptions())) return hh;
+         throw mb.create("already-initialized")
+       }
+       return Bh.initialize({
+         options: bh
+       })
+     }
+     async function Ub() {
+       if ((0, kh.T)()) return !1;
+       if (!(0, kh.m)()) return !1;
+       if (!(0, kh.bb)()) return !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1235-L1239` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L947-L966) · [Before (L1235-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1235-L1239)

```diff
-     function sa(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(531, fZ, 12 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setFloat32(pZ + 0, QZ, !0), yZ.setFloat32(pZ + 4, aZ, !0), yZ.setUint32(pZ + 8, sZ, !0), KQ(yZ).set(GZ, yZ.byteOffset + pZ + 12), !0
+     function Ab(hh, bh, Bh) {
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
+         if (xh && xh.global) return hh("set", {
+           screen_name: Bh
+         }), Promise.resolve();
+         hh("config", await bh, {
+           update: !0,
+           screen_name: Bh
+         })
+       }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
+     }
+     async function Mb(hh) {
+       return hh = (0, kh.P)(hh), async function(hh, bh) {
+         const Bh = await bh;
+         return new Promise(((bh, xh) => {
+           hh("get", Bh, "client_id", (hh => {
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1242-L1246` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L969-L978) · [Before (L1242-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1242-L1246)

```diff
-     function Ga(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(532, fZ, 12 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setInt32(pZ + 0, QZ, !0), yZ.setInt32(pZ + 4, aZ, !0), yZ.setUint32(pZ + 8, sZ, !0), KQ(yZ).set(GZ, yZ.byteOffset + pZ + 12), !0
+     function Eb(hh, bh, Bh) {
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
+         if (xh && xh.global) return hh("set", {
+           user_id: Bh
+         }), Promise.resolve();
+         hh("config", await bh, {
+           update: !0,
+           user_id: Bh
+         })
+       }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
```

#### 49. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1249-L1253` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L981-L992) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1249-L1253)

```diff
-     function pa(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(533, fZ, 8 + sZ.length);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setInt32(GZ + 4, aZ, !0), KQ(pZ).set(sZ, pZ.byteOffset + GZ + 8), !0
+     function ub(hh, bh, Bh) {
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh) {
+         if (xh && xh.global) {
+           const bh = {};
+           for (const hh of Object.keys(Bh)) bh[`user_properties.${hh}`] = Bh[hh];
+           return hh("set", bh), Promise.resolve()
+         }
+         hh("config", await bh, {
+           update: !0,
+           user_properties: Bh
+         })
+       }(cb, Fb[hh.app.options.appId], bh, Bh).catch((hh => Xb.error(hh)))
```

#### 50. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1257` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L996-L999) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1257)

```diff
-       return !(ZZ.KC(576, fZ, 0) < 0)
+       hh = (0, kh.P)(hh), async function(hh, bh) {
+         const Bh = await hh;
+         window[`ga-disable-${Bh}`] = !bh
+       }(Fb[hh.app.options.appId], bh).catch((hh => Xb.error(hh)))
```

#### 51. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1260-L1267` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L1002-L1003) · [Before (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1260-L1267)

```diff
-     function ra(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(577, fZ, 36 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       yZ.setUint8(pZ + 0, QZ);
-       for (let rZ = 0; rZ < 16; rZ++) yZ.setUint8(pZ + 4 + 1 * rZ, aZ[rZ]);
-       for (let rZ = 0; rZ < 16; rZ++) yZ.setUint8(pZ + 20 + 1 * rZ, sZ[rZ]);
-       return KQ(yZ).set(GZ, yZ.byteOffset + pZ + 36), !0
+     function bB(hh) {
+       cb ? cb("set", hh) : ab(hh)
```

#### 52. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1271-L1274` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L1007-L1015) · [Before (L1271-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1271-L1274)

```diff
-       const sZ = ZZ.KC(578, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+       hh = (0, kh.P)(hh), async function(hh, bh, Bh, xh, Vh) {
+         if (Vh && Vh.global) hh("event", Bh, xh);
+         else {
+           const Vh = await bh;
+           hh("event", Bh, Object.assign(Object.assign({}, xh), {
+             send_to: Vh
+           }))
+         }
+       }(cb, Fb[hh.app.options.appId], bh, Bh, xh).catch((hh => Xb.error(hh)))
```

#### 53. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1277-L1281` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L1018-L1019) · [Before (L1277-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1277-L1281)

```diff
-     function ga(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
-       const rZ = ZZ.KC(579, fZ, 36);
-       if (rZ < 0) return !1;
-       const NZ = ZZ.view;
-       return NZ.setFloat64(rZ + 0, QZ, !0), NZ.setFloat64(rZ + 8, aZ, !0), NZ.setFloat64(rZ + 16, sZ, !0), NZ.setFloat64(rZ + 24, GZ, !0), NZ.setUint16(rZ + 32, pZ, !0), NZ.setUint8(rZ + 34, yZ), !0
+     function xB(hh) {
+       cb ? cb("consent", "update", hh) : Sb(hh)
```

#### 54. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1283-L1289` → after: `L1021-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1021-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L1021-L1037) · [Before (L1283-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1283-L1289)

```diff
-     class Ia {
-       constructor(ZZ, fZ) {
-         this.core = ZZ, this.afterCall = fZ
-       }
-       canModify(ZZ, fZ, QZ) {
-         const aZ = this.core.Tm(ZZ, fZ, QZ);
-         return this.afterCall(), aZ
+     const VB = "@firebase/analytics",
+       kB = "0.10.0";
+     (0, xh.G)(new Oh.g(tb, ((hh, bh) => {
+       let {
+         options: Bh
+       } = bh;
+       return yb(hh.getProvider("app").getImmediate(), hh.getProvider("installations-internal").getImmediate(), Bh)
+     }), "PUBLIC")), (0, xh.G)(new Oh.g("analytics-internal", (function(hh) {
+       try {
+         const bh = hh.getProvider(tb).getImmediate();
+         return {
+           logEvent: (hh, Bh, xh) => BB(bh, hh, Bh, xh)
+         }
+       } catch (bh) {
+         throw mb.create("interop-component-reg-failed", {
+           reason: bh
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1291-L1431` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/344.js#L1039) · [Before (L1291-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/344.js#L1291-L1431)

```diff
-       terrainBlocked(ZZ, fZ, QZ, aZ, sZ) {
-         const GZ = this.core.B_(ZZ, fZ, QZ, aZ, sZ);
-         return this.afterCall(), GZ
-       }
-       DC(ZZ, fZ, QZ, aZ) {
-         const sZ = this.core.h_(ZZ, fZ, QZ, aZ);
-         return this.afterCall(), sZ
-       }
-       blockData(ZZ, fZ, QZ) {
-         const aZ = this.core.jR(ZZ, fZ, QZ);
-         return this.afterCall(), aZ
-       }
-       cameraSweep(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         const yZ = this.core.Um(ZZ, fZ, QZ, aZ, sZ, GZ, pZ);
-         return this.afterCall(), yZ
-       }
- ... (125 more removed lines; see GitHub link above)
+     }), "PRIVATE")), (0, xh.W)(VB, kB), (0, xh.W)(VB, kB, "esm2017")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L211` → after: `L5-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L5-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L5-L98) · [Before (L4-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L4-L211)

```diff
-   44481: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       g: () => yZ,
-       i: () => pZ
-     });
-     var aZ = QZ(44488),
-       sZ = QZ(8383),
-       GZ = QZ(44497);
- 
-     function pZ(ZZ) {
-       return ZZ.payloadKind === sZ.Rc.Msgpack ? (0, aZ.d)(ZZ.payload) : void 0
-     }
- 
-     function yZ(ZZ, fZ) {
-       if (fZ.payloadKind === sZ.Rc.Bytes || fZ.payloadKind === sZ.Rc.MsgpackBin) return (0, GZ.b)(ZZ, fZ.payload)
- ... (192 more removed lines; see GitHub link above)
+     44367: (hh, bh, Bh) => {
+         Bh.r(bh), Bh.d(bh, {
+           ActionCodeOperation: () => Wh,
+           ActionCodeURL: () => Mb,
+           AuthCredential: () => qb,
+           AuthErrorCodes: () => Xh,
+           EmailAuthCredential: () => yb,
+           EmailAuthProvider: () => ub,
+           FacebookAuthProvider: () => xB,
+           FactorId: () => Zh,
+           GithubAuthProvider: () => kB,
+           GoogleAuthProvider: () => VB,
+           OAuthCredential: () => rb,
+           OAuthProvider: () => BB,
+           OperationType: () => oh,
+           PhoneAuthCredential: () => Ab,
+ ... (78 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L215-L387` → after: `L102-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L102-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L102-L144) · [Before (L215-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L215-L387)

```diff
-         return aZ.decode(QZ.subarray(fZ, fZ + ZZ))
-       }
-       bin(ZZ) {
-         const fZ = this.take(ZZ);
-         return this.bytes.subarray(fZ, fZ + ZZ)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(ZZ) {
-         this.enter();
-         const fZ = [];
-         for (let QZ = 0; QZ < ZZ; QZ++) fZ.push(this.value());
-         return this.depth--, fZ
-       }
-       map(ZZ) {
- ... (157 more removed lines; see GitHub link above)
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var Oh = Bh(44359),
+           vh = Bh(44348);
+         const Zh = {
+             PHONE: "phone",
+             TOTP: "totp"
+           },
+           Rh = {
+             FACEBOOK: "facebook.com",
+             GITHUB: "github.com",
+             GOOGLE: "google.com",
+             PASSWORD: "password",
+             PHONE: "phone",
+             TWITTER: "twitter.com"
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L391-L515` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L147) · [Before (L391-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L391-L515)

```diff
-         return sZ.decode(this.buf.subarray(fZ, QZ))
-       }
-       bytes() {
-         return this.fixed(this.size())
-       }
-       fixed(ZZ) {
-         const fZ = this.take(ZZ);
-         return this.buf.slice(fZ, fZ + ZZ)
-       }
-       index(ZZ) {
-         const fZ = this.long();
-         if (!(fZ >= 0 && fZ < ZZ)) throw new RangeError(`avro: index ${fZ} of ${ZZ}`);
-         return fZ
-       }
-       aC(ZZ) {
-         const fZ = [];
- ... (109 more removed lines; see GitHub link above)
+         const Hh = function() {
```

#### 4. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L517-L519` → after: `L149-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L149-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L149-L253) · [Before (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L517-L519)

```diff
-               mQ: lZ(ZZ),
-               lQ: ZZ.float(),
-               xQ: ZZ.long()
+               "admin-restricted-operation": "This operation is restricted to administrators only.",
+               "argument-error": "",
+               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
+               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
+               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
+               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
+               "cordova-not-ready": "Cordova framework is not ready.",
+               "cors-unsupported": "This browser is not supported.",
+               "credential-already-in-use": "This credential is already associated with a different user account.",
+               "custom-token-mismatch": "The custom token corresponds to a different audience.",
+               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
+               "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
+               "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
+               "email-change-needs-verification": "Multi-factor users must always have a verified email.",
+               "email-already-in-use": "The email address is already in use by another account.",
+               "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L521-L526` → after: `L255-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L255-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L255-L557) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L521-L526)

```diff
-           }(fZ);
-         case sZ:
-           return function(ZZ) {
-             return {
-               HG: tZ(ZZ),
-               PG: tZ(ZZ)
+           },
+           th = Th,
+           fh = new xh.e("auth", "Firebase", {
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }),
+           Xh = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+ ... (287 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L528-L533` → after: `L559-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L559-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L559-L673) · [Before (L528-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L528-L533)

```diff
-           }(fZ);
-         case GZ:
-           return function(ZZ) {
-             return {
-               yf: ZZ.bool(),
-               rf: tZ(ZZ)
+           } catch (kh) {
+             if (kh instanceof xh.i) throw kh;
+             wh(hh, "network-request-failed", {
+               message: String(kh)
+             })
+           }
+         }
+         async function ch(hh, bh, Bh, xh) {
+           let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+           const kh = await qh(hh, bh, Bh, xh, Vh);
+           return "mfaPendingCredential" in kh && wh(hh, "multi-factor-auth-required", {
+             _serverResponse: kh
+           }), kh
+         }
+ 
+         function Dh(hh, bh, Bh, xh) {
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L535-L542` → after: `L675-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L675-L688) · [Before (L535-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L535-L542)

```diff
-           }(fZ);
-         case pZ:
-           return fZ.str();
-         case yZ:
-           return function(ZZ) {
-             return {
-               id: ZZ.long(),
-               qQ: pf(ZZ)
+           }
+           schedule() {
+             let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             if (!this.isRunning) return;
+             const bh = this.getInterval(hh);
+             this.timerId = setTimeout((async () => {
+               await this.iteration()
+             }), bh)
+           }
+           async iteration() {
+             try {
+               await this.user.getIdToken(!0)
+             } catch (hh) {
+               return void("auth/network-request-failed" === (null === hh || void 0 === hh ? void 0 : hh.code) && this.schedule(!0))
```

#### 8. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L544-L546` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L690-L703) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L544-L546)

```diff
-           }(fZ);
-         case rZ:
-           return function(ZZ) {
+             this.schedule()
+           }
+         }
+         class Eh {
+           constructor(hh, bh) {
+             this.createdAt = hh, this.lastLoginAt = bh, this._initializeTime()
+           }
+           _initializeTime() {
+             this.lastSignInTime = Gh(this.lastLoginAt), this.creationTime = Gh(this.createdAt)
+           }
+           _copy(hh) {
+             this.createdAt = hh.createdAt, this.lastLoginAt = hh.lastLoginAt, this._initializeTime()
+           }
+           toJSON() {
```

#### 9. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L548-L549` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L705-L706) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L548-L549)

```diff
-               Ia: tZ(ZZ),
-               Ca: rf(ZZ)
+               createdAt: this.createdAt,
+               lastLoginAt: this.lastLoginAt
```

#### 10. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L551-L558` → after: `L708-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L708-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L708-L725) · [Before (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L551-L558)

```diff
-           }(fZ);
-         case NZ:
-           return fZ.str();
-         case gZ:
-         case IZ:
-           return fZ.long();
-         case CZ:
-           return function(ZZ) {
+           }
+         }
+         async function uh(hh) {
+           var bh;
+           const Bh = hh.auth,
+             xh = await hh.getIdToken(),
+             Vh = await Ah(hh, async function(hh, bh) {
+               return qh(hh, "POST", "/v1/accounts:lookup", bh)
+             }(Bh, {
+               idToken: xh
+             }));
+           Qh(null === Vh || void 0 === Vh ? void 0 : Vh.users.length, Bh, "internal-error");
+           const Oh = Vh.users[0];
+           hh._notifyReloadListener(Oh);
+           const vh = (null === (bh = Oh.providerUserInfo) || void 0 === bh ? void 0 : bh.length) ? Oh.providerUserInfo.map((hh => {
+             var {
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L560-L562` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L727-L732) · [Before (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L560-L562)

```diff
-               Qa: ZZ.long(),
-               aa: ZZ.bool(),
-               sa: ZZ.float()
+               providerId: bh,
+               uid: Bh.rawId || "",
+               displayName: Bh.displayName || null,
+               email: Bh.email || null,
+               phoneNumber: Bh.phoneNumber || null,
+               photoURL: Bh.photoUrl || null
```

#### 12. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L564-L568` → after: `L734-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L734-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L734-L828) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L564-L568)

```diff
-           }(fZ);
-         case KZ:
-           return fZ.long();
-         case vZ:
-           return function(ZZ) {
+           })) : [];
+           const Zh = (Rh = hh.providerData, nh = vh, [...Rh.filter((hh => !nh.some((bh => bh.providerId === hh.providerId)))), ...nh]);
+           var Rh, nh;
+           const oh = hh.isAnonymous,
+             Wh = !(hh.email && Oh.passwordHash) && !(null === Zh || void 0 === Zh ? void 0 : Zh.length),
+             Th = !!oh && Wh,
+             Hh = {
+               uid: Oh.localId,
+               displayName: Oh.displayName || null,
+               photoURL: Oh.photoUrl || null,
+               email: Oh.email || null,
+               emailVerified: Oh.emailVerified || !1,
+               phoneNumber: Oh.phoneNumber || null,
+               tenantId: Oh.tenantId || null,
+               providerData: Zh,
+               metadata: new Eh(Oh.createdAt, Oh.lastLoginAt),
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L570-L571` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L830-L832) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L570-L571)

```diff
-               qa: ZZ.bool(),
-               za: If(ZZ)
+               refreshToken: this.refreshToken,
+               accessToken: this.accessToken,
+               expirationTime: this.expirationTime
```

#### 14. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L573-L581` → after: `L834-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L834-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/345.js#L834-L1198) · [Before (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/345.js#L573-L581)

```diff
-           }(fZ);
-         case uZ:
-           return function(ZZ) {
-             return {
-               id: ZZ.str(),
-               position: gf(ZZ),
-               vf: Cf(ZZ),
-               style: VZ(ZZ),
-               hf: ZZ.bool()
+           }
+           _assign(hh) {
+             this.accessToken = hh.accessToken, this.refreshToken = hh.refreshToken, this.expirationTime = hh.expirationTime
+           }
+           _clone() {
+             return Object.assign(new bb, this.toJSON())
+           }
+           _performRefresh() {
+             return Lh("not implemented")
+           }
+         }
+ 
+         function Bb(hh, bh) {
+           Qh("string" === typeof hh || "undefined" === typeof hh, "internal-error", {
+             appName: bh
+           })
+ ... (349 more added lines; see GitHub link above)
```
