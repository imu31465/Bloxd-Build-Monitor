# Changed — Bundle Modifications Report (Part 087 / 135)

- **Updated at**: `2026-12-30T20:51 JST`
- **Part**: `87 / 135` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 086](part-086.md) · [Part 088 →](part-088.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1237 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8)

#### 1090. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16708` → after: `L16708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16708) · [Before (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16708)

```diff
-             const ww = 0 === Ow ? `translateX(${vw}px)` : `translate(${vw}px, ${Ow}px)`;
+             const mm = 0 === Bm ? `translateX(${Dm}px)` : `translate(${Dm}px, ${Bm}px)`;
```

#### 1091. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16715` → after: `L16715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16715) · [Before (L16715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16715)

```diff
-         const xw = null !== (ww = this.tracker) && void 0 !== ww && ww.isConnected ? this.tracker : null !== (dw = this.trackers[0]) && void 0 !== dw ? dw : null;
+         const Um = null !== (mm = this.tracker) && void 0 !== mm && mm.isConnected ? this.tracker : null !== (Hm = this.trackers[0]) && void 0 !== Hm ? Hm : null;
```

#### 1092. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16721-L16722` → after: `L16721-L16722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16721-L16722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16721-L16722) · [Before (L16721-L16722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16721-L16722)

```diff
-             vw = ww && dw ? Math.max(ww.top, dw.top) : null !== (Kw = null === ww || void 0 === ww ? void 0 : ww.top) && void 0 !== Kw ? Kw : 0,
-             Ow = ww && dw ? Math.min(ww.bottom, dw.bottom) : null !== (ow = null === ww || void 0 === ww ? void 0 : ww.bottom) && void 0 !== ow ? ow : 0;
+             Dm = mm && Hm ? Math.max(mm.top, Hm.top) : null !== (xm = null === mm || void 0 === mm ? void 0 : mm.top) && void 0 !== xm ? xm : 0,
+             Bm = mm && Hm ? Math.min(mm.bottom, Hm.bottom) : null !== (Am = null === mm || void 0 === mm ? void 0 : mm.bottom) && void 0 !== Am ? Am : 0;
```

#### 1093. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16748` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16748) · [Before (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16748)

```diff
-         const xw = null !== (dw = this.toasts[0]) && void 0 !== dw ? dw : null;
+         const Um = null !== (Hm = this.toasts[0]) && void 0 !== Hm ? Hm : null;
```

#### 1094. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16765` → after: `L16765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16765) · [Before (L16765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16765)

```diff
-         const ow = Kw.x + xw + (null !== (sw = this.labelOffsets.get(ww)) && void 0 !== sw ? sw : 0),
+         const Am = xm.x + Um + (null !== (dm = this.labelOffsets.get(mm)) && void 0 !== dm ? dm : 0),
```

#### 1095. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16775` → after: `L16775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16775) · [Before (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16775)

```diff
-         this.tracker && this.sizes.unobserve(this.tracker), null === (dw = this.hud) || void 0 === dw || dw.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ww, this.hud = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.closest(". … [truncated]
+         this.tracker && this.sizes.unobserve(this.tracker), null === (Hm = this.hud) || void 0 === Hm || Hm.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = mm, this.hud = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.closest(". … [truncated]
```

#### 1096. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16788` → after: `L16788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16788) · [Before (L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16788)

```diff
-         } = sw, ow = sw.x + (null !== (xw = this.labelOffsets.get(ww)) && void 0 !== xw ? xw : 0), vw = this.em, {
+         } = dm, Am = dm.x + (null !== (Um = this.labelOffsets.get(mm)) && void 0 !== Um ? Um : 0), Dm = this.em, {
```

#### 1097. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16800-L16801` → after: `L16800-L16801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16800-L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16800-L16801) · [Before (L16800-L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16800-L16801)

```diff
-         } = this.extentOf(ww), Kw = xw.x + (null !== (dw = this.labelOffsets.get(ww)) && void 0 !== dw ? dw : 0), ow = Kw + sw - (this.innerWidth - 6);
-         return ow > 0 ? -ow : Math.max(0, 6 - (Kw - sw))
+         } = this.extentOf(mm), xm = Um.x + (null !== (Hm = this.labelOffsets.get(mm)) && void 0 !== Hm ? Hm : 0), Am = xm + dm - (this.innerWidth - 6);
+         return Am > 0 ? -Am : Math.max(0, 6 - (xm - dm))
```

#### 1098. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16813` → after: `L16813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16813) · [Before (L16813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16813)

```diff
-         return ow !== (null !== (xw = this.sideLabels.get(sw)) && void 0 !== xw ? xw : 0) && (sw.style.transform = 0 === ow ? "" : `translateX(-50%) translateX(${ow}px)`, 0 === ow ? this.sideLabels.delete(sw) : this.sideLabels.set(sw, ow)), ow
+         return Am !== (null !== (Um = this.sideLabels.get(dm)) && void 0 !== Um ? Um : 0) && (dm.style.transform = 0 === Am ? "" : `translateX(-50%) translateX(${Am}px)`, 0 === Am ? this.sideLabels.delete(dm) : this.sideLabels.set(dm, Am)), Am
```

#### 1099. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16863` → after: `L16863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16863) · [Before (L16863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16863)

```diff
-         null !== sw && this.QD(ww, sw, xw)
+         null !== dm && this.Mk(mm, dm, Um)
```

#### 1100. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16872` → after: `L16872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16872) · [Before (L16872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16872)

```diff
-             ow !== sw && (null !== ow && dw(sw) > Kw ? this.QD(xw, ow, dw) : this.picks.delete(xw))
+             Am !== dm && (null !== Am && Hm(dm) > xm ? this.Mk(Um, Am, Hm) : this.picks.delete(Um))
```

#### 1101. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16884` → after: `L16884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16884) · [Before (L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16884)

```diff
-     }(fK.q);
+     }(Qx.s);
```

#### 1102. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16896` → after: `L16896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16896) · [Before (L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16896)

```diff
-       ww.getClientOption(dw, "canCraft") && "inventory" !== (null === (Kw = bK.f.topDialog()) || void 0 === Kw ? void 0 : Kw.menu) && (hc.open(xw, sw.get(), qc(ww)), bK.f.toggleDialog("inventory", xw))
+       mm.getClientOption(Hm, "canCraft") && "inventory" !== (null === (xm = Lx.d.topDialog()) || void 0 === xm ? void 0 : xm.menu) && (jI.open(Um, dm.get(), ZI(mm)), Lx.d.toggleDialog("inventory", Um))
```

#### 1103. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16902-L16903` → after: `L16902-L16903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16902-L16903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16902-L16903) · [Before (L16902-L16903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16902-L16903)

```diff
-       const dw = (0, Do.b)();
-       ww === rc && dw === lc || (rc = ww, lc = dw, (0, fK.r)(function(ww, dw) {
+       const Hm = (0, FA.d)();
+       mm === nI && Hm === oI || (nI = mm, oI = Hm, (0, Qx.t)(function(mm, Hm) {
```

#### 1104. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16918-L16919` → after: `L16918-L16919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16918-L16919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16918-L16919) · [Before (L16918-L16919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16918-L16919)

```diff
-       return (0, fK.t)(Ao(Object.keys(Ew), po)), () => {
-         (0, fK.t)([])
+       return (0, Qx.y)(jA(Object.keys(qm), qA)), () => {
+         (0, Qx.y)([])
```

#### 1105. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16932-L16934` → after: `L16932-L16934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16932-L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16932-L16934) · [Before (L16932-L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16932-L16934)

```diff
-         }(xw, null === (sw = ww.Lk(dw)) || void 0 === sw ? void 0 : sw.name, ow.normal)) return !1;
-       const [vw, Ow, Ww] = ow.LJ, Sw = ww.getBlockId(vw, Ow, Ww);
-       return 0 === Sw || !0 === (null === (Kw = pw.m[Sw]) || void 0 === Kw ? void 0 : Kw.canBePlacedOver)
+         }(Um, null === (dm = mm.uE(Hm)) || void 0 === dm ? void 0 : dm.name, Am.normal)) return !1;
+       const [Dm, Bm, Pm] = Am.bC, Lm = mm.getBlockId(Dm, Bm, Pm);
+       return 0 === Lm || !0 === (null === (xm = tm.k[Lm]) || void 0 === xm ? void 0 : xm.canBePlacedOver)
```

#### 1106. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16936` → after: `L16936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16936) · [Before (L16936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16936)

```diff
-     var zc = xw(14125);
+     var TI = Um(14223);
```

#### 1107. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16948` → after: `L16948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16948) · [Before (L16948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16948)

```diff
-         const Kw = ww.Lk(dw);
+         const xm = mm.uE(Hm);
```

#### 1108. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16951` → after: `L16951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16951) · [Before (L16951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16951)

```diff
-           [vw, Ow, Ww] = sw.LJ,
+           [Dm, Bm, Pm] = dm.bC,
```

#### 1109. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16953-L16955` → after: `L16953-L16955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16953-L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16953-L16955) · [Before (L16953-L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16953-L16955)

```diff
-           Cw = pw.m[Sw];
-         (0 === Sw || null !== Cw && void 0 !== Cw && Cw.eb || null !== Cw && void 0 !== Cw && Cw.canBePlacedOver) && ww.isSolidToPlayerBlockId(ow) && ww.canModifyBlockAt(vw, Ow, Ww) && ww.Idw(vw, Ow, Ww, ow) && !ww.Idw(vw, Ow, Ww, ow, dw) && (this.lastAt = Date.now(), this.toasts … [truncated]
-           baf2ToastText: [(0, Rw.Wc)({
+           Fm = tm.k[Lm];
+         (0 === Lm || null !== Fm && void 0 !== Fm && Fm.zb || null !== Fm && void 0 !== Fm && Fm.canBePlacedOver) && mm.isSolidToPlayerBlockId(Am) && mm.canModifyBlockAt(Dm, Bm, Pm) && mm.kHm(Dm, Bm, Pm, Am) && !mm.kHm(Dm, Bm, Pm, Am, Hm) && (this.lastAt = Date.now(), this.toasts … [truncated]
+           baf2ToastText: [(0, ym.Uc)({
```

#### 1110. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16957` → after: `L16957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16957) · [Before (L16957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16957)

```diff
-           }, Rw.w.whiteUiText)],
+           }, ym.q.whiteUiText)],
```

#### 1111. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16971` → after: `L16971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16971) · [Before (L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16971)

```diff
-         const Kw = `${ww.x},${ww.y},${ww.z},${ww.held}`;
+         const xm = `${mm.x},${mm.y},${mm.z},${mm.held}`;
```

#### 1112. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16978` → after: `L16978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16978) · [Before (L16978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16978)

```diff
-         xw - (null !== (sw = this.hintedAt.get(vw)) && void 0 !== sw ? sw : -1 / 0) < 5e3 || (this.hintedAt.set(vw, xw), this.show({
+         Um - (null !== (dm = this.hintedAt.get(Dm)) && void 0 !== dm ? dm : -1 / 0) < 5e3 || (this.hintedAt.set(Dm, Um), this.show({
```

#### 1113. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L16985` → after: `L16985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R16985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16985) · [Before (L16985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L16985)

```diff
-     var Zc = xw(30);
+     var gI = Um(25);
```

#### 1114. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17001` → after: `L17001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17001) · [Before (L17001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17001)

```diff
-           of null !== (sw = null === (ow = vw.charge) || void 0 === ow ? void 0 : ow.items) && void 0 !== sw ? sw : []) {
+           of null !== (dm = null === (Am = Dm.charge) || void 0 === Am ? void 0 : Am.items) && void 0 !== dm ? dm : []) {
```

#### 1115. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17047` → after: `L17047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17047) · [Before (L17047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17047)

```diff
-         Ew = new Um((() => CK.c.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
+         qm = new qa((() => Bx.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
```

#### 1116. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17060` → after: `L17060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17060) · [Before (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17060)

```diff
-           read: () => !1 !== Zc.k.getItem(Bc),
+           read: () => !1 !== gI.f.getItem(EI),
```

#### 1117. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17062` → after: `L17062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17062) · [Before (L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17062)

```diff
-             Zc.k.setItem(Bc, ww)
+             gI.f.setItem(EI, mm)
```

#### 1118. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17081` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17081) · [Before (L17081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17081)

```diff
-             baf2ToastText: [(0, Rw.Wc)({
+             baf2ToastText: [(0, ym.Uc)({
```

#### 1119. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17088` → after: `L17088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17088) · [Before (L17088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17088)

```diff
-             }, Rw.w.whiteUiText)],
+             }, ym.q.whiteUiText)],
```

#### 1120. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17109` → after: `L17109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17109) · [Before (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17109)

```diff
-               key: `${Bt}lookFarmEmpty`
+               key: `${El}lookFarmEmpty`
```

#### 1121. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17111` → after: `L17111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17111) · [Before (L17111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17111)

```diff
-               key: ww.blockIdToBlockName(ww.getBlockId(xw[0], xw[1], xw[2])).endsWith("|Running") ? `${Bt}lookFarmRunning` : `${Bt}lookFarmWaiting`,
+               key: mm.blockIdToBlockName(mm.getBlockId(Um[0], Um[1], Um[2])).endsWith("|Running") ? `${El}lookFarmRunning` : `${El}lookFarmWaiting`,
```

#### 1122. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17142` → after: `L17142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17142) · [Before (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17142)

```diff
-         }), "power" === (null === (xw = Ow.get()) || void 0 === xw ? void 0 : xw.kind) && "power" !== (null === ww || void 0 === ww ? void 0 : ww.kind) && Mw.send("baf2PowerClose", null), "water" === (null === (sw = Ow.get()) || void 0 === sw ? void 0 : sw.kind) && "water" !== (n … [truncated]
+         }), "power" === (null === (Um = Bm.get()) || void 0 === Um ? void 0 : Um.kind) && "power" !== (null === mm || void 0 === mm ? void 0 : mm.kind) && Im.send("baf2PowerClose", null), "water" === (null === (dm = Bm.get()) || void 0 === dm ? void 0 : dm.kind) && "water" !== (n … [truncated]
```

#### 1123. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17162` → after: `L17162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17162) · [Before (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17162)

```diff
-         (0, SK.m)(), Jd(null)
+         (0, Dx.n)(), XH(null)
```

#### 1124. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17175` → after: `L17175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17175) · [Before (L17175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17175)

```diff
-             fd.push((0, OK.h)(dw, ww))
+             vH.push((0, xx.f)(Hm, mm))
```

