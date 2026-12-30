# Changed — Bundle Modifications Report (Part 012 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `12 / 92` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L132-L151` → after: `L281-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L281-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L281-L320) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L132-L151)

```diff
-     function Zh(hh, bh) {
-       var Bh = "function" === typeof Symbol && hh[Symbol.iterator];
-       if (!Bh) return hh;
-       var xh, Vh, kh = Bh.call(hh),
-         Oh = [];
-       try {
-         for (;
-           (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
-       } catch (vh) {
-         Vh = {
-           error: vh
-         }
-       } finally {
-         try {
-           xh && !xh.done && (Bh = kh.return) && Bh.call(kh)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function jm(mm) {
+       let {
+         game: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), am = (0, Dm.p)(), Xm = xm.products.filter((mm => "membership" === mm.kind)).length, gm = xm.products.filter(Em.h).length, Ym = xm.products.filter(Mm.x).length;
+       return (0, sm.jsx)("li", {
+         children: (0, sm.jsxs)(km.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, um.f)(xm.schematicId, am),
+           children: [(0, sm.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, sm.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: xm.published ? xm.name : Qm("creatorMonetise:gameDraft", {
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L154-L157` → after: `L323-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L323-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L323-L376) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L154-L157)

```diff
-     function Rh(hh, bh, Bh) {
-       if (Bh || 2 === arguments.length)
-         for (var xh, Vh = 0, kh = bh.length; Vh < kh; Vh++) !xh && Vh in bh || (xh || (xh = Array.prototype.slice.call(bh, 0, Vh)), xh[Vh] = bh[Vh]);
-       return hh.concat(xh || Array.prototype.slice.call(bh))
+     function qm(mm) {
+       let {
+         owner: xm,
+         justAccepted: Qm,
+         state: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)(), Ym = null === xm, cm = "loaded" === am.status ? am.data : null, Km = null === cm ? 0 : (0, lm.b)(cm);
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [Qm && (0, sm.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, sm.jsx)(nm.d, {
+             name: "circle-check"
+           }), Xm("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === xm || void 0 === xm ? void 0 : xm.tab) && (0, sm.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L159-L242` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L378-L380) · [Before (L159-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L159-L242)

```diff
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var nh = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
-       ["azw", "application/vnd.amazon.ebook"],
-       ["bin", "application/octet-stream"],
-       ["bmp", "image/bmp"],
-       ["bz", "application/x-bzip"],
-       ["bz2", "application/x-bzip2"],
-       ["cda", "application/x-cdf"],
-       ["csh", "application/x-csh"],
-       ["css", "text/css"],
- ... (68 more removed lines; see GitHub link above)
+     var zm = Qm(8555),
+       Lm = Qm(10141),
+       Cm = Qm(10612);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L245-L268` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L383-L385) · [Before (L245-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L245-L268)

```diff
-       var Bh = function(hh) {
-         var bh = hh.name;
-         if (bh && -1 !== bh.lastIndexOf(".") && !hh.type) {
-           var Bh = bh.split(".").pop().toLowerCase(),
-             xh = nh.get(Bh);
-           xh && Object.defineProperty(hh, "type", {
-             value: xh,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return hh
-       }(hh);
-       if ("string" !== typeof Bh.path) {
-         var xh = hh.webkitRelativePath;
- ... (8 more removed lines; see GitHub link above)
+       const Qm = new Set(mm);
+       for (const am of xm) Qm.add(am.product.schematicId);
+       return [...Qm]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L273` → after: `L389-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L389-L399) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L273)

```diff
-       return "object" === typeof hh && null !== hh
+       let {
+         items: xm,
+         games: Qm
+       } = mm;
+       return Qm.flatMap((mm => {
+         const Qm = xm.filter((xm => xm.product.schematicId === mm));
+         return 0 === Qm.length ? [] : [{
+           schematicId: mm,
+           items: Qm
+         }]
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L277-L279` → after: `L403-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L403-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L403-L408) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L277-L279)

```diff
-       return Kh(hh.target.files).map((function(hh) {
-         return oh(hh)
-       }))
+       var xm;
+       let {
+         schematicId: Qm,
+         items: am
+       } = mm;
+       return null !== (xm = am[0].gameName) && void 0 !== xm ? xm : Qm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L283-L296` → after: `L412-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L412-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L412-L428) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L283-L296)

```diff
-       return Oh(this, void 0, void 0, (function() {
-         return vh(this, (function(bh) {
-           switch (bh.label) {
-             case 0:
-               return [4, Promise.all(hh.map((function(hh) {
-                 return hh.getFile()
-               })))];
-             case 1:
-               return [2, bh.sent().map((function(hh) {
-                 return oh(hh)
-               }))]
-           }
-         }))
-       }))
+       let {
+         items: xm,
+         gamesWithMore: Qm,
+         cursor: am
+       } = mm;
+       return {
+         games: Hm({
+           items: xm,
+           games: Rm([], xm)
+         }).map((mm => ({
+           ...mm,
+           more: Qm.includes(mm.schematicId) ? {
+             from: null
+           } : null
+         }))),
+         cursor: am
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L299-L317` → after: `L434-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L434-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L434-L499) · [Before (L299-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L299-L317)

```diff
-     function fh(hh, bh) {
-       return Oh(this, void 0, void 0, (function() {
-         var Bh;
-         return vh(this, (function(xh) {
-           switch (xh.label) {
-             case 0:
-               return hh.items ? (Bh = Kh(hh.items).filter((function(hh) {
-                 return "file" === hh.kind
-               })), "drop" !== bh ? [2, Bh] : [4, Promise.all(Bh.map(mh))]) : [3, 2];
-             case 1:
-               return [2, Xh(wh(xh.sent()))];
-             case 2:
-               return [2, Xh(Kh(hh.files).map((function(hh) {
-                 return oh(hh)
-               })))]
-           }
- ... (3 more removed lines; see GitHub link above)
+     function Ox() {}
+     const nx = (0, am.memo)((function(mm) {
+       var xm, Qm;
+       let {
+         game: am,
+         counts: Xm,
+         players: gm,
+         assets: Ym,
+         review: cm,
+         footer: Km
+       } = mm;
+       const {
+         t: ym
+       } = (0, Om.A)(), {
+         schematicId: em,
+         items: Fm
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L320-L322` → after: `L502-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L502-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L502-L542) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L320-L322)

```diff
-       return hh.filter((function(hh) {
-         return -1 === Wh.indexOf(hh.name)
-       }))
+       let {
+         icon: xm,
+         title: Qm,
+         failed: am,
+         empty: Xm,
+         more: Om,
+         status: cm,
+         hasGames: Km,
+         loadingMore: ym,
+         onMore: em,
+         children: Fm
+       } = mm;
+       return (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L326-L331` → after: `L547-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L547-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L547-L556) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L326-L331)

```diff
-       if (null === hh) return [];
-       for (var bh = [], Bh = 0; Bh < hh.length; Bh++) {
-         var xh = hh[Bh];
-         bh.push(xh)
-       }
-       return bh
+       const [xm, Qm] = (0, am.useState)(!1);
+       return [xm, (0, am.useCallback)((xm => {
+         Qm(!0), xm.catch((xm => {
+           console.error(`Failed to load more: ${mm}`, xm), Yx.NotificationProvider.showAlertPopup({
+             title: mm
+           })
+         })).finally((() => {
+           Qm(!1)
+         }))
+       }), [mm])]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L335-L337` → after: `L561-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L561-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L561-L617) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L335-L337)

```diff
-       if ("function" !== typeof hh.webkitGetAsEntry) return lh(hh);
-       var bh = hh.webkitGetAsEntry();
-       return bh && bh.isDirectory ? ih(bh) : lh(hh)
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Km.d)(), [Xm, Om] = (0, am.useState)(0), [nm, gm] = (0, am.useState)(0);
+       (0, am.useEffect)((() => {
+         const mm = setTimeout((() => {
+           gm(Xm)
+         }), cx);
+         return () => {
+           clearTimeout(mm)
+         }
+       }), [Xm]);
+       const [Ym, cm] = (0, Lm.g)((async () => xx(await (0, Vm.w)(xm, null))), [xm, nm], mm && !Qm, "Failed to load creator products on sale", {
+         keepOnReload: () => !0,
+         keepOnFailedReload: !0
+       }), ym = (0, am.useCallback)((async mm => {
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L340-L343` → after: `L703-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L703-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L703-L718) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L340-L343)

```diff
-     function wh(hh) {
-       return hh.reduce((function(hh, bh) {
-         return Rh(Rh([], Zh(hh), !1), Zh(Array.isArray(bh) ? wh(bh) : [bh]), !1)
-       }), [])
+     function Jx() {
+       const {
+         t: mm
+       } = (0, Om.A)(), {
+         userContext: xm
+       } = (0, Km.d)(), Qm = (0, Dm.p)(), am = xm.isLoggedIn();
+       return (0, sm.jsx)(Ym._, {
+         className: "StudioMonetiseFix",
+         disabled: Qm,
+         onClick: Qm ? void 0 : () => {
+           am ? Vx.d.openAccountSettings() : (0, Dx.e)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: mm(am ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L346-L350` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L721-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L721-L733) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L346-L350)

```diff
-     function lh(hh) {
-       var bh = hh.getAsFile();
-       if (!bh) return Promise.reject("".concat(hh, " is not a File"));
-       var Bh = oh(bh);
-       return Promise.resolve(Bh)
+     function Ax() {
+       const {
+         t: mm
+       } = (0, Om.A)(), xm = (0, Dm.p)();
+       return (0, sm.jsx)(Ym._, {
+         className: "StudioMonetiseFix",
+         disabled: xm,
+         href: Bm.z.myGames,
+         onClick: () => {
+           (0, km.navigatePreserveSearch)(Bm.z.myGames)
+         },
+         children: mm("studio:myGames")
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L354-L356` → after: `L737-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L737-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L737-L770) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L354-L356)

```diff
-       return Oh(this, void 0, void 0, (function() {
-         return vh(this, (function(bh) {
-           return [2, hh.isDirectory ? ih(hh) : Yh(hh)]
+       let {
+         status: xm,
+         isOwn: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)();
+       return (0, sm.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: bm.g.map((mm => {
+           const Xm = xm.requirements[mm];
+           return (0, sm.jsxs)(Sm.e, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: bx()("StudioMonetiseRequirement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L358` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L772) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L358)

```diff
-       }))
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L362-L388` → after: `L776-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L776-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L776-L830) · [Before (L362-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L362-L388)

```diff
-       var bh = hh.createReader();
-       return new Promise((function(hh, Bh) {
-         var xh = [];
-         ! function Vh() {
-           var kh = this;
-           bh.readEntries((function(bh) {
-             return Oh(kh, void 0, void 0, (function() {
-               var kh, Oh, Zh;
-               return vh(this, (function(vh) {
-                 switch (vh.label) {
-                   case 0:
-                     if (bh.length) return [3, 5];
-                     vh.label = 1;
-                   case 1:
-                     return vh.trys.push([1, 3, , 4]), [4, Promise.all(xh)];
-                   case 2:
- ... (11 more removed lines; see GitHub link above)
+       let {
+         status: xm,
+         isOwn: Qm,
+         onAccepted: Xm
+       } = mm;
+       const {
+         t: gm
+       } = (0, Om.A)(), [cm, Km] = (0, am.useState)(!1), ym = null !== xm.agreement, Fm = (0, Dm.p)(), {
+         unmetCount: Vm,
+         canAccept: um
+       } = (0, bm.q)(xm, Qm && !Fm), Pm = function(mm) {
+         return 0 === mm ? null : 1 === mm ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(Vm);
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [(0, sm.jsxs)(Sm.e, {
+           level: 2,
+ ... (39 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L390-L394` → after: `L832-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L832-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L832-L930) · [Before (L390-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L390-L394)

```diff
-           }), (function(hh) {
-             Bh(hh)
-           }))
-         }()
-       }))
+           }), Qm && ym && (0, sm.jsx)("p", {
+             className: "StudioMonetiseReaccept",
+             children: gm("creatorMonetise:reacceptLine")
+           }), !ym && (Vm > 0 || !Qm) && (0, sm.jsx)(Zx, {
+             status: xm,
+             isOwn: Qm
+           }), Qm && (0, sm.jsx)("div", {
+             className: "StudioMonetiseAcceptRow",
+             children: (0, sm.jsxs)(Ym.l, {
+               className: "StudioMonetiseAccept",
+               disabled: !um,
+               onClick: Fm ? void 0 : () => {
+                 Km(!0)
+               },
+               children: [(0, sm.jsx)(nm.d, {
+                 name: 0 === Vm ? bm.o.icon : "lock"
+ ... (83 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L398-L409` → after: `L946-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L946-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L946-L952) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L398-L409)

```diff
-       return Oh(this, void 0, void 0, (function() {
-         return vh(this, (function(bh) {
-           return [2, new Promise((function(bh, Bh) {
-             hh.file((function(Bh) {
-               var xh = oh(Bh, hh.fullPath);
-               bh(xh)
-             }), (function(hh) {
-               Bh(hh)
-             }))
-           }))]
-         }))
-       }))
+       const xm = hx.find((xm => xm > mm));
+       if (void 0 !== xm) return xm;
+       const {
+         fromUsd: Qm,
+         stepUsd: am
+       } = Ux.reduce(((xm, Qm) => Qm.fromUsd <= mm ? Qm : xm));
+       return Qm + (Math.floor((mm - Qm) / am) + 1) * am
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L414-L420` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L956) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L414-L420)

```diff
-       return function(hh) {
-         if (Array.isArray(hh)) return ah(hh)
-       }(hh) || function(hh) {
-         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
-       }(hh) || Sh(hh) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return Math.round(mm * Gx)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L423-L429` → after: `L959-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L959-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L959-L968) · [Before (L423-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L423-L429)

```diff
-     function ph(hh, bh) {
-       var Bh = Object.keys(hh);
-       if (Object.getOwnPropertySymbols) {
-         var xh = Object.getOwnPropertySymbols(hh);
-         bh && (xh = xh.filter((function(bh) {
-           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
-         }))), Bh.push.apply(Bh, xh)
+     function Ix(mm) {
+       const xm = [];
+       for (let Qm = Nx(0);; Qm = Nx(Qm)) {
+         const am = wx(Qm),
+           Xm = mm >= am;
+         if (xm.push({
+             payoutUsd: Qm,
+             barSuperGems: am,
+             reached: Xm
+           }), !Xm) return xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L434-L441` → after: `L983-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L983-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L983-L1032) · [Before (L434-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L434-L441)

```diff
-     function dh(hh) {
-       for (var bh = 1; bh < arguments.length; bh++) {
-         var Bh = null != arguments[bh] ? arguments[bh] : {};
-         bh % 2 ? ph(Object(Bh), !0).forEach((function(bh) {
-           Ih(hh, bh, Bh[bh])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : ph(Object(Bh)).forEach((function(bh) {
-           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
-         }))
+     function lx(mm, xm) {
+       let {
+         visible: Qm,
+         fading: am
+       } = xm;
+       const {
+         milestones: Xm,
+         rolledOver: Om,
+         barPosition: nm
+       } = mm, gm = Xm.length - 1, Ym = Math.max(0, gm - (Qm - 1)), cm = 0 === Ym ? 0 : Xm[Ym - 1].payoutUsd, Km = 0 === Ym ? 0 : Xm[Ym - 1].barSuperGems, ym = Qm + am, em = [];
+       for (let km = Ym, om = cm; em.length < ym; km++) {
+         var Fm, bm;
+         const mm = km < Xm.length ? Xm[km] : null;
+         om = null !== (Fm = null === mm || void 0 === mm ? void 0 : mm.payoutUsd) && void 0 !== Fm ? Fm : Nx(om);
+         const xm = km < gm ? "reached" : km === gm ? "next" : "ahead",
+           am = Math.max(0, em.length + 1 - Qm);
+ ... (34 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L446-L452` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1036-L1037) · [Before (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L446-L452)

```diff
-     function Ih(hh, bh, Bh) {
-       return bh in hh ? Object.defineProperty(hh, bh, {
-         value: Bh,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : hh[bh] = Bh, hh
+     function Mx(mm) {
+       return mm < 1e4 ? mm.toLocaleString() : (0, Bx.d)(mm)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L455-L478` → after: `L1042-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1042-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1042-L1062) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L455-L478)

```diff
-     function Jh(hh, bh) {
-       return function(hh) {
-         if (Array.isArray(hh)) return hh
-       }(hh) || function(hh, bh) {
-         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
-         if (null == Bh) return;
-         var xh, Vh, kh = [],
-           Oh = !0,
-           vh = !1;
-         try {
-           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
-         } catch (Zh) {
-           vh = !0, Vh = Zh
-         } finally {
-           try {
-             Oh || null == Bh.return || Bh.return()
- ... (8 more removed lines; see GitHub link above)
+     function jx(mm) {
+       let {
+         line: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), am = function(mm) {
+         return null !== mm.priceSuperGems && mm.barSuperGems < mm.priceSuperGems ? mm.priceSuperGems : null
+       }(xm);
+       return (0, sm.jsxs)("span", {
+         className: bx()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== am && xm.barSuperGems <= 0
+         }),
+         children: [(0, sm.jsx)(ux.l, {}), null !== am && (0, sm.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: am.toLocaleString()
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L482-L485` → after: `L1066-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1066-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1066-L1071) · [Before (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L482-L485)

```diff
-       if (hh) {
-         if ("string" === typeof hh) return ah(hh, bh);
-         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
-         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? ah(hh, bh) : void 0
+       var Qm, am;
+       switch (xm.kind) {
+         case "adjustment":
+           return null !== (Qm = xm.note) && void 0 !== Qm ? Qm : mm("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (am = xm.productName) && void 0 !== am ? am : xm.sku
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L489-L492` → after: `L1118-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1118-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1118-L1124) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L489-L492)

```diff
-     function ah(hh, bh) {
-       (null == bh || bh > hh.length) && (bh = hh.length);
-       for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
-       return xh
+     function Rx(mm) {
+       let {
+         children: xm
+       } = mm;
+       return (0, sm.jsx)(sm.Fragment, {
+         children: (0, dx.e)() && xm
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L494-L516` → after: `L1126-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1126-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1126-L1194) · [Before (L494-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L494-L516)

```diff
-     var Nh = "file-invalid-type",
-       gh = "file-too-large",
-       Fh = "file-too-small",
-       sh = "too-many-files",
-       qh = function(hh) {
-         hh = Array.isArray(hh) && 1 === hh.length ? hh[0] : hh;
-         var bh = Array.isArray(hh) ? "one of ".concat(hh.join(", ")) : hh;
-         return {
-           code: Nh,
-           message: "File type must be ".concat(bh)
-         }
-       },
-       zh = function(hh) {
-         return {
-           code: gh,
-           message: "File is larger than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Hx(mm, xm, Qm) {
+       return (0, sm.jsx)(zx, {
+         line: mm,
+         isOwn: Qm
+       }, xm)
+     }
+ 
+     function mQ(mm) {
+       let {
+         progress: xm,
+         isOwn: Qm
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)(), [gm, Ym] = (0, am.useState)(!1), {
+ ... (53 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L519-L521` → after: `L1197-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1197-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1197-L1200) · [Before (L519-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L519-L521)

```diff
-         code: sh,
-         message: "Too many files"
-       };
+         visible: 3,
+         fading: 1
+       },
+       gQ = 992;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L524-L525` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1203) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L524-L525)

```diff
-       var Bh = "application/x-moz-file" === hh.type || (0, Qh.b)(hh, bh);
-       return [Bh, Bh ? null : qh(bh)]
+       return (0, cm.o)(mm, xm) || (0, cm.k)(mm, xm) && mm < gQ
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L528-L536` → after: `L1241-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1241-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1241-L1339) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L528-L536)

```diff
-     function eh(hh, bh, Bh) {
-       if (Gh(hh.size))
-         if (Gh(bh) && Gh(Bh)) {
-           if (hh.size > Bh) return [!1, zh(Bh)];
-           if (hh.size < bh) return [!1, ch(bh)]
-         } else {
-           if (Gh(bh) && hh.size < bh) return [!1, ch(bh)];
-           if (Gh(Bh) && hh.size > Bh) return [!1, zh(Bh)]
-         } return [!0, null]
+     function cQ(mm) {
+       let {
+         track: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), {
+         milestones: am,
+         fill: Xm,
+         filled: gm,
+         startUsd: Ym,
+         fadeFrom: cm,
+         nextUsd: Km
+       } = xm, ym = am.length, em = {
+         transform: `translateX(${0===gm?"-100%":`max(${100*(gm-1)}%, -100% + ${XQ}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L540` → after: `L1343-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1343-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1343-L1398) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L540)

```diff
-       return void 0 !== hh && null !== hh
+       let {
+         progress: xm,
+         joined: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)(), Xm = lx(xm, (0, ym.k)(YQ) ? nQ : OQ), {
+         fill: gm,
+         unlockedUsd: cm
+       } = Xm;
+       return (0, sm.jsxs)(sm.Fragment, {
+         children: [(0, sm.jsx)(cQ, {
+           track: Xm
+         }), Qm && (0, sm.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+           children: [(0, sm.jsxs)("span", {
+ ... (40 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L544` → after: `L1402-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1402-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1402-L1442) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L544)

```diff
-       return "function" === typeof hh.isPropagationStopped ? hh.isPropagationStopped() : "undefined" !== typeof hh.cancelBubble && hh.cancelBubble
+       let {
+         isOwn: xm,
+         joined: Qm,
+         state: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)();
+       let Ym = px;
+       return Qm && (Ym = "loaded" === am.status ? am.data : null), (0, sm.jsxs)(Sm.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, sm.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L548-L550` → after: `L1446-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1446-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1446-L1492) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L548-L550)

```diff
-       return hh.dataTransfer ? Array.prototype.some.call(hh.dataTransfer.types, (function(hh) {
-         return "Files" === hh || "application/x-moz-file" === hh
-       })) : !!hh.target && !!hh.target.files
+       var xm;
+       let {
+         load: {
+           state: Qm,
+           loadingMore: Xm,
+           loadMore: nm,
+           onProduct: gm,
+           onDeleted: Ym
+         }
+       } = mm;
+       const {
+         t: cm
+       } = (0, Om.A)(), Km = (0, zm.d)(), ym = "loaded" === Qm.status ? Qm.data : null, em = (0, am.useMemo)((() => null === ym ? [] : Hm(ym)), [ym]), Fm = (0, Cm.g)(em), bm = (0, am.useMemo)((() => ({
+         onProduct: gm,
+         onDeleted: Ym
+       })), [gm, Ym]), Vm = null !== (xm = null === ym || void 0 === ym ? void 0 : ym.cursor) && void 0 !== xm ? xm : null;
+ ... (31 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L554` → after: `L1496-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1496-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1496-L1670) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L554)

```diff
-       hh.preventDefault()
+       let {
+         dbId: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)(), Xm = (0, Dm.p)(), {
+         userContext: Pm
+       } = (0, Km.d)(), tm = (0, bm.s)(xm, {
+         refresh: !0
+       }), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), om = (0, am.useRef)(null), Sm = () => {
+         om.current ??= bm.e.prefetch(Pm)
+       };
+       (0, am.useEffect)((() => () => {
+         var mm;
+         null === (mm = om.current) || void 0 === mm || mm.call(om)
+       }), []);
+ ... (159 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L557-L563` → after: `L1683-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1683-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1683-L1916) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L557-L563)

```diff
-     function Uh() {
-       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-       return function(hh) {
-         for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
-         return bh.some((function(bh) {
-           return !yh(hh) && bh && bh.apply(void 0, [hh].concat(xh)), yh(hh)
-         }))
+     function Ym(mm) {
+       let {
+         children: xm,
+         className: Qm,
+         padDefaultFocus: Xm = !1,
+         onScrolledToEnd: Ym
+       } = mm;
+       const cm = (0, am.useRef)(null),
+         {
+           after: Km
+         } = (0, nm.i)(cm, "y");
+       return (0, am.useEffect)((() => {
+         Km || null === Ym || void 0 === Ym || Ym()
+       }), [Km, Ym]), (0, gm.jsx)("div", {
+         ref: cm,
+         className: Om()("ScrollToEndText", Qm, {
+ ... (218 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L568` → after: `L1942-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1942-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1942-L1954) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L568)

```diff
-       return "audio/*" === hh || "video/*" === hh || "image/*" === hh || "text/*" === hh || /\w+\/[-+.\w]+/g.test(hh)
+       const xm = Math.abs(mm),
+         Qm = mm < 0 ? "-" : "";
+       for (const {
+           threshold: am,
+           suffix: Xm
+         }
+         of Om)
+         if (xm >= am) {
+           const mm = xm / am;
+           if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
+           let Om;
+           return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
+         } return `${Qm}${xm}`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L572` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1982) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(hh)
+       return mm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L580-L586` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1986) · [Before (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L580-L586)

```diff
-       return function(hh) {
-         if (Array.isArray(hh)) return kb(hh)
-       }(hh) || function(hh) {
-         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
-       }(hh) || Vb(hh) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return mm.replace(/\$/g, "\\$")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L590-L612` → after: `L1991-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1991-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L1991-L1997) · [Before (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L590-L612)

```diff
-       return function(hh) {
-         if (Array.isArray(hh)) return hh
-       }(hh) || function(hh, bh) {
-         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
-         if (null == Bh) return;
-         var xh, Vh, kh = [],
-           Oh = !0,
-           vh = !1;
-         try {
-           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
-         } catch (Zh) {
-           vh = !0, Vh = Zh
-         } finally {
-           try {
-             Oh || null == Bh.return || Bh.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       Ym.lastIndex = xm;
+       const Qm = Ym.exec(mm);
+       return Qm.index + Qm[0].length
+     }
+ 
+     function Km(mm) {
+       return (0, am.x)(mm, /\s+/g, (0, am.t)(".!?")).flatMap((mm => mm.split("\n")))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L616-L620` → after: `L2001-L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2001-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2001-L2005) · [Before (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L616-L620)

```diff
-       if (hh) {
-         if ("string" === typeof hh) return kb(hh, bh);
-         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
-         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? kb(hh, bh) : void 0
-       }
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
+       const am = [...mm.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((mm => mm.index)),
+         Xm = am.filter((mm => mm < xm)),
+         Om = am.find((mm => mm >= Qm));
+       return [0 === Xm.length ? 0 : Xm.at(-1) + 1, void 0 === Om ? mm.length : Om + 1]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L624-L626` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2009-L2010) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L624-L626)

```diff
-       (null == bh || bh > hh.length) && (bh = hh.length);
-       for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
-       return xh
+       const Qm = mm.charCodeAt(xm - 1);
+       return mm.slice(0, xm > 0 && xm < mm.length && Qm >= 55296 && Qm <= 56319 ? xm - 1 : xm)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L630-L637` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2014) · [Before (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L630-L637)

```diff
-       var Bh = Object.keys(hh);
-       if (Object.getOwnPropertySymbols) {
-         var xh = Object.getOwnPropertySymbols(hh);
-         bh && (xh = xh.filter((function(bh) {
-           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
-         }))), Bh.push.apply(Bh, xh)
-       }
-       return Bh
+       return `${xm}${mm.replace(/\\/g,"\\\\").split(xm).join(`\\${xm}`)}${xm}`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L641-L649` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2018) · [Before (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L641-L649)

```diff
-       for (var bh = 1; bh < arguments.length; bh++) {
-         var Bh = null != arguments[bh] ? arguments[bh] : {};
-         bh % 2 ? Ob(Object(Bh), !0).forEach((function(bh) {
-           Zb(hh, bh, Bh[bh])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Ob(Object(Bh)).forEach((function(bh) {
-           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
-         }))
-       }
-       return hh
+       return mm.charAt(0).toUpperCase() + mm.slice(1)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L652-L658` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2021-L2022) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L652-L658)

```diff
-     function Zb(hh, bh, Bh) {
-       return bh in hh ? Object.defineProperty(hh, bh, {
-         value: Bh,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : hh[bh] = Bh, hh
+     function Vm(mm) {
+       return Math.round(mm).toLocaleString("en-US")
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L662-L674` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2031) · [Before (L662-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L662-L674)

```diff
-       if (null == hh) return {};
-       var Bh, xh, Vh = function(hh, bh) {
-         if (null == hh) return {};
-         var Bh, xh, Vh = {},
-           kh = Object.keys(hh);
-         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || (Vh[Bh] = hh[Bh]);
-         return Vh
-       }(hh, bh);
-       if (Object.getOwnPropertySymbols) {
-         var kh = Object.getOwnPropertySymbols(hh);
-         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || Object.prototype.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
-       }
-       return Vh
+       return Dm(mm).filter((mm => mm.length >= um && !/\d/.test(mm))).map((mm => `${mm} ${xm}`))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L753-L1076` → after: `L2034-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2034-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2034-L2035) · [Before (L753-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L753-L1076)

```diff
-     function Tb() {
-       var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         bh = vb(vb({}, ob), hh),
-         Bh = bh.accept,
-         Vh = bh.disabled,
-         kh = bh.getFilesFromEvent,
-         Oh = bh.maxSize,
-         vh = bh.minSize,
-         Zh = bh.multiple,
-         Rh = bh.maxFiles,
-         nh = bh.onDragEnter,
-         oh = bh.onDragLeave,
-         Wh = bh.onDragOver,
-         Th = bh.onDrop,
-         Hh = bh.onDropAccepted,
-         th = bh.onDropRejected,
- ... (308 more removed lines; see GitHub link above)
+     function tm(mm) {
+       return mm.split(/[\s:_]+/).filter((mm => "" !== mm)).map(nm).join("[`:_\\s]+")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1079-L1112` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2038-L2039) · [Before (L1079-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L1079-L1112)

```diff
-     function Hb(hh, bh) {
-       switch (bh.type) {
-         case "focus":
-           return vb(vb({}, hh), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return vb(vb({}, hh), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return vb(vb({}, Wb), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return vb(vb({}, hh), {}, {
- ... (18 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       return Dm(mm.split(".").pop())
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1115` → after: `L2042-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2042-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/155.js#L2042-L2054) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/155.js#L1115)

```diff
-     function tb() {}
+     function Am(mm) {
+       return mm.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+     }
+ 
+     function Zm(mm) {
+       let xm = null;
+       return () => {
+         const Qm = xm ??= mm();
+         return Qm.catch((() => {
+           xm === Qm && (xm = null)
+         })), Qm
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L5-L42` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L14) · [Before (L5-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L5-L42)

```diff
-   9792: function(hh, bh, Bh) {
-     var xh;
-     ! function() {
-       var Vh, kh = 1e9,
-         Oh = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         vh = !0,
-         Zh = "[DecimalError] ",
-         Rh = Zh + "Invalid argument: ",
-         nh = Zh + "Exponent out of range: ",
-         oh = Math.floor,
- ... (22 more removed lines; see GitHub link above)
+   8730: (mm, xm) => {
+     xm.c = function(mm, xm) {
+       if (mm && xm) {
+         var Qm = Array.isArray(xm) ? xm : xm.split(","),
+           am = mm.name || "",
+           Xm = (mm.type || "").toLowerCase(),
+           Om = Xm.replace(/\/.*$/, "");
+         return Qm.some((function(mm) {
+           var xm = mm.trim().toLowerCase();
+           return "." === xm.charAt(0) ? am.toLowerCase().endsWith(xm) : xm.endsWith("/*") ? Om === xm.replace(/\/.*$/, "") : Xm === xm
+         }))
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L45-L196` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L27-L33) · [Before (L45-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L45-L196)

```diff
-       function wh(hh) {
-         var bh, Bh, xh, Vh = hh.length - 1,
-           kh = "",
-           Oh = hh[0];
-         if (Vh > 0) {
-           for (kh += Oh, bh = 1; bh < Vh; bh++)(Bh = 7 - (xh = hh[bh] + "").length) && (kh += Qh(Bh)), kh += xh;
-           (Bh = 7 - (xh = (Oh = hh[bh]) + "").length) && (kh += Qh(Bh))
-         } else if (0 === Oh) return "0";
-         for (; Oh % 10 === 0;) Oh /= 10;
-         return kh + Oh
-       }
-       Xh.absoluteValue = Xh.abs = function() {
-         var hh = new this.constructor(this);
-         return hh.s && (hh.s = 1), hh
-       }, Xh.comparedTo = Xh.cmp = function(hh) {
-         var bh, Bh, xh, Vh, kh = this;
- ... (136 more removed lines; see GitHub link above)
+     function nm(mm, xm, Qm, am) {
+       return new(Qm || (Qm = Promise))((function(Xm, Om) {
+         function nm(mm) {
+           try {
+             Ym(am.next(mm))
+           } catch (xm) {
+             Om(xm)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L232-L253` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L37-L41) · [Before (L232-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L232-L253)

```diff
-         function Bh(hh, bh, Bh) {
-           for (var xh = 0; Bh--;) hh[Bh] -= xh, xh = hh[Bh] < bh[Bh] ? 1 : 0, hh[Bh] = xh * Hh + hh[Bh] - bh[Bh];
-           for (; !hh[0] && hh.length > 1;) hh.shift()
-         }
-         return function(xh, Vh, kh, Oh) {
-           var vh, Rh, nh, oh, Wh, Th, th, fh, Xh, Kh, mh, wh, lh, Ch, Yh, Qh, Lh, ph, Ih = xh.constructor,
-             Jh = xh.s == Vh.s ? 1 : -1,
-             Sh = xh.d,
-             ah = Vh.d;
-           if (!xh.s) return new Ih(xh);
-           if (!Vh.s) throw Error(Zh + "Division by zero");
-           for (Rh = xh.e - Vh.e, Lh = ah.length, Yh = Sh.length, fh = (th = new Ih(Jh)).d = [], nh = 0; ah[nh] == (Sh[nh] || 0);) ++nh;
-           if (ah[nh] > (Sh[nh] || 0) && --Rh, (wh = null == kh ? kh = Ih.precision : Oh ? kh + (ih(xh) - ih(Vh)) + 1 : kh) < 0) return new Ih(0);
-           if (wh = wh / 7 + 2 | 0, nh = 0, 1 == Lh)
-             for (oh = 0, ah = ah[0], wh++;
-               (nh < Yh || oh) && wh--; nh++) lh = oh * Hh + (Sh[nh] || 0), fh[nh] = lh / ah | 0, oh = lh % ah | 0;
- ... (6 more removed lines; see GitHub link above)
+         function gm(mm) {
+           try {
+             Ym(am.throw(mm))
+           } catch (xm) {
+             Om(xm)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L259-L272` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L45-L49) · [Before (L259-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L259-L272)

```diff
-       function Ch(hh, bh) {
-         var Bh, xh, kh, Oh, Zh, Rh = 0,
-           oh = 0,
-           Th = hh.constructor,
-           Hh = Th.precision;
-         if (ih(hh) > 16) throw Error(nh + ih(hh));
-         if (!hh.s) return new Th(Vh);
-         for (null == bh ? (vh = !1, Zh = Hh) : Zh = bh, Oh = new Th(.03125); hh.abs().gte(.1);) hh = hh.times(Oh), oh += 5;
-         for (Zh += Math.log(Wh(2, oh)) / Math.LN10 * 2 + 5 | 0, Bh = xh = kh = new Th(Vh), Th.precision = Zh;;) {
-           if (xh = dh(xh.times(hh), Zh), Bh = Bh.times(++Rh), wh((Oh = kh.plus(lh(xh, Bh, Zh))).d).slice(0, Zh) === wh(kh.d).slice(0, Zh)) {
-             for (; oh--;) kh = dh(kh.times(kh), Zh);
-             return Th.precision = Hh, null == bh ? (vh = !0, dh(kh, Hh)) : kh
-           }
-           kh = Oh
+         function Ym(mm) {
+           var xm;
+           mm.done ? Xm(mm.value) : (xm = mm.value, xm instanceof Qm ? xm : new Qm((function(mm) {
+             mm(xm)
+           }))).then(nm, gm)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L274-L279` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L51-L53) · [Before (L274-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L274-L279)

```diff
-       }
- 
-       function ih(hh) {
-         for (var bh = 7 * hh.e, Bh = hh.d[0]; Bh >= 10; Bh /= 10) bh++;
-         return bh
-       }
+         Ym((am = am.apply(mm, xm || [])).next())
+       }))
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L281-L284` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L55-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L55-L71) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L281-L284)

```diff
-       function Yh(hh, bh, Bh) {
-         if (bh > hh.LN10.sd()) throw vh = !0, Bh && (hh.precision = Bh), Error(Zh + "LN10 precision limit exceeded");
-         return dh(new hh(hh.LN10), bh)
-       }
+     function gm(mm, xm) {
+       var Qm, am, Xm, Om, nm = {
+         label: 0,
+         sent: function() {
+           if (1 & Xm[0]) throw Xm[1];
+           return Xm[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return Om = {
+         next: gm(0),
+         throw: gm(1),
+         return: gm(2)
+       }, "function" === typeof Symbol && (Om[Symbol.iterator] = function() {
+         return this
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L287-L304` → after: `L74-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L74-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L74-L126) · [Before (L287-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L287-L304)

```diff
-         for (var bh = ""; hh--;) bh += "0";
-         return bh
-       }
- 
-       function Lh(hh, bh) {
-         var Bh, xh, kh, Oh, Rh, nh, oh, Wh, Th, Hh = 1,
-           th = hh,
-           fh = th.d,
-           Xh = th.constructor,
-           Kh = Xh.precision;
-         if (th.s < 1) throw Error(Zh + (th.s ? "NaN" : "-Infinity"));
-         if (th.eq(Vh)) return new Xh(0);
-         if (null == bh ? (vh = !1, Wh = Kh) : Wh = bh, th.eq(10)) return null == bh && (vh = !0), Yh(Xh, Wh);
-         if (Wh += 10, Xh.precision = Wh, xh = (Bh = wh(fh)).charAt(0), Oh = ih(th), !(Math.abs(Oh) < 15e14)) return oh = Yh(Xh, Wh + 2, Kh).times(Oh + ""), th = Lh(new Xh(xh + "." + Bh.slice(1)), Wh - 10).plus(oh), Xh.precision = Kh, null == bh ? (vh = !0, dh(th, Kh)) : th;
-         for (; xh < 7 && 1 != xh || 1 == xh && Bh.charAt(1) > 3;) xh = (Bh = wh((th = th.times(hh)).d)).charAt(0), Hh++;
-         for (Oh = ih(th), xh > 1 ? (th = new Xh("0." + Bh), Oh++) : th = new Xh(xh + "." + Bh.slice(1)), nh = Rh = th = lh(th.minus(Vh), th.plus(Vh), Wh), Th = dh(th.times(th), Wh), kh = 3;;) {
- ... (2 more removed lines; see GitHub link above)
+         return function(Ym) {
+           return function(gm) {
+             if (Qm) throw new TypeError("Generator is already executing.");
+             for (; Om && (Om = 0, gm[0] && (nm = 0)), nm;) try {
+               if (Qm = 1, am && (Xm = 2 & gm[0] ? am.return : gm[0] ? am.throw || ((Xm = am.return) && Xm.call(am), 0) : am.next) && !(Xm = Xm.call(am, gm[1])).done) return Xm;
+               switch (am = 0, Xm && (gm = [2 & gm[0], Xm.value]), gm[0]) {
+                 case 0:
+                 case 1:
+                   Xm = gm;
+                   break;
+                 case 4:
+                   return nm.label++, {
+                     value: gm[1],
+                     done: !1
+                   };
+                 case 5:
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L308-L330` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L132-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L132-L142) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L308-L330)

```diff
-       function ph(hh, bh) {
-         var Bh, xh, Vh;
-         for ((Bh = bh.indexOf(".")) > -1 && (bh = bh.replace(".", "")), (xh = bh.search(/e/i)) > 0 ? (Bh < 0 && (Bh = xh), Bh += +bh.slice(xh + 1), bh = bh.substring(0, xh)) : Bh < 0 && (Bh = bh.length), xh = 0; 48 === bh.charCodeAt(xh);) ++xh;
-         for (Vh = bh.length; 48 === bh.charCodeAt(Vh - 1);) --Vh;
-         if (bh = bh.slice(xh, Vh)) {
-           if (Vh -= xh, Bh = Bh - xh - 1, hh.e = oh(Bh / 7), hh.d = [], xh = (Bh + 1) % 7, Bh < 0 && (xh += 7), xh < Vh) {
-             for (xh && hh.d.push(+bh.slice(0, xh)), Vh -= 7; xh < Vh;) hh.d.push(+bh.slice(xh, xh += 7));
-             xh = 7 - (bh = bh.slice(xh)).length
-           } else xh -= Vh;
-           for (; xh--;) bh += "0";
-           if (hh.d.push(+bh), vh && (hh.e > fh || hh.e < -fh)) throw Error(nh + Bh)
-         } else hh.s = 0, hh.e = 0, hh.d = [0];
-         return hh
-       }
- 
-       function dh(hh, bh, Bh) {
- ... (7 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       var Qm = "function" === typeof Symbol && mm[Symbol.iterator];
+       if (!Qm) return mm;
+       var am, Xm, Om = Qm.call(mm),
+         nm = [];
+       try {
+         for (;
+           (void 0 === xm || xm-- > 0) && !(am = Om.next()).done;) nm.push(am.value)
+       } catch (gm) {
+         Xm = {
+           error: gm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L332-L345` → after: `L144-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L144-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L144-L242) · [Before (L332-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L332-L345)

```diff
-         if (void 0 !== Bh && (Zh = Th / (kh = Wh(10, Oh - Vh - 1)) % 10 | 0, Rh = bh < 0 || void 0 !== Xh[th + 1] || Th % kh, Rh = Bh < 4 ? (Zh || Rh) && (0 == Bh || Bh == (hh.s < 0 ? 3 : 2)) : Zh > 5 || 5 == Zh && (4 == Bh || Rh || 6 == Bh && (xh > 0 ? Vh > 0 ? Th / Wh(10, Oh -  … [truncated]
-         if (0 == xh ? (Xh.length = th, kh = 1, th--) : (Xh.length = th + 1, kh = Wh(10, 7 - xh), Xh[th] = Vh > 0 ? (Th / Wh(10, Oh - Vh) % Wh(10, Vh) | 0) * kh : 0), Rh)
-           for (;;) {
-             if (0 == th) {
-               (Xh[0] += kh) == Hh && (Xh[0] = 1, ++hh.e);
-               break
-             }
-             if (Xh[th] += kh, Xh[th] != Hh) break;
-             Xh[th--] = 0, kh = 1
-           }
-         for (xh = Xh.length; 0 === Xh[--xh];) Xh.pop();
-         if (vh && (hh.e > fh || hh.e < -fh)) throw Error(nh + ih(hh));
-         return hh
-       }
+       } finally {
+         try {
+           am && !am.done && (Qm = Om.return) && Qm.call(Om)
+         } finally {
+           if (Xm) throw Xm.error
+         }
+       }
+       return nm
+     }
+ 
+     function cm(mm, xm, Qm) {
+       if (Qm || 2 === arguments.length)
+         for (var am, Xm = 0, Om = xm.length; Xm < Om; Xm++) !am && Xm in xm || (am || (am = Array.prototype.slice.call(xm, 0, Xm)), am[Xm] = xm[Xm]);
+       return mm.concat(am || Array.prototype.slice.call(xm))
+     }
+     Object.create;
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L347-L367` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L244-L255) · [Before (L347-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L347-L367)

```diff
-       function Ih(hh, bh) {
-         var Bh, xh, Vh, kh, Oh, Zh, Rh, nh, oh, Wh, Th = hh.constructor,
-           th = Th.precision;
-         if (!hh.s || !bh.s) return bh.s ? bh.s = -bh.s : bh = new Th(hh), vh ? dh(bh, th) : bh;
-         if (Rh = hh.d, Wh = bh.d, xh = bh.e, nh = hh.e, Rh = Rh.slice(), Oh = nh - xh) {
-           for ((oh = Oh < 0) ? (Bh = Rh, Oh = -Oh, Zh = Wh.length) : (Bh = Wh, xh = nh, Zh = Rh.length), Oh > (Vh = Math.max(Math.ceil(th / 7), Zh) + 2) && (Oh = Vh, Bh.length = 1), Bh.reverse(), Vh = Oh; Vh--;) Bh.push(0);
-           Bh.reverse()
-         } else {
-           for ((oh = (Vh = Rh.length) < (Zh = Wh.length)) && (Zh = Vh), Vh = 0; Vh < Zh; Vh++)
-             if (Rh[Vh] != Wh[Vh]) {
-               oh = Rh[Vh] < Wh[Vh];
-               break
-             } Oh = 0
-         }
-         for (oh && (Bh = Rh, Rh = Wh, Wh = Bh, bh.s = -bh.s), Zh = Rh.length, Vh = Wh.length - Zh; Vh > 0; --Vh) Rh[Zh++] = 0;
-         for (Vh = Wh.length; Vh > Oh;) {
- ... (5 more removed lines; see GitHub link above)
+     function ym(mm, xm) {
+       var Qm = function(mm) {
+         var xm = mm.name;
+         if (xm && -1 !== xm.lastIndexOf(".") && !mm.type) {
+           var Qm = xm.split(".").pop().toLowerCase(),
+             am = Km.get(Qm);
+           am && Object.defineProperty(mm, "type", {
+             value: am,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L369-L371` → after: `L257-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L257-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L257-L266) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L369-L371)

```diff
-         for (; 0 === Rh[--Zh];) Rh.pop();
-         for (; 0 === Rh[0]; Rh.shift()) --xh;
-         return Rh[0] ? (bh.d = Rh, bh.e = xh, vh ? dh(bh, th) : bh) : new Th(0)
+         return mm
+       }(mm);
+       if ("string" !== typeof Qm.path) {
+         var am = mm.webkitRelativePath;
+         Object.defineProperty(Qm, "path", {
+           value: "string" === typeof xm ? xm : "string" === typeof am && am.length > 0 ? am : mm.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L374-L379` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L272-L274) · [Before (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L374-L379)

```diff
-       function Jh(hh, bh, Bh) {
-         var xh, Vh = ih(hh),
-           kh = wh(hh.d),
-           Oh = kh.length;
-         return bh ? (Bh && (xh = Bh - Oh) > 0 ? kh = kh.charAt(0) + "." + kh.slice(1) + Qh(xh) : Oh > 1 && (kh = kh.charAt(0) + "." + kh.slice(1)), kh = kh + (Vh < 0 ? "e" : "e+") + Vh) : Vh < 0 ? (kh = "0." + Qh(-Vh - 1) + kh, Bh && (xh = Bh - Oh) > 0 && (kh += Qh(xh))) : Vh >=  … [truncated]
-       }
+     function Fm(mm) {
+       return "object" === typeof mm && null !== mm
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L381-L383` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L276-L280) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L381-L383)

```diff
-       function Sh(hh, bh) {
-         if (hh.length > bh) return hh.length = bh, !0
-       }
+     function bm(mm) {
+       return Pm(mm.target.files).map((function(mm) {
+         return ym(mm)
+       }))
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L385-L399` → after: `L282-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L282-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L282-L297) · [Before (L385-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L385-L399)

```diff
-       function ah(hh) {
-         if (!hh || "object" !== typeof hh) throw Error(Zh + "Object expected");
-         var bh, Bh, xh, Vh = ["precision", 1, kh, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (bh = 0; bh < Vh.length; bh += 3)
-           if (void 0 !== (xh = hh[Bh = Vh[bh]])) {
-             if (!(oh(xh) === xh && xh >= Vh[bh + 1] && xh <= Vh[bh + 2])) throw Error(Rh + Bh + ": " + xh);
-             this[Bh] = xh
-           } if (void 0 !== (xh = hh[Bh = "LN10"])) {
-           if (xh != Math.LN10) throw Error(Rh + Bh + ": " + xh);
-           this[Bh] = new this(xh)
-         }
-         return this
-       }
-       Oh = function hh(bh) {
-         var Bh, xh, Vh;
+     function Vm(mm) {
+       return nm(this, void 0, void 0, (function() {
+         return gm(this, (function(xm) {
+           switch (xm.label) {
+             case 0:
+               return [4, Promise.all(mm.map((function(mm) {
+                 return mm.getFile()
+               })))];
+             case 1:
+               return [2, xm.sent().map((function(mm) {
+                 return ym(mm)
+               }))]
+           }
+         }))
+       }))
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L401-L412` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L299-L313) · [Before (L401-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L401-L412)

```diff
-         function kh(hh) {
-           var bh = this;
-           if (!(bh instanceof kh)) return new kh(hh);
-           if (bh.constructor = kh, hh instanceof kh) return bh.s = hh.s, bh.e = hh.e, void(bh.d = (hh = hh.d) ? hh.slice() : hh);
-           if ("number" === typeof hh) {
-             if (0 * hh !== 0) throw Error(Rh + hh);
-             if (hh > 0) bh.s = 1;
-             else {
-               if (!(hh < 0)) return bh.s = 0, bh.e = 0, void(bh.d = [0]);
-               hh = -hh, bh.s = -1
-             }
-             return hh === ~~hh && hh < 1e7 ? (bh.e = 0, void(bh.d = [hh])) : ph(bh, hh.toString())
+     function Dm(mm, xm) {
+       return nm(this, void 0, void 0, (function() {
+         var Qm;
+         return gm(this, (function(am) {
+           switch (am.label) {
+             case 0:
+               return mm.items ? (Qm = Pm(mm.items).filter((function(mm) {
+                 return "file" === mm.kind
+               })), "drop" !== xm ? [2, Qm] : [4, Promise.all(Qm.map(tm))]) : [3, 2];
+             case 1:
+               return [2, um(Jm(am.sent()))];
+             case 2:
+               return [2, um(Pm(mm.files).map((function(mm) {
+                 return ym(mm)
+               })))]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L414-L435` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L315-L317) · [Before (L414-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L414-L435)

```diff
-           if ("string" !== typeof hh) throw Error(Rh + hh);
-           if (45 === hh.charCodeAt(0) ? (hh = hh.slice(1), bh.s = -1) : bh.s = 1, !Th.test(hh)) throw Error(Rh + hh);
-           ph(bh, hh)
-         }
-         if (kh.prototype = Xh, kh.ROUND_UP = 0, kh.ROUND_DOWN = 1, kh.ROUND_CEIL = 2, kh.ROUND_FLOOR = 3, kh.ROUND_HALF_UP = 4, kh.ROUND_HALF_DOWN = 5, kh.ROUND_HALF_EVEN = 6, kh.ROUND_HALF_CEIL = 7, kh.ROUND_HALF_FLOOR = 8, kh.clone = hh, kh.config = kh.set = ah, void 0 === bh & … [truncated]
-           for (Vh = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Bh = 0; Bh < Vh.length;) bh.hasOwnProperty(xh = Vh[Bh++]) || (bh[xh] = this[xh]);
-         return kh.config(bh), kh
-       }(Oh), Oh.default = Oh.Decimal = Oh, Vh = new Oh(1), void 0 === (xh = function() {
-         return Oh
-       }.call(bh, Bh, bh, hh)) || (hh.exports = xh)
-     }()
-   },
-   9375: (hh, bh, Bh) => {
-     var xh = Bh(8838)(Bh(8691), "DataView");
-     hh.exports = xh
-   },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }))
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L438-L443` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L320-L322) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L438-L443)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.clear(); ++bh < Bh;) {
-         var xh = hh[bh];
-         this.set(xh[0], xh[1])
-       }
+       return mm.filter((function(mm) {
+         return -1 === em.indexOf(mm.name)
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L455-L457` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L326-L327) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L455-L457)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.clear(); ++bh < Bh;) {
+       if (null === mm) return [];
+       for (var xm = [], Qm = 0; Qm < mm.length; Qm++) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L459` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L329) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L459)

```diff
-         this.set(xh[0], xh[1])
+         xm.push(am)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L476-L481` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L335-L337) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L476-L481)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.clear(); ++bh < Bh;) {
-         var xh = hh[bh];
-         this.set(xh[0], xh[1])
-       }
+       if ("function" !== typeof mm.webkitGetAsEntry) return Am(mm);
+       var xm = mm.webkitGetAsEntry();
+       return xm && xm.isDirectory ? km(xm) : Am(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L499-L501` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L341-L343) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L499-L501)

```diff
-       var bh = -1,
-         Bh = null == hh ? 0 : hh.length;
-       for (this.__data__ = new xh; ++bh < Bh;) this.add(hh[bh])
+       return mm.reduce((function(mm, xm) {
+         return cm(cm([], Ym(mm), !1), Ym(Array.isArray(xm) ? Jm(xm) : [xm]), !1)
+       }), [])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L514-L550` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L347-L350) · [Before (L514-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L514-L550)

```diff
-       var bh = this.__data__ = new xh(hh);
-       this.size = bh.size
-     }
-     Rh.prototype.clear = Vh, Rh.prototype.delete = kh, Rh.prototype.get = Oh, Rh.prototype.has = vh, Rh.prototype.set = Zh, hh.exports = Rh
-   },
-   8725: (hh, bh, Bh) => {
-     var xh = Bh(8691).Symbol;
-     hh.exports = xh
-   },
-   9252: (hh, bh, Bh) => {
-     var xh = Bh(8691).Uint8Array;
-     hh.exports = xh
-   },
-   9391: (hh, bh, Bh) => {
-     var xh = Bh(8838)(Bh(8691), "WeakMap");
-     hh.exports = xh
- ... (21 more removed lines; see GitHub link above)
+       var xm = mm.getAsFile();
+       if (!xm) return Promise.reject("".concat(mm, " is not a File"));
+       var Qm = ym(xm);
+       return Promise.resolve(Qm)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L552-L559` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L352-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L352-L358) · [Before (L552-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L552-L559)

```diff
-   },
-   9279: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = null == hh ? 0 : hh.length, Vh = 0, kh = []; ++Bh < xh;) {
-         var Oh = hh[Bh];
-         bh(Oh, Bh, hh) && (kh[Vh++] = Oh)
-       }
-       return kh
+ 
+     function Zm(mm) {
+       return nm(this, void 0, void 0, (function() {
+         return gm(this, (function(xm) {
+           return [2, mm.isDirectory ? km(mm) : om(mm)]
+         }))
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L561-L565` → after: `L360-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L360-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L360-L394) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L561-L565)

```diff
-   },
-   9609: (hh, bh, Bh) => {
-     var xh = Bh(9611);
-     hh.exports = function(hh, bh) {
-       return !!(null == hh ? 0 : hh.length) && xh(hh, bh, 0) > -1
+ 
+     function km(mm) {
+       var xm = mm.createReader();
+       return new Promise((function(mm, Qm) {
+         var am = [];
+         ! function Xm() {
+           var Om = this;
+           xm.readEntries((function(xm) {
+             return nm(Om, void 0, void 0, (function() {
+               var Om, nm, Ym;
+               return gm(this, (function(gm) {
+                 switch (gm.label) {
+                   case 0:
+                     if (xm.length) return [3, 5];
+                     gm.label = 1;
+                   case 1:
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L567-L572` → after: `L396-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L396-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L396-L409) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L567-L572)

```diff
-   },
-   9639: hh => {
-     hh.exports = function(hh, bh, Bh) {
-       for (var xh = -1, Vh = null == hh ? 0 : hh.length; ++xh < Vh;)
-         if (Bh(bh, hh[xh])) return !0;
-       return !1
+ 
+     function om(mm) {
+       return nm(this, void 0, void 0, (function() {
+         return gm(this, (function(xm) {
+           return [2, new Promise((function(xm, Qm) {
+             mm.file((function(Qm) {
+               var am = ym(Qm, mm.fullPath);
+               xm(am)
+             }), (function(mm) {
+               Qm(mm)
+             }))
+           }))]
+         }))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L574-L592` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L411-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L411-L420) · [Before (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L574-L592)

```diff
-   },
-   9298: (hh, bh, Bh) => {
-     var xh = Bh(9304),
-       Vh = Bh(9143),
-       kh = Bh(8756),
-       Oh = Bh(9308),
-       vh = Bh(9103),
-       Zh = Bh(9320),
-       Rh = Object.prototype.hasOwnProperty;
-     hh.exports = function(hh, bh) {
-       var Bh = kh(hh),
-         nh = !Bh && Vh(hh),
-         oh = !Bh && !nh && Oh(hh),
-         Wh = !Bh && !nh && !oh && Zh(hh),
-         Th = Bh || nh || oh || Wh,
-         Hh = Th ? xh(hh.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+     var Sm = Qm(8730);
+ 
+     function Tm(mm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return hm(mm)
+       }(mm) || function(mm) {
+         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
+       }(mm) || fm(mm) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L594-L597` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L422-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L422-L430) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L594-L597)

```diff
-   },
-   9002: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = null == hh ? 0 : hh.length, Vh = Array(xh); ++Bh < xh;) Vh[Bh] = bh(hh[Bh], Bh, hh);
+ 
+     function rm(mm, xm) {
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L600-L603` → after: `L433-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L433-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L433-L442) · [Before (L600-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L600-L603)

```diff
-   },
-   9128: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = bh.length, Vh = hh.length; ++Bh < xh;) hh[Vh + Bh] = bh[Bh];
+ 
+     function dm(mm) {
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? rm(Object(Qm), !0).forEach((function(xm) {
+           sm(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : rm(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L606-L632` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L445-L447) · [Before (L606-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L606-L632)

```diff
-   },
-   9236: hh => {
-     hh.exports = function(hh, bh) {
-       for (var Bh = -1, xh = null == hh ? 0 : hh.length; ++Bh < xh;)
-         if (bh(hh[Bh], Bh, hh)) return !0;
-       return !1
-     }
-   },
-   9688: hh => {
-     hh.exports = function(hh) {
-       return hh.split("")
-     }
-   },
-   8920: (hh, bh, Bh) => {
-     var xh = Bh(8928);
-     hh.exports = function(hh, bh) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function sm(mm, xm, Qm) {
+       return xm in mm ? Object.defineProperty(mm, xm, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L635` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L452) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L635)

```diff
-       }) : hh[bh] = Bh
+       }) : mm[xm] = Qm, mm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L637-L649` → after: `L454-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L454-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L454-L478) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L637-L649)

```diff
-   },
-   9474: (hh, bh, Bh) => {
-     var xh = Bh(9483),
-       Vh = Bh(9495)(xh);
-     hh.exports = Vh
-   },
-   9867: (hh, bh, Bh) => {
-     var xh = Bh(9474);
-     hh.exports = function(hh, bh) {
-       var Bh = !0;
-       return xh(hh, (function(hh, xh, Vh) {
-         return Bh = !!bh(hh, xh, Vh)
-       })), Bh
+ 
+     function Gm(mm, xm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return mm
+       }(mm) || function(mm, xm) {
+         var Qm = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
+         if (null == Qm) return;
+         var am, Xm, Om = [],
+           nm = !0,
+           gm = !1;
+         try {
+           for (Qm = Qm.call(mm); !(nm = (am = Qm.next()).done) && (Om.push(am.value), !xm || Om.length !== xm); nm = !0);
+         } catch (Ym) {
+           gm = !0, Xm = Ym
+         } finally {
+           try {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L651-L659` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L480-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L480-L485) · [Before (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L651-L659)

```diff
-   },
-   9762: (hh, bh, Bh) => {
-     var xh = Bh(8718);
-     hh.exports = function(hh, bh, Bh) {
-       for (var Vh = -1, kh = hh.length; ++Vh < kh;) {
-         var Oh = hh[Vh],
-           vh = bh(Oh);
-         if (null != vh && (void 0 === Zh ? vh === vh && !xh(vh) : Bh(vh, Zh))) var Zh = vh,
-           Rh = Oh
+ 
+     function fm(mm, xm) {
+       if (mm) {
+         if ("string" === typeof mm) return hm(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? hm(mm, xm) : void 0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L663-L19343` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L494-L497) · [Before (L663-L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L663-L19343)

```diff
-   },
-   9618: hh => {
-     hh.exports = function(hh, bh, Bh, xh) {
-       for (var Vh = hh.length, kh = Bh + (xh ? 1 : -1); xh ? kh-- : ++kh < Vh;)
-         if (bh(hh[kh], kh, hh)) return kh;
-       return -1
-     }
-   },
-   9121: (hh, bh, Bh) => {
-     var xh = Bh(9128),
-       Vh = Bh(9136);
-     hh.exports = function hh(bh, Bh, kh, Oh, vh) {
-       var Zh = -1,
-         Rh = bh.length;
-       for (kh || (kh = Vh), vh || (vh = []); ++Zh < Rh;) {
-         var nh = bh[Zh];
- ... (18665 more removed lines; see GitHub link above)
+     var Um = "file-invalid-type",
+       Nm = "file-too-large",
+       wm = "file-too-small",
+       Im = "too-many-files",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19346-L19347` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L502-L503) · [Before (L19346-L19347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L19346-L19347)

```diff
-           top: hh.top + window.scrollY - document.documentElement.clientTop,
-           left: hh.left + window.scrollX - document.documentElement.clientLeft
+           code: Um,
+           message: "File type must be ".concat(xm)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19438-L19441` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L508-L509) · [Before (L19438-L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L19438-L19441)

```diff
-           xmin: Oh,
-           xmax: vh,
-           a: oh,
-           b: (xh - oh * Bh) / bh
+           code: Nm,
+           message: "File is larger than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19551-L19625` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L514-L515) · [Before (L19551-L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L19551-L19625)

```diff
-           x: hh + Math.cos(-vh * xh) * Bh,
-           y: bh + Math.sin(-vh * xh) * Bh
-         }
-       },
-       nh = function(hh, bh) {
-         var Bh = hh.x,
-           xh = hh.y,
-           Vh = bh.cx,
-           kh = bh.cy,
-           Oh = function(hh, bh) {
-             var Bh = hh.x,
-               xh = hh.y,
-               Vh = bh.x,
-               kh = bh.y;
-             return Math.sqrt(Math.pow(Bh - Vh, 2) + Math.pow(xh - kh, 2))
-           }({
- ... (59 more removed lines; see GitHub link above)
+           code: wm,
+           message: "File is smaller than ".concat(mm, " ").concat(1 === mm ? "byte" : "bytes")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19708-L19715` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L518-L520) · [Before (L19708-L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L19708-L19715)

```diff
-       Yh = null,
-       Qh = null,
-       Lh = function hh(bh) {
-         if (bh === Yh && Array.isArray(Qh)) return Qh;
-         var Bh = [];
-         return Th.Children.forEach(bh, (function(bh) {
-           Oh()(bh) || ((0, Hh.isFragment)(bh) ? Bh = Bh.concat(hh(bh.props.children)) : Bh.push(bh))
-         })), Qh = Bh, Yh = bh, Bh
+       lm = {
+         code: Im,
+         message: "Too many files"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19719-L19932` → after: `L524-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L524-L526) · [Before (L19719-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L19719-L19932)

```diff
-       var Bh = [],
-         xh = [];
-       return xh = Array.isArray(bh) ? bh.map((function(hh) {
-         return ih(hh)
-       })) : [ih(bh)], Lh(hh).forEach((function(hh) {
-         var bh = Vh()(hh, "type.displayName") || Vh()(hh, "type.name"); - 1 !== xh.indexOf(bh) && Bh.push(hh)
-       })), Bh
-     }
- 
-     function dh(hh, bh) {
-       var Bh = ph(hh, bh);
-       return Bh && Bh[0]
-     }
-     var Ih = function(hh) {
-         if (!hh || !hh.props) return !1;
-         var bh = hh.props,
- ... (198 more removed lines; see GitHub link above)
+       var Qm = "application/x-moz-file" === mm.type || (0, Sm.c)(mm, xm);
+       return [Qm, Qm ? null : Em(xm)]
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19935` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L529-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L529-L536) · [Before (L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L19935)

```diff
-       return !0 === bh ? Vh()(hh, Bh) : Oh()(bh) ? Vh()(hh, bh) : hh
+       if (Wm(mm.size))
+         if (Wm(xm) && Wm(Qm)) {
+           if (mm.size > Qm) return [!1, Bm(Qm)];
+           if (mm.size < xm) return [!1, pm(xm)]
+         } else {
+           if (Wm(xm) && mm.size < xm) return [!1, pm(xm)];
+           if (Wm(Qm) && mm.size > Qm) return [!1, Bm(Qm)]
+         } return [!0, null]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19951-L19955` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L540) · [Before (L19951-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L19951-L19955)

```diff
-       return Oh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
-         return typeof hh
-       } : function(hh) {
-         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
-       }, Oh(hh)
+       return void 0 !== mm && null !== mm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20006-L20033` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L544) · [Before (L20006-L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20006-L20033)

```diff
-       if ("object" === typeof hh && null !== hh) {
-         var bh = hh.$$typeof;
-         switch (bh) {
-           case xh:
-             switch (hh = hh.type) {
-               case kh:
-               case vh:
-               case Oh:
-               case Wh:
-               case Th:
-                 return hh;
-               default:
-                 switch (hh = hh && hh.$$typeof) {
-                   case nh:
-                   case Rh:
-                   case oh:
- ... (12 more removed lines; see GitHub link above)
+       return "function" === typeof mm.isPropagationStopped ? mm.isPropagationStopped() : "undefined" !== typeof mm.cancelBubble && mm.cancelBubble
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20035-L20042` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L546) · [Before (L20035-L20042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20035-L20042)

```diff
-     Bh = Symbol.for("react.module.reference"), bh.isFragment = function(hh) {
-       return Xh(hh) === kh
-     }
-   },
-   9031: (hh, bh, Bh) => {
-     hh.exports = Bh(9039)
-   },
-   8667: (hh, bh, Bh) => {
+ 
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20044-L20052` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L548-L550) · [Before (L20044-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20044-L20052)

```diff
-       var bh, Bh, Vh = "";
-       if ("string" == typeof hh || "number" == typeof hh) Vh += hh;
-       else if ("object" == typeof hh)
-         if (Array.isArray(hh)) {
-           var kh = hh.length;
-           for (bh = 0; bh < kh; bh++) hh[bh] && (Bh = xh(hh[bh])) && (Vh && (Vh += " "), Vh += Bh)
-         } else
-           for (Bh in hh) hh[Bh] && (Vh && (Vh += " "), Vh += Bh);
-       return Vh
+       return mm.dataTransfer ? Array.prototype.some.call(mm.dataTransfer.types, (function(mm) {
+         return "Files" === mm || "application/x-moz-file" === mm
+       })) : !!mm.target && !!mm.target.files
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20054-L20059` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L552-L554) · [Before (L20054-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20054-L20059)

```diff
-     Bh.d(bh, {
-       b: () => Vh
-     });
-     const Vh = function() {
-       for (var hh, bh, Bh = 0, Vh = "", kh = arguments.length; Bh < kh; Bh++)(hh = arguments[Bh]) && (bh = xh(hh)) && (Vh && (Vh += " "), Vh += bh);
-       return Vh
+ 
+     function zm(mm) {
+       mm.preventDefault()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20071-L20094` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L558-L563) · [Before (L20071-L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20071-L20094)

```diff
-       var hh, bh, Bh = (0, Vh.e)().unknown(void 0),
-         Oh = Bh.domain,
-         vh = Bh.range,
-         Zh = 0,
-         Rh = 1,
-         nh = !1,
-         oh = 0,
-         Wh = 0,
-         Th = .5;
- 
-       function Hh() {
-         var Bh = Oh().length,
-           xh = Rh < Zh,
-           Vh = xh ? Rh : Zh,
-           kh = xh ? Zh : Rh;
-         hh = (kh - Vh) / Math.max(1, Bh - oh + 2 * Wh), nh && (hh = Math.floor(hh)), Vh += (kh - Vh - hh * (Bh - oh)) * Th, bh = hh * (1 - oh), nh && (Vh = Math.round(Vh), bh = Math.round(bh));
- ... (8 more removed lines; see GitHub link above)
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return function(mm) {
+         for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
+         return xm.some((function(xm) {
+           return !jm(mm) && xm && xm.apply(void 0, [mm].concat(am)), jm(mm)
+         }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20122-L20125` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L568) · [Before (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20122-L20125)

```diff
-       var bh = hh.copy;
-       return hh.padding = hh.paddingOuter, delete hh.paddingInner, delete hh.paddingOuter, hh.copy = function() {
-         return Oh(bh())
-       }, hh
+       return "audio/*" === mm || "video/*" === mm || "image/*" === mm || "text/*" === mm || /\w+\/[-+.\w]+/g.test(mm)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20128-L20129` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L571-L572) · [Before (L20128-L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20128-L20129)

```diff
-     function vh() {
-       return Oh(kh.apply(null, arguments).paddingInner(1))
+     function Rm(mm) {
+       return /^.*\.[\w]+$/.test(mm)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20131-L20143` → after: `L574-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L574-L586) · [Before (L20131-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20131-L20143)

```diff
-   },
-   9749: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(hh);
-           break;
-         default:
-           this.range(bh).domain(hh)
-       }
-       return this
+     var Hm = ["children"],
+       mx = ["open"],
+       xx = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       Qx = ["refKey", "onChange", "onClick"];
+ 
+     function ax(mm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return nx(mm)
+       }(mm) || function(mm) {
+         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
+       }(mm) || Ox(mm) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20147-L20192` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L590-L612) · [Before (L20147-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20147-L20192)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof hh ? this.interpolator(hh) : this.range(hh);
-           break;
-         default:
-           this.domain(hh), "function" === typeof bh ? this.interpolator(bh) : this.range(bh)
-       }
-       return this
-     }
-     Bh.d(bh, {
-       e: () => Vh,
-       g: () => xh
-     })
-   },
- ... (30 more removed lines; see GitHub link above)
+       return function(mm) {
+         if (Array.isArray(mm)) return mm
+       }(mm) || function(mm, xm) {
+         var Qm = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
+         if (null == Qm) return;
+         var am, Xm, Om = [],
+           nm = !0,
+           gm = !1;
+         try {
+           for (Qm = Qm.call(mm); !(nm = (am = Qm.next()).done) && (Om.push(am.value), !xm || Om.length !== xm); nm = !0);
+         } catch (Ym) {
+           gm = !0, Xm = Ym
+         } finally {
+           try {
+             nm || null == Qm.return || Qm.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20197-L20202` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L616-L620) · [Before (L20197-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20197-L20202)

```diff
-       let {
-         _intern: Bh,
-         _key: xh
-       } = hh;
-       const Vh = xh(bh);
-       return Bh.has(Vh) ? Bh.get(Vh) : bh
+       if (mm) {
+         if ("string" === typeof mm) return nx(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? nx(mm, xm) : void 0
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20206-L20211` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L624-L626) · [Before (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20206-L20211)

```diff
-       let {
-         _intern: Bh,
-         _key: xh
-       } = hh;
-       const Vh = xh(bh);
-       return Bh.has(Vh) ? Bh.get(Vh) : (Bh.set(Vh, bh), bh)
+       (null == xm || xm > mm.length) && (xm = mm.length);
+       for (var Qm = 0, am = new Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
+       return am
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20215-L20220` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L630-L637) · [Before (L20215-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20215-L20220)

```diff
-       let {
-         _intern: Bh,
-         _key: xh
-       } = hh;
-       const Vh = xh(bh);
-       return Bh.has(Vh) && (bh = Bh.get(Vh), Bh.delete(Vh)), bh
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20224-L20241` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L641-L647) · [Before (L20224-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20224-L20241)

```diff
-       return null !== hh && "object" === typeof hh ? hh.valueOf() : hh
-     }
-     var Zh = Bh(9749);
-     const Rh = Symbol("implicit");
- 
-     function nh() {
-       var hh = new xh,
-         bh = [],
-         Bh = [],
-         Vh = Rh;
- 
-       function kh(xh) {
-         let kh = hh.get(xh);
-         if (void 0 === kh) {
-           if (Vh !== Rh) return Vh;
-           hh.set(xh, kh = bh.push(xh) - 1)
- ... (2 more removed lines; see GitHub link above)
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? gx(Object(Qm), !0).forEach((function(xm) {
+           vx(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gx(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20243-L20254` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L649) · [Before (L20243-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20243-L20254)

```diff
-       return kh.domain = function(Bh) {
-         if (!arguments.length) return bh.slice();
-         bh = [], hh = new xh;
-         for (const xh of Bh) hh.has(xh) || hh.set(xh, bh.push(xh) - 1);
-         return kh
-       }, kh.range = function(hh) {
-         return arguments.length ? (Bh = Array.from(hh), kh) : Bh.slice()
-       }, kh.unknown = function(hh) {
-         return arguments.length ? (Vh = hh, kh) : Vh
-       }, kh.copy = function() {
-         return nh(bh, Bh).unknown(Vh)
-       }, Zh.g.apply(kh, arguments), kh
+       return mm
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20263-L20264` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L652-L658) · [Before (L20263-L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20263-L20264)

```diff
-     function xh(hh) {
-       return "object" === typeof hh && "length" in hh ? hh : Array.from(hh)
+     function vx(mm, xm, Qm) {
+       return xm in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : mm[xm] = Qm, mm
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20266-L20269` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L660-L667) · [Before (L20266-L20269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20266-L20269)

```diff
-   },
-   9698: (hh, bh, Bh) => {
-     function xh(hh) {
-       return function() {
+ 
+     function cx(mm, xm) {
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm, am, Xm = {},
+           Om = Object.keys(mm);
+         for (am = 0; am < Om.length; am++) Qm = Om[am], xm.indexOf(Qm) >= 0 || (Xm[Qm] = mm[Qm]);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20273-L20284` → after: `L676-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L676-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L676-L751) · [Before (L20273-L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20273-L20284)

```diff
-     Bh.d(bh, {
-       c: () => xh
-     })
-   },
-   9703: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Rh
-     });
-     const xh = Math.PI,
-       Vh = 2 * xh,
-       kh = 1e-6,
-       Oh = Vh - kh;
+     var Kx = (0, am.forwardRef)((function(mm, xm) {
+       var Qm = mm.children,
+         Xm = Fx(cx(mm, Hm)),
+         Om = Xm.open,
+         nm = cx(Xm, mx);
+       return (0, am.useImperativeHandle)(xm, (function() {
+         return {
+           open: Om
+         }
+       }), [Om]), am.createElement(am.Fragment, null, Qm(Yx(Yx({}, nm), {}, {
+         open: Om
+       })))
+     }));
+     Kx.displayName = "Dropzone";
+     var yx = {
+       disabled: !1,
+ ... (60 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20286-L20296` → after: `L753-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L753-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L753-L792) · [Before (L20286-L20296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20286-L20296)

```diff
-     function vh(hh) {
-       this._ += hh[0];
-       for (let bh = 1, Bh = hh.length; bh < Bh; ++bh) this._ += arguments[bh] + hh[bh]
-     }
-     class Zh {
-       constructor(hh) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == hh ? vh : function(hh) {
-           let bh = Math.floor(hh);
-           if (!(bh >= 0)) throw new Error(`invalid digits: ${hh}`);
-           if (bh > 15) return vh;
-           const Bh = 10 ** bh;
+     function Fx() {
+       var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         xm = Yx(Yx({}, yx), mm),
+         Qm = xm.accept,
+         Xm = xm.disabled,
+         Om = xm.getFilesFromEvent,
+         nm = xm.maxSize,
+         gm = xm.minSize,
+         Ym = xm.multiple,
+         cm = xm.maxFiles,
+         Km = xm.onDragEnter,
+         ym = xm.onDragLeave,
+         em = xm.onDragOver,
+         Fm = xm.onDrop,
+         bm = xm.onDropAccepted,
+         Vm = xm.onDropRejected,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20298-L20299` → after: `L794-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L794-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L794-L835) · [Before (L20298-L20299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20298-L20299)

```diff
-             this._ += hh[0];
-             for (let bh = 1, xh = hh.length; bh < xh; ++bh) this._ += Math.round(arguments[bh] * Bh) / Bh + hh[bh]
+             return Wm(mm) ? [{
+               description: "Files",
+               accept: Object.entries(mm).filter((function(mm) {
+                 var xm = Gm(mm, 2),
+                   Qm = xm[0],
+                   am = xm[1],
+                   Xm = !0;
+                 return Cm(Qm) || (console.warn('Skipped "'.concat(Qm, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Xm = !1), Array.isArray(am) && am.every … [truncated]
+               })).reduce((function(mm, xm) {
+                 var Qm = Gm(xm, 2),
+                   am = Qm[0],
+                   Xm = Qm[1];
+                 return dm(dm({}, mm), {}, sm({}, am, Xm))
+               }), {})
+             }] : mm
+           }(Qm)
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20301-L20372` → after: `L837-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L837-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L837-L1076) · [Before (L20301-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20301-L20372)

```diff
-         }(hh)
-       }
-       moveTo(hh, bh) {
-         this._append`M${this._x0=this._x1=+hh},${this._y0=this._y1=+bh}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(hh, bh) {
-         this._append`L${this._x1=+hh},${this._y1=+bh}`
-       }
-       quadraticCurveTo(hh, bh, Bh, xh) {
-         this._append`Q${+hh},${+bh},${this._x1=+Bh},${this._y1=+xh}`
-       }
-       bezierCurveTo(hh, bh, Bh, xh, Vh, kh) {
-         this._append`C${+hh},${+bh},${+Bh},${+xh},${this._x1=+Vh},${this._y1=+kh}`
- ... (56 more removed lines; see GitHub link above)
+       }), [Im, mx, Nm, Ox]);
+       var gx = (0, am.useRef)([]),
+         Kx = function(mm) {
+           wm.current && wm.current.contains(mm.target) || (mm.preventDefault(), gx.current = [])
+         };
+       (0, am.useEffect)((function() {
+         return Jm && (document.addEventListener("dragover", zm, !1), document.addEventListener("drop", Kx, !1)),
+           function() {
+             Jm && (document.removeEventListener("dragover", zm), document.removeEventListener("drop", Kx))
+           }
+       }), [wm, Jm]), (0, am.useEffect)((function() {
+         return !Xm && tm && wm.current && wm.current.focus(),
+           function() {}
+       }), [wm, tm, Xm]);
+       var Fx = (0, am.useCallback)((function(mm) {
+           Sm ? Sm(mm) : console.error(mm)
+ ... (224 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20384-L20388` → after: `L1080-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1080-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L1080-L1111) · [Before (L20384-L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/156.js#L20384-L20388)

```diff
-       if (!hh) {
-         if (xh) throw new Error(Vh);
-         var Bh = "function" === typeof bh ? bh() : bh,
-           kh = Bh ? "".concat(Vh, ": ").concat(Bh) : Vh;
-         throw new Error(kh)
+       switch (xm.type) {
+         case "focus":
+           return Yx(Yx({}, mm), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return Yx(Yx({}, mm), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return Yx(Yx({}, ex), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return Yx(Yx({}, mm), {}, {
+             isFileDialogActive: !1
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 714];
+ export const ids = [157];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L5-L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L5-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L5-L15878) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   10852: (hh, bh, Bh) => {
+   9938: function(mm, xm, Qm) {
+     var am;
+     ! function() {
+       var Xm, Om = 1e9,
+         nm = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         gm = !0,
+         Ym = "[DecimalError] ",
+         cm = Ym + "Invalid argument: ",
+         Km = Ym + "Exponent out of range: ",
+         ym = Math.floor,
+ ... (15858 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6` → after: `L15880-L18198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L15880-L18198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L15880-L18198) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L6)

```diff
-       default: () => Th
+       scaleBand: () => Xm.c,
+       scaleDiverging: () => vO,
+       scaleDivergingLog: () => cO,
+       scaleDivergingPow: () => yO,
+       scaleDivergingSqrt: () => eO,
+       scaleDivergingSymlog: () => KO,
+       scaleIdentity: () => Lx,
+       scaleImplicit: () => cQ.g,
+       scaleLinear: () => zx,
+       scaleLog: () => OQ,
+       scaleOrdinal: () => cQ.c,
+       scalePoint: () => Xm.f,
+       scalePow: () => bQ,
+       scaleQuantile: () => TQ,
+       scaleQuantize: () => rQ,
+       scaleRadial: () => uQ,
+ ... (2303 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8` → after: `L18200-L18232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18200-L18232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18200-L18232) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L8)

```diff
-     var xh = Bh(1326),
+     var bO = Qm(9954),
+       VO = Qm(9822);
+ 
+     function DO(mm) {
+       for (var xm = mm.length, Qm = new Array(xm); --xm >= 0;) Qm[xm] = xm;
+       return Qm
+     }
+ 
+     function uO(mm, xm) {
+       return mm[xm]
+     }
+ 
+     function PO(mm) {
+       const xm = [];
+       return xm.key = mm, xm
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10-L17` → after: `L18234-L18239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18234-L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18234-L18239) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L10-L17)

```diff
-       kh = Bh(7724),
-       Oh = Bh(1974),
-       vh = Bh(1924),
-       Zh = Bh(1467),
-       Rh = Bh(10860),
-       nh = Bh(7786),
-       oh = Bh(10815),
-       Wh = Bh(1364);
+       EO = Qm(9932),
+       BO = Qm.n(EO),
+       pO = Qm(9252),
+       lO = Qm.n(pO),
+       MO = Qm(9938),
+       iO = Qm.n(MO);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19-L42` → after: `L18241-L18378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18241-L18378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18241-L18378) · [Before (L19-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L19-L42)

```diff
-     function Th() {
-       const {
-         t: hh
-       } = (0, Zh.D)(), bh = (0, Oh.useNavigatePreserveSearch)(), {
-         label: Bh,
-         goBack: xh
-       } = (0, nh.n)();
-       return (0, Wh.jsxs)("div", {
-         className: Vh()("ShaderPackPublishPage AnimFadeIn", (0, kh.o)()),
-         children: [(0, Wh.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, Wh.jsx)(vh.b, {
-             onClick: xh,
-             children: Bh
-           })
-         }), (0, Wh.jsx)("h1", {
- ... (8 more removed lines; see GitHub link above)
+     function WO(mm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return jO(mm)
+       }(mm) || function(mm) {
+         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(mm)) return Array.from(mm)
+       }(mm) || function(mm, xm) {
+         if (!mm) return;
+         if ("string" === typeof mm) return jO(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
+         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
+         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return jO(mm, xm)
+       }(mm) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ ... (122 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L44` → after: `L18380-L18448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18380-L18448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18380-L18448) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L44)

```diff
-         })]
+         }
+         return Qm
+       }(mm, xm) || Yn(mm, xm) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function Yn(mm, xm) {
+       if (mm) {
+         if ("string" === typeof mm) return vn(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? vn(mm, xm) : void 0
+       }
+     }
+ 
+     function vn(mm, xm) {
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L48` → after: `L19351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19351) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L48)

```diff
-   10815: (hh, bh, Bh) => {
+   8902: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L51-L62` → after: `L19354-L19358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19354-L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19354-L19358) · [Before (L51-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L51-L62)

```diff
-       E: () => Hh,
-       H: () => Yh,
-       I: () => Lh,
-       K: () => Wh,
-       O: () => gh,
-       R: () => ah,
-       V: () => Nh,
-       Z: () => Rh,
-       _: () => vh,
-       bb: () => Jh,
-       c: () => Zh,
-       cb: () => Sh,
+       C: () => Vm,
+       F: () => bm,
+       J: () => Fm,
+       L: () => tm,
+       e: () => Tm,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L64-L71` → after: `L19360-L19480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19360-L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19360-L19480) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L64-L71)

```diff
-       gb: () => fh,
-       j: () => Ch,
-       kb: () => Qh,
-       n: () => Th,
-       p: () => ph,
-       s: () => nh,
-       v: () => dh,
-       w: () => Fh
+       k: () => Am,
+       m: () => Sm,
+       o: () => Jm,
+       q: () => Zm,
+       u: () => km,
+       y: () => Dm
+     });
+     var am = Qm(8907),
+       Xm = Qm.n(am),
+       Om = Qm(8920),
+       nm = Qm.n(Om),
+       gm = Qm(8928),
+       Ym = Qm.n(gm),
+       cm = Qm(8925),
+       Km = Qm.n(cm),
+       ym = Qm(9162),
+ ... (105 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L73-L81` → after: `L19482-L19483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19482-L19483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19482-L19483) · [Before (L73-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L73-L81)

```diff
-     var xh = Bh(10820),
-       Vh = Bh(395),
-       kh = Bh(7534),
-       Oh = Bh(7786);
-     const vh = `${Oh.g}/publish`,
-       Zh = "/docs/shaders";
- 
-     function Rh(hh) {
-       return `${Oh.g}/${encodeURIComponent(hh)}`
+     var am = function(mm, xm) {
+       for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L85` → after: `L19495-L19499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19495-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19495-L19499) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L85)

```diff
-       return hh.playerHasRank("developer") || hh.playerHasRank("admin")
+       return am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, am(mm)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L98` → after: `L19503-L19510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19503-L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19503-L19510) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L98)

```diff
-       return hh.withFeatures.includes(bh) ? "with" : hh.withoutFeatures.includes(bh) ? "without" : null
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L102` → after: `L19514-L19522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19514-L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19514-L19522) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L102)

```diff
-       return null === hh ? "with" : "with" === hh ? "without" : null
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? Xm(Object(Qm), !0).forEach((function(xm) {
+           nm(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : Xm(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
+       }
+       return mm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L105-L106` → after: `L19525-L19543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19525-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19525-L19543) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L105-L106)

```diff
-     function th(hh) {
-       return "with" === hh ? "only" : null === hh ? "include" : void 0
+     function nm(mm, xm, Qm) {
+       return (xm = function(mm) {
+         var xm = function(mm, xm) {
+           if ("object" != am(mm) || !mm) return mm;
+           var Qm = mm[Symbol.toPrimitive];
+           if (void 0 !== Qm) {
+             var Xm = Qm.call(mm, xm || "default");
+             if ("object" != am(Xm)) return Xm;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === xm ? String : Number)(mm)
+         }(mm, "string");
+         return "symbol" == am(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L110-L114` → after: `L19665-L19677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19665-L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19665-L19677) · [Before (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L110-L114)

```diff
-       const Bh = Th(hh, bh),
-         xh = hh => hh.filter((hh => hh !== bh));
-       return {
-         withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
-         withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm = {};
+         for (var am in mm)
+           if (Object.prototype.hasOwnProperty.call(mm, am)) {
+             if (xm.indexOf(am) >= 0) continue;
+             Qm[am] = mm[am]
+           } return Qm
+       }(mm, xm);
+       if (Object.getOwnPropertySymbols) {
+         var Om = Object.getOwnPropertySymbols(mm);
+         for (am = 0; am < Om.length; am++) Qm = Om[am], xm.indexOf(Qm) >= 0 || Object.prototype.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L126-L138` → after: `L19683-L19687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19683-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19683-L19687) · [Before (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L126-L138)

```diff
-       var bh, Bh, Vh;
-       const Oh = hh.get(Xh),
-         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
-         Zh = hh.get(lh);
-       return {
-         section: "favourites" === Oh || "mine" === Oh ? Oh : "explore",
-         sort: null !== (Bh = xh.t.find((bh => bh === hh.get(Kh)))) && void 0 !== Bh ? Bh : Ch,
-         withFeatures: oh.filter((hh => vh.includes(hh) && !vh.includes(`-${hh}`))),
-         withoutFeatures: oh.filter((hh => vh.includes(`-${hh}`))),
-         searchQuery: (null === (Vh = hh.get(wh)) || void 0 === Vh ? void 0 : Vh.slice(0, xh.F)) || null,
-         pageNumber: (0, kh.f)(hh.get(kh.d)),
-         banned: "only" === Zh ? "with" : "include" === Zh ? null : "without"
-       }
+       return Am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, Am(mm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L142-L144` → after: `L19719-L19725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19719-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19719-L19725) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L142-L144)

```diff
-       var Bh;
-       const xh = Ih(bh);
-       (0, kh.j)(hh, Xh, "explore" === bh.section ? null : bh.section), (0, kh.j)(hh, Kh, bh.sort === Ch ? null : bh.sort), (0, kh.j)(hh, mh, xh === ih ? null : xh), (0, kh.j)(hh, wh, bh.searchQuery), (0, kh.j)(hh, lh, null !== (Bh = th(bh.banned)) && void 0 !== Bh ? Bh : null), ( … [truncated]
+       var Qm = [],
+         am = [];
+       return am = Array.isArray(xm) ? xm.map((function(mm) {
+         return km(mm)
+       })) : [km(xm)], Tm(mm).forEach((function(mm) {
+         var xm = Xm()(mm, "type.displayName") || Xm()(mm, "type.name"); - 1 !== am.indexOf(xm) && Qm.push(mm)
+       })), Qm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L147-L157` → after: `L19728-L19730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19728-L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19728-L19730) · [Before (L147-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L147-L157)

```diff
-     function Lh(hh) {
-       const bh = new URLSearchParams;
-       return Qh(bh, {
-         section: "explore",
-         sort: Ch,
-         withFeatures: "strict" === hh ? [hh] : [hh, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${Oh.g}?${bh.toString()}`
+     function dm(mm, xm) {
+       var Qm = rm(mm, xm);
+       return Qm && Qm[0]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L161` → after: `L19833-L19837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19833-L19837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19833-L19837) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L161)

```diff
-       return Ih(hh) === ih
+       return nm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, nm(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L164-L165` → after: `L19840-L19848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19840-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19840-L19848) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L164-L165)

```diff
-     function dh(hh) {
-       return null !== hh.searchQuery || "with" === hh.banned || Ih(hh) !== ih
+     function gm(mm, xm) {
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L169-L172` → after: `L19852-L19860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19852-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19852-L19860) · [Before (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L169-L172)

```diff
-       return oh.flatMap((bh => {
-         const Bh = Th(hh, bh);
-         return "with" === Bh ? [bh] : "without" === Bh ? [`-${bh}`] : []
-       })).join(",")
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? gm(Object(Qm), !0).forEach((function(xm) {
+           cm(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gm(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
+       }
+       return mm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L187-L188` → after: `L19863-L19881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19863-L19881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19863-L19881) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L187-L188)

```diff
-     function ah(hh) {
-       return Math.round(100 * Math.max(0, 1 - 1 / hh))
+     function cm(mm, xm, Qm) {
+       return (xm = function(mm) {
+         var xm = function(mm, xm) {
+           if ("object" != nm(mm) || !mm) return mm;
+           var Qm = mm[Symbol.toPrimitive];
+           if (void 0 !== Qm) {
+             var am = Qm.call(mm, xm || "default");
+             if ("object" != nm(am)) return am;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === xm ? String : Number)(mm)
+         }(mm, "string");
+         return "symbol" == nm(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L191-L226` → after: `L19934-L19935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19934-L19935) · [Before (L191-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L191-L226)

```diff
-     function Nh(hh, bh, Bh, Vh) {
-       const kh = [];
-       hh.isBanned && kh.push({
-         tone: "warning",
-         text: Vh("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: Oh
-       } = hh;
-       if (null === hh.brokenError || Oh && !Oh.error || kh.push({
-           tone: "warning",
-           text: Vh("shaderPackListing:ownerBroken"),
-           detail: hh.brokenError
-         }), null !== Oh && void 0 !== Oh && Oh.error) kh.push({
-         tone: "warning",
- ... (20 more removed lines; see GitHub link above)
+     function gm(mm, xm, Qm) {
+       return !0 === xm ? Xm()(mm, Qm) : nm()(xm) ? Xm()(mm, xm) : mm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L230` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19951-L19955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19951-L19955) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L230)

```diff
-       return Math.max(1, Math.round(hh / 1024))
+       return nm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, nm(mm)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L233-L234` → after: `L20005-L20036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20005-L20036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20005-L20036) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L233-L234)

```diff
-     function Fh(hh, bh, Bh) {
-       return hh instanceof Vh.d && hh.errorMessageForUser ? hh.errorMessageForUser : bh(Bh)
+     function um(mm) {
+       if ("object" === typeof mm && null !== mm) {
+         var xm = mm.$$typeof;
+         switch (xm) {
+           case am:
+             switch (mm = mm.type) {
+               case Om:
+               case gm:
+               case nm:
+               case em:
+               case Fm:
+                 return mm;
+               default:
+                 switch (mm = mm && mm.$$typeof) {
+                   case Km:
+                   case cm:
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L237` → after: `L20039-L20053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20039-L20053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20039-L20053) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L237)

```diff
-   10922: (hh, bh, Bh) => {
+   9183: (mm, xm, Qm) => {
+     mm.exports = Qm(9185)
+   },
+   8824: (mm, xm, Qm) => {
+     function am(mm) {
+       var xm, Qm, Xm = "";
+       if ("string" == typeof mm || "number" == typeof mm) Xm += mm;
+       else if ("object" == typeof mm)
+         if (Array.isArray(mm)) {
+           var Om = mm.length;
+           for (xm = 0; xm < Om; xm++) mm[xm] && (Qm = am(mm[xm])) && (Xm && (Xm += " "), Xm += Qm)
+         } else
+           for (Qm in mm) mm[Qm] && (Xm && (Xm += " "), Xm += Qm);
+       return Xm
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L242-L247` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20057-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20057-L20059) · [Before (L242-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L242-L247)

```diff
-     var xh = Bh(34);
-     const Vh = "shaderPack";
-     async function kh() {
-       var hh;
-       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
+     const Xm = function() {
+       for (var mm, xm, Qm = 0, Xm = "", Om = arguments.length; Qm < Om; Qm++)(mm = arguments[Qm]) && (xm = am(mm)) && (Xm && (Xm += " "), Xm += xm);
+       return Xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L250` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20062) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L250)

```diff
-   10820: (hh, bh, Bh) => {
+   9872: (mm, xm, Qm) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L252-L270` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20064-L20065) · [Before (L252-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L252-L270)

```diff
-       C: () => Wh,
-       F: () => nh,
-       G: () => lh,
-       I: () => oh,
-       L: () => Rh,
-       d: () => th,
-       e: () => Xh,
-       f: () => fh,
-       g: () => Th,
-       j: () => wh,
-       l: () => Hh,
-       m: () => ih,
-       n: () => Zh,
-       o: () => Vh,
-       r: () => Ch,
-       t: () => kh,
- ... (3 more removed lines; see GitHub link above)
+       c: () => Om,
+       f: () => gm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L272-L290` → after: `L20067-L20068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20067-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20067-L20068) · [Before (L272-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L272-L290)

```diff
-     const xh = ["forest", "desert", "water", "night", "cave"];
-     const Vh = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       kh = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var am = Qm(9877),
+       Xm = Qm(9879);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L292-L293` → after: `L20070-L20118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20070-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20070-L20118) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L292-L293)

```diff
-     function Rh(hh, bh) {
-       return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
+     function Om() {
+       var mm, xm, Qm = (0, Xm.c)().unknown(void 0),
+         nm = Qm.domain,
+         gm = Qm.range,
+         Ym = 0,
+         cm = 1,
+         Km = !1,
+         ym = 0,
+         em = 0,
+         Fm = .5;
+ 
+       function bm() {
+         var Qm = nm().length,
+           am = cm < Ym,
+           Xm = am ? cm : Ym,
+           Om = am ? Ym : cm;
+ ... (33 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L300-L302` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20122-L20125) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L300-L302)

```diff
-       const bh = hh,
-         Bh = null === bh || void 0 === bh ? void 0 : bh.files;
-       return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof … [truncated]
+       var xm = mm.copy;
+       return mm.padding = mm.paddingOuter, delete mm.paddingInner, delete mm.paddingOuter, mm.copy = function() {
+         return nm(xm())
+       }, mm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L306-L311` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20134-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20134-L20141) · [Before (L306-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L306-L311)

```diff
-       return {
-         apiVersion: bh.apiVersion,
-         name: hh.name,
-         author: hh.ownerName,
-         description: hh.description || null,
-         keepCircleShadows: !0 === bh.keepCircleShadows
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(mm);
+           break;
+         default:
+           this.range(xm).domain(mm)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L317-L318` → after: `L20146-L20192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20146-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20146-L20192) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L317-L318)

```diff
-     function Xh(hh) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
+     function Xm(mm, xm) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof mm ? this.interpolator(mm) : this.range(mm);
+           break;
+         default:
+           this.domain(mm), "function" === typeof xm ? this.interpolator(xm) : this.range(xm)
+       }
+       return this
+     }
+     Qm.d(xm, {
+       c: () => Xm,
+       d: () => am
+     })
+ ... (31 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L320-L321` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20194) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L320-L321)

```diff
-     const Kh = "Screenshot generation failed.",
-       mh = "Its screenshots couldn't be generated:";
+     Set;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L323-L325` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20196-L20202) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L323-L325)

```diff
-     function wh(hh) {
-       var bh;
-       return hh === Kh || null !== (bh = null === hh || void 0 === hh ? void 0 : hh.startsWith(mh)) && void 0 !== bh && bh
+     function Xm(mm, xm) {
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) ? Qm.get(Xm) : xm
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L329` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20206-L20211) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L329)

```diff
-       return `shaderPacks/${hh}/${bh}.json`
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) ? Qm.get(Xm) : (Qm.set(Xm, xm), xm)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L332-L333` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20214-L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20214-L20220) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L332-L333)

```diff
-     function Ch(hh, bh, Bh, xh) {
-       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
+     function nm(mm, xm) {
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) && (xm = Qm.get(Xm), Qm.delete(Xm)), xm
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L336-L337` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20223-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20223-L20224) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L336-L337)

```diff
-     function ih(hh, bh, Bh, xh) {
-       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
+     function gm(mm) {
+       return null !== mm && "object" === typeof mm ? mm.valueOf() : mm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L339-L341` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20226-L20227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20226-L20227) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L339-L341)

```diff
-   },
-   8573: (hh, bh, Bh) => {
-     var xh = Bh(8578);
+     var Ym = Qm(9877);
+     const cm = Symbol("implicit");
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L343` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20229-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20229-L20233) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L343)

```diff
-     function Vh() {}
+     function Km() {
+       var mm = new am,
+         xm = [],
+         Qm = [],
+         Xm = cm;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L345-L350` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20235-L20239) · [Before (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L345-L350)

```diff
-     function kh() {}
-     kh.resetWarningCache = Vh, hh.exports = function() {
-       function hh(hh, bh, Bh, Vh, kh, Oh) {
-         if (Oh !== xh) {
-           var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw vh.name = "Invariant Violation", vh
+       function Om(am) {
+         let Om = mm.get(am);
+         if (void 0 === Om) {
+           if (Xm !== cm) return Xm;
+           mm.set(am, Om = xm.push(am) - 1)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L354` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20263-L20269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20263-L20269) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L354)

```diff
-       function bh() {
+     function am(mm) {
+       return "object" === typeof mm && "length" in mm ? mm : Array.from(mm)
+     }
+   },
+   9822: (mm, xm, Qm) => {
+     function am(mm) {
+       return function() {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L384-L385` → after: `L20277-L20374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20277-L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20277-L20374) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L384-L385)

```diff
-   8568: (hh, bh, Bh) => {
-     hh.exports = Bh(8573)()
+   9830: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => cm
+     });
+     const am = Math.PI,
+       Xm = 2 * am,
+       Om = 1e-6,
+       nm = Xm - Om;
+ 
+     function gm(mm) {
+       this._ += mm[0];
+       for (let xm = 1, Qm = mm.length; xm < Qm; ++xm) this._ += arguments[xm] + mm[xm]
+     }
+     class Ym {
+       constructor(mm) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == mm ? gm : function(mm) {
+ ... (82 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L387-L388` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20376-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20376-L20390) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/157.js#L387-L388)

```diff
-   8578: hh => {
-     hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   9674: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Om
+     });
+     var am = !0,
+       Xm = "Invariant failed";
+ 
+     function Om(mm, xm) {
+       if (!mm) {
+         if (am) throw new Error(Xm);
+         var Qm = "function" === typeof xm ? xm() : xm,
+           Om = Qm ? "".concat(Xm, ": ").concat(Qm) : Xm;
+         throw new Error(Om)
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158];
+ export const ids = [158, 716];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L469` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L5) · [Before (L4-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L469)

```diff
-   10957: (hh, bh, Bh) => {
-     function xh(hh) {
-       return xh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
-         return typeof hh
-       } : function(hh) {
-         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
-       }, xh(hh)
-     }
-     Object.defineProperty(bh, "__esModule", {
-       value: !0
-     }), bh.default = void 0;
-     var Vh = oh(Bh(1326)),
-       kh = function(hh, bh) {
-         if (!bh && hh && hh.__esModule) return hh;
-         if (null === hh || "object" !== xh(hh) && "function" !== typeof hh) return {
-           default: hh
- ... (450 more removed lines; see GitHub link above)
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L512-L515` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L48-L51) · [Before (L512-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/158.js#L512-L515)

```diff
-   8568: (hh, bh, Bh) => {
-     hh.exports = Bh(8573)()
-   },
-   8578: hh => {
+   8714: (mm, xm, Qm) => {
+     mm.exports = Qm(8720)()
+   },
+   8728: mm => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L518` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L54) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/158.js#L518)

```diff
-   10963: (hh, bh, Bh) => {
+   11028: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L522-L529` → after: `L58-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L58-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L58-L335) · [Before (L522-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/158.js#L522-L529)

```diff
-     var xh = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function hh(hh, bh) {
-           var Bh = -1;
-           return hh.some((function(hh, xh) {
-             return hh[0] === bh && (Bh = xh, !0)
-           })), Bh
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7907),
+       nm = Qm(2007),
+       gm = Qm(1934),
+       Ym = Qm(1469),
+       cm = Qm(11032),
+       Km = Qm(7966),
+       ym = Qm(11007),
+       em = Qm(1375);
+ 
+     function Fm() {
+       const {
+         t: mm
+       } = (0, Ym.A)(), xm = (0, nm.useNavigatePreserveSearch)(), {
+         label: Qm,
+ ... (262 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L646-L698` → after: `L338-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L338-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L338-L380) · [Before (L646-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/158.js#L646-L698)

```diff
-       oh = function(hh) {
-         return hh && hh.ownerDocument && hh.ownerDocument.defaultView || kh
-       },
-       Wh = Kh(0, 0, 0, 0);
- 
-     function Th(hh) {
-       return parseFloat(hh) || 0
-     }
- 
-     function Hh(hh) {
-       for (var bh = [], Bh = 1; Bh < arguments.length; Bh++) bh[Bh - 1] = arguments[Bh];
-       return bh.reduce((function(bh, Bh) {
-         return bh + Th(hh["border-" + Bh + "-width"])
-       }), 0)
-     }
- 
- ... (37 more removed lines; see GitHub link above)
+       Om = ["popular", "updated", "newest"],
+       nm = 3,
+       gm = 32,
+       Ym = 300;
+ 
+     function cm(mm, xm) {
+       return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Km = 64,
+       ym = 512,
+       em = 18e5;
+ 
+     function Fm(mm) {
+       const xm = mm,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.files;
+       return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L702-L799` → after: `L384-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L384-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L384-L389) · [Before (L702-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/158.js#L702-L799)

```diff
-       return {
-         x: hh,
-         y: bh,
-         width: Bh,
-         height: xh
-       }
-     }
-     var mh = function() {
-         function hh(hh) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Kh(0, 0, 0, 0), this.target = hh
-         }
-         return hh.prototype.isActive = function() {
-           var hh = Xh(this.target);
-           return this.contentRect_ = hh, hh.width !== this.broadcastWidth || hh.height !== this.broadcastHeight
-         }, hh.prototype.broadcastRect = function() {
-           var hh = this.contentRect_;
- ... (82 more removed lines; see GitHub link above)
+       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
+     }
+ 
+     function km(mm, xm, Qm, am) {
+       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L11) · [Before (L5-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L5-L16)

```diff
-   42101: (hh, bh) => {
-     var Bh = "anchor",
-       xh = [9875],
-       Vh = "f13d",
-       kh = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     bh.c = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [576, 512, xh, Vh, kh]
-     }, bh.e = bh.c
-   },
-   11265: (hh, bh) => {
+   11143: (mm, xm, Qm) => {
+     function am(mm) {
+       return am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, am(mm)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L448-L449) · [Before (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L20-L28)

```diff
-     var Bh = "bolt",
-       xh = [9889, "zap"],
-       Vh = "f0e7",
-       kh = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     bh.definition = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [448, 512, xh, Vh, kh]
-     }, bh.faBolt = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+     var Zm = Am;
+     xm.default = Zm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L451-L457) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L30-L39)

```diff
-   11342: (hh, bh) => {
-     var Bh = "circle",
-       xh = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Vh = "f111",
-       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     bh.b = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.f = bh.b
+   11136: (mm, xm, Qm) => {
+     var am;
+     xm.b = void 0;
+     var Xm = ((am = Qm(11143)) && am.__esModule ? am : {
+       default: am
+     }).default;
+     xm.b = Xm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L459) · [Before (L41-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L41-L118)

```diff
-   42104: (hh, bh) => {
-     var Bh = "cloud",
-       xh = [9729],
-       Vh = "f0c2",
-       kh = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     bh.d = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [576, 512, xh, Vh, kh]
-     }, bh.f = bh.d
-   },
-   42113: (hh, bh) => {
-     var Bh = "club",
-       xh = [9827],
-       Vh = "f327",
-       kh = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   11158: (mm, xm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L462-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L462-L466) · [Before (L121-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L121-L129)

```diff
-     });
-     var Bh = "plus",
-       xh = [10133, 61543, "add"],
-       Vh = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     bh.definition = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [448, 512, xh, "2b", Vh]
-     }, bh.faPlus = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = "2b", bh.svgPathData = Vh, bh.aliases = xh
+     }), xm.capitalize = function(mm) {
+       return mm.charAt(0).toUpperCase() + mm.substr(1)
+     }, xm.clamp = function(mm, xm, Qm) {
+       return Math.min(Math.max(mm, xm), Qm)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L468-L469) · [Before (L131-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L131-L294)

```diff
-   12391: (hh, bh) => {
-     var Bh = "snowflake",
-       xh = [10052, 10054],
-       Vh = "f2dc",
-       kh = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     bh.e = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.g = bh.e
-   },
-   42134: (hh, bh) => {
-     var Bh = "spade",
-       xh = [9824],
-       Vh = "f2f4",
-       kh = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
- ... (148 more removed lines; see GitHub link above)
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L512-L513) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L337-L338)

```diff
-   8568: (hh, bh, Bh) => {
-     hh.exports = Bh(8573)()
+   8714: (mm, xm, Qm) => {
+     mm.exports = Qm(8720)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L515) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L340)

```diff
-   8578: hh => {
+   8728: mm => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L518-L520) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L343-L345)

```diff
-   42892: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
+   11152: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => om
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L522-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L522-L691) · [Before (L347-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L347-L353)

```diff
-     var xh = Bh(52);
-     const Vh = xh.useLayoutEffect;
-     const kh = function(hh) {
-       var bh = (0, xh.useRef)(hh);
-       return Vh((function() {
-         bh.current = hh
-       })), bh
+     var am = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function mm(mm, xm) {
+           var Qm = -1;
+           return mm.some((function(mm, am) {
+             return mm[0] === xm && (Qm = am, !0)
+           })), Qm
+         }
+         return function() {
+           function xm() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(xm.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (154 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L693-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L693-L721) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L355-L357)

```diff
-     var Oh = function(hh) {
-       var bh = kh(hh);
-       (0, xh.useEffect)((function() {
+ 
+     function um(mm) {
+       return Xm ? Dm(mm) ? function(mm) {
+         var xm = mm.getBBox();
+         return Pm(0, 0, xm.width, xm.height)
+       }(mm) : Vm(mm) : em
+     }
+ 
+     function Pm(mm, xm, Qm, am) {
+       return {
+         x: mm,
+         y: xm,
+         width: Qm,
+         height: am
+       }
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L723-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L723-L791) · [Before (L359-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L359-L476)

```diff
-           var Bh;
-           if (null != bh.current && (Bh = bh.current(hh)), hh.defaultPrevented && (hh.returnValue = ""), "string" === typeof Bh) return hh.returnValue = Bh, Bh
-         };
-         return window.addEventListener("beforeunload", hh),
-           function() {
-             window.removeEventListener("beforeunload", hh)
-           }
-       }), [])
-     }
-   },
-   42813: hh => {
-     var bh, Bh = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       xh = /OS X/.test(Bh),
-       Vh = /Opera/.test(Bh),
-       kh = !/like Gecko/.test(Bh) && !Vh,
-       Oh = hh.exports = {
- ... (102 more removed lines; see GitHub link above)
+           var xm = mm.x,
+             Qm = mm.y,
+             am = mm.width,
+             Xm = mm.height,
+             Om = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+             nm = Object.create(Om.prototype);
+           return Km(nm, {
+             x: xm,
+             y: Qm,
+             width: am,
+             height: Xm,
+             top: Qm,
+             right: xm + am,
+             bottom: Xm + Qm,
+             left: xm
+           }), nm
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L793-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L793-L799) · [Before (L478-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/159.js#L478-L482)

```diff
-     for (bh = 58; bh < 65; ++bh) Oh[bh] = String.fromCharCode(bh);
-     for (bh = 48; bh < 58; ++bh) Oh[bh] = bh - 48 + "";
-     for (bh = 65; bh < 91; ++bh) Oh[bh] = String.fromCharCode(bh);
-     for (bh = 96; bh < 106; ++bh) Oh[bh] = "<num-" + (bh - 96) + ">";
-     for (bh = 112; bh < 136; ++bh) Oh[bh] = "F" + (bh - 111)
+     ["observe", "unobserve", "disconnect"].forEach((function(mm) {
+       km.prototype[mm] = function() {
+         var xm;
+         return (xm = Zm.get(this))[mm].apply(xm, arguments)
+       }
+     }));
+     const om = "undefined" !== typeof Om.ResizeObserver ? Om.ResizeObserver : km
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 161];
+ export const ids = [160];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L5-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L5-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   8588: (hh, bh, Bh) => {
+   42015: (mm, xm) => {
+     var Qm = "anchor",
+       am = [9875],
+       Xm = "f13d",
+       Om = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.h = xm.e
+   },
+   11424: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L345) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L7)

```diff
-       b: () => Oh,
-       e: () => kh
+       d: () => nm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L347-L366) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L17)

```diff
-     var xh = Bh(1473),
-       Vh = Bh(1965);
-     async function kh(hh, bh) {
-       try {
-         return await Vh.c.getGame(hh, bh, !0)
-       } catch (Bh) {
-         if ((0, Vh.f)(Bh)) throw Bh;
-         return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
-       }
+     var am = Qm(54);
+     const Xm = am.useLayoutEffect;
+     const Om = function(mm) {
+       var xm = (0, am.useRef)(mm);
+       return Xm((function() {
+         xm.current = mm
+       })), xm
+     };
+     var nm = function(mm) {
+       var xm = Om(mm);
+       (0, am.useEffect)((function() {
+         var mm = function(mm) {
+           var Qm;
+           if (null != xm.current && (Qm = xm.current(mm)), mm.defaultPrevented && (mm.returnValue = ""), "string" === typeof Qm) return mm.returnValue = Qm, Qm
+         };
+         return window.addEventListener("beforeunload", mm),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L368-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L368-L476) · [Before (L19-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/160.js#L19-L238)

```diff
-     async function Oh(hh) {
-       const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === bh.status || 403 === bh.status) return null;
-       if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
-       return await bh.json()
-     }
-   },
-   13743: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Wh,
-       g: () => Zh,
-       j: () => Rh,
- ... (204 more removed lines; see GitHub link above)
+   },
+   42736: mm => {
+     var xm, Qm = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       am = /OS X/.test(Qm),
+       Xm = /Opera/.test(Qm),
+       Om = !/like Gecko/.test(Qm) && !Xm,
+       nm = mm.exports = {
+         0: am ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L478-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L478-L482) · [Before (L240-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/160.js#L240-L248)

```diff
-       return {
-         target: {
-           ...await (0, Wh.e)(nh, fh, Bh, !1),
-           postCookies: mh
-         },
-         matchedAt: Hh,
-         freshMs: Wh.b
-       }
-     }
+     for (xm = 58; xm < 65; ++xm) nm[xm] = String.fromCharCode(xm);
+     for (xm = 48; xm < 58; ++xm) nm[xm] = xm - 48 + "";
+     for (xm = 65; xm < 91; ++xm) nm[xm] = String.fromCharCode(xm);
+     for (xm = 96; xm < 106; ++xm) nm[xm] = "<num-" + (xm - 96) + ">";
+     for (xm = 112; xm < 136; ++xm) nm[xm] = "F" + (xm - 111)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8588: (hh, bh, Bh) => {
+   8734: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L10) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L10)

```diff
-       b: () => Oh,
-       e: () => kh
-     });
-     var xh = Bh(1473),
-       Vh = Bh(1965);
+       e: () => nm,
+       h: () => Om
+     });
+     var am = Qm(1485),
+       Xm = Qm(1994);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L13)

```diff
-         return await Vh.c.getGame(hh, bh, !0)
+         return await Xm.b.getGame(mm, xm, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L15-L16)

```diff
-         if ((0, Vh.f)(Bh)) throw Bh;
-         return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
+         if ((0, Xm.c)(Qm)) throw Qm;
+         return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L20)

```diff
-       const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
+       const xm = await fetch(`${am.clientSideServerUrls.s3Url}/${mm}`, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L26)

```diff
-       if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
+       if (!xm.ok) throw new Error(`Failed to download the texture pack (${xm.status})`);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L30-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L30-L131) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L30)

```diff
-   44861: (hh, bh, Bh) => {
+   13742: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       f: () => Ym,
+       g: () => cm,
+       k: () => ym,
+       l: () => Fm
+     });
+     var am = Qm(433),
+       Xm = Qm(1497),
+       Om = Qm(2466);
+     const nm = 5e3;
+ 
+     function gm(mm) {
+       return mm.code !== am.k.REQUEST_TO_MATCHMAKING || !0 === mm.debugResult.bQ ? null : void 0 !== mm.debugResult.error ? (0, Om.f)(mm.debugResult.error) ? "unreachable" : null : mm.message === am.m || mm.message === am.j ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L135) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L34)

```diff
-     var xh = Bh(8588);
+     var am = Qm(8734);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L139-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L139-L246) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/161.js#L38-L39)

```diff
-         packKey: async bh => (await (0, xh.e)(hh, bh)).customTexturePackKey,
-         fetchPack: xh.b
+         packKey: async xm => (await (0, am.h)(mm, xm)).customTexturePackKey,
+         fetchPack: am.e
+       }
+     }
+   },
+   55899: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       fetchGuestContext: () => bm,
+       guestJoinTarget: () => Am,
+       guestJoinWithPack: () => Dm,
+       guestPackForGame: () => Vm,
+       invalidateGuestTrafficCode: () => Jm
+     });
+     var am = Qm(1497),
+       Xm = Qm(1485),
+       Om = Qm(1994),
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 167, 206];
+ export const ids = [162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8624: (hh, bh, Bh) => {
+   8734: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L7)

```diff
-       d: () => nh,
-       f: () => Rh
+       e: () => nm,
+       h: () => Om
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L17) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L17)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1924),
-       kh = Bh(1467),
-       Oh = Bh(87),
-       vh = Bh(6586),
-       Zh = Bh(1364);
- 
-     function Rh() {
-       return !(0, Oh.isMobile)()
+     var am = Qm(1485),
+       Xm = Qm(1994);
+     async function Om(mm, xm) {
+       try {
+         return await Xm.b.getGame(mm, xm, !0)
+       } catch (Qm) {
+         if ((0, Xm.c)(Qm)) throw Qm;
+         return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L208-L878` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L38-L39) · [Before (L208-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/162.js#L208-L878)

```diff
-         loading: Bh,
-         error: kh,
-         setError: Oh,
-         onFiles: async function(Bh) {
-           if (!vh.current) {
-             vh.current = !0, Vh(!0), Oh(null);
-             try {
-               await hh(await (0, nh.b)(Bh))
-             } catch (xh) {
-               xh instanceof oh.e ? Oh((0, Wh.e)(bh, xh.translationKey, xh.params)) : (console.error("Failed to load the shader pack", xh), Oh(bh("shaderPack:unexpectedError")))
-             } finally {
-               vh.current = !1, Vh(!1)
-             }
-           }
-         }
-       }
- ... (655 more removed lines; see GitHub link above)
+         packKey: async xm => (await (0, am.h)(mm, xm)).customTexturePackKey,
+         fetchPack: am.e
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 296];
+ export const ids = [163, 168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   39877: (hh, bh, Bh) => {
+   8767: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       d: () => Oh
+       c: () => Km,
+       f: () => cm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L10` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L9-L18) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L10)

```diff
-     var xh = Bh(52);
-     const Vh = 2e3,
-       kh = 10;
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(1469),
+       nm = Qm(89),
+       gm = Qm(6744),
+       Ym = Qm(1375);
+ 
+     function cm() {
+       return !(0, nm.isMobile)()
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L14-L19` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L22-L24) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L14-L19)

```diff
-         waiting: bh,
-         store: Bh,
-         data: Oh,
-         arrived: vh,
-         onArrived: Zh,
-         onGaveUp: Rh
+         disabled: xm,
+         openFolderPicker: Qm,
+         onFiles: nm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L21-L39` → after: `L26-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L26-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L26-L48) · [Before (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L21-L39)

```diff
-       const nh = (0, xh.useRef)({
-         arrived: vh,
-         onArrived: Zh,
-         onGaveUp: Rh
-       });
-       nh.current = {
-         arrived: vh,
-         onArrived: Zh,
-         onGaveUp: Rh
-       }, (0, xh.useEffect)((() => {
-         bh && nh.current.arrived(Oh) && nh.current.onArrived()
-       }), [bh, Oh]), (0, xh.useEffect)((() => {
-         if (!bh) return;
-         let hh, xh = !1,
-           Oh = 0;
-         const vh = () => {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: Km
+       } = (0, Om.A)(), ym = (0, am.useRef)(null);
+       return (0, Ym.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Ym.jsx)("input", {
+           ref: ym,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(mm) {
+             const xm = Array.from(mm.target.files);
+             mm.target.value = "", nm(xm)
+           }
+         }), cm() && (0, Ym.jsx)(Xm.f, {
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L41-L47` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L50-L52) · [Before (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L41-L47)

```diff
-           Zh = async () => {
-             Oh++, await Bh.refresh(), xh || nh.current.arrived(Bh.getState().data) || (Oh >= kh ? nh.current.onGaveUp() : vh())
-           };
-         return vh(), () => {
-           xh = !0, clearTimeout(hh)
-         }
-       }), [bh, Bh])
+           children: Km("general:chooseZip")
+         })]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L50-L52` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L55-L58) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L50-L52)

```diff
-   39543: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       EverythingMenu: () => Kf
+   11039: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => gm,
+       f: () => Ym
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L54-L80` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L60-L70) · [Before (L54-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L54-L80)

```diff
-     var xh = Bh(52),
-       Vh = Bh(66),
-       kh = Bh(1388),
-       Oh = Bh(1163),
-       vh = Bh(4869),
-       Zh = Bh(87),
-       Rh = Bh(1467),
-       nh = Bh(2639),
-       oh = Bh(7446),
-       Wh = Bh(1860),
-       Th = Bh(19),
-       Hh = Bh(1334),
-       th = Bh(1342),
-       fh = Bh(1910),
-       Xh = Bh(429),
-       Kh = Bh(419),
- ... (11 more removed lines; see GitHub link above)
+     var am = Qm(1835),
+       Xm = Qm(8750),
+       Om = Qm(1375);
+     const nm = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L83` → after: `L73-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L73-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L73-L103) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L83)

```diff
-       return Lh.has(hh) ? nh.gameBridge.lookup("eC", null) : null
+       let {
+         diagnostics: xm,
+         more: Qm = 0,
+         t: am
+       } = mm;
+       return (0, Om.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [xm.map(((mm, xm) => {
+           const Qm = (0, Xm.f)(mm),
+             gm = function(mm, xm) {
+               const Qm = (0, Xm.d)(null !== mm && void 0 !== mm ? mm : []);
+               if (0 === Qm.length) return null;
+               return Qm.map((mm => mm.map((mm => xm(nm[mm]))).join(", "))).join("; ")
+             }(mm.variants, am);
+           return (0, Om.jsxs)("li", {
+             children: [Qm && (0, Om.jsx)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L87-L89` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L107-L123) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L87-L89)

```diff
-       if (!(0, Kh.K)(Th.d.get("clientEscMenuOptions")[hh])) return Th.d.get("clientEscMenuOptions")[hh];
-       const bh = ph(hh);
-       return null !== bh ? bh[Lh.get(hh)] : Yh.e.getItem(hh)
+       let {
+         className: xm,
+         label: Qm,
+         diagnostics: Xm,
+         t: nm
+       } = mm;
+       return 0 === Xm.length ? null : (0, Om.jsxs)(Om.Fragment, {
+         children: [(0, Om.jsxs)("div", {
+           className: xm,
+           children: [(0, Om.jsx)(am.d, {
+             name: "triangle-exclamation"
+           }), " ", nm(Qm)]
+         }), (0, Om.jsx)(gm, {
+           diagnostics: Xm,
+           t: nm
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L92-L93` → after: `L144-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L144-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L144-L200) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L92-L93)

```diff
-     function Ih(hh, bh, Bh) {
-       return null !== Bh && hh >= bh && Bh > hh
+     function Vm(mm) {
+       let {
+         busy: xm,
+         disabled: Qm,
+         onFiles: am,
+         footer: Xm
+       } = mm;
+       const {
+         t: Km
+       } = (0, cm.A)(), {
+         getRootProps: ym,
+         getInputProps: em,
+         isDragActive: Vm,
+         open: Dm
+       } = (0, nm.c)({
+         onDrop: am,
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L97-L109` → after: `L204-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L204-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L204-L221) · [Before (L97-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L97-L109)

```diff
-       let bh, Bh = null;
-       const xh = {
-         own(xh) {
-           const Vh = function(hh, bh) {
-             if ((0, Kh.K)(Yh.e.getItem(hh))) return null;
-             const Bh = "vertical" === Lh.get(hh) ? 1 : 0;
-             return (0, lh.b)((0, oh.f)()[Bh], bh[Bh], (0, wh.d)(bh)[Bh])
-           }(hh, xh);
-           return void 0 !== bh && Vh === bh || (Bh = Vh), Bh
-         },
-         toSave(hh, Bh, Vh) {
-           const kh = xh.own(Vh);
-           return bh = Ih(hh, Bh, kh) ? kh : hh, bh
+       const {
+         t: xm
+       } = (0, cm.A)(), [Qm, Xm] = (0, am.useState)(!1), [Om, nm] = (0, am.useState)(null), gm = (0, am.useRef)(!1);
+       return {
+         loading: Qm,
+         error: Om,
+         setError: nm,
+         onFiles: async function(Qm) {
+           if (!gm.current) {
+             gm.current = !0, Xm(!0), nm(null);
+             try {
+               await mm(await (0, Km.d)(Qm))
+             } catch (am) {
+               am instanceof ym.c ? nm((0, em.i)(xm, am.translationKey, am.params)) : (console.error("Failed to load the shader pack", am), nm(xm("shaderPack:unexpectedError")))
+             } finally {
+               gm.current = !1, Xm(!1)
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L123-L140` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L236-L239) · [Before (L123-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L123-L140)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
-       if ("useTouchControls" === hh) return void(0, Qh.b)(bh);
-       hh in Th.d.get("clientEscMenuOptions") && Th.d.setClientEscMenuOptions({
-         [hh]: bh
-       });
-       const xh = ph(hh);
-       null !== xh && nh.gameBridge.send("setChunkAddDistance", {
-         ...xh,
-         [Lh.get(hh)]: bh
-       }), Yh.e.setItem(hh, Bh)
-     }
-     var Nh = Bh(886),
-       gh = Bh(1950);
-     const Fh = /party\s*voice/i;
-     let sh = !1;
- 
- ... (2 more removed lines; see GitHub link above)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const am = {};
+       for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
+       return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L145-L146` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L243) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L145-L146)

```diff
-       var bh;
-       return (null !== (bh = hh.textContent) && void 0 !== bh ? bh : "").replace(/\s+/g, " ").trim()
+       return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L150-L158` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L247-L250) · [Before (L150-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L150-L158)

```diff
-       for (const bh of function(hh) {
-           const bh = new Set;
-           for (const Bh of hh.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) bh.add(Bh);
-           for (const Bh of [hh, ...hh.querySelectorAll(zh)])
-             for (const hh of Bh.children) bh.add(hh);
-           return [...bh]
-         }(hh))
-         if (!qh(bh) || !bh.matches(zh) && Fh.test(ch(bh))) return bh;
-       return null
+       const xm = new Map(mm.map((mm => [Ym(mm).join("."), mm])));
+       if (0 === xm.size) return [];
+       const Qm = Km([...xm.values()]);
+       return 0 === Qm[0].length ? [] : Qm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L162` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L254) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L162)

```diff
-       return hh.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+       return Xm.map((xm => xm(mm)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L164` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L256) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L164)

```diff
-     const eh = new Set(["STYLE", "SCRIPT", "TITLE"]);
+     const cm = Xm.map((mm => new Set(am.f.map(mm)).size));
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L167-L179` → after: `L259-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L259-L267) · [Before (L167-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L167-L179)

```diff
-       const bh = document.createTreeWalker(hh, NodeFilter.SHOW_TEXT, {
-         acceptNode: hh => {
-           var bh, Bh;
-           return eh.has(null !== (bh = null === (Bh = hh.parentElement) || void 0 === Bh ? void 0 : Bh.tagName.toUpperCase()) && void 0 !== bh ? bh : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
-         }
-       });
-       for (let kh = bh.nextNode(); null !== kh; kh = bh.nextNode()) {
-         var Bh;
-         const hh = (null !== (Bh = kh.textContent) && void 0 !== Bh ? Bh : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== hh) {
-           var xh, Vh;
-           return (null !== (xh = null === (Vh = hh.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Vh ? void 0 : Vh[0]) && void 0 !== xh ? xh : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
-         }
+       const xm = Xm.map((xm => new Set(mm.map(xm)))),
+         Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
+         am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
+       if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
+       let Om = null;
+       for (let nm = 0; nm < Xm.length; nm++) {
+         if (1 === xm[nm].size) continue;
+         const Qm = ym(mm, Xm[nm]).flatMap(Km);
+         (null === Om || Qm.length < Om.length) && (Om = Qm)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L181` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L269) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L181)

```diff
-       return ""
+       return Om
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L185-L186` → after: `L273-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L273-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L273-L279) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L185-L186)

```diff
-       const Bh = jh(bh).slice(0, 40) || "blank";
-       return `${(jh(hh.toLowerCase())||"none").slice(0,Math.max(23,Nh.Ib-1-Bh.length))}:${Bh}`.slice(0, Nh.Ib)
+       const Qm = new Map;
+       for (const Xm of mm) {
+         var am;
+         const mm = xm(Xm);
+         Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
+       }
+       return [...Qm.values()]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L188-L199` → after: `L281-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L281-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L281-L293) · [Before (L188-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L188-L199)

```diff
-     var Ph = Bh(7113),
-       rh = Bh(39551),
-       Uh = Bh(39554),
-       Ah = Bh(1924),
-       Mh = Bh(1835),
-       Eh = Bh(7724),
-       uh = Bh(2240),
-       hb = Bh(1937),
-       bb = Bh(10949),
-       Bb = Bh(39579),
-       xb = Bh(5093),
-       Vb = Bh(1364);
+   },
+   11101: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(11011),
+       Om = Qm(1469),
+       nm = Qm(11007),
+       gm = Qm(1375);
+     const Ym = "\ue000",
+       cm = "\ue001",
+       Km = new RegExp(`([${Ym}${cm}])`);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L203` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L297-L298) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L203)

```diff
-         setApplySettingsCallback: bh
+         href: xm,
+         text: Qm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L205-L376` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L300-L305) · [Before (L205-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L205-L376)

```diff
-       const {
-         clientEscMenuOptions: Bh
-       } = (0, Th.m)(["clientEscMenuOptions"]), [Vh, kh] = (0, xh.useState)(!1), [Oh, vh] = (0, xh.useState)(!1), [Zh, Rh] = (0, xh.useState)(6400), [nh, oh] = (0, xh.useState)(3600), [Wh, Hh] = (0, xh.useState)(!1), [th, fh] = (0, xh.useState)(!1);
- 
-       function Xh(hh) {
-         const bh = "screenshot" === hh ? vh : kh;
-         bh(!0);
-         const Bh = Wh ? "normals" : th ? "depth" : null;
-         Bb.devTools.downloadScene(hh, {
-           width: Zh,
-           height: nh,
-           colouring: Bh
-         }).catch((hh => {
-           console.error("Couldn't download the scene", hh)
-         })).finally((() => {
-           bh(!1)
- ... (156 more removed lines; see GitHub link above)
+       return (0, gm.jsx)("a", {
+         className: "ShaderPackHelpLink",
+         href: xm,
+         target: "_blank",
+         rel: "noopener noreferrer",
+         children: Qm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L400` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L311) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L400)

```diff
-         preview: bh
+         className: xm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L404-L420` → after: `L315-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L315-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L315-L329) · [Before (L404-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L404-L420)

```diff
-       } = (0, Rh.D)(), xh = (0, Nb.c)().retiredRankRefundTextKey, Vh = (0, gb.g)(bh, xh), kh = bh.premiumCurrency.toLocaleString();
-       return (0, Vb.jsx)(Vb.Fragment, {
-         children: Bh(xh, {
-           time: Vh,
-           amount: kh,
-           superFriendLimit: (0, Ib.c)([Qb.t.rank]),
-           friendLimit: (0, Ib.c)([])
-         })
-       })
-     }
- 
-     function sb(hh, bh) {
-       Sb.NotificationProvider.showAlertPopup({
-         title: hh,
-         textOpts: bh,
-         confirmText: "general:ok",
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Om.A)(), em = Qm("shaderPackListing:bloxdhubHelp", {
+         site: Ym,
+         docs: cm
+       }).split(Km);
+       return (0, gm.jsx)("p", {
+         className: xm,
+         children: em.map(((mm, xm) => mm === Ym ? (0, gm.jsx)(ym, {
+           href: Xm.g,
+           text: Xm.b
+         }, xm) : mm === cm ? (0, gm.jsx)(ym, {
+           href: nm.d,
+           text: Qm("shaderPackListing:docsLinkText")
+         }, xm) : (0, gm.jsx)(am.Fragment, {
+           children: mm
+         }, xm)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L423-L427` → after: `L332-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L332-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L332-L353) · [Before (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L423-L427)

```diff
- 
-     function qb(hh, bh, Bh) {
-       const xh = bh instanceof Kb.d ? bh.errorMessageForUser : null;
-       null === xh && console.error(`Retired rank refund: ${hh} failed:`, bh), sb(null !== xh && void 0 !== xh ? xh : Bh)
-     }
+   },
+   11032: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ShaderPackPublishForm: () => Jm
+     });
+     var am = Qm(54),
+       Xm = Qm(11011),
+       Om = Qm(701),
+       nm = Qm(8762),
+       gm = Qm(1835),
+       Ym = Qm(1934),
+       cm = Qm(2307),
+       Km = Qm(1394),
+       ym = Qm(11039),
+       em = Qm(11048),
+       Fm = Qm(1994),
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L431` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L358-L359) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L431)

```diff
-         className: bh
+         existing: Jm,
+         onPublished: Zm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L435-L437` → after: `L363-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L363-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L363-L370) · [Before (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L435-L437)

```diff
-       } = (0, Rh.D)(), [Vh, kh] = (0, xh.useState)(!1);
-       return (0, Vb.jsx)(Ah.f, {
-         className: bh,
+       } = (0, bm.A)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, Km.d)(), [Tm, rm] = (0, am.useState)(null), [dm, sm] = (0, am.useState)(0), [Gm, fm] = (0, am.useState)(null !== (xm = null === Jm || void 0 === Jm ? void 0 : Jm.name) && void 0 !== xm ? xm : ""), hm = (0, am.useRef)(Gm), Um = (0, am.useRef)(""), Nm = mm => {
+         hm.current = mm, fm(mm)
+       }, [wm, Im] = (0, am.useState)(null !== (Qm = null === Jm || void 0 === Jm ? void 0 : Jm.description) && void 0 !== Qm ? Qm : ""), Em = (0, am.useRef)(wm), Bm = (0, am.useRef)(""), pm = mm => {
+         Em.current = mm, Im(mm)
+       }, [lm, Mm] = (0, am.useState)(!1), {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L439-L463` → after: `L372-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L372-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L372-L435) · [Before (L439-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L439-L463)

```diff
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
-         onClick: () => {
-           kh(!0), async function() {
-             let hh;
-             try {
-               hh = await (0, Jb.l)()
-             } catch (bh) {
-               return void qb("loading the preview", bh, "store:rankCheckFailed")
-             }
-             if (!0 === await Sb.NotificationProvider.showPromptPopup({
-                 title: "store:retiredRankRefundTitle",
-                 subtitle: (0, Vb.jsx)(Fb, {
-                   preview: hh
-                 }),
- ... (9 more removed lines; see GitHub link above)
+         error: Wm,
+         setError: jm,
+         onFiles: qm
+       } = (0, em.f)((async mm => {
+         const xm = await (0, Vm.loadPageShaderPackCompiler)();
+         if (!xm) return void jm(km("shaderPack:compilerUnavailable"));
+         const Qm = await (0, Dm.g)(xm, mm.files);
+         if (rm({
+             pack: mm,
+             validation: Qm,
+             sourceBytes: (0, nm.x)(mm.files)
+           }), !Jm) {
+           var am;
+           if ("" !== hm.current.trim() && hm.current !== Um.current || (Um.current = (0, Xm.Z)(mm.manifest.name.trim(), Xm.H), Nm(Um.current)), "" === Em.current.trim() || Em.current === Bm.current) Bm.current = (0, Xm.Z)((null !== (am = mm.manifest.description) && void 0 !== am  … [truncated]
+           sm((mm => mm + 1))
+         }
+ ... (48 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L465-L472` → after: `L437-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L437-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L437-L493) · [Before (L465-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L465-L472)

```diff
-             } catch (bh) {
-               qb("refunding", bh, "store:retiredRankRefundFailed")
-             }
-           }().finally((() => {
-             kh(!1)
-           }))
-         },
-         children: Bh("store:retiredRankRefund")
+             })]
+           }), (0, tm.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, tm.jsx)("span", {
+               children: km("general:description")
+             }), (0, tm.jsx)(cm.b, {
+               className: "ShaderPackPublishInput ShaderPackPublishDescription",
+               defaultValue: wm,
+               maxLength: Xm.t,
+               onValueChange: pm,
+               useTextarea: !0
+             }, dm)]
+           })]
+         }), Wm && (0, tm.jsx)("div", {
+           className: "ShaderPackPublishNote Error",
+           children: Wm
+ ... (41 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L489` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L500) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L489)

```diff
-         className: Bh
+         picked: Qm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L493-L576` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L504-L505) · [Before (L493-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L493-L576)

```diff
-       } = (0, Rh.D)(), Vh = function() {
-         const {
-           userContext: hh
-         } = (0, kh.e)(), {
-           superRankInfo: bh
-         } = hh, Bh = (0, Yb.bc)(bh) ? bh.tier : null, xh = null === Bh ? null : (0, Qb.k)(Bh), Vh = null === xh ? null : {
-           entitlementId: xh,
-           placementId: (0, Lb.o)(Qb.g.id).placementId,
-           renewalPlacementIdOf: hh => (0, Pb.d)({
-             productId: hh
-           }) ? rb.t : null
-         }, Oh = (0, Ub.f)(Vh, null !== Bh || hh.ranksMayChange);
-         return {
-           ...Oh,
-           tierId: null === Oh.subscription ? null : Bh
-         }
- ... (68 more removed lines; see GitHub link above)
+       } = (0, bm.A)(), {
+         validation: Xm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L578-L16410` → after: `L507-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L507-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L507-L533) · [Before (L578-L16410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L578-L16410)

```diff
-       const {
-         t: vh
-       } = (0, Rh.D)(), [Zh, nh] = (0, xh.useState)(bB.subscriptionsSold), oh = (0, RB.h)(bh && Zh), Wh = bh && Zh && !oh;
-       return (0, Vb.jsxs)(Vb.Fragment, {
-         children: [bh && (0, Vb.jsx)("div", {
-           className: "AccountSettingsHyperRankSubscribe",
-           children: (0, Vb.jsx)(nB.b, {
-             onOfferedChange: nh,
-             source: "accountSettings"
-           })
-         }), Wh && (0, Vb.jsx)(RB.e, {
-           days: Bh,
-           price: Vh,
-           disabled: kh,
-           onClick: Oh
-         }), !Wh && (0, Vb.jsxs)(Ah.l, {
- ... (15817 more removed lines; see GitHub link above)
+       if (null === Xm) return (0, tm.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: am("shaderPackListing:publishUnchecked")
+       });
+       if (!Xm.ok) {
+         const {
+           forWarnings: mm,
+           errors: xm,
+           warnings: Qm
+         } = (0, Dm.c)(Xm);
+         return (0, tm.jsxs)(tm.Fragment, {
+           children: [(0, tm.jsxs)("div", {
+             className: "ShaderPackPublishNote Error",
+             children: [(0, tm.jsx)(gm.d, {
+               name: "triangle-exclamation"
+             }), " ", am(mm ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16412-L16456` → after: `L535-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L535-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L535-L552) · [Before (L16412-L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16412-L16456)

```diff
-     }
- 
-     function Th(hh) {
-       return "slowerRespawns" === hh ? "hourglass" : "shield-halved"
-     }
-     const Hh = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
- 
-     function th(hh, bh, Bh) {
-       return Hh.has(bh) ? hh(`${Vh}upgrade_${bh}`, {
-         level: (0, xh.A)(Bh)
-       }) : hh("alarm" === bh && Bh >= 2 ? `${Vh}upgrade_recallAlarm` : `${Vh}upgrade_${bh}`)
-     }
- 
-     function fh(hh) {
-       return hh.chest ? null : kh.map((bh => {
-         let Bh = 0;
- ... (29 more removed lines; see GitHub link above)
+       return (0, tm.jsxs)(tm.Fragment, {
+         children: [(0, tm.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, tm.jsx)(gm.d, {
+             name: "circle-check"
+           }), " ", am("shaderPackListing:publishReady")]
+         }), (0, tm.jsx)(ym.f, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: Xm.offInStrict,
+           t: am
+         }), (0, tm.jsx)(ym.f, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (xm = Xm.warnings) && void 0 !== xm ? xm : [],
+           t: am
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16459` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L555) · [Before (L16459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16459)

```diff
-   8612: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16461-L16463` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L557-L559) · [Before (L16461-L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16461-L16463)

```diff
-       e: () => xh.g,
-       i: () => Vh,
-       k: () => xh.n
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16465` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L561) · [Before (L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16465)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16471-L16596` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L567) · [Before (L16471-L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16471-L16596)

```diff
-   10922: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Vh,
-       e: () => kh
-     });
-     var xh = Bh(34);
-     const Vh = "shaderPack";
-     async function kh() {
-       var hh;
-       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
-     }
-   },
-   39456: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Kh,
- ... (110 more removed lines; see GitHub link above)
+   11074: (mm, xm, Qm) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16599` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L570) · [Before (L16599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16599)

```diff
-       g: () => Zh
+       shaderPackTextures: () => gm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16601-L16604` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L572-L574) · [Before (L16601-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16601-L16604)

```diff
-     var xh = Bh(19);
-     const Vh = 24,
-       kh = "farNametags",
-       Oh = 1e5;
+     var am = Qm(8762);
+     let Xm = null,
+       Om = null;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16607-L16608` → after: `L577-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L577-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L577-L584) · [Before (L16607-L16608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16607-L16608)

```diff
-       var hh;
-       return null === (hh = xh.d.get("showDistantNametags")) || void 0 === hh || hh
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+       })), Om
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16612-L16628` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L588) · [Before (L16612-L16628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L16612-L16628)

```diff
-       var hh;
-       return null !== (hh = function() {
-         const hh = new URLSearchParams(window.location.search).get(kh),
-           bh = null === hh || "" === hh ? NaN : Number(hh);
-         return Number.isFinite(bh) && bh >= 0 ? Math.min(bh, Oh) : null
-       }()) && void 0 !== hh ? hh : vh() ? 0 : Vh
-     }
-   },
-   10281: (hh, bh, Bh) => {
-     function xh(hh) {
-       let bh = kh[hh];
-       const Bh = hh.split(" ");
-       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
-         const hh = Bh.join(" "),
-           xh = Vh[hh];
-         xh && (bh = xh)
- ... (1 more removed lines; see GitHub link above)
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17083` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L592) · [Before (L17083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17083)

```diff
-   10266: (hh, bh, Bh) => {
+   11082: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17086-L17089` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L595-L596) · [Before (L17086-L17089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17086-L17089)

```diff
-       g: () => Xh,
-       i: () => Hh,
-       j: () => oh,
-       n: () => Wh
+       e: () => Fm,
+       g: () => ym
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17091-L17097` → after: `L598-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L598-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L598-L604) · [Before (L17091-L17097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17091-L17097)

```diff
-     var xh = Bh(10274),
-       Vh = Bh(10283),
-       kh = Bh(10281),
-       Oh = Bh(119);
-     const vh = new Set(["Air", "Unloaded", "temp"]),
-       Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Rh = new Set(xh.g);
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
+     const Ym = 100,
+       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17101-L17109` → after: `L608-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L608-L618) · [Before (L17101-L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17101-L17109)

```diff
-       return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
-     }
- 
-     function oh(hh) {
-       return Rh.has(hh)
-     }
- 
-     function Wh(hh) {
-       return nh(hh) || oh(hh)
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
+       return am ? {
+         forWarnings: am,
+         errors: Qm,
+         warnings: []
+       } : {
+         forWarnings: am,
+         errors: mm.errors,
+         warnings: Qm
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17113-L17114` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L621-L623) · [Before (L17113-L17114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17113-L17114)

```diff
-     function Hh(hh) {
-       return Th.includes(hh)
+     function ym(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
+       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17116-L17119` → after: `L625-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L625-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L625-L670) · [Before (L17116-L17119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17116-L17119)

```diff
-     let th = null;
- 
-     function fh() {
-       return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
+     async function em(mm, xm, Qm, Xm) {
+       if (xm.errors.length > 0) return bm(mm, xm.errors, xm);
+       const Om = await
+       function(mm) {
+         return (0, gm.c)(mm, "validate the shader pack")
+       }(Xm);
+       if (!Om) return null;
+       if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
+       const nm = await async function(mm) {
+         try {
+           return await mm.requestDevice()
+         } catch (xm) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
+         }
+       }(Om);
+       if (!nm) return null;
+ ... (30 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17121-L17122` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L672) · [Before (L17121-L17122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17121-L17122)

```diff
- 
-     function Xh(hh) {
+     async function Fm(mm, xm) {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17124` → after: `L674-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L674-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L674-L686) · [Before (L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17124)

```diff
-       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+       let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
+       if (!(0, Om.shaderPackNeedsCheck)(mm, xm) || (0, Om.isOtherApiVersion)(mm) || null !== (Qm = mm.validation) && void 0 !== Qm && Qm.failedInGame) return mm;
+       const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
+       if (!cm) return mm;
+       const Km = !1 === (null === (am = mm.validation) || void 0 === am ? void 0 : am.ok) && !mm.validation.fromRecheck,
+         ym = {
+           ...mm,
+           validation: Km ? cm : {
+             ...cm,
+             fromRecheck: !0
+           }
+         };
+       return await (0, Om.replaceShaderPack)(mm, ym, xm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ym
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17184-L17185` → after: `L689-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L689-L697) · [Before (L17184-L17185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17184-L17185)

```diff
-     function oh(hh) {
-       return Math.ceil(hh / 16384 * 1e3)
+     function bm(mm, xm, Qm) {
+       return {
+         headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
+         ok: 0 === xm.length,
+         errors: xm.slice(0, Ym),
+         moreErrors: Math.max(0, xm.length - Ym),
+         offInStrict: Qm.offInStrict,
+         warnings: Qm.warnings
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17188-L17189` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L700) · [Before (L17188-L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17188-L17189)

```diff
-   39926: () => {},
-   8616: (hh, bh, Bh) => {
+   8762: (mm, xm, Qm) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17191-L17193` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L702) · [Before (L17191-L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17191-L17193)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       e: () => gm,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17195` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L704-L705) · [Before (L17195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17195)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17198-L17199` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L708-L710) · [Before (L17198-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17198-L17199)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17219` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L730) · [Before (L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17219)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17228` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L739) · [Before (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17228)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17236` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L747) · [Before (L17236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17236)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17239` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L750) · [Before (L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17239)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17264-L17267` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L775-L778) · [Before (L17264-L17267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17264-L17267)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17300` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L811) · [Before (L17300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/163.js#L17300)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 167, 206];
+ export const ids = [164, 298];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   8612: (hh, bh, Bh) => {
+   39846: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6` → after: `L6-L16472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6-L16472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L16472) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L6)

```diff
-       e: () => xh.g,
+       c: () => nm
+     });
+     var am = Qm(54);
+     const Xm = 2e3,
+       Om = 10;
+ 
+     function nm(mm) {
+       let {
+         waiting: xm,
+         store: Qm,
+         data: nm,
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       } = mm;
+       const Km = (0, am.useRef)({
+ ... (16451 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L8` → after: `L16474-L16588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16474-L16588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16474-L16588) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L8)

```diff
-       k: () => xh.n
+       k: () => Vm,
+       m: () => Dm,
+       o: () => tm,
+       q: () => Fm,
+       t: () => em,
+       x: () => Ym
+     });
+     var am = Qm(135);
+     const Xm = "bedwarsHud:",
+       Om = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function nm(mm) {
+       if ("" !== mm) return {
+         "--team": (0, am.C)(mm),
+         "--teamText": (0, am.D)(mm)
+       }
+ ... (99 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16590) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L10)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16` → after: `L16596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16596) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L16)

```diff
-   44330: (hh, bh, Bh) => {
+   11097: (mm, xm, Qm) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L19-L39` → after: `L16599-L16652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16599-L16652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16599-L16652) · [Before (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L19-L39)

```diff
-       installListedShaderPack: () => Wh
-     });
-     var xh = Bh(10820),
-       Vh = Bh(8616),
-       kh = Bh(1473),
-       Oh = Bh(10883),
-       vh = Bh(8612),
-       Zh = Bh(6292),
-       Rh = Bh(6304),
-       nh = Bh(10913),
-       oh = Bh(10905);
-     async function Wh(hh) {
-       const bh = await (0, Oh.loadPageShaderPackCompiler)();
-       if (null === bh) return {
-         kind: "failed",
-         reason: "compiler"
- ... (5 more removed lines; see GitHub link above)
+       d: () => Om
+     });
+     var am = Qm(32);
+     const Xm = "shaderPack";
+     async function Om() {
+       var mm;
+       let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
+     }
+   },
+   39436: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Pm,
+       e: () => cm,
+       h: () => Vm,
+       j: () => bm
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L43-L89` → after: `L16663-L16688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16663-L16688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16663-L16688) · [Before (L43-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L43-L89)

```diff
-       const Bh = await async function(hh) {
-         let {
-           packId: bh,
-           sourceHash: Bh
-         } = hh;
-         try {
-           const hh = await fetch(`${kh.clientSideServerUrls.s3Url}/${(0,xh.G)(bh,Bh)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!hh.ok) return console.error(`Failed to download shader pack ${bh} (${hh.status})`), null;
-           const Vh = await hh.json();
-           return "object" !== typeof Vh || null === Vh ? (console.error(`Shader pack ${bh}'s source isn't an object`), null) : Vh
-         } catch (Vh) {
-           return console.error(`Failed to download shader pack ${bh}`, Vh), null
- ... (31 more removed lines; see GitHub link above)
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+       return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
+         outcome: "taken"
+       } : (mm.setPlayerName(xm), {
+         outcome: "changed",
+         name: xm
+       })
+     }
+ 
+     function Dm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L91-L95` → after: `L16690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16690) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L91-L95)

```diff
-         kind: "loaded",
-         stored: (0, nh.toStoredShaderPack)(Th, Wh, {
-           packId: hh.packId,
-           sourceHash: hh.sourceHash
-         })
+         outcome: "taken"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L99` → after: `L16694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16694) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L99)

```diff
-   10894: (hh, bh, Bh) => {
+   39648: (mm, xm, Qm) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L102` → after: `L16697-L16698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16697-L16698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16697-L16698) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L102)

```diff
-       shaderPackTextures: () => vh
+       g: () => Om,
+       i: () => nm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L104-L106` → after: `L16700-L16729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16700-L16729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16700-L16729) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L104-L106)

```diff
-     var xh = Bh(8616);
-     let Vh = null,
-       kh = null;
+     var am = Qm(39530);
+     let Xm = null;
+ 
+     function Om(mm) {
+       Xm = null === mm ? null : {
+         ...mm
+       }
+     }
+ 
+     function nm(mm) {
+       return null === Xm ? mm : {
+         horizontal: Math.min(mm.horizontal, Xm.horizontal),
+         vertical: Math.min(mm.vertical, Xm.vertical)
+       }
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L109-L116` → after: `L16732-L16733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16732-L16733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16732-L16733) · [Before (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L109-L116)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: bh,
-           textureNameToIndex: Bh,
-           textureAnimationData: kh
-         } = hh;
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
-       })), kh
+       var mm;
+       return null === (mm = am.e.get("showDistantNametags")) || void 0 === mm || mm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L120` → after: `L16737-L16753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16737-L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16737-L16753) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L120)

```diff
-       if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       var mm;
+       return null !== (mm = function() {
+         const mm = new URLSearchParams(window.location.search).get(Om),
+           xm = null === mm || "" === mm ? NaN : Number(mm);
+         return Number.isFinite(xm) && xm >= 0 ? Math.min(xm, nm) : null
+       }()) && void 0 !== mm ? mm : gm() ? 0 : Xm
+     }
+   },
+   10431: (mm, xm, Qm) => {
+     function am(mm) {
+       let xm = Om[mm];
+       const Qm = mm.split(" ");
+       if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
+         const mm = Qm.join(" "),
+           am = Xm[mm];
+         am && (xm = am)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L124` → after: `L16950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16950) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L124)

```diff
-   10905: (hh, bh, Bh) => {
+   10667: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L128` → after: `L17214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17214) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L128)

```diff
-       i: () => oh
+       k: () => em
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L130-L136` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17216-L17222) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L130-L136)

```diff
-     var xh = Bh(6306),
-       Vh = Bh(10911),
-       kh = Bh(10913),
-       Oh = Bh(10894),
-       vh = Bh(765);
-     const Zh = 100,
-       Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L140-L150` → after: `L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17226) · [Before (L140-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L140-L150)

```diff
-       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
-         xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
-       return xh ? {
-         forWarnings: xh,
-         errors: Bh,
-         warnings: []
-       } : {
-         forWarnings: xh,
-         errors: hh.errors,
-         warnings: Bh
-       }
+       return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L153-L155` → after: `L17229-L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17229-L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17229-L17230) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L153-L155)

```diff
-     function oh(hh, bh, Bh) {
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
-       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
+     function ym(mm) {
+       return cm.has(mm)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L157-L202` → after: `L17232-L17234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17232-L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17232-L17234) · [Before (L157-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L157-L202)

```diff
-     async function Wh(hh, bh, Bh, Vh) {
-       if (bh.errors.length > 0) return Hh(hh, bh.errors, bh);
-       const kh = await
-       function(hh) {
-         return (0, vh.e)(hh, "validate the shader pack")
-       }(Vh);
-       if (!kh) return null;
-       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
-       const Oh = await async function(hh) {
-         try {
-           return await hh.requestDevice()
-         } catch (bh) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", bh), null
-         }
-       }(kh);
-       if (!Oh) return null;
- ... (30 more removed lines; see GitHub link above)
+ 
+     function em(mm) {
+       return Km(mm) || ym(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L204-L218` → after: `L17236-L17239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17236-L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17236-L17239) · [Before (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L204-L218)

```diff
-     async function Th(hh, bh) {
-       var Bh, xh;
-       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
-       if (!(0, kh.shaderPackNeedsCheck)(hh, bh) || (0, kh.isOtherApiVersion)(hh) || null !== (Bh = hh.validation) && void 0 !== Bh && Bh.failedInGame) return hh;
-       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
-       if (!Rh) return hh;
-       const nh = !1 === (null === (xh = hh.validation) || void 0 === xh ? void 0 : xh.ok) && !hh.validation.fromRecheck,
-         oh = {
-           ...hh,
-           validation: nh ? Rh : {
-             ...Rh,
-             fromRecheck: !0
-           }
-         };
-       return await (0, kh.replaceShaderPack)(hh, oh, bh) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oh
+     const Fm = ["SuperGem", "MemberCore"];
+ 
+     function bm(mm) {
+       return Fm.includes(mm)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L221-L229` → after: `L17243-L17244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17243-L17244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17243-L17244) · [Before (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L221-L229)

```diff
-     function Hh(hh, bh, Bh) {
-       return {
-         headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
-         ok: 0 === bh.length,
-         errors: bh.slice(0, Zh),
-         moreErrors: Math.max(0, bh.length - Zh),
-         offInStrict: Bh.offInStrict,
-         warnings: Bh.warnings
-       }
+     function Dm() {
+       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L232` → after: `L17275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17275) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L232)

```diff
-   8616: (hh, bh, Bh) => {
+   39719: (mm, xm, Qm) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L236` → after: `L17279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17279) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L236)

```diff
-       g: () => xh,
+       f: () => gm,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L238-L239` → after: `L17281-L17293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17281-L17293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17281-L17293) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L238-L239)

```diff
-       k: () => oh,
-       n: () => Vh,
+       i: () => nm
+     });
+     const am = 4194304,
+       Xm = 16777216,
+       Om = 25,
+       nm = 4096,
+       gm = 8192
+   },
+   39713: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => Ym,
+       m: () => Xm,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L242` → after: `L17297-L17324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17297-L17324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17297-L17324) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L242)

```diff
-       t: () => nh,
+       v: () => cm,
+       w: () => ym
+     });
+     var am = Qm(39719);
+     const Xm = "/v1/part",
+       Om = "/v1/finish",
+       nm = "/v1/release",
+       gm = "/v1/relay",
+       Ym = am.b,
+       cm = 6e4,
+       Km = 15e3;
+ 
+     function ym(mm) {
+       return Math.ceil(mm / 16384 * 1e3)
+     }
+   },
+ ... (12 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L262` → after: `L17344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17344) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L262)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L271` → after: `L17353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17353) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L271)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L279` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17361) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L279)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L282` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17364) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L282)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L307-L310` → after: `L17389-L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17389-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17389-L17392) · [Before (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L307-L310)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L343` → after: `L17425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17425) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/164.js#L343)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 167, 206, 207, 210];
+ export const ids = [165, 168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8612: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8)

```diff
-       e: () => xh.g,
-       i: () => Vh,
-       k: () => xh.n
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L10)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L16-L192` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L16) · [Before (L16-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L16-L192)

```diff
-   10913: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       forgetOwnShaderPack: () => lh,
-       forgetShaderPackActiveHint: () => Nh,
-       isOtherApiVersion: () => Ih,
-       isShaderPackActive: () => ph,
-       loadOwnShaderPack: () => wh,
-       pageShaderPackValidationVersion: () => Jh,
-       reconcileStoredShaderPackHint: () => ah,
-       removeShaderPack: () => Qh,
-       removeShaderPackIf: () => Lh,
-       replaceShaderPack: () => Ch,
-       restoreOwnShaderPack: () => mh,
-       saveShaderPack: () => Xh,
-       shaderPackNeedsCheck: () => Sh,
-       storedPackOutcome: () => dh,
- ... (161 more removed lines; see GitHub link above)
+   44316: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L195` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L19) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L195)

```diff
-       e: () => kh
+       installListedShaderPack: () => em
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L197-L202` → after: `L21-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L21-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L21-L96) · [Before (L197-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L197-L202)

```diff
-     var xh = Bh(34);
-     const Vh = "shaderPack";
-     async function kh() {
-       var hh;
-       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
+     var am = Qm(11011),
+       Xm = Qm(8762),
+       Om = Qm(1485),
+       nm = Qm(11064),
+       gm = Qm(8753),
+       Ym = Qm(6493),
+       cm = Qm(6511),
+       Km = Qm(11093),
+       ym = Qm(11082);
+     async function em(mm) {
+       const xm = await (0, nm.loadPageShaderPackCompiler)();
+       if (null === xm) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Qm = await Fm(mm, xm);
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L205` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L99) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L205)

```diff
-   10894: (hh, bh, Bh) => {
+   11074: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L207` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L101) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L207)

```diff
-       d: () => Oh,
+       c: () => nm,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L210` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L104) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L210)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L215` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L109) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L215)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L221` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L115) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L221)

```diff
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L230` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L124) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L230)

```diff
-   8616: (hh, bh, Bh) => {
+   11082: (mm, xm, Qm) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L232-L234` → after: `L126-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L126-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L126-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L232-L234)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       c: () => Km,
+       e: () => Fm,
+       g: () => ym
+     });
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
+     const Ym = 100,
+       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Km(mm) {
+       var xm;
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
+ ... (93 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L236` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L236-L237) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L236)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L239-L240` → after: `L240-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L240-L242) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L239-L240)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L260` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L262) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L260)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L269` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L271) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L269)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L279) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L277)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L282) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L280)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L305-L308` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L307-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L307-L310) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L305-L308)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L341` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L343) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/165.js#L341)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 167, 206];
+ export const ids = [166, 168, 207, 208, 211];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   8612: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L8)

```diff
-       e: () => xh.g,
-       i: () => Vh,
-       k: () => xh.n
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L10)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L16)

```diff
-   42699: (hh, bh, Bh) => {
+   11093: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L18-L21` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L18-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L34) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L21)

```diff
-       ShaderPackPage: () => Th,
-       harnessShaderPackMode: () => Xh,
-       setHarnessUrlShaderPack: () => fh,
-       shaderPackPage: () => th
+       forgetOwnShaderPack: () => Am,
+       forgetShaderPackActiveHint: () => Um,
+       isOtherApiVersion: () => sm,
+       isShaderPackActive: () => rm,
+       loadOwnShaderPack: () => Jm,
+       pageShaderPackValidationVersion: () => Gm,
+       reconcileStoredShaderPackHint: () => hm,
+       removeShaderPack: () => Sm,
+       removeShaderPackIf: () => Tm,
+       replaceShaderPack: () => Zm,
+       restoreOwnShaderPack: () => tm,
+       saveShaderPack: () => um,
+       shaderPackNeedsCheck: () => fm,
+       storedPackOutcome: () => dm,
+       storedShaderPackFiles: () => bm,
+       switchShaderPack: () => Pm,
+ ... (1 more added lines; see GitHub link above)
```