#### 1125. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17177` → after: `L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17177) · [Before (L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17177)

```diff
-           fd.push((0, SK.O)((0, sw.createElement)(sw.Fragment, null, (0, sw.createElement)(Lb, {
+           vH.push((0, Dx.R)((0, dm.createElement)(dm.Fragment, null, (0, dm.createElement)(Wb, {
```

#### 1126. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17207` → after: `L17207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17207) · [Before (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17207)

```diff
-               close: SK.n,
+               close: Dx.p,
```

#### 1127. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17209` → after: `L17209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17209) · [Before (L17209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17209)

```diff
-                 Jw.dropHeld(), (0, SK.m)()
+                 Xm.dropHeld(), (0, Dx.n)()
```

#### 1128. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17217` → after: `L17217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17217) · [Before (L17217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17217)

```diff
-                 (0, SK.m)(), bK.f.openPage(Kx.r.SOCIAL)
+                 (0, Dx.n)(), Lx.d.openPage(UU.q.SOCIAL)
```

#### 1129. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17231` → after: `L17231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17231) · [Before (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17231)

```diff
-           })), fd.push((0, WK.r)({
+           })), vH.push((0, Ax.x)({
```

#### 1130. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17242` → after: `L17242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17242) · [Before (L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17242)

```diff
-               }), (0, SK.B)()
+               }), (0, Dx.F)()
```

#### 1131. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17256` → after: `L17256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17256) · [Before (L17256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17256)

```diff
-               }, sw = (0, WK.r)({
+               }, dm = (0, Ax.x)({
```

#### 1132. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17273` → after: `L17273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17273) · [Before (L17273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17273)

```diff
-             const ow = EK.m.subscribe(pK, Kw);
+             const Am = Kx.l.subscribe(cx, xm);
```

#### 1133. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17275` → after: `L17275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17275) · [Before (L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17275)

```diff
-               EK.m.unsubscribe(ow), sw()
+               Kx.l.unsubscribe(Am), dm()
```

#### 1134. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17277` → after: `L17277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17277) · [Before (L17277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17277)

```diff
-           }(fw, yw)), Ud = !1, fd.push((0, Do.g)((() => {
+           }(cm, Qm)), ZH = !1, vH.push((0, FA.j)((() => {
```

#### 1135. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17281` → after: `L17281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17281) · [Before (L17281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17281)

```diff
-               xw = EK.m.subscribe(pK, (ww => {
+               Um = Kx.l.subscribe(cx, (mm => {
```

#### 1136. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17285` → after: `L17285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17285) · [Before (L17285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17285)

```diff
-               EK.m.unsubscribe(xw), hc.clear()
+               Kx.l.unsubscribe(Um), jI.clear()
```

#### 1137. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17291` → after: `L17291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17291) · [Before (L17291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17291)

```diff
-                 dw && ww.style.setProperty("--baf2-backpack-width", `${dw.offsetWidth}px`)
+                 Hm && mm.style.setProperty("--baf2-backpack-width", `${Hm.offsetWidth}px`)
```

#### 1138. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17308` → after: `L17308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17308) · [Before (L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17308)

```diff
-           (0, fK.s)([]), zK = null, RK = new Set, rc = null, (0, fK.r)(new Map), Lc.clear();
+           (0, Qx.x)([]), rx = null, Sx = new Set, nI = null, (0, Qx.t)(new Map), VI.clear();
```

#### 1139. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17328` → after: `L17328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17328) · [Before (L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17328)

```diff
-           Sd.onAfterRender(tw, ow, null !== (xw = null === Ww || void 0 === Ww ? void 0 : Ww.jR) && void 0 !== xw ? xw : 0, null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.position) && void 0 !== sw ? sw : null), cd.onAfterRender(tw, dw), Uw.onMining(function(ww, dw) {
+           LH.onAfterRender(lm, Am, null !== (Um = null === Pm || void 0 === Pm ? void 0 : Pm.QV) && void 0 !== Um ? Um : 0, null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.position) && void 0 !== dm ? dm : null), IH.onAfterRender(lm, Hm), Zm.onMining(function(mm, Hm) {
```

#### 1140. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17332-L17333` → after: `L17332-L17333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17332-L17333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17332-L17333) · [Before (L17332-L17333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17332-L17333)

```diff
-             const ow = (0, pw.j)(ww.getBlockId(Kw[0], Kw[1], Kw[2])),
-               vw = null !== (xw = null === (sw = ww.Lk(dw)) || void 0 === sw ? void 0 : sw.name) && void 0 !== xw ? xw : null,
+             const Am = (0, tm.i)(mm.getBlockId(xm[0], xm[1], xm[2])),
+               Dm = null !== (Um = null === (dm = mm.uE(Hm)) || void 0 === dm ? void 0 : dm.name) && void 0 !== Um ? Um : null,
```

#### 1141. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17349` → after: `L17349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17349) · [Before (L17349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17349)

```diff
-             if (ww.Lb(xw, sw, Kw, Ow), !ww.getClientOption(dw, "canPickUpItems")) return;
+             if (mm.rb(Um, dm, xm, Bm), !mm.getClientOption(Hm, "canPickUpItems")) return;
```

#### 1142. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17352` → after: `L17352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17352) · [Before (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17352)

```diff
-             void 0 !== Ww && (Sw = ww.getInventoryItems(), Cw = Ww, Hw = dD.f.maxItemStackSize, ww.getInventoryFreeSlotCount(dw) > 0 || Sw.some((ww => null !== ww && ww.name === Cw && null !== ww.amount && ww.amount < Hw))) && ww.playSound(dw, (0, zc.g)("pickUp"), .5, 1)
+             void 0 !== Pm && (Lm = mm.getInventoryItems(), Fm = Pm, hm = fa.h.maxItemStackSize, mm.getInventoryFreeSlotCount(Hm) > 0 || Lm.some((mm => null !== mm && mm.name === Fm && null !== mm.amount && mm.amount < hm))) && mm.playSound(Hm, (0, TI.e)("pickUp"), .5, 1)
```

#### 1143. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17358` → after: `L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17358) · [Before (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17358)

```diff
-           const Ww = null !== (vw = null === (Ow = tw.Lk(ow)) || void 0 === Ow ? void 0 : Ow.name) && void 0 !== vw ? vw : null,
+           const Pm = null !== (Dm = null === (Bm = lm.uE(Am)) || void 0 === Bm ? void 0 : Bm.name) && void 0 !== Dm ? Dm : null,
```

#### 1144. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17361` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17361) · [Before (L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17361)

```diff
-               return Pw(xw) && dw !== Ls && "Sky Pack" !== dw ? xw : null
+               return Km(Um) && Hm !== Od && "Sky Pack" !== Hm ? Um : null
```

#### 1145. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17369` → after: `L17369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17369) · [Before (L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17369)

```diff
-           null !== Hw && Cw && tw.Lb(dw, xw, sw, Hw)
+           null !== hm && Fm && lm.rb(Hm, Um, dm, hm)
```

#### 1146. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17384-L17385` → after: `L17384-L17385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17384-L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17384-L17385) · [Before (L17384-L17385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17384-L17385)

```diff
-               power: null !== (xw = ww.baf2MachinePower) && void 0 !== xw ? xw : null,
-               opLeftMs: null !== (sw = ww.baf2MachineOpLeftMs) && void 0 !== sw ? sw : null,
+               power: null !== (Um = mm.baf2MachinePower) && void 0 !== Um ? Um : null,
+               opLeftMs: null !== (dm = mm.baf2MachineOpLeftMs) && void 0 !== dm ? dm : null,
```

#### 1147. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17390-L17391` → after: `L17390-L17391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17390-L17391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17390-L17391) · [Before (L17390-L17391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17390-L17391)

```diff
-               powerCap: null !== (Kw = ww.baf2MachinePowerCap) && void 0 !== Kw ? Kw : null,
-               powerRates: null !== (Sw = ww.baf2MachinePowerRates) && void 0 !== Sw ? Sw : null,
+               powerCap: null !== (xm = mm.baf2MachinePowerCap) && void 0 !== xm ? xm : null,
+               powerRates: null !== (Lm = mm.baf2MachinePowerRates) && void 0 !== Lm ? Lm : null,
```

#### 1148. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17393` → after: `L17393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17393) · [Before (L17393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17393)

```diff
-               couplerLevel: null !== (Cw = ww.baf2MachineCoupler) && void 0 !== Cw ? Cw : 1,
+               couplerLevel: null !== (Fm = mm.baf2MachineCoupler) && void 0 !== Fm ? Fm : 1,
```

#### 1149. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17396-L17400` → after: `L17396-L17400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17396-L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17396-L17400) · [Before (L17396-L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17396-L17400)

```diff
-               tier: null !== (Hw = ww.baf2MachineTier) && void 0 !== Hw ? Hw : null,
-               input: null !== (bw = ww.baf2MachineInput) && void 0 !== bw ? bw : null,
-               inertCoupler: null !== (Dw = ww.baf2MachineInertCoupler) && void 0 !== Dw ? Dw : null,
-               inputShort: null !== (nw = ww.baf2MachineInputShort) && void 0 !== nw ? nw : null,
-               field: null !== (Vw = ww.baf2MachineField) && void 0 !== Vw ? Vw : null,
+               tier: null !== (hm = mm.baf2MachineTier) && void 0 !== hm ? hm : null,
+               input: null !== (bm = mm.baf2MachineInput) && void 0 !== bm ? bm : null,
+               inertCoupler: null !== (km = mm.baf2MachineInertCoupler) && void 0 !== km ? km : null,
+               inputShort: null !== (Nm = mm.baf2MachineInputShort) && void 0 !== Nm ? Nm : null,
+               field: null !== (sm = mm.baf2MachineField) && void 0 !== sm ? sm : null,
```

#### 1150. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17409-L17414` → after: `L17409-L17414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17409-L17414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17409-L17414) · [Before (L17409-L17414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17409-L17414)

```diff
-               fuelLeftMs: null !== (Iw = ww.baf2MachineFuelLeftMs) && void 0 !== Iw ? Iw : null,
-               burning: null !== (Pw = ww.baf2MachineBurning) && void 0 !== Pw ? Pw : null,
-               fuelKeep: null !== (fw = ww.baf2MachineFuelKeep) && void 0 !== fw ? fw : null,
-               water: null !== (pw = ww.baf2MachineWater) && void 0 !== pw ? pw : null,
-               farm: null !== (Tw = ww.baf2MachineFarm) && void 0 !== Tw ? Tw : null,
-               cryo: null !== (Uw = ww.baf2MachineCryo) && void 0 !== Uw ? Uw : null
+               fuelLeftMs: null !== (pm = mm.baf2MachineFuelLeftMs) && void 0 !== pm ? pm : null,
+               burning: null !== (Km = mm.baf2MachineBurning) && void 0 !== Km ? Km : null,
+               fuelKeep: null !== (cm = mm.baf2MachineFuelKeep) && void 0 !== cm ? cm : null,
+               water: null !== (tm = mm.baf2MachineWater) && void 0 !== tm ? tm : null,
+               farm: null !== (jm = mm.baf2MachineFarm) && void 0 !== jm ? jm : null,
+               cryo: null !== (Zm = mm.baf2MachineCryo) && void 0 !== Zm ? Zm : null
```

#### 1151. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17423-L17424` → after: `L17423-L17424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17423-L17424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17423-L17424) · [Before (L17423-L17424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17423-L17424)

```diff
-             }), (0, SK.B)())
-           } else if (ww === vd.F) {
+             }), (0, Dx.F)())
+           } else if (mm === DH.y) {
```

#### 1152. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17428` → after: `L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17428) · [Before (L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17428)

```diff
-             }), (0, SK.B)())
+             }), (0, Dx.F)())
```

#### 1153. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17432` → after: `L17432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17432) · [Before (L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17432)

```diff
-             rw.Gb(ww);
+             em.Jb(mm);
```

#### 1154. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17435` → after: `L17435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17435) · [Before (L17435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17435)

```diff
-               return `${dw},${xw},${sw}`
+               return `${Hm},${Um},${dm}`
```

#### 1155. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17445` → after: `L17445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17445) · [Before (L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17445)

```diff
-             }), (0, SK.B)())
+             }), (0, Dx.F)())
```

#### 1156. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17450-L17453` → after: `L17450-L17453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17450-L17453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17450-L17453) · [Before (L17450-L17453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17450-L17453)

```diff
-             }), (0, SK.B)())
-           } else if ("baf2RxAlarm" === ww) Zw.Gb(dw);
-           else if ("baf2Bomb" === ww) gw.Gb(dw, tw.getPositionView(ow));
-           else if ("baf2Fallout" === ww) dd.Gb(dw);
+             }), (0, Dx.F)())
+           } else if ("baf2RxAlarm" === mm) fm.Jb(Hm);
+           else if ("baf2Bomb" === mm) im.Jb(Hm, lm.getPositionView(Am));
+           else if ("baf2Fallout" === mm) HH.Jb(Hm);
```

#### 1157. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17458` → after: `L17458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17458) · [Before (L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17458)

```diff
-             if (sd.onStatus(ww), ww.baf2ColOpen) sd.onOpen(null !== (lw = null === (kw = tw.Lk(ow)) || void 0 === kw ? void 0 : kw.name) && void 0 !== lw ? lw : null), Jd({
+             if (dH.onStatus(mm), mm.baf2ColOpen) dH.onOpen(null !== (Sm = null === (rm = lm.uE(Am)) || void 0 === rm ? void 0 : rm.name) && void 0 !== Sm ? Sm : null), XH({
```

#### 1158. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17460` → after: `L17460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17460) · [Before (L17460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17460)

```diff
-             }), (0, SK.B)()
+             }), (0, Dx.F)()
```

#### 1159. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17466-L17467` → after: `L17466-L17467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17466-L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17466-L17467) · [Before (L17466-L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17466-L17467)

```diff
-             }), (0, SK.B)());
-             else "terminal" === (null === (Rw = Ow.get()) || void 0 === Rw ? void 0 : Rw.kind) && (Ow.set(null), (0, SK.m)())
+             }), (0, Dx.F)());
+             else "terminal" === (null === (ym = Bm.get()) || void 0 === ym ? void 0 : ym.kind) && (Bm.set(null), (0, Dx.n)())
```

#### 1160. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17473` → after: `L17473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17473) · [Before (L17473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17473)

```diff
-               }(Ow.get(), ww)) return void(0, SK.m)();
+               }(Bm.get(), mm)) return void(0, Dx.n)();
```

#### 1161. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17478` → after: `L17478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17478) · [Before (L17478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17478)

```diff
-             }), ww.baf2CoreRefresh || (0, SK.B)()
+             }), mm.baf2CoreRefresh || (0, Dx.F)()
```

#### 1162. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17484` → after: `L17484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17484) · [Before (L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17484)

```diff
-             tw.Lb(ww[0], ww[1], ww[2], xw)
+             lm.rb(mm[0], mm[1], mm[2], Um)
```

#### 1163. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17494` → after: `L17494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17494) · [Before (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17494)

```diff
-               for (const [, , Cw, , , , , , Hw, bw] of ww.baf2QuestSteps) null !== Cw && Ow.push(Cw), Ow.push(...null !== Hw && void 0 !== Hw ? Hw : [], ...null !== bw && void 0 !== bw ? bw : []);
+               for (const [, , Fm, , , , , , hm, bm] of mm.baf2QuestSteps) null !== Fm && Bm.push(Fm), Bm.push(...null !== hm && void 0 !== hm ? hm : [], ...null !== bm && void 0 !== bm ? bm : []);
```

#### 1164. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17497-L17498` → after: `L17497-L17498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17497-L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17497-L17498) · [Before (L17497-L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17497-L17498)

```diff
-               Ww && Ow.push(Ww), Ow.push(...null !== (sw = null === (Kw = ww.baf2QuestSide) || void 0 === Kw ? void 0 : Kw[2][8]) && void 0 !== sw ? sw : [], ...null !== (ow = null === (vw = ww.baf2QuestSide) || void 0 === vw ? void 0 : vw[2][9]) && void 0 !== ow ? ow : []);
-               for (const [Cw] of null !== (Sw = ww.baf2QuestAlso) && void 0 !== Sw ? Sw : []) {
+               Pm && Bm.push(Pm), Bm.push(...null !== (dm = null === (xm = mm.baf2QuestSide) || void 0 === xm ? void 0 : xm[2][8]) && void 0 !== dm ? dm : [], ...null !== (Am = null === (Dm = mm.baf2QuestSide) || void 0 === Dm ? void 0 : Dm[2][9]) && void 0 !== Am ? Am : []);
+               for (const [Fm] of null !== (Lm = mm.baf2QuestAlso) && void 0 !== Lm ? Lm : []) {
```

#### 1165. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17526-L17528` → after: `L17526-L17528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17526-L17528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17526-L17528) · [Before (L17526-L17528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17526-L17528)

```diff
-           else if (ww === Wx.q) Yw.onMoves(dw);
-           else if (ww === Wx.j) Yw.onLines(dw);
-           else if ("baf2Labels" === ww) Aw.Gb(dw);
+           else if (mm === DU.m) Rm.onMoves(Hm);
+           else if (mm === DU.i) Rm.onLines(Hm);
+           else if ("baf2Labels" === mm) om.Jb(Hm);
```

#### 1166. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17532` → after: `L17532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17532) · [Before (L17532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17532)

```diff
-           }), (0, SK.B)();
+           }), (0, Dx.F)();
```

#### 1167. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17539` → after: `L17539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17539) · [Before (L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17539)

```diff
-               const dw = bK.f.stack(),
+               const Hm = Lx.d.stack(),
```

#### 1168. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17544-L17546` → after: `L17544-L17546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17544-L17546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17544-L17546) · [Before (L17544-L17546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17544-L17546)

```diff
-                   panel: null !== (Bw = null === (Lw = Ow.get()) || void 0 === Lw ? void 0 : Lw.kind) && void 0 !== Bw ? Bw : null,
-                   inGameMenu: (0, mK.C)(dw),
-                   everythingMenu: (0, mK.r)(dw, Kx.r.SHOP) ? "shop" : (0, mK.j)(dw) ? "other" : null,
+                   panel: null !== (wm = null === (Ym = Bm.get()) || void 0 === Ym ? void 0 : Ym.kind) && void 0 !== wm ? wm : null,
+                   inGameMenu: (0, Fx.D)(Hm),
+                   everythingMenu: (0, Fx.n)(Hm, UU.q.SHOP) ? "shop" : (0, Fx.i)(Hm) ? "other" : null,
```

#### 1169. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17548` → after: `L17548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17548) · [Before (L17548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17548)

```diff
-                 }).everythingMenu && (!!Hd.focusInvite || "islands" === Hd.panel && "clientGame" === Hd.inGameMenu || !(Hd.nowMs - Hd.reaskedAtMs < JK.b) && (Hd.nowMs - Hd.askedAtMs < JK.b ? "core" === Hd.panel && "clientGame" === Hd.inGameMenu && null === Hd.everythingMenu : "sh … [truncated]
+                 }).everythingMenu && (!!hH.focusInvite || "islands" === hH.panel && "clientGame" === hH.inGameMenu || !(hH.nowMs - hH.reaskedAtMs < qx.e) && (hH.nowMs - hH.askedAtMs < qx.e ? "core" === hH.panel && "clientGame" === hH.inGameMenu && null === hH.everythingMenu : "sh … [truncated]
```

#### 1170. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17551` → after: `L17551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17551) · [Before (L17551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17551)

```diff
-             const xw = (Od = ww.baf2IslandsOpen, Wd = "islands" === (null === (Xw = Ow.get()) || void 0 === Xw ? void 0 : Xw.kind), Sd = Pd, Cd = Date.now(), Od && !Wd && Cd - Sd < JK.b);
+             const Um = (BH = mm.baf2IslandsOpen, PH = "islands" === (null === (Gm = Bm.get()) || void 0 === Gm ? void 0 : Gm.kind), LH = QH, FH = Date.now(), BH && !PH && FH - LH < qx.e);
```

#### 1171. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17560` → after: `L17560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17560) · [Before (L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17560)

```diff
-               })), ww.baf2IslandsOpen) "clientGame" !== (null === (wd = bK.f.topDialog()) || void 0 === wd ? void 0 : wd.menu) && (0, HK.i)(), (0, SK.B)()
+               })), mm.baf2IslandsOpen) "clientGame" !== (null === (mH = Lx.d.topDialog()) || void 0 === mH ? void 0 : mH.menu) && (0, Px.d)(), (0, Dx.F)()
```

#### 1172. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17568` → after: `L17568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17568) · [Before (L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17568)

```diff
-             }), (0, SK.B)()) : "transfer" === (null === (Kd = Ow.get()) || void 0 === Kd ? void 0 : Kd.kind) && (0, SK.m)()
+             }), (0, Dx.F)()) : "transfer" === (null === (xH = Bm.get()) || void 0 === xH ? void 0 : xH.kind) && (0, Dx.n)()
```

#### 1173. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17571-L17572` → after: `L17571-L17572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17571-L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17571-L17572) · [Before (L17571-L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17571-L17572)

```diff
-             Jw.dropHeld(), null !== Ow.get() && pd(), "inventory" === (null === (od = bK.f.topDialog()) || void 0 === od ? void 0 : od.menu) && (0, HK.i)()
-           } else "baf2Arc" === ww ? md.Gb(tw, dw) : "baf2Blade" === ww ? Dd.onBlade(tw, dw) : "baf2JetFlame" === ww ? Yd.Gb(tw, dw) : "baf2GearPower" === ww && td.Gb(dw);
+             Xm.dropHeld(), null !== Bm.get() && tH(), "inventory" === (null === (AH = Lx.d.topDialog()) || void 0 === AH ? void 0 : AH.menu) && (0, Px.d)()
+           } else "baf2Arc" === mm ? aH.Jb(lm, Hm) : "baf2Blade" === mm ? kH.onBlade(lm, Hm) : "baf2JetFlame" === mm ? RH.Jb(lm, Hm) : "baf2GearPower" === mm && lH.Jb(Hm);
```

#### 1174. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17579` → after: `L17579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17579) · [Before (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17579)

```diff
-   65774: (ww, dw, xw) => {
+   66224: (mm, Hm, Um) => {
```

#### 1175. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17581-L17582` → after: `L17581-L17582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17581-L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17581-L17582) · [Before (L17581-L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17581-L17582)

```diff
-       e: () => vw,
-       h: () => Ow
+       b: () => Dm,
+       c: () => Bm
```

#### 1176. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17584-L17586` → after: `L17584-L17586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17584-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17584-L17586) · [Before (L17584-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17584-L17586)

```diff
-     var sw = xw(161),
-       Kw = xw(39904),
-       ow = xw(6864);
+     var dm = Um(151),
+       xm = Um(40051),
+       Am = Um(6897);
```

#### 1177. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17589-L17590` → after: `L17589-L17590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17589-L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17589-L17590) · [Before (L17589-L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17589-L17590)

```diff
-       const dw = (0, ow.d)(ww);
-       return (0, sw.Jb)(ww, void 0 === dw ? void 0 : (0, Kw.displayNameOf)(dw))
+       const Hm = (0, Am.e)(mm);
+       return (0, dm.Gb)(mm, void 0 === Hm ? void 0 : (0, xm.displayNameOf)(Hm))
```

#### 1178. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17597` → after: `L17597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17597) · [Before (L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17597)

```diff
-   65810: (ww, dw, xw) => {
+   66254: (mm, Hm, Um) => {
```

#### 1179. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17636` → after: `L17636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17636) · [Before (L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17636)

```diff
-   65776: (ww, dw, xw) => {
+   66231: (mm, Hm, Um) => {
```

#### 1180. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17638-L17640` → after: `L17638-L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17638-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17638-L17640) · [Before (L17638-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17638-L17640)

```diff
-       b: () => ow,
-       c: () => Ow,
-       g: () => vw
+       d: () => Am,
+       g: () => Bm,
+       j: () => Dm
```

#### 1181. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17642` → after: `L17642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17642) · [Before (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17642)

```diff
-     var sw = xw(1201);
+     var dm = Um(1149);
```

#### 1182. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17646` → after: `L17646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17646) · [Before (L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17646)

```diff
-       return (0, sw.b)(Kw)
+       return (0, dm.d)(xm)
```

#### 1183. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17650` → after: `L17650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17650) · [Before (L17650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17650)

```diff
-       return (0, sw.g)(Kw, ww)
+       return (0, dm.i)(xm, mm)
```

#### 1184. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17654` → after: `L17654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17654) · [Before (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17654)

```diff
-       return (0, sw.d)(Kw)
+       return (0, dm.h)(xm)
```

#### 1185. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17657` → after: `L17657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17657) · [Before (L17657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17657)

```diff
-   65816: (ww, dw, xw) => {
+   66256: (mm, Hm, Um) => {
```

#### 1186. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17661-L17662` → after: `L17661-L17662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17661-L17662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17661-L17662) · [Before (L17661-L17662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17661-L17662)

```diff
-     var sw = xw(952),
-       Kw = xw(54730);
+     var dm = Um(911),
+       xm = Um(54902);
```

#### 1187. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17676-L17677` → after: `L17676-L17677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17676-L17677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17676-L17677) · [Before (L17676-L17677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17676-L17677)

```diff
-         XS: .5,
-         nxw: !1
+         cL: .5,
+         LUm: !1
```

#### 1188. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17690-L17691` → after: `L17690-L17691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17690-L17691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17690-L17691) · [Before (L17690-L17691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17690-L17691)

```diff
-         XS: .5,
-         nxw: !1
+         cL: .5,
+         LUm: !1
```

#### 1189. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17695-L17696` → after: `L17695-L17696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17695-L17696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17695-L17696) · [Before (L17695-L17696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17695-L17696)

```diff
-           width: sw.f.jD,
-           height: sw.f.hD
+           width: dm.h.kk,
+           height: dm.h.Rk
```

#### 1190. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17699-L17700` → after: `L17699-L17700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17699-L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17699-L17700) · [Before (L17699-L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17699-L17700)

```diff
-           width: sw.f.jD + .4,
-           height: sw.f.hD + .6
+           width: dm.h.kk + .4,
+           height: dm.h.Rk + .6
```

#### 1191. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17702-L17705` → after: `L17702-L17705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17702-L17705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17702-L17705) · [Before (L17702-L17705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17702-L17705)

```diff
-         eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
-         rideHeight: sw.f.hD - .3,
-         XS: .5,
-         nxw: !1
+         eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
+         rideHeight: dm.h.Rk - .3,
+         cL: .5,
+         LUm: !1
```

#### 1192. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17718-L17719` → after: `L17718-L17719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17718-L17719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17718-L17719) · [Before (L17718-L17719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17718-L17719)

```diff
-         XS: .5,
-         nxw: !1
+         cL: .5,
+         LUm: !1
```

#### 1193. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17732-L17733` → after: `L17732-L17733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17732-L17733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17732-L17733) · [Before (L17732-L17733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17732-L17733)

```diff
-         XS: .5,
-         nxw: !1
+         cL: .5,
+         LUm: !1
```

#### 1194. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17746-L17747` → after: `L17746-L17747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17746-L17747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17746-L17747) · [Before (L17746-L17747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17746-L17747)

```diff
-         XS: .5,
-         nxw: !1
+         cL: .5,
+         LUm: !1
```

#### 1195. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17760-L17761` → after: `L17760-L17761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17760-L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17760-L17761) · [Before (L17760-L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17760-L17761)

```diff
-         XS: .5,
-         nxw: !1
+         cL: .5,
+         LUm: !1
```

#### 1196. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17767-L17768` → after: `L17767-L17768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17767-L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17767-L17768) · [Before (L17767-L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17767-L17768)

```diff
-             width: sw.f.jD,
-             height: sw.f.hD
+             width: dm.h.kk,
+             height: dm.h.Rk
```

#### 1197. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17771-L17772` → after: `L17771-L17772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17771-L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17771-L17772) · [Before (L17771-L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17771-L17772)

```diff
-             width: sw.f.jD + .4,
-             height: sw.f.hD + .6
+             width: dm.h.kk + .4,
+             height: dm.h.Rk + .6
```

#### 1198. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17774-L17777` → after: `L17774-L17777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17774-L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17774-L17777) · [Before (L17774-L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17774-L17777)

```diff
-           eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
-           rideHeight: sw.f.hD - .1,
-           XS: Kw.b.XS,
-           nxw: !0
+           eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
+           rideHeight: dm.h.Rk - .1,
+           cL: xm.e.cL,
+           LUm: !0
```

#### 1199. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17793-L17794` → after: `L17793-L17794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17793-L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17793-L17794) · [Before (L17793-L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17793-L17794)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1200. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17807-L17808` → after: `L17807-L17808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17807-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17807-L17808) · [Before (L17807-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17807-L17808)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1201. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17821-L17822` → after: `L17821-L17822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17821-L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17821-L17822) · [Before (L17821-L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17821-L17822)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1202. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17835-L17836` → after: `L17835-L17836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17835-L17836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17835-L17836) · [Before (L17835-L17836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17835-L17836)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1203. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17850-L17851` → after: `L17850-L17851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17850-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17850-L17851) · [Before (L17850-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17850-L17851)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1204. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17864-L17865` → after: `L17864-L17865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17864-L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17864-L17865) · [Before (L17864-L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17864-L17865)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1205. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17881-L17882` → after: `L17881-L17882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17881-L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17881-L17882) · [Before (L17881-L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17881-L17882)

```diff
-             width: sw.f.jD,
-             height: sw.f.hD
+             width: dm.h.kk,
+             height: dm.h.Rk
```

#### 1206. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17885` → after: `L17885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17885) · [Before (L17885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17885)

```diff
-             width: sw.f.jD + .4,
+             width: dm.h.kk + .4,
```

#### 1207. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17890-L17891` → after: `L17890-L17891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17890-L17891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17890-L17891) · [Before (L17890-L17891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17890-L17891)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1208. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17906-L17907` → after: `L17906-L17907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17906-L17907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17906-L17907) · [Before (L17906-L17907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17906-L17907)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1209. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17921-L17922` → after: `L17921-L17922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17921-L17922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17921-L17922) · [Before (L17921-L17922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17921-L17922)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1210. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17936-L17937` → after: `L17936-L17937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17936-L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17936-L17937) · [Before (L17936-L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17936-L17937)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1211. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17957-L17958` → after: `L17957-L17958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17957-L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17957-L17958) · [Before (L17957-L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17957-L17958)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1212. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17972-L17973` → after: `L17972-L17973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17972-L17973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17972-L17973) · [Before (L17972-L17973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17972-L17973)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1213. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17986-L17987` → after: `L17986-L17987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17986-L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17986-L17987) · [Before (L17986-L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17986-L17987)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1214. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17991-L17992` → after: `L17991-L17992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17991-L17992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17991-L17992) · [Before (L17991-L17992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17991-L17992)

```diff
-             width: sw.f.jD,
-             height: sw.f.hD
+             width: dm.h.kk,
+             height: dm.h.Rk
```

#### 1215. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17995-L17996` → after: `L17995-L17996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17995-L17996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17995-L17996) · [Before (L17995-L17996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17995-L17996)

```diff
-             width: sw.f.jD + .4,
-             height: sw.f.hD + .6
+             width: dm.h.kk + .4,
+             height: dm.h.Rk + .6
```

#### 1216. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17998-L18001` → after: `L17998-L18001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17998-L18001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17998-L18001) · [Before (L17998-L18001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17998-L18001)

```diff
-           eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
-           rideHeight: sw.f.hD - .1,
-           XS: .5,
-           nxw: !1
+           eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
+           rideHeight: dm.h.Rk - .1,
+           cL: .5,
+           LUm: !1
```

#### 1217. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18014-L18015` → after: `L18014-L18015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18014-L18015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18014-L18015) · [Before (L18014-L18015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18014-L18015)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1218. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18019-L18020` → after: `L18019-L18020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18019-L18020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18019-L18020) · [Before (L18019-L18020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18019-L18020)

```diff
-             width: sw.f.jD,
-             height: sw.f.hD
+             width: dm.h.kk,
+             height: dm.h.Rk
```

#### 1219. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18023-L18024` → after: `L18023-L18024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18023-L18024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18023-L18024) · [Before (L18023-L18024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18023-L18024)

```diff
-             width: sw.f.jD + .4,
-             height: sw.f.hD + .6
+             width: dm.h.kk + .4,
+             height: dm.h.Rk + .6
```

#### 1220. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18026-L18029` → after: `L18026-L18029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18026-L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18026-L18029) · [Before (L18026-L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18026-L18029)

```diff
-           eyeHeight: sw.f.hD * sw.f.playerEyeToHeightRatio,
-           rideHeight: sw.f.hD - .1,
-           XS: .5,
-           nxw: !1
+           eyeHeight: dm.h.Rk * dm.h.playerEyeToHeightRatio,
+           rideHeight: dm.h.Rk - .1,
+           cL: .5,
+           LUm: !1
```

#### 1221. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18042-L18043` → after: `L18042-L18043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18042-L18043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18042-L18043) · [Before (L18042-L18043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18042-L18043)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1222. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18056-L18057` → after: `L18056-L18057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18056-L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18056-L18057) · [Before (L18056-L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18056-L18057)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1223. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18070-L18071` → after: `L18070-L18071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18070-L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18070-L18071) · [Before (L18070-L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18070-L18071)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1224. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18084-L18085` → after: `L18084-L18085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18084-L18085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18084-L18085) · [Before (L18084-L18085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18084-L18085)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1225. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18098-L18099` → after: `L18098-L18099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18098-L18099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18098-L18099) · [Before (L18098-L18099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18098-L18099)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1226. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18112-L18113` → after: `L18112-L18113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18112-L18113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18112-L18113) · [Before (L18112-L18113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18112-L18113)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1227. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18126-L18127` → after: `L18126-L18127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18126-L18127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18126-L18127) · [Before (L18126-L18127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18126-L18127)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1228. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18140-L18141` → after: `L18140-L18141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18140-L18141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18140-L18141) · [Before (L18140-L18141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18140-L18141)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1229. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18163-L18164` → after: `L18163-L18164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18163-L18164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18163-L18164) · [Before (L18163-L18164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18163-L18164)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1230. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18177-L18178` → after: `L18177-L18178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18177-L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18177-L18178) · [Before (L18177-L18178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18177-L18178)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1231. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18191-L18192` → after: `L18191-L18192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18191-L18192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18191-L18192) · [Before (L18191-L18192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18191-L18192)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1232. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18205-L18206` → after: `L18205-L18206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18205-L18206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18205-L18206) · [Before (L18205-L18206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18205-L18206)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1233. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18219-L18220` → after: `L18219-L18220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18219-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18219-L18220) · [Before (L18219-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18219-L18220)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1234. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18234-L18235` → after: `L18234-L18235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18234-L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18234-L18235) · [Before (L18234-L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18234-L18235)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1235. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18257-L18258` → after: `L18257-L18258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18257-L18258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18257-L18258) · [Before (L18257-L18258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18257-L18258)

```diff
-           XS: .5,
-           nxw: !1
+           cL: .5,
+           LUm: !1
```

#### 1236. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18266` → after: `L18266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18266) · [Before (L18266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18266)

```diff
-   10532: (ww, dw, xw) => {
+   10612: (mm, Hm, Um) => {
```

#### 1237. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18268` → after: `L18268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18268) · [Before (L18268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18268)

```diff
-       c: () => sw
+       b: () => dm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (190 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4)

```diff
-   65805: (ww, dw, xw) => {
+   66252: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6)

```diff
-       d: () => vw
+       e: () => Dm
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8)

```diff
-     var sw = xw(45832);
+     var dm = Um(46124);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17)

```diff
-         const dw = null !== (ww = this.free.pop()) && void 0 !== ww ? ww : this.count++;
+         const Hm = null !== (mm = this.free.pop()) && void 0 !== mm ? mm : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L28-L29)

```diff
-         } = this, Ow = ww * sw.b;
-         ow[Ow] = dw - vw[0], ow[Ow + 1] = xw - vw[1], ow[Ow + 2] = Kw - vw[2], ow[Ow + sw.c] = 0, this.pool.markDirty(ww)
+         } = this, Bm = mm * dm.c;
+         Am[Bm] = Hm - Dm[0], Am[Bm + 1] = Um - Dm[1], Am[Bm + 2] = xm - Dm[2], Am[Bm + dm.g] = 0, this.pool.markDirty(mm)
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L32)

```diff
-         this.pool.records[ww * sw.b + sw.c] = 1, this.pool.markDirty(ww)
+         this.pool.records[mm * dm.c + dm.g] = 1, this.pool.markDirty(mm)
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74)

```diff
-   65831: (ww, dw, xw) => {
+   66264: (mm, Hm, Um) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L84)

```diff
-         ow = null !== (xw = Kw.stripStart) && void 0 !== xw ? xw : 0;
+         Am = null !== (Um = xm.stripStart) && void 0 !== Um ? Um : 0;
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L131-L133` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L131-L133) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L131-L133)

```diff
-     var bw = xw(66),
-       mw = xw(5027),
-       Dw = xw(10536);
+     var bm = Um(50),
+       am = Um(5e3),
+       km = Um(10615);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L259)

```diff
-           const xw = null !== (dw = this.api.getDrawnHeading(this.playerId)) && void 0 !== dw ? dw : 0,
+           const Um = null !== (Hm = this.api.getDrawnHeading(this.playerId)) && void 0 !== Hm ? Hm : 0,
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L294-L295` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L294-L295) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L294-L295)

```diff
-                 const Ow = Dw.h[0] - ww * xw,
-                   Ww = Dw.h[2] - vw * xw;
+                 const Bm = km.g[0] - mm * Um,
+                   Pm = km.g[2] - Dm * Um;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L390)

```diff
-         for (const [sw, Kw, ow] of null !== (dw = ww.add) && void 0 !== dw ? dw : []) {
+         for (const [dm, xm, Am] of null !== (Hm = mm.add) && void 0 !== Hm ? Hm : []) {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L394)

```diff
-         for (const sw of null !== (xw = ww.del) && void 0 !== xw ? xw : []) {
+         for (const dm of null !== (Um = mm.del) && void 0 !== Um ? Um : []) {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L408)

```diff
-           for (const dw of ww) dw.ab();
+           for (const Hm of mm) Hm.Lb();
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L549)

```diff
-             const Kw = 3 === Math.abs(dw) ? sw : xw;
+             const xm = 3 === Math.abs(Hm) ? dm : Um;
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L572)

```diff
-           const Ow = vw % 2 === 0 ? dw : xw;
+           const Bm = Dm % 2 === 0 ? Hm : Um;
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L891)

```diff
-         }), tw) && (tw.__carDashShadows = (null !== (vw = tw.__carDashShadows) && void 0 !== vw ? vw : 0) + 1)
+         }), lm) && (lm.__carDashShadows = (null !== (Dm = lm.__carDashShadows) && void 0 !== Dm ? Dm : 0) + 1)
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1100` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1100) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1100)

```diff
-           rgb: Ww ? Pd : Nd
+           rgb: Pm ? QH : KH
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1254)

```diff
-         rgb: Hw % 2 === 0 ? dw ? qw("#e03131") : Ww : dw ? qw("#f8f9fa") : ow
+         rgb: hm % 2 === 0 ? Hm ? um("#e03131") : Pm : Hm ? um("#f8f9fa") : Am
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1299) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1299)

```diff
-         Kw = ww < 0 ? 1.15 - sw : sw - 2.65;
+         xm = mm < 0 ? 1.15 - dm : dm - 2.65;
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1314)

```diff
-         const xw = ww < 0 ? .9 - dw : dw - 2.9;
+         const Um = mm < 0 ? .9 - Hm : Hm - 2.9;
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1543` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1543) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1543)

```diff
-                 const Kw = dw < xw ? `${dw},${xw}` : `${xw},${dw}`;
+                 const xm = Hm < Um ? `${Hm},${Um}` : `${Um},${Hm}`;
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1675` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1675) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1675)

```diff
-         const ww = (null !== (ow = null === sw || void 0 === sw ? void 0 : sw[vw]) && void 0 !== ow ? ow : xw) / 2,
+         const mm = (null !== (Am = null === dm || void 0 === dm ? void 0 : dm[Dm]) && void 0 !== Am ? Am : Um) / 2,
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1853` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1853) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1853)

```diff
-               }(dw, Kw.height, Kw.ragged, sw, null !== (vw = Kw.skirt) && void 0 !== vw ? vw : 0), qw(Kw.colour), Kw.alpha);
+               }(Hm, xm.height, xm.ragged, dm, null !== (Dm = xm.skirt) && void 0 !== Dm ? Dm : 0), um(xm.colour), xm.alpha);
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1950) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1950)

```diff
-         if (this.nextMs -= xw, this.nextMs <= 0 && (this.nextMs = sx[0] + this.random() * sx[1], this.launch(this.QD())), this.showerInMs -= xw, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= xw, this.shower.nextMs <= 0)) {
+         if (this.nextMs -= Um, this.nextMs <= 0 && (this.nextMs = HU[0] + this.random() * HU[1], this.launch(this.Mk())), this.showerInMs -= Um, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= Um, this.shower.nextMs <= 0)) {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1996-L1997` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1996-L1997) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1996-L1997)

```diff
-           ow = null !== (xw = null !== (sw = "fireball" === ww && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== sw ? sw : "green" === ww ? Kw(this.greens) : void 0) && void 0 !== xw ? xw : Kw(this.whites);
-         ow && (ow.live = !0, ow.at = 0, ow.mirror = null !== dw && void 0 !== dw ? dw : this.random() < .5 ? -1 : 1, ow.offset = [(this.random() - .5) * (void 0 === dw ? 24 : 40), 6 * (this.random() - .5), 0])
+           Am = null !== (Um = null !== (dm = "fireball" === mm && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== dm ? dm : "green" === mm ? xm(this.greens) : void 0) && void 0 !== Um ? Um : xm(this.whites);
+         Am && (Am.live = !0, Am.at = 0, Am.mirror = null !== Hm && void 0 !== Hm ? Hm : this.random() < .5 ? -1 : 1, Am.offset = [(this.random() - .5) * (void 0 === Hm ? 24 : 40), 6 * (this.random() - .5), 0])
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2721` → after: `L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2721) · [Before (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2721)

```diff
-                   return [1.07 * dw, xw < 0 ? xw : xw + .004]
+                   return [1.07 * Hm, Um < 0 ? Um : Um + .004]
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2913` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2913) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2913)

```diff
-         ww.at[0] = dw[0] + Kw * (20 + 130 * this.random()), ww.at[1] = 84 + (null !== (sw = Xx[this.kind].cloudLift) && void 0 !== sw ? sw : 0) + 24 * this.random(), ww.at[2] = xw
+         mm.at[0] = Hm[0] + xm * (20 + 130 * this.random()), mm.at[1] = 84 + (null !== (dm = OU[this.kind].cloudLift) && void 0 !== dm ? dm : 0) + 24 * this.random(), mm.at[2] = Um
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2932` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2932) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2932)

```diff
-     var Lx = xw(4770);
+     var GU = Um(4714);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2957` → after: `L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2957) · [Before (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2957)

```diff
-         blendMode: Lx.b.Add
+         blendMode: GU.d.Add
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2983` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2983) · [Before (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2983)

```diff
-     var ss = xw(65805);
+     var Hd = Um(66252);
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3046` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3046) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3046)

```diff
-         Kw = sw < 1 ? .45 + .3 * sw : vs + .25 * xw,
+         xm = dm < 1 ? .45 + .3 * dm : xd + .25 * Um,
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3231` → after: `L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3231) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3231)

```diff
-       as = [.8, 3, .9],
+       jd = [.8, 3, .9],
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3290-L3292` → after: `L3290-L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3290-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3290-L3292) · [Before (L3290-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3290-L3292)

```diff
-         this.carZ = ww, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(dw), this.eye && (Ss(this.boxes, xw, sw - .1, ww, ...Us), Ss(this.boxes, xw, sw - .1, ww, ...as)), this.heads.ab(), this.tails.ab(), this.headHalos.ab(), this.tailHalos.ab();
-         for (const Kw of this.beams) Kw.ab();
-         for (const Kw of this.all()) Kw.ab()
+         this.carZ = mm, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(Hm), this.eye && (Bd(this.boxes, Um, dm - .1, mm, ...td), Bd(this.boxes, Um, dm - .1, mm, ...jd)), this.heads.Lb(), this.tails.Lb(), this.headHalos.Lb(), this.tailHalos.Lb();
+         for (const xm of this.beams) xm.Lb();
+         for (const xm of this.all()) xm.Lb()
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3295` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3295) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3295)

```diff
-         for (const dw of this.ownPools) dw.ab();
+         for (const Hm of this.ownPools) Hm.Lb();
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3352` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3352) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3352)

```diff
-         const [ow, vw, Ow] = ww.endsWith("Kart") ? Ts : As;
+         const [Am, Dm, Bm] = mm.endsWith("Kart") ? Xd : Zd;
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3395` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3395) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3395)

```diff
-         for (const Ow of ow) Ow.ab();
+         for (const Bm of Am) Bm.Lb();
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3456)

```diff
-               return ww.endsWith("Kart") ? Fs : "INTERNAL_MESH_Car" === ww ? Zs : "INTERNAL_MESH_Truck" === ww ? Xs : null
+               return mm.endsWith("Kart") ? yd : "INTERNAL_MESH_Car" === mm ? Ed : "INTERNAL_MESH_Truck" === mm ? Vd : null
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3459-L3460` → after: `L3459-L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3459-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3459-L3460) · [Before (L3459-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3459-L3460)

```diff
-             vw = (0, Dw.l)(ww % 5),
-             Ow = null !== (Cw = null === ow || void 0 === ow ? void 0 : ow.kindOf(vw)) && void 0 !== Cw ? Cw : null;
+             Dm = (0, km.k)(mm % 5),
+             Bm = null !== (Fm = null === Am || void 0 === Am ? void 0 : Am.kindOf(Dm)) && void 0 !== Fm ? Fm : null;
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3491` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3491) · [Before (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3491)

```diff
-         const xw = `${ww?"o":"s"}${dw}`;
+         const Um = `${mm?"o":"s"}${Hm}`;
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3493` → after: `L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3493) · [Before (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3493)

```diff
-         return sw || (sw = new ss.d(this.api, {
+         return dm || (dm = new Hd.e(this.api, {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3517` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3517) · [Before (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3517)

```diff
-       return Ww < 4 ? Ww : 1 / 0
+       return Pm < 4 ? Pm : 1 / 0
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3540` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3540) · [Before (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3540)

```diff
-           return !(Sw < 2 && dw >= 2 && Sw !== this.lane) || Cw === 1 / 0 && Ow ? Cw : 0
+           return !(Lm < 2 && Hm >= 2 && Lm !== this.lane) || Fm === 1 / 0 && Bm ? Fm : 0
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3659` → after: `L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3659) · [Before (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3659)

```diff
-           cop: new ss.d(ww, {
+           cop: new Hd.e(mm, {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3663) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3663)

```diff
-           ghost: new ss.d(ww, {
+           ghost: new Hd.e(mm, {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3667` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3667) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3667)

```diff
-           guide: new ss.d(ww, {
+           guide: new Hd.e(mm, {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3721)

```diff
-         !ww || this.state && this.state.kind === ww.kind || (this.x = "cop" === ww.kind ? dw : ww.x, this.resetPlacement(), this.release());
+         !mm || this.state && this.state.kind === mm.kind || (this.x = "cop" === mm.kind ? Hm : mm.x, this.resetPlacement(), this.release());
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3724` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3724) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3724)

```diff
-         (this.ramAt = Kw ? null !== (sw = this.ramAt) && void 0 !== sw ? sw : this.nowMs : null, ww && this.state && this.state.kind === ww.kind && null !== this.drawnZ && Math.abs(this.drawnZ - ww.z) < 25) ? this.offset = this.drawnZ - ww.z: (this.offset = 0, this.speed = null ! … [truncated]
+         (this.ramAt = xm ? null !== (dm = this.ramAt) && void 0 !== dm ? dm : this.nowMs : null, mm && this.state && this.state.kind === mm.kind && null !== this.drawnZ && Math.abs(this.drawnZ - mm.z) < 25) ? this.offset = this.drawnZ - mm.z: (this.offset = 0, this.speed = null ! … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3743` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3743) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3743)

```diff
-           const ww = Math.min(1, (this.nowMs - (null !== (Hw = this.ramAt) && void 0 !== Hw ? Hw : this.nowMs)) / (null !== (bw = Cw.inMs) && void 0 !== bw ? bw : 2e3));
+           const mm = Math.min(1, (this.nowMs - (null !== (hm = this.ramAt) && void 0 !== hm ? hm : this.nowMs)) / (null !== (bm = Fm.inMs) && void 0 !== bm ? bm : 2e3));
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3765) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3765)

```diff
-           Ow = this.dodge.steer(xw + Kw(Sw), Ww, Sw, Yw, mw, sw, (ww => this.walled(xw + Ls[ww], Sw, Kw)), 135 - (Sw - dw[2]) >= 4 * (Yw + .45 * (null !== (Mw = null === Dw || void 0 === Dw ? void 0 : Dw.v) && void 0 !== Mw ? Mw : Yw))), this.x = this.dodge.moveX(this.x, Ow, ww)
+           Bm = this.dodge.steer(Um + xm(Lm), Pm, Lm, Rm, am, dm, (mm => this.walled(Um + Od[mm], Lm, xm)), 135 - (Lm - Hm[2]) >= 4 * (Rm + .45 * (null !== (Im = null === km || void 0 === km ? void 0 : km.v) && void 0 !== Im ? Im : Rm))), this.x = this.dodge.moveX(this.x, Bm, mm)
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3811-L3812` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3811-L3812) · [Before (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3811-L3812)

```diff
-                 anchor: [this.x + 1.3 * (null !== (Pw = ow.blink) && void 0 !== Pw ? Pw : 0), ww + 1.6, vw - 2.6],
-                 visible: dw && 0 !== (null !== (yw = ow.blink) && void 0 !== yw ? yw : 0)
+                 anchor: [this.x + 1.3 * (null !== (Km = Am.blink) && void 0 !== Km ? Km : 0), mm + 1.6, Dm - 2.6],
+                 visible: Hm && 0 !== (null !== (Qm = Am.blink) && void 0 !== Qm ? Qm : 0)
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3914` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3914) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3914)

```diff
-             const ww = this.kindsFor(vw.ratio < 0, null !== (dw = vw.scale) && void 0 !== dw ? dw : 1).kindOf(vw.item);
+             const mm = this.kindsFor(Dm.ratio < 0, null !== (Hm = Dm.scale) && void 0 !== Hm ? Hm : 1).kindOf(Dm.item);
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3938` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3938) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3938)

```diff
-           this.carLights.lit = ww.on, this.carLights.shaded = ww.on && (null !== (xw = ww.shade) && void 0 !== xw ? xw : 1) >= 1, this.carLights.darkness = ww.on ? null !== (sw = ww.shade) && void 0 !== sw ? sw : 1 : 0
+           this.carLights.lit = mm.on, this.carLights.shaded = mm.on && (null !== (Um = mm.shade) && void 0 !== Um ? Um : 1) >= 1, this.carLights.darkness = mm.on ? null !== (dm = mm.shade) && void 0 !== dm ? dm : 1 : 0
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3941` → after: `L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3941) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3941)

```diff
-           const dw = null !== (Kw = ww.slot) && void 0 !== Kw ? Kw : "cop" === (null === (ow = ww.rival) || void 0 === ow ? void 0 : ow.kind) ? "behind" : "ahead";
+           const Hm = null !== (xm = mm.slot) && void 0 !== xm ? xm : "cop" === (null === (Am = mm.rival) || void 0 === Am ? void 0 : Am.kind) ? "behind" : "ahead";
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3944` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3944) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3944)

```diff
-         else if ("cones" === ww.op) this.coneLamps.Gb(ww);
+         else if ("cones" === mm.op) this.coneLamps.Jb(mm);
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3976` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3976) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3976)

```diff
-         this.blinkers.ab(), this.carLights.ab(dw, sw, this.me[0], this.me[1]), this.drivers.ab(sw);
+         this.blinkers.Lb(), this.carLights.Lb(Hm, dm, this.me[0], this.me[1]), this.drivers.Lb(dm);
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3989) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3989)

```diff
-           if (null !== this.coastFromMs && null === Nw.knockedAt && ww.ratio < 0) Nw.holdFrom ??= yw, yw = Math.min(null !== (vw = Nw.heldAt) && void 0 !== vw ? vw : yw, NK(yw, IK(Nw.holdFrom, dw))), Nw.heldAt = yw;
+           if (null !== this.coastFromMs && null === Mm.knockedAt && mm.ratio < 0) Mm.holdFrom ??= Qm, Qm = Math.min(null !== (Dm = Mm.heldAt) && void 0 !== Dm ? Dm : Qm, sx(Qm, Nx(Mm.holdFrom, Hm))), Mm.heldAt = Qm;
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4011` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4011) · [Before (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4011)

```diff
-           pw < 1 && (Pw += .7 * Math.sin(pw * Math.PI)), this.drivers.place(Iw, ww.item, null !== (ow = ww.scale) && void 0 !== ow ? ow : 1, ww.ratio < 0, Vw, Pw, yw, Ew, !fw && null === Nw.knockedAt && !Jw);
+           tm < 1 && (Km += .7 * Math.sin(tm * Math.PI)), this.drivers.place(pm, mm.item, null !== (Am = mm.scale) && void 0 !== Am ? Am : 1, mm.ratio < 0, sm, Km, Qm, qm, !cm && null === Mm.knockedAt && !Xm);
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4014` → after: `L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4014) · [Before (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4014)

```diff
-             const dw = ww.item.endsWith("Kart") ? DK : ww.item.includes("Truck") ? tK : YK,
+             const Hm = mm.item.endsWith("Kart") ? hx : mm.item.includes("Truck") ? ax : bx,
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4024` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4024) · [Before (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4024)

```diff
-           if (Jw && !fw) null === Tw || void 0 === Tw || Tw.kind.write(Tw.slot, Vw, Pw + .35 + .09 * Math.sin(this.nowMs / 260 + Iw), yw), null === (Ww = this.water) || void 0 === Ww || Ww.hoverCar(Vw, Pw, yw, ww.ratio < 0, Ew), this.carLights.box(ww.item, Vw, Pw, yw, null !== (b … [truncated]
+           if (Xm && !cm) null === jm || void 0 === jm || jm.kind.write(jm.slot, sm, Km + .35 + .09 * Math.sin(this.nowMs / 260 + pm), Qm), null === (Pm = this.water) || void 0 === Pm || Pm.hoverCar(sm, Km, Qm, mm.ratio < 0, qm), this.carLights.box(mm.item, sm, Km, Qm, null !== (b … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4027-L4028` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4027-L4028) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4027-L4028)

```diff
-             if (sw.write(nw, Vw, Pw, yw), null === Nw.knockedAt) this.carLights.car(ww.item, Vw, Pw, yw, null !== (mw = ww.scale) && void 0 !== mw ? mw : 1, ww.ratio < 0);
-             else this.carLights.silhouette(ww.item, Vw, Pw, yw, null !== (Dw = ww.scale) && void 0 !== Dw ? Dw : 1);
+             if (dm.write(Nm, sm, Km, Qm), null === Mm.knockedAt) this.carLights.car(mm.item, sm, Km, Qm, null !== (am = mm.scale) && void 0 !== am ? am : 1, mm.ratio < 0);
+             else this.carLights.silhouette(mm.item, sm, Km, Qm, null !== (km = mm.scale) && void 0 !== km ? km : 1);
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4030)

```diff
-               Kw = null === Nw.knockedAt ? Hw(ww, xw, this.nowMs) || dw : 0;
+               xm = null === Mm.knockedAt ? hm(mm, Um, this.nowMs) || Hm : 0;
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4032) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4032)

```diff
-             if (0 !== Kw) this.blinkers.pair(ww.item, Vw, Pw, yw, null !== (Yw = ww.scale) && void 0 !== Yw ? Yw : 1, Kw);
+             if (0 !== xm) this.blinkers.pair(mm.item, sm, Km, Qm, null !== (Rm = mm.scale) && void 0 !== Rm ? Rm : 1, xm);
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4035` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4035) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4035)

```diff
-             if (null === Nw.knockedAt && ow && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(ww.item, Vw, Pw, yw, null !== (tw = ww.scale) && void 0 !== tw ? tw : 1, -1), this.blinkers.pair(ww.item, Vw, Pw, yw, null !== (Mw = ww.scale) && void 0 !== Mw ? Mw : 1, 1)
+             if (null === Mm.knockedAt && Am && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(mm.item, sm, Km, Qm, null !== (lm = mm.scale) && void 0 !== lm ? lm : 1, -1), this.blinkers.pair(mm.item, sm, Km, Qm, null !== (Im = mm.scale) && void 0 !== Im ? Im : 1, 1)
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4068` → after: `L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4068) · [Before (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4068)

```diff
-         return sw || (sw = new ss.d(this.api, {
+         return dm || (dm = new Hd.e(this.api, {
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4091` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4091) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4091)

```diff
-       return ww >= dw + 8 ? ww : dw + 8 * Math.exp((ww - dw - 8) / 8)
+       return mm >= Hm + 8 ? mm : Hm + 8 * Math.exp((mm - Hm - 8) / 8)
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4116` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4116) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4116)

```diff
-         blendMode: Lx.b.Standard,
+         blendMode: GU.d.Standard,
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4591` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591) · [Before (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591)

```diff
-         for (const [sw, Kw, ow] of null !== (dw = ww.add) && void 0 !== dw ? dw : []) {
+         for (const [dm, xm, Am] of null !== (Hm = mm.add) && void 0 !== Hm ? Hm : []) {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4600` → after: `L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4600) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4600)

```diff
-         for (const [sw, Kw, ow, vw] of null !== (xw = ww.pickups) && void 0 !== xw ? xw : []) {
+         for (const [dm, xm, Am, Dm] of null !== (Um = mm.pickups) && void 0 !== Um ? Um : []) {
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4636` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4636) · [Before (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4636)

```diff
-         for (const vw of null !== (Kw = ww.took) && void 0 !== Kw ? Kw : []) {
+         for (const Dm of null !== (xm = mm.took) && void 0 !== xm ? xm : []) {
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4641` → after: `L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4641) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4641)

```diff
-         for (const vw of null !== (ow = ww.del) && void 0 !== ow ? ow : []) {
+         for (const Dm of null !== (Am = mm.del) && void 0 !== Am ? Am : []) {
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4753` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4753) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4753)

```diff
-         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.kD = !1, this.hold = new ZK, this.link = void 0, this.link = {
+         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.pk = !1, this.hold = new Vx, this.link = void 0, this.link = {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4849` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849) · [Before (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849)

```diff
-         this.kD || (this.hold.stop(), this.client.press(ww))
+         this.pk || (this.hold.stop(), this.client.press(mm))
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4853` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4853) · [Before (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4853)

```diff
-         if (this.kD) return;
+         if (this.pk) return;
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4870` → after: `L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4870) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4870)

```diff
-         if (this.kD || "level" !== xw.screen || xw.level.warn) return !1;
+         if (this.pk || "level" !== Um.screen || Um.level.warn) return !1;
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4875-L4876` → after: `L4875-L4876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4875-L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4875-L4876) · [Before (L4875-L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4875-L4876)

```diff
-             Ow = null !== (sw = vw[0]) && void 0 !== sw ? sw : 0,
-             Ww = null !== (Kw = vw[vw.length - 1]) && void 0 !== Kw ? Kw : ww.length - 1,
+             Bm = null !== (dm = Dm[0]) && void 0 !== dm ? dm : 0,
+             Pm = null !== (xm = Dm[Dm.length - 1]) && void 0 !== xm ? xm : mm.length - 1,
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4885` → after: `L4885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4885) · [Before (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4885)

```diff
-         if (this.kD) return;
+         if (this.pk) return;
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4908` → after: `L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4908) · [Before (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4908)

```diff
-         if (!this.kD) {
+         if (!this.pk) {
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4928) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4928)

```diff
-           level: "level" === ww.screen && this.levels.length > 0 ? Kw(this.levels, this.levelIndex, null !== (dw = ww.level.warn) && void 0 !== dw ? dw : null) : null
+           level: "level" === mm.screen && this.levels.length > 0 ? xm(this.levels, this.levelIndex, null !== (Hm = mm.level.warn) && void 0 !== Hm ? Hm : null) : null
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4932` → after: `L4932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4932) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4932)

```diff
-         this.kD = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
+         this.pk = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4964-L4969` → after: `L4964-L4969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4964-L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4964-L4969) · [Before (L4964-L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4964-L4969)

```diff
-     var gK = xw(2303),
-       wo = xw(6077),
-       xo = xw(2579),
-       so = xw(2991),
-       Ko = xw(2071),
-       oo = xw(1446);
+     var Gx = Um(2179),
+       wx = Um(6075),
+       Yx = Um(2438),
+       ix = Um(2888),
+       mA = Um(1968),
+       HA = Um(1361);
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4979` → after: `L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4979) · [Before (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4979)

```diff
-         className: `CdBig ${sw}`,
+         className: `CdBig ${dm}`,
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5009) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5009)

```diff
-           const sw = `+${xw.toLocaleString()}`;
+           const dm = `+${Um.toLocaleString()}`;
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5036-L5037` → after: `L5036-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5036-L5037) · [Before (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5036-L5037)

```diff
-         className: `CdCoin ${dw}`,
-         children: (0, oo.jsx)(so.e, {
+         className: `CdCoin ${Hm}`,
+         children: (0, HA.jsx)(ix.c, {
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5053` → after: `L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5053) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5053)

```diff
-         className: `CdBar ${Kw}`,
+         className: `CdBar ${xm}`,
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5071` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5071) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5071)

```diff
-         className: `CdPips CdPips-${sw}`,
+         className: `CdPips CdPips-${dm}`,
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5086)

```diff
-         className: `CdFStar ${dw}`,
+         className: `CdFStar ${Hm}`,
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5099` → after: `L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5099) · [Before (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5099)

```diff
-         className: `CdStarMini ${sw}`,
+         className: `CdStarMini ${dm}`,
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5132` → after: `L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5132) · [Before (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5132)

```diff
-       Ow && null === Cw.current && (Cw.current = null !== (Hw = null === vw || void 0 === vw ? void 0 : vw.ui) && void 0 !== Hw ? Hw : null);
+       Bm && null === Fm.current && (Fm.current = null !== (hm = null === Dm || void 0 === Dm ? void 0 : Dm.ui) && void 0 !== hm ? hm : null);
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5143` → after: `L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5143) · [Before (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5143)

```diff
-       const Dw = (0, Ko.f)((() => {
+       const km = (0, mA.e)((() => {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5145` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5145) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5145)

```diff
-         ow || (xw(), Cw.current = null, Ww(null !== (ww = null === vw || void 0 === vw ? void 0 : vw.link.takeTicket()) && void 0 !== ww ? ww : null))
+         Am || (Um(), Fm.current = null, Pm(null !== (mm = null === Dm || void 0 === Dm ? void 0 : Dm.link.takeTicket()) && void 0 !== mm ? mm : null))
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148)

```diff
-         className: mw ? `${sw} CdWait` : sw,
+         className: am ? `${dm} CdWait` : dm,
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5175)

```diff
-         className: `CdPill CdPill-${sw} ${Kw}`,
+         className: `CdPill CdPill-${dm} ${xm}`,
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5279` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5279) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5279)

```diff
-                 sw.press(`tab:${dw}`)
+                 dm.press(`tab:${Hm}`)
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5289)

```diff
-               className: `CdBoardRow CdRank${ww.rank}${ww.me?" CdBoardMe":""}`,
+               className: `CdBoardRow CdRank${mm.rank}${mm.me?" CdBoardMe":""}`,
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5311` → after: `L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5311) · [Before (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5311)

```diff
-               children: vw.mine ? `${vw.mine.metres.toLocaleString()} m` : "no run yet"
+               children: Dm.mine ? `${Dm.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5392` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5392) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5392)

```diff
-           "--acc": Ww ? No : xw
+           "--acc": Pm ? NA : Um
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5399` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5399) · [Before (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5399)

```diff
-             colour: Ww ? No : xw
+             colour: Pm ? NA : Um
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5442)

```diff
-               children: ["NEXT: LEVEL ", null !== (dw = ow.campaignNext) && void 0 !== dw ? dw : 1]
+               children: ["NEXT: LEVEL ", null !== (Hm = Am.campaignNext) && void 0 !== Hm ? Hm : 1]
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5449` → after: `L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5449) · [Before (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5449)

```diff
-           }) : `PLAY LEVEL ${null!==(xw=ow.campaignNext)&&void 0!==xw?xw:1}`,
+           }) : `PLAY LEVEL ${null!==(Um=Am.campaignNext)&&void 0!==Um?Um:1}`,
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460)

```diff
-           status: ow.pitOpen ? ow.pitReady ? `${ow.pitReady} READY` : "POWER-UPS" : null !== (Kw = ow.pitNote) && void 0 !== Kw ? Kw : "LOCKED",
+           status: Am.pitOpen ? Am.pitReady ? `${Am.pitReady} READY` : "POWER-UPS" : null !== (xm = Am.pitNote) && void 0 !== xm ? xm : "LOCKED",
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5471` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5471) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5471)

```diff
-           status: ow.todayRank ? `YOU #${ow.todayRank} ${sw[0]}` : "ALL-TIME BEST",
+           status: Am.todayRank ? `YOU #${Am.todayRank} ${dm[0]}` : "ALL-TIME BEST",
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5487)

```diff
-         Ow = null !== (dw = null === vw || void 0 === vw || null === (xw = vw.mine) || void 0 === xw ? void 0 : xw.rank) && void 0 !== dw ? dw : null;
+         Bm = null !== (Hm = null === Dm || void 0 === Dm || null === (Um = Dm.mine) || void 0 === Um ? void 0 : Um.rank) && void 0 !== Hm ? Hm : null;
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5515` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5515) · [Before (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5515)

```diff
-                 text: Kw.best > 0 ? `${Kw.best.toLocaleString()} M` : "SET A BEST!",
+                 text: xm.best > 0 ? `${xm.best.toLocaleString()} M` : "SET A BEST!",
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5562` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5562) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5562)

```diff
-       const vw = null !== (dw = Kw.play) && void 0 !== dw ? dw : null,
+       const Dm = null !== (Hm = xm.play) && void 0 !== Hm ? Hm : null,
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5642` → after: `L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5642) · [Before (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5642)

```diff
-         children: [Ow ? Hw : Sw(!0), (0, oo.jsxs)("div", {
+         children: [Bm ? hm : Lm(!0), (0, HA.jsxs)("div", {
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5655)

```diff
-       const Kw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.rows.slice(0, 3)) && void 0 !== dw ? dw : [],
+       const xm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.rows.slice(0, 3)) && void 0 !== Hm ? Hm : [],
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5680` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5680) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5680)

```diff
-             className: `CdTodayRow${1===ww.rank?" CdTodayFirst":""}${ww.rank<=3?` CdTodayRank${ww.rank}`:""}${ww.me?" CdTodayMe":""}`,
+             className: `CdTodayRow${1===mm.rank?" CdTodayFirst":""}${mm.rank<=3?` CdTodayRank${mm.rank}`:""}${mm.me?" CdTodayMe":""}`,
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5692` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5692) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5692)

```diff
-             className: "CdTodayRow CdTodayMe" + (xw.mine && xw.mine.rank <= 3 ? ` CdTodayRank${xw.mine.rank}` : ""),
+             className: "CdTodayRow CdTodayMe" + (Um.mine && Um.mine.rank <= 3 ? ` CdTodayRank${Um.mine.rank}` : ""),
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5701` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5701) · [Before (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5701)

```diff
-               children: xw.mine ? `${xw.mine.metres.toLocaleString()} m` : "no run yet"
+               children: Um.mine ? `${Um.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5721` → after: `L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5721) · [Before (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5721)

```diff
-         className: `CdQuest${xw?" CdQuestDaily":""}${Kw?" CdQuestDone":""}${sw?" CdQuestExtra":""}`,
+         className: `CdQuest${Um?" CdQuestDaily":""}${xm?" CdQuestDone":""}${dm?" CdQuestExtra":""}`,
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5754` → after: `L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5754) · [Before (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5754)

```diff
-           backgroundImage: `url(${sw})`
+           backgroundImage: `url(${dm})`
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5801) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5801)

```diff
-                 animationDelay: `${Ao[dw]}ms`
+                 animationDelay: `${jA[Hm]}ms`
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5806` → after: `L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5806) · [Before (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5806)

```diff
-                 "--at": `${Kw}ms`
+                 "--at": `${xm}ms`
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5817` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5817) · [Before (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5817)

```diff
-                   animationDelay: `${Kw}ms`
+                   animationDelay: `${xm}ms`
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5825-L5827` → after: `L5825-L5827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5825-L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5825-L5827) · [Before (L5825-L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5825-L5827)

```diff
-                       "--a": `${xw}deg`,
-                       "--d": `${sw}em`,
-                       "--r": `${ow}deg`,
+                       "--a": `${Um}deg`,
+                       "--d": `${dm}em`,
+                       "--r": `${Am}deg`,
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5829` → after: `L5829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5829) · [Before (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5829)

```diff
-                       animationDelay: `${Kw+dw%3*40}ms`
+                       animationDelay: `${xm+Hm%3*40}ms`
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5854` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5854) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5854)

```diff
-           "--land": `${Ao[xw]+jo}ms`
+           "--land": `${jA[Um]+ZA}ms`
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5885` → after: `L5885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5885) · [Before (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5885)

```diff
-       const Ow = Kw.stars >= 3 && null !== (dw = Kw.maxed) && void 0 !== dw ? dw : null,
+       const Bm = xm.stars >= 3 && null !== (Hm = xm.maxed) && void 0 !== Hm ? Hm : null,
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5914` → after: `L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5914) · [Before (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5914)

```diff
-         className: `CdResult CdFin${Ow?" CdStarsMaxed":""}${"new"===Ow?" CdResultMaxed":""}`,
+         className: `CdResult CdFin${Bm?" CdStarsMaxed":""}${"new"===Bm?" CdResultMaxed":""}`,
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5917` → after: `L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5917) · [Before (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5917)

```diff
-           "--badge": `${ho}ms`
+           "--badge": `${CA}ms`
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5943) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5943)

```diff
-             animationDelay: `${Yw}ms`
+             animationDelay: `${Rm}ms`
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5956` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5956) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5956)

```diff
-                   animationDelay: `${ho}ms`
+                   animationDelay: `${CA}ms`
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6124` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6124) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6124)

```diff
-             text: null !== (dw = null !== (xw = null === (sw = ow.gate) || void 0 === sw ? void 0 : sw.head) && void 0 !== xw ? xw : ow.head) && void 0 !== dw ? dw : Ow.text,
+             text: null !== (Hm = null !== (Um = null === (dm = Am.gate) || void 0 === dm ? void 0 : dm.head) && void 0 !== Um ? Um : Am.head) && void 0 !== Hm ? Hm : Bm.text,
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6133` → after: `L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6133) · [Before (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6133)

```diff
-               text: `${ow.metres.toLocaleString()}`,
+               text: `${Am.metres.toLocaleString()}`,
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6196` → after: `L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6196) · [Before (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6196)

```diff
-                 vw.press(`gate:${null!==(ww=null===(dw=ow.gate)||void 0===dw?void 0:dw.fix.id)&&void 0!==ww?ww:""}`)
+                 Dm.press(`gate:${null!==(mm=null===(Hm=Am.gate)||void 0===Hm?void 0:Hm.fix.id)&&void 0!==mm?mm:""}`)
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6271` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6271) · [Before (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6271)

```diff
-             else if (Zo.has(sw.code)) sw.repeat || xw.press(`warn:${dw.choices[ow.current].id}`);
+             else if (yA.has(dm.code)) dm.repeat || Um.press(`warn:${Hm.choices[Am.current].id}`);
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6312)

```diff
-                   xw.press(`warn:${ww.id}`)
+                   Um.press(`warn:${mm.id}`)
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6341` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6341) · [Before (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6341)

```diff
-       return `rgb(${Math.round((xw>>16&255)*dw)}, ${Math.round((xw>>8&255)*dw)}, ${Math.round((255&xw)*dw)})`
+       return `rgb(${Math.round((Um>>16&255)*Hm)}, ${Math.round((Um>>8&255)*Hm)}, ${Math.round((255&Um)*Hm)})`
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6351` → after: `L6351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6351) · [Before (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6351)

```diff
-         Jb: Ow
+         xb: Bm
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6356` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6356) · [Before (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6356)

```diff
-           animationDuration: `${sw}s`
+           animationDuration: `${dm}s`
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6366) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6366)

```diff
-           "--carDashTilt": `${Kw}deg`
+           "--carDashTilt": `${xm}deg`
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6370` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6370) · [Before (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6370)

```diff
-           children: void 0 === Ow ? Ww : (0, oo.jsx)("div", {
+           children: void 0 === Bm ? Pm : (0, HA.jsx)("div", {
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6373` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6373) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6373)

```diff
-               transform: `rotateY(${Ow}deg)`
+               transform: `rotateY(${Bm}deg)`
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6387) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6387)

```diff
-         transform: `translate3d(${sw*xw}px, ${-Kw*xw}px, ${ow*xw}px)`
+         transform: `translate3d(${dm*Um}px, ${-xm*Um}px, ${Am*Um}px)`
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6389-L6390` → after: `L6389-L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6389-L6390) · [Before (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6389-L6390)

```diff
-         width: `${ww}px`,
-         height: `${xw}px`,
+         width: `${mm}px`,
+         height: `${Um}px`,
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6400` → after: `L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6400) · [Before (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6400)

```diff
-           style: Cw(vw, Ow, `translateZ(${Ww/2}px)`, Lo)
+           style: Fm(Dm, Bm, `translateZ(${Pm/2}px)`, WA)
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6402` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6402) · [Before (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6402)

```diff
-           style: Cw(vw, Ow, `rotateY(180deg) translateZ(${Ww/2}px)`, go)
+           style: Fm(Dm, Bm, `rotateY(180deg) translateZ(${Pm/2}px)`, OA)
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6404` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6404) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6404)

```diff
-           style: Cw(Ww, Ow, `rotateY(90deg) translateZ(${vw/2}px)`, wv)
+           style: Fm(Pm, Bm, `rotateY(90deg) translateZ(${Dm/2}px)`, fA)
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6406) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6406)

```diff
-           style: Cw(Ww, Ow, `rotateY(-90deg) translateZ(${vw/2}px)`, dv)
+           style: Fm(Pm, Bm, `rotateY(-90deg) translateZ(${Dm/2}px)`, GA)
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6408` → after: `L6408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6408) · [Before (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6408)

```diff
-           style: Cw(vw, Ww, `rotateX(90deg) translateZ(${Ow/2}px)`, Bo)
+           style: Fm(Dm, Pm, `rotateX(90deg) translateZ(${Bm/2}px)`, VA)
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6410) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6410)

```diff
-           style: Cw(vw, Ww, `rotateX(-90deg) translateZ(${Ow/2}px)`, xv)
+           style: Fm(Dm, Pm, `rotateX(-90deg) translateZ(${Bm/2}px)`, wA)
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6433` → after: `L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6433) · [Before (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6433)

```diff
-         Kw = [Wv([0, -3.2, 0], [7, 1, 9], "#33363b"), Wv([0, -1.4, 0], [8, 2.6, 10], "#868c94"), Wv([-2.6, .9, 0], [3.2, 2, 9.4], dw), Wv([2.6, .9, 0], [3.2, 2, 9.4], dw), Wv([0, 1.2, 0], [2, 2.4, 8], xw), Wv([0, 3, .6], [3.6, 1.4, ww >= 3 ? 5.4 : 4], ww >= 3 ? dw : "#2b2e33"), W … [truncated]
+         xm = [dD([0, -3.2, 0], [7, 1, 9], "#33363b"), dD([0, -1.4, 0], [8, 2.6, 10], "#868c94"), dD([-2.6, .9, 0], [3.2, 2, 9.4], Hm), dD([2.6, .9, 0], [3.2, 2, 9.4], Hm), dD([0, 1.2, 0], [2, 2.4, 8], Um), dD([0, 3, .6], [3.6, 1.4, mm >= 3 ? 5.4 : 4], mm >= 3 ? Hm : "#2b2e33"), d … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6466` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6466) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6466)

```diff
-                 text: `${dw.index+1}/${dw.total}`,
+                 text: `${Hm.index+1}/${Hm.total}`,
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6641` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6641) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6641)

```diff
-         className: `CdUpgrade CdUpgrade-${dw}`,
+         className: `CdUpgrade CdUpgrade-${Hm}`,
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6649` → after: `L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6649) · [Before (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6649)

```diff
-             Jb: "speed" === dw ? void 0 : -58,
+             xb: "speed" === Hm ? void 0 : -58,
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6767) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6767)

```diff
-                 children: [(0, oo.jsx)(cv, {}), " ", xw.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(dw=xw.needs)&&void 0!==dw?dw:xw.index} FIRST`]
+                 children: [(0, HA.jsx)(bD, {}), " ", Um.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(Hm=Um.needs)&&void 0!==Hm?Hm:Um.index} FIRST`]
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6781` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6781) · [Before (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6781)

```diff
-             const ow = (null !== (Kw = xw.stripStart) && void 0 !== Kw ? Kw : 0) + dw;
+             const Am = (null !== (xm = Um.stripStart) && void 0 !== xm ? xm : 0) + Hm;
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6783` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6783) · [Before (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6783)

```diff
-               className: `CdLevelTile${ow===xw.index?" Current":""}${ww.open?"":" Locked"}${ww.open&&ww.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${Am===Um.index?" Current":""}${mm.open?"":" Locked"}${mm.open&&mm.stars>=3?" Maxed":""}`,
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6898-L6900` → after: `L6898-L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6898-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6898-L6900) · [Before (L6898-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6898-L6900)

```diff
-               Kw.current.style.left = Ww(Cw), ow.current.style.left = Ww(Hw + dw.fix), "catch" === dw.phase ? (xw = "Coming", Sw = "TRAIN COMING!") : Cw > dw.zc + 2 ? (xw = "Won", Sw = "YOU BEAT IT!") : ww >= 0 ? (xw = "Lead", Sw = `YOU LEAD ${ww} m`) : (xw = "Behind", Sw = `TRAI … [truncated]
-               const bw = `${xw}:${Sw}`;
-               bw !== Ow && (Ow = bw, sw.current.className = `CdFreight CdFreight${xw}`, vw.current.textContent = Sw)
+               xm.current.style.left = Pm(Fm), Am.current.style.left = Pm(hm + Hm.fix), "catch" === Hm.phase ? (Um = "Coming", Lm = "TRAIN COMING!") : Fm > Hm.zc + 2 ? (Um = "Won", Lm = "YOU BEAT IT!") : mm >= 0 ? (Um = "Lead", Lm = `YOU LEAD ${mm} m`) : (Um = "Behind", Lm = `TRAI … [truncated]
+               const bm = `${Um}:${Lm}`;
+               bm !== Bm && (Bm = bm, dm.current.className = `CdFreight CdFreight${Um}`, Dm.current.textContent = Lm)
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7005) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7005)

```diff
-         className: `CdLanes${Hw?` CdLanes-${Hw}`:""}${sw?" CdLanesOut":""}`,
+         className: `CdLanes${hm?` CdLanes-${hm}`:""}${dm?" CdLanesOut":""}`,
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7010` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7010) · [Before (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7010)

```diff
-               className: `CdLanePip${xw}${ww===ow?" CdLaneMe":""}`
+               className: `CdLanePip${Um}${mm===Am?" CdLaneMe":""}`
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7117` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7117) · [Before (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7117)

```diff
-                 keyLabel: `${sw+1}`,
+                 keyLabel: `${dm+1}`,
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7153` → after: `L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7153) · [Before (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7153)

```diff
-         className: `CdUpgrade CdPerk-${dw.id}`,
+         className: `CdUpgrade CdPerk-${Hm.id}`,
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7165` → after: `L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7165) · [Before (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7165)

```diff
-                 rotate: `${Cw.tilt}deg`
+                 rotate: `${Fm.tilt}deg`
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7180` → after: `L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7180) · [Before (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7180)

```diff
-             children: dw.next ? `Next: ${dw.next}` : dw.now
+             children: Hm.next ? `Next: ${Hm.next}` : Hm.now
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7205` → after: `L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205)

```diff
-     var Jv = xw(77),
+     var KD = Um(65),
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7217` → after: `L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7217) · [Before (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7217)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(dw=xw.step)&&void 0!==dw?dw:0}${sw?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(Hm=Um.step)&&void 0!==Hm?Hm:0}${dm?" CdCopPulse-quiet":""}`,
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7222` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222) · [Before (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222)

```diff
-           className: `CdCopSide CdCopSide-${sw.kind} ${sw.side<0?"CdCopSide-L":"CdCopSide-R"}`
+           className: `CdCopSide CdCopSide-${dm.kind} ${dm.side<0?"CdCopSide-L":"CdCopSide-R"}`
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7235` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235) · [Before (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235)

```diff
-         className: `CdRival CdRival-${xw.kind}${sw?" CdRivalHold":""}`,
+         className: `CdRival CdRival-${Um.kind}${dm?" CdRivalHold":""}`,
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7237` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237) · [Before (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237)

```diff
-           "--hold": `${null!==(dw=xw.hold)&&void 0!==dw?dw:0}`
+           "--hold": `${null!==(Hm=Um.hold)&&void 0!==Hm?Hm:0}`
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239) · [Before (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239)

```diff
-         children: ["cop" === xw.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", xw.who, " ", sw ? "PULL OVER!" : Kw ? "ram" === Kw.kind ? "RAM!" : "BOX-IN!" : "cop" === xw.kind ? `${xw.gap} m behind` : xw.gap >= 0 ? `${xw.gap} m ahead` : `you lead by ${-xw.gap} m`]
+         children: ["cop" === Um.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", Um.who, " ", dm ? "PULL OVER!" : xm ? "ram" === xm.kind ? "RAM!" : "BOX-IN!" : "cop" === Um.kind ? `${Um.gap} m behind` : Um.gap >= 0 ? `${Um.gap} m ahead` : `you lead by ${-Um.gap} m`]
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266) · [Before (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266)

```diff
-                 className: `CdKeyPip${xw}`
+                 className: `CdKeyPip${Um}`
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7272` → after: `L7272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272)

```diff
-                 children: null !== (dw = sw.label) && void 0 !== dw ? dw : "KEY"
+                 children: null !== (Hm = dm.label) && void 0 !== Hm ? Hm : "KEY"
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7276` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276) · [Before (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276)

```diff
-             className: `CdFuel${vw?" CdFuelCrit":Kw<=.25?" CdFuelLow":Kw<=.5&&Kw>.4?" CdFuelHalf":""}${xw.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${Dm?" CdFuelCrit":xm<=.25?" CdFuelLow":xm<=.5&&xm>.4?" CdFuelHalf":""}${Um.fuelFast?" CdFuelFast":""}`,
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7283` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283) · [Before (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283)

```diff
-                 "--p": `${Math.round(100*Kw)}%`
+                 "--p": `${Math.round(100*xm)}%`
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7291` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7291) · [Before (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7291)

```diff
-     var av = xw(2044);
+     var XD = Um(1943);
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7447` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7447) · [Before (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7447)

```diff
-       } = (0, pv.o)(["isTouchScreen"]);
+       } = (0, QD.l)(["isTouchScreen"]);
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7492) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7492)

```diff
-         vw = null !== (dw = xw.finish) && void 0 !== dw ? dw : xw.best;
+         Dm = null !== (Hm = Um.finish) && void 0 !== Hm ? Hm : Um.best;
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7500` → after: `L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7500) · [Before (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7500)

```diff
-           Sw !== dw && Kw.current && (dw = Sw, Kw.current.textContent = Sw.toLocaleString(), Kw.current.dataset.t = Kw.current.textContent, null === (Cw = ow.current) || void 0 === Cw || Cw.style.setProperty("--p", `${Math.min(100,vw>0?Sw/vw*100:0)}%`));
+           Lm !== Hm && xm.current && (Hm = Lm, xm.current.textContent = Lm.toLocaleString(), xm.current.dataset.t = xm.current.textContent, null === (Fm = Am.current) || void 0 === Fm || Fm.style.setProperty("--p", `${Math.min(100,Dm>0?Lm/Dm*100:0)}%`));
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7556` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7556) · [Before (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7556)

```diff
-       const [vw, Ow] = (0, bw.useState)([]), Ww = (0, bw.useRef)(null), [Sw, Cw] = (0, bw.useState)(0), Hw = (0, bw.useRef)(null !== (dw = null === sw || void 0 === sw ? void 0 : sw.id) && void 0 !== dw ? dw : 0);
+       const [Dm, Bm] = (0, bm.useState)([]), Pm = (0, bm.useRef)(null), [Lm, Fm] = (0, bm.useState)(0), hm = (0, bm.useRef)(null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.id) && void 0 !== Hm ? Hm : 0);
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7602` → after: `L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7602) · [Before (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7602)

```diff
-         }, ww.id))), (0, av.d)())]
+         }, mm.id))), (0, XD.e)())]
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7623` → after: `L7623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7623) · [Before (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7623)

```diff
-             transform: `translate(${Ow}px, ${Ww}px) scale(0.5)`,
+             transform: `translate(${Bm}px, ${Pm}px) scale(0.5)`,
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7626` → after: `L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7626) · [Before (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7626)

```diff
-             transform: `translate(${Ow}px, ${Ww-70}px) scale(1.4)`,
+             transform: `translate(${Bm}px, ${Pm-70}px) scale(1.4)`,
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7631` → after: `L7631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7631) · [Before (L7631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7631)

```diff
-             transform: `translate(${Sw}px, ${Cw}px) scale(0.6)`,
+             transform: `translate(${Lm}px, ${Fm}px) scale(0.6)`,
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7702` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7702) · [Before (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7702)

```diff
-         ow = (0, wo.b)(),
+         Am = (0, wx.e)(),
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7746` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7746) · [Before (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7746)

```diff
-             }, `${xw.result.kind}${xw.result.metres}${xw.result.coins}`), sw && (0, oo.jsx)(bv, {
+             }, `${Um.result.kind}${Um.result.metres}${Um.result.coins}`), dm && (0, HA.jsx)(BD, {
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7866` → after: `L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7866) · [Before (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7866)

```diff
-             dw && !(0, xo.isTypingInInput)() && (ww.stopPropagation(), ww.repeat || sw || (0, gK.q)() || ("dir" in dw ? xw.browse(dw.dir, !0) : (xw.press(dw.button), xw.takeTicket())))
+             Hm && !(0, Yx.isTypingInInput)() && (mm.stopPropagation(), mm.repeat || dm || (0, Gx.o)() || ("dir" in Hm ? Um.browse(Hm.dir, !0) : (Um.press(Hm.button), Um.takeTicket())))
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7962` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7962) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7962)

```diff
-           return null !== (ww = Ew) && void 0 !== ww && ww.readDrawnPosition(Kw, Jw) ? Jw[0] - (null !== (dw = null === (xw = ow) || void 0 === xw ? void 0 : xw.shiftAt(Jw[2])) && void 0 !== dw ? dw : 0) : null
+           return null !== (mm = qm) && void 0 !== mm && mm.readDrawnPosition(xm, Xm) ? Xm[0] - (null !== (Hm = null === (Um = Am) || void 0 === Um ? void 0 : Um.shiftAt(Xm[2])) && void 0 !== Hm ? Hm : 0) : null
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7998` → after: `L7998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7998) · [Before (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7998)

```diff
-               null === (dw = Nw) || void 0 === dw || dw.Gb(ww)
+               null === (Hm = Mm) || void 0 === Hm || Hm.Jb(mm)
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8000` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8000) · [Before (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8000)

```diff
-           }), ow.water = Hw, ww.setCrosshairShown(!1), fw = (0, mw.O)((0, bw.createElement)(Lv, {
+           }), Am.water = hm, mm.setCrosshairShown(!1), cm = (0, am.R)((0, bm.createElement)(WD, {
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8067` → after: `L8067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8067) · [Before (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8067)

```diff
-                   return null !== (ww = null === (dw = Yw) || void 0 === dw ? void 0 : dw.freightFront()) && void 0 !== ww ? ww : null
+                   return null !== (mm = null === (Hm = Rm) || void 0 === Hm ? void 0 : Hm.freightFront()) && void 0 !== mm ? mm : null
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8089` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8089) · [Before (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8089)

```diff
-               null === (Aw = Nw) || void 0 === Aw || Aw.Gb(Gw), null === (hw = Pw) || void 0 === hw || hw.Gb(Gw);
+               null === (om = Mm) || void 0 === om || om.Jb(Wm), null === (Jm = Km) || void 0 === Jm || Jm.Jb(Wm);
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8092` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8092) · [Before (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8092)

```diff
-               null === (qw = Pw) || void 0 === qw || qw.Gb(Gw);
+               null === (um = Km) || void 0 === um || um.Jb(Wm);
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8095` → after: `L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8095) · [Before (L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8095)

```diff
-               null === (uw = Nw) || void 0 === uw || uw.setLights(Gw.on, null !== (rw = Gw.shade) && void 0 !== rw ? rw : 1), null === (lw = ow) || void 0 === lw || lw.Gb(Gw);
+               null === (Tm = Mm) || void 0 === Tm || Tm.setLights(Wm.on, null !== (em = Wm.shade) && void 0 !== em ? em : 1), null === (Sm = Am) || void 0 === Sm || Sm.Jb(Wm);
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8098` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8098) · [Before (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8098)

```diff
-               jw.freight(null), null === (kw = Yw) || void 0 === kw || kw.clear(), null === (Qw = Vw) || void 0 === Qw || Qw.clear(), null === (Rw = Iw) || void 0 === Rw || Rw.clear(), null === (zw = ow) || void 0 === zw || zw.Gb(Gw);
+               zm.freight(null), null === (rm = Rm) || void 0 === rm || rm.clear(), null === (gm = sm) || void 0 === gm || gm.clear(), null === (ym = pm) || void 0 === ym || ym.clear(), null === (Em = Am) || void 0 === Em || Em.Jb(Wm);
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8107` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8107) · [Before (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8107)

```diff
-               null === (ew = ow) || void 0 === ew || ew.Gb(Gw)
+               null === (Vm = Am) || void 0 === Vm || Vm.Jb(Wm)
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8110` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8110) · [Before (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8110)

```diff
-         rb: () => {
+         Rb: () => {
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8112` → after: `L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8112) · [Before (L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8112)

```diff
-           null === (ww = Pw) || void 0 === ww || ww.rb()
+           null === (mm = Km) || void 0 === mm || mm.Rb()
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8120` → after: `L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8120) · [Before (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8120)

```diff
-               Tw = Math.abs(xw) > 120 ? Tw : Tw + (Math.max(0, xw) - Tw) * Math.min(1, ww / 120)
+               jm = Math.abs(Um) > 120 ? jm : jm + (Math.max(0, Um) - jm) * Math.min(1, mm / 120)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   65805: (ww, dw, xw) => {
+   66252: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6)

```diff
-       d: () => vw
+       e: () => Dm
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var sw = xw(45832);
+     var dm = Um(46124);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const dw = null !== (ww = this.free.pop()) && void 0 !== ww ? ww : this.count++;
+         const Hm = null !== (mm = this.free.pop()) && void 0 !== mm ? mm : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28-L29)

```diff
-         } = this, Ow = ww * sw.b;
-         ow[Ow] = dw - vw[0], ow[Ow + 1] = xw - vw[1], ow[Ow + 2] = Kw - vw[2], ow[Ow + sw.c] = 0, this.pool.markDirty(ww)
+         } = this, Bm = mm * dm.c;
+         Am[Bm] = Hm - Dm[0], Am[Bm + 1] = Um - Dm[1], Am[Bm + 2] = xm - Dm[2], Am[Bm + dm.g] = 0, this.pool.markDirty(mm)
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32)

```diff
-         this.pool.records[ww * sw.b + sw.c] = 1, this.pool.markDirty(ww)
+         this.pool.records[mm * dm.c + dm.g] = 1, this.pool.markDirty(mm)
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   65834: (ww, dw, xw) => {
+   66272: (mm, Hm, Um) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var vw = xw(65805);
+     var Dm = Um(66252);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L88)

```diff
-         this.api = ww, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new vw.d(ww, {
+         this.api = mm, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Dm.e(mm, {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L94)

```diff
-         if (ww.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ww.id} with < 2 waypoints`);
+         if (mm.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${mm.id} with < 2 waypoints`);
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L96)

```diff
-         if (!dw) return void(this.unshown.has(ww.itemName) || (this.unshown.add(ww.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ww.itemName}"`)));
+         if (!Hm) return void(this.unshown.has(mm.itemName) || (this.unshown.add(mm.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${mm.itemName}"`)));
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L160)

```diff
-         null === (ww = this.pipeVisualizer) || void 0 === ww || ww.vI()
+         null === (mm = this.pipeVisualizer) || void 0 === mm || mm.qN()
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L165)

```diff
-         const Ww = null === (Ow = this.api.Lk(ww)) || void 0 === Ow ? void 0 : Ow.name;
+         const Pm = null === (Bm = this.api.uE(mm)) || void 0 === Bm ? void 0 : Bm.name;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L169)

```diff
-     var bw = xw(65840);
+     var bm = Um(66280);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L186-L187` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L186-L187) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L186-L187)

```diff
-         rb: () => {
-           sw.vI()
+         Rb: () => {
+           dm.qN()
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L194)

```diff
-   65845: (ww, dw, xw) => {
+   66284: (mm, Hm, Um) => {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L196-L198` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196-L198) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196-L198)

```diff
-       c: () => ow,
-       g: () => vw,
-       j: () => Ow
+       e: () => Am,
+       h: () => Dm,
+       i: () => Bm
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L200)

```diff
-     var sw = xw(65849),
+     var dm = Um(66291),
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L216)

```diff
-         const ow = sw.d[dw];
+         const Am = dm.f[Hm];
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L221-L222` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L221-L222) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L221-L222)

```diff
-         } = sw.b[ow];
-         this.Mb({
+         } = dm.c[Am];
+         this.Oh({
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L234)

```diff
-         const Kw = sw.h[dw];
+         const xm = dm.i[Hm];
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L240)

```diff
-             }), null === this.view.reward) this.Mb({
+             }), null === this.view.reward) this.Oh({
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             reward: null !== (ow = this.queued.shift()) && void 0 !== ow ? ow : null
+             reward: null !== (Am = this.queued.shift()) && void 0 !== Am ? Am : null
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L256)

```diff
-           this.rewardTimer = null, this.Mb({
+           this.rewardTimer = null, this.Oh({
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-             reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
+             reward: null !== (mm = this.queued.shift()) && void 0 !== mm ? mm : null
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L266)

```diff
-         this.view = ww, Kw.m.Mb(ow, ww)
+         this.view = mm, xm.l.Oh(Am, mm)
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L270)

```diff
-   65840: (ww, dw, xw) => {
+   66280: (mm, Hm, Um) => {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L274)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L278-L281` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L278-L281) · [Before (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L278-L281)

```diff
-     var Ow = xw(2424),
-       Ww = xw(1878),
-       Sw = xw(5027),
-       Cw = xw(65845);
+     var Bm = Um(2291),
+       Pm = Um(1801),
+       Lm = Um(5e3),
+       Fm = Um(66284);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L289)

```diff
-           !ww || dw || bw || "loading" === Hw || (dw = !0, (0, Ow.h)({
+           !mm || Hm || bm || "loading" === hm || (Hm = !0, (0, Bm.e)({
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L294)

```diff
-         Dw = new Cw.j;
+         km = new Fm.i;
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L298)

```diff
-           xw.e(231).then((() => xw(68352))).then((ww => {
+           Um.e(231).then((() => Um(68746))).then((mm => {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L302)

```diff
-             bw || (Yw = (0, Sw.O)((0, sw.createElement)(dw, {
+             bm || (Rm = (0, Lm.R)((0, dm.createElement)(Hm, {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L306)

```diff
-             bw || (Hw = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ww.f)(ww) ? " (chunk load failed)" : ""), ww))
+             bm || (hm = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Pm.g)(mm) ? " (chunk load failed)" : ""), mm))
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L319)

```diff
-   65849: (ww, dw, xw) => {
+   66291: (mm, Hm, Um) => {
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L321-L323` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321-L323) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321-L323)

```diff
-       b: () => ow,
-       d: () => sw,
-       h: () => Ow,
+       c: () => Am,
+       f: () => dm,
+       i: () => Bm,
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L391)

```diff
-       text: `A free ${Kw} is waiting for you`,
+       text: `A free ${xm} is waiting for you`,
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L395)

```diff
-       text: `Here's your ${Kw}`,
+       text: `Here's your ${xm}`,
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L402)

```diff
-     sw.flatMap((ww => [...ow[ww].steps.map((dw => `${ww}:${dw.key}`)), `${ww}:done`]))
+     dm.flatMap((mm => [...Am[mm].steps.map((Hm => `${mm}:${Hm.key}`)), `${mm}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   65845: (ww, dw, xw) => {
+   66284: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6-L8)

```diff
-       c: () => ow,
-       g: () => vw,
-       j: () => Ow
+       e: () => Am,
+       h: () => Dm,
+       i: () => Bm
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10)

```diff
-     var sw = xw(65849),
+     var dm = Um(66291),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26)

```diff
-         const ow = sw.d[dw];
+         const Am = dm.f[Hm];
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32)

```diff
-         } = sw.b[ow];
-         this.Mb({
+         } = dm.c[Am];
+         this.Oh({
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const Kw = sw.h[dw];
+         const xm = dm.i[Hm];
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.Mb({
+             }), null === this.view.reward) this.Oh({
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (ow = this.queued.shift()) && void 0 !== ow ? ow : null
+             reward: null !== (Am = this.queued.shift()) && void 0 !== Am ? Am : null
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.Mb({
+           this.rewardTimer = null, this.Oh({
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (ww = this.queued.shift()) && void 0 !== ww ? ww : null
+             reward: null !== (mm = this.queued.shift()) && void 0 !== mm ? mm : null
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = ww, Kw.m.Mb(ow, ww)
+         this.view = mm, xm.l.Oh(Am, mm)
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   65840: (ww, dw, xw) => {
+   66280: (mm, Hm, Um) => {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var sw = xw(66);
+     var dm = Um(50);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var Ow = xw(2424),
-       Ww = xw(1878),
-       Sw = xw(5027),
-       Cw = xw(65845);
+     var Bm = Um(2291),
+       Pm = Um(1801),
+       Lm = Um(5e3),
+       Fm = Um(66284);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !ww || dw || bw || "loading" === Hw || (dw = !0, (0, Ow.h)({
+           !mm || Hm || bm || "loading" === hm || (Hm = !0, (0, Bm.e)({
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104)

```diff
-         Dw = new Cw.j;
+         km = new Fm.i;
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           xw.e(231).then((() => xw(68352))).then((ww => {
+           Um.e(231).then((() => Um(68746))).then((mm => {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             bw || (Yw = (0, Sw.O)((0, sw.createElement)(dw, {
+             bm || (Rm = (0, Lm.R)((0, dm.createElement)(Hm, {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116)

```diff
-             bw || (Hw = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Ww.f)(ww) ? " (chunk load failed)" : ""), ww))
+             bm || (hm = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Pm.g)(mm) ? " (chunk load failed)" : ""), mm))
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   65849: (ww, dw, xw) => {
+   66291: (mm, Hm, Um) => {
```
