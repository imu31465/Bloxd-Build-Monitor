# Changed — Bundle Modifications Report (Part 023 / 145)

- **Updated at**: `2026-12-17T02:47 JST`
- **Part**: `23 / 145` (**441** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (kqlyxh.90a31328 → awn0ps.888c7eee · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (2862 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 2738. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26501` → after: `L25708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25708) · [Before (L26501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26501)

```diff
-               clip: this.clip(pI.clip, `${iI}.clip`),
+               clip: this.clip(Fw.clip, `${Uw}.clip`),
```

#### 2739. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26503` → after: `L25710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25710) · [Before (L26503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26503)

```diff
-               strideBlocks: uI(pI.stride, `${iI}.stride`)
+               strideBlocks: Kw(Fw.stride, `${Uw}.stride`)
```

#### 2740. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26510-L26513` → after: `L25717-L25720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25717-L25720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25717-L25720) · [Before (L26510-L26513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26510-L26513)

```diff
-         if (void 0 !== pI.stride) throw new wI(`${iI}: give each blend clip its own stride`);
-         if (void 0 === pI.blend) throw new wI(`${iI}: needs a "clip" or a "blend"`);
-         const gI = PI(pI.blend, `${iI}.blend`);
-         DI(gI, ["input", "clips"], `${iI}.blend`);
+         if (void 0 !== Fw.stride) throw new ow(`${Uw}: give each blend clip its own stride`);
+         if (void 0 === Fw.blend) throw new ow(`${Uw}: needs a "clip" or a "blend"`);
+         const pw = hw(Fw.blend, `${Uw}.blend`);
+         Ew(pw, ["input", "clips"], `${Uw}.blend`);
```

#### 2741. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26515-L26516` → after: `L25722-L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25722-L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25722-L25723) · [Before (L26515-L26516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26515-L26516)

```diff
-         if (!Array.isArray(xI) || 0 === xI.length || xI.length > 16) throw new wI(`${iI}.blend.clips must list 1-16 clips`);
-         const kI = xI.map(((II, JI) => this.compileBlendChild(II, `${iI}.blend.clips[${JI}]`)));
+         if (!Array.isArray(tw) || 0 === tw.length || tw.length > 16) throw new ow(`${Uw}.blend.clips must list 1-16 clips`);
+         const ew = tw.map(((ww, Pw) => this.compileBlendChild(ww, `${Uw}.blend.clips[${Pw}]`)));
```

#### 2742. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26518` → after: `L25725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25725) · [Before (L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26518)

```diff
-           if (kI[MI].at <= kI[MI - 1].at) throw new wI(`${iI}.blend.clips must be in increasing "at" order`);
+           if (ew[Lw].at <= ew[Lw - 1].at) throw new ow(`${Uw}.blend.clips must be in increasing "at" order`);
```

#### 2743. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26522` → after: `L25729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25729) · [Before (L26522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26522)

```diff
-           blendInput: this.input(gI.input, `${iI}.blend.input`),
+           blendInput: this.input(pw.input, `${Uw}.blend.input`),
```

#### 2744. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26533-L26534` → after: `L25740-L25741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25740-L25741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25740-L25741) · [Before (L26533-L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26533-L26534)

```diff
-         if (Array.isArray(II) && (II.length < 2 || II.length > 3)) throw new wI(`${JI} must be [clip, at] or [clip, at, stride]`);
-         if (DI(iI, ["clip", "at", "stride"], JI), "number" !== typeof iI.at) throw new wI(`${JI}.at must be a number`);
+         if (Array.isArray(ww) && (ww.length < 2 || ww.length > 3)) throw new ow(`${Pw} must be [clip, at] or [clip, at, stride]`);
+         if (Ew(Uw, ["clip", "at", "stride"], Pw), "number" !== typeof Uw.at) throw new ow(`${Pw}.at must be a number`);
```

#### 2745. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26536-L26538` → after: `L25743-L25745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25743-L25745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25743-L25745) · [Before (L26536-L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26536-L26538)

```diff
-           clip: this.clip(iI.clip, `${JI}.clip`),
-           at: eI(iI.at, 0, -1e6, ZI, `${JI}.at`),
-           strideBlocks: uI(iI.stride, `${JI}.stride`)
+           clip: this.clip(Uw.clip, `${Pw}.clip`),
+           at: Qw(Uw.at, 0, -1e6, aw, `${Pw}.at`),
+           strideBlocks: Kw(Uw.stride, `${Pw}.stride`)
```

#### 2746. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26547-L26548` → after: `L25754-L25755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25754-L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25754-L25755) · [Before (L26547-L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26547-L26548)

```diff
-           const II = `actions.${rI}`;
-           if (!yI.test(rI)) throw new wI(`${II}: action names must be identifiers`);
+           const ww = `actions.${Dw}`;
+           if (!lw.test(Dw)) throw new ow(`${ww}: action names must be identifiers`);
```

#### 2747. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26551-L26552` → after: `L25758-L25759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25758-L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25758-L25759) · [Before (L26551-L26552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26551-L26552)

```diff
-           const mI = this.clip(iI.clip, `${II}.clip`);
-           if (EI.l.has(rI) && mI.clip.loop !== HI.i.Once) throw new wI(`${II}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
+           const uw = this.clip(Uw.clip, `${ww}.clip`);
+           if (jw.k.has(Dw) && uw.clip.loop !== Ww.g.Once) throw new ow(`${ww}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
```

#### 2748. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26556-L26559` → after: `L25763-L25766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25763-L25766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25763-L25766) · [Before (L26556-L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26556-L26559)

```diff
-             mode: void 0 === iI.mode ? EI.j.Override : xI(iI.mode, `${II}.mode`),
-             bones: kI(iI.bones, `${II}.bones`),
-             fadeInSeconds: eI(iI.fadeIn, .1, 0, 10, `${II}.fadeIn`),
-             fadeOutSeconds: eI(iI.fadeOut, .1, 0, 10, `${II}.fadeOut`)
+             mode: void 0 === Uw.mode ? jw.j.Override : tw(Uw.mode, `${ww}.mode`),
+             bones: ew(Uw.bones, `${ww}.bones`),
+             fadeInSeconds: Qw(Uw.fadeIn, .1, 0, 10, `${ww}.fadeIn`),
+             fadeOutSeconds: Qw(Uw.fadeOut, .1, 0, 10, `${ww}.fadeOut`)
```

#### 2749. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26565-L26568` → after: `L25772-L25775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25772-L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25772-L25775) · [Before (L26565-L26568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26565-L26568)

```diff
-         if ("string" !== typeof II || 0 === II.length) throw new wI(`${JI} must name a clip`);
-         const iI = (0, LI.f)(this.options.pools, II);
-         if ("ambiguous" === iI) throw new wI(`${JI}: several clips are called "${II}"; use the full animation name`);
-         if ("noClip" === iI) throw new wI(`${JI}: no clip named "${II}"`);
+         if ("string" !== typeof ww || 0 === ww.length) throw new ow(`${Pw} must name a clip`);
+         const Uw = (0, Zw.k)(this.options.pools, ww);
+         if ("ambiguous" === Uw) throw new ow(`${Pw}: several clips are called "${ww}"; use the full animation name`);
+         if ("noClip" === Uw) throw new ow(`${Pw}: no clip named "${ww}"`);
```

#### 2750. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26572-L26573` → after: `L25779-L25780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25779-L25780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25779-L25780) · [Before (L26572-L26573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26572-L26573)

```diff
-         const iI = "string" === typeof II ? qI.g.get(II) : void 0;
-         if (void 0 === iI) throw new wI(`${JI} must be one of ${[...qI.g.keys()].join(", ")}`);
+         const Uw = "string" === typeof ww ? nw.c.get(ww) : void 0;
+         if (void 0 === Uw) throw new ow(`${Pw} must be one of ${[...nw.c.keys()].join(", ")}`);
```

#### 2751. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26578` → after: `L25785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25785) · [Before (L26578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26578)

```diff
-         if (void 0 === iI) throw new wI(`${JI} must name an engine input or one of the binding's inputs`);
+         if (void 0 === Uw) throw new ow(`${Pw} must name an engine input or one of the binding's inputs`);
```

#### 2752. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26592` → after: `L25799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25799) · [Before (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26592)

```diff
-     var NI = iI(45665);
+     var mw = Uw(45102);
```

#### 2753. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26598` → after: `L25805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25805) · [Before (L26598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26598)

```diff
-       jI = new Set([...pI.m, ...rI.l, "crouching"]),
+       iw = new Set([...Fw.n, ...Dw.i, "crouching"]),
```

#### 2754. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26600-L26601` → after: `L25807-L25808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25807-L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25807-L25808) · [Before (L26600-L26601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26600-L26601)

```diff
-       fI = new Set(mI.b),
-       sI = new Set([...pI.q.filter((II => !GI.has(II))), ...fI]),
+       xw = new Set(uw.c),
+       Gw = new Set([...Fw.p.filter((ww => !Sw.has(ww))), ...xw]),
```

#### 2755. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26607` → after: `L25814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25814) · [Before (L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26607)

```diff
-       }(II) ? oI : jI
+       }(ww) ? kw : iw
```

#### 2756. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26613` → after: `L25820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25820) · [Before (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26613)

```diff
-         pI = iI ? tI : sI,
+         Fw = Uw ? vw : Gw,
```

#### 2757. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26625-L26626` → after: `L25832-L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25832-L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25832-L25833) · [Before (L26625-L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26625-L26626)

```diff
-       if (!iI && (EI.length > AI || gI > VI)) return mI("animations", `${EI.length} files and ${gI} characters, over the ${AI} file or ${VI} character limit`), {
-         pool: new LI.c([]),
+       if (!Uw && (jw.length > fw || pw > Bw)) return uw("animations", `${jw.length} files and ${pw} characters, over the ${fw} file or ${Bw} character limit`), {
+         pool: new Zw.d([]),
```

#### 2758. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26645` → after: `L25852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25852) · [Before (L26645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26645)

```diff
-           void 0 !== II && (uI.has(II) ? mI(DI, `${II} already has a clip file, ${uI.get(II).name}`) : uI.set(II, {
+           void 0 !== ww && (Kw.has(ww) ? uw(Ew, `${ww} already has a clip file, ${Kw.get(ww).name}`) : Kw.set(ww, {
```

#### 2759. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26651` → after: `L25858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25858) · [Before (L26651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26651)

```diff
-           null === II ? mI(DI, 'has no target: set "target" to the mob or vehicle it animates') : GI.has(II) && !iI ? mI(DI, `packs can't animate ${II}`) : pI.has(II) ? MI.has(II) ? mI(DI, `${II} already has a binding, in ${MI.get(II).name}`) : MI.set(II, {
+           null === ww ? uw(Ew, 'has no target: set "target" to the mob or vehicle it animates') : Sw.has(ww) && !Uw ? uw(Ew, `packs can't animate ${ww}`) : Fw.has(ww) ? Lw.has(ww) ? uw(Ew, `${ww} already has a binding, in ${Lw.get(ww).name}`) : Lw.set(ww, {
```

#### 2760. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26654` → after: `L25861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25861) · [Before (L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26654)

```diff
-           }) : mI(DI, `${II} isn't a mob or vehicle packs can animate`)
+           }) : uw(Ew, `${ww} isn't a mob or vehicle packs can animate`)
```

#### 2761. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26663` → after: `L25870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25870) · [Before (L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26663)

```diff
-         eI = new LI.c(wI, (II => kI.has(II)));
+         Qw = new Zw.d(ow, (ww => ew.has(ww)));
```

#### 2762. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26668` → after: `L25875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25875) · [Before (L26668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26668)

```diff
-         pool: new LI.c([XI])
+         pool: new Zw.d([gw])
```

#### 2763. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26708` → after: `L25915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25915) · [Before (L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26708)

```diff
-         diagnostics: [RI(rI.file, `${iI} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [Vw(Dw.file, `${Uw} has no built-in animation to play these clips: add a binding for it`)]
```

#### 2764. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26710` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25917) · [Before (L26710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26710)

```diff
-       const gI = cI(EI.text, `${rI.file} in the built-in ${iI} animation`, {
+       const pw = dw(jw.text, `${Dw.file} in the built-in ${Uw} animation`, {
```

#### 2765. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26715` → after: `L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25922) · [Before (L26715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26715)

```diff
-       const wI = [...(0, NI.f)(gI.binding)];
+       const ow = [...(0, mw.d)(pw.binding)];
```

#### 2766. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26726` → after: `L25933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25933) · [Before (L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26726)

```diff
-           return (0, LI.e)(JI.id)
+           return (0, Zw.h)(Pw.id)
```

#### 2767. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26730` → after: `L25937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25937) · [Before (L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26730)

```diff
-           diagnostics: [...gI.diagnostics, RI(rI.file, `none of its clips replaces one the ${iI} plays (${[...II].join(", ")}): they play only by name`)]
+           diagnostics: [...pw.diagnostics, Vw(Dw.file, `none of its clips replaces one the ${Uw} plays (${[...ww].join(", ")}): they play only by name`)]
```

#### 2768. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26744` → after: `L25951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25951) · [Before (L26744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26744)

```diff
-   45665: (II, JI, iI) => {
+   45102: (ww, Pw, Uw) => {
```

#### 2769. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26750` → after: `L25957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25957) · [Before (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26750)

```diff
-     var pI = iI(45637);
+     var Fw = Uw(45072);
```

#### 2770. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26755` → after: `L25962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25962) · [Before (L26755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26755)

```diff
-           return this.mask(II.bones, `layer "${II.name}"`)
+           return this.mask(ww.bones, `layer "${ww.name}"`)
```

#### 2771. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26758` → after: `L25965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25965) · [Before (L26758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26758)

```diff
-         for (const pI of II.actions.values()) this.boneIndices(pI.clip.clip), iI.set(pI.name, this.mask(pI.bones, `action "${pI.name}"`));
+         for (const Fw of ww.actions.values()) this.boneIndices(Fw.clip.clip), Uw.set(Fw.name, this.mask(Fw.bones, `action "${Fw.name}"`));
```

#### 2772. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26773` → after: `L25980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25980) · [Before (L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26773)

```diff
-           this.animatesRig ||= II.bones.some((II => this.rig.namesBone(II.name))), iI.length > 0 && this.warn(`${II.id} animates bones ${this.rig.id} does not have: ${iI.map((II=>II.name)).join(", ")}`), this.boneIndicesByClip.set(II, JI)
+           this.animatesRig ||= ww.bones.some((ww => this.rig.namesBone(ww.name))), Uw.length > 0 && this.warn(`${ww.id} animates bones ${this.rig.id} does not have: ${Uw.map((ww=>ww.name)).join(", ")}`), this.boneIndicesByClip.set(ww, Pw)
```

#### 2773. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26782` → after: `L25989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L25989) · [Before (L26782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26782)

```diff
-           II < 0 ? (this.missing.add(pI), this.warn(`${JI} masks bone ${pI}, which ${this.rig.id} does not have`)) : iI[II] = 1
+           ww < 0 ? (this.missing.add(Fw), this.warn(`${Pw} masks bone ${Fw}, which ${this.rig.id} does not have`)) : Uw[ww] = 1
```

#### 2774. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26821` → after: `L26028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26028) · [Before (L26821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26821)

```diff
-         for (const II of null !== (JI = null === iI || void 0 === iI ? void 0 : iI.children) && void 0 !== JI ? JI : []) {
+         for (const ww of null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.children) && void 0 !== Pw ? Pw : []) {
```

#### 2775. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26827` → after: `L26034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26034) · [Before (L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26827)

```diff
-   45671: (II, JI, iI) => {
+   45109: (ww, Pw, Uw) => {
```

#### 2776. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26831-L26834` → after: `L26038-L26041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26038-L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26038-L26041) · [Before (L26831-L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26831-L26834)

```diff
-     var pI = iI(45674),
-       rI = iI(45637),
-       mI = iI(45257),
-       EI = iI(45646);
+     var Fw = Uw(45114),
+       Dw = Uw(45072),
+       uw = Uw(44700),
+       jw = Uw(45081);
```

#### 2777. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26842` → after: `L26049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26049) · [Before (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26842)

```diff
-           null !== JI ? (pI.push(mI), rI.push(JI)) : console.warn(`${II.id} animates ${mI.name}, which the model has no node for`)
+           null !== Pw ? (Fw.push(uw), Dw.push(Pw)) : console.warn(`${ww.id} animates ${uw.name}, which the model has no node for`)
```

#### 2778. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26850` → after: `L26057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26057) · [Before (L26850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26850)

```diff
-           (0, mI.d)(II.x, II.y, II.z, II.w, gI), this.restEuler.set(gI, 3 * EI)
+           (0, uw.e)(ww.x, ww.y, ww.z, ww.w, pw), this.restEuler.set(pw, 3 * jw)
```

#### 2779. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26853` → after: `L26060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26060) · [Before (L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26853)

```diff
-           queries: new Float64Array(EI.i.Count),
+           queries: new Float64Array(jw.f.Count),
```

#### 2780. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26882-L26884` → after: `L26089-L26091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26089-L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26089-L26091) · [Before (L26882-L26884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26882-L26884)

```diff
-         } = this, DI = (0, pI.h)(iI, II);
-         gI.queries[EI.i.AnimTime] = DI, gI.queries[EI.i.LifeTime] = II;
-         const LI = iI.loop === rI.i.Loop,
+         } = this, Ew = (0, Fw.g)(Uw, ww);
+         pw.queries[jw.f.AnimTime] = Ew, pw.queries[jw.f.LifeTime] = ww;
+         const Zw = Uw.loop === Dw.g.Loop,
```

#### 2781. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26892` → after: `L26099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26099) · [Before (L26892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26892)

```diff
-           if (null !== II && (XI ? wI.fill(0) : (0, pI.l)(II, DI, LI, gI, wI), (0, mI.i)(uI[HI] + JI * wI[0], uI[HI + 1] + JI * wI[1], uI[HI + 2] + JI * wI[2], this.trigs[rI], MI), xI.set(MI, 4 * rI)), null !== iI) {
+           if (null !== ww && (gw ? ow.fill(0) : (0, Fw.h)(ww, Ew, Zw, pw, ow), (0, uw.j)(Kw[Ww] + Pw * ow[0], Kw[Ww + 1] + Pw * ow[1], Kw[Ww + 2] + Pw * ow[2], this.trigs[Dw], Lw), tw.set(Lw, 4 * Dw)), null !== Uw) {
```

#### 2782. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26896` → after: `L26103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26103) · [Before (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26896)

```diff
-             XI ? wI.fill(0) : (0, pI.l)(iI, DI, LI, gI, wI);
+             gw ? ow.fill(0) : (0, Fw.h)(Uw, Ew, Zw, pw, ow);
```

#### 2783. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26904` → after: `L26111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26111) · [Before (L26904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26904)

```diff
-             XI ? wI.fill(1) : (0, pI.l)(EI, DI, LI, gI, wI), eI[HI] = II.x * (1 + JI * (wI[0] - 1)), eI[HI + 1] = II.y * (1 + JI * (wI[1] - 1)), eI[HI + 2] = II.z * (1 + JI * (wI[2] - 1))
+             gw ? ow.fill(1) : (0, Fw.h)(jw, Ew, Zw, pw, ow), Qw[Ww] = ww.x * (1 + Pw * (ow[0] - 1)), Qw[Ww + 1] = ww.y * (1 + Pw * (ow[1] - 1)), Qw[Ww + 2] = ww.z * (1 + Pw * (ow[2] - 1))
```

#### 2784. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26910` → after: `L26117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26117) · [Before (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26910)

```diff
-   45628: (II, JI, iI) => {
+   45069: (ww, Pw, Uw) => {
```

#### 2785. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26912` → after: `L26119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26119) · [Before (L26912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26912)

```diff
-       e: () => eI,
+       c: () => Qw,
```

#### 2786. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26914-L26915` → after: `L26121-L26122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26121-L26122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26121-L26122) · [Before (L26914-L26915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26914-L26915)

```diff
-       i: () => ZI,
-       m: () => yI,
+       j: () => aw,
+       n: () => lw,
```

#### 2787. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26918` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26125) · [Before (L26918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26918)

```diff
-       x: () => XI
+       w: () => gw
```

#### 2788. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26920-L26921` → after: `L26127-L26128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26127-L26128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26127-L26128) · [Before (L26920-L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26920-L26921)

```diff
-     var pI = iI(45637),
-       rI = iI(45646);
+     var Fw = Uw(45072),
+       Dw = Uw(45081);
```

#### 2789. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26927` → after: `L26134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26134) · [Before (L26927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26927)

```diff
-       return "" === II || "0" === II || II.length > rI.e ? II : mI.test(II) ? (-parseFloat(II)).toString() : function(II, JI) {
+       return "" === ww || "0" === ww || ww.length > Dw.e ? ww : uw.test(ww) ? (-parseFloat(ww)).toString() : function(ww, Pw) {
```

#### 2790. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26948` → after: `L26155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26155) · [Before (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26948)

```diff
-         if (-1 === pI) return II.includes("=") ? `${II};${JI("")}` : JI(II);
+         if (-1 === Fw) return ww.includes("=") ? `${ww};${Pw("")}` : Pw(ww);
```

#### 2791. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26951` → after: `L26158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26158) · [Before (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L26951)

```diff
-         return mI.includes("=") ? `${II};${JI("")}` : `${rI};${JI(mI)}`
+         return uw.includes("=") ? `${ww};${Pw("")}` : `${Dw};${Pw(uw)}`
```

#### 2792. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27005` → after: `L26212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26212) · [Before (L27005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27005)

```diff
-       if (!(iI >= 0 && iI <= PI)) throw new eI(`${JI}: keyframe time "${II}" must be a number of seconds from 0 to ${PI}`);
+       if (!(Uw >= 0 && Uw <= hw)) throw new Qw(`${Pw}: keyframe time "${ww}" must be a number of seconds from 0 to ${hw}`);
```

#### 2793. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27013` → after: `L26220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26220) · [Before (L27013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27013)

```diff
-       throw new eI(`${JI}: lerp_mode ${JSON.stringify(iI)} is not supported (linear or catmullrom)`)
+       throw new Qw(`${Pw}: lerp_mode ${JSON.stringify(Uw)} is not supported (linear or catmullrom)`)
```

#### 2794. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27023` → after: `L26230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26230) · [Before (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27023)

```diff
-         if (rI && !EI && mI.push(qI(rI, JI, iI)), 0 === mI.length) throw new eI(`${iI}: a keyframe needs "post" and optionally "pre"`);
+         if (Dw && !jw && uw.push(nw(Dw, Pw, Uw)), 0 === uw.length) throw new Qw(`${Uw}: a keyframe needs "post" and optionally "pre"`);
```

#### 2795. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27033` → after: `L26240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26240) · [Before (L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27033)

```diff
-           case pI.g.Position:
+           case Fw.e.Position:
```

#### 2796. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27035` → after: `L26242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26242) · [Before (L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27035)

```diff
-           case pI.g.Rotation:
+           case Fw.e.Rotation:
```

#### 2797. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27037` → after: `L26244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26244) · [Before (L27037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27037)

```diff
-           case pI.g.Scale:
+           case Fw.e.Scale:
```

#### 2798. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27042` → after: `L26249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26249) · [Before (L27042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27042)

```diff
-           if ("number" !== typeof iI && "string" !== typeof iI) throw new eI(`${JI}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof Uw && "string" !== typeof Uw) throw new Qw(`${Pw}: vector elements must be numbers or Molang strings`);
```

#### 2799. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27047` → after: `L26254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26254) · [Before (L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27047)

```diff
-         if (3 !== II.length) throw new eI(`${JI}: vectors must have 1 or 3 elements`);
+         if (3 !== ww.length) throw new Qw(`${Pw}: vectors must have 1 or 3 elements`);
```

#### 2800. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27050` → after: `L26257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26257) · [Before (L27050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27050)

```diff
-       throw new eI(`${iI}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new Qw(`${Uw}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 2801. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27054` → after: `L26261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26261) · [Before (L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27054)

```diff
-       return "number" === typeof II ? 0 === II ? 0 : -II : wI(II)
+       return "number" === typeof ww ? 0 === ww ? 0 : -ww : ow(ww)
```

#### 2802. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27075` → after: `L26282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26282) · [Before (L27075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27075)

```diff
-   45609: (II, JI, iI) => {
+   45049: (ww, Pw, Uw) => {
```

#### 2803. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27183` → after: `L26390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26390) · [Before (L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27183)

```diff
-     var ri = iI(45615);
+     var DU = Uw(45053);
```

#### 2804. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27293` → after: `L26500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26500) · [Before (L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27293)

```diff
-       return Ei ??= (0, ri.k)(mi, "builtIn"), Ei
+       return jU ??= (0, DU.l)(uU, "builtIn"), jU
```

#### 2805. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27296` → after: `L26503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26503) · [Before (L27296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27296)

```diff
-   45646: (II, JI, iI) => {
+   45081: (ww, Pw, Uw) => {
```

#### 2806. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27372-L27374` → after: `L26579-L26581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26579-L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26579-L26581) · [Before (L27372-L27374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27372-L27374)

```diff
-       i: () => oI,
-       m: () => OI,
-       q: () => SI
+       f: () => kw,
+       j: () => Tw,
+       k: () => Cw
```

#### 2807. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27376` → after: `L26583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26583) · [Before (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27376)

```diff
-     var rI = iI(45257);
+     var Dw = Uw(44700);
```

#### 2808. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27403` → after: `L26610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26610) · [Before (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27403)

```diff
-         in_out_quad: II => II < .5 ? 2 * II * II : (4 - 2 * II) * II - 1,
+         in_out_quad: ww => ww < .5 ? 2 * ww * ww : (4 - 2 * ww) * ww - 1,
```

#### 2809. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27406` → after: `L26613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26613) · [Before (L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27406)

```diff
-         in_out_cubic: II => II < .5 ? 4 * II * II * II : (II - 1) * (2 * II - 2) * (2 * II - 2) + 1,
+         in_out_cubic: ww => ww < .5 ? 4 * ww * ww * ww : (ww - 1) * (2 * ww - 2) * (2 * ww - 2) + 1,
```

#### 2810. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27409` → after: `L26616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26616) · [Before (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27409)

```diff
-         in_out_quart: II => II < .5 ? 8 * II * II * II * II : 1 - 8 * (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_out_quart: ww => ww < .5 ? 8 * ww * ww * ww * ww : 1 - 8 * (ww - 1) * (ww - 1) * (ww - 1) * (ww - 1),
```

#### 2811. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27412` → after: `L26619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26619) · [Before (L27412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27412)

```diff
-         in_out_quint: II => II < .5 ? 16 * II * II * II * II * II : 1 + 16 * (II - 1) * (II - 1) * (II - 1) * (II - 1) * (II - 1),
+         in_out_quint: ww => ww < .5 ? 16 * ww * ww * ww * ww * ww : 1 + 16 * (ww - 1) * (ww - 1) * (ww - 1) * (ww - 1) * (ww - 1),
```

#### 2812. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27415` → after: `L26622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26622) · [Before (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27415)

```diff
-         in_out_expo: II => 0 === II || 1 === II ? II : 2 * II < 1 ? .5 * 2 ** (10 * (2 * II - 1)) : .5 * (2 - 2 ** (-10 * (2 * II - 1))),
+         in_out_expo: ww => 0 === ww || 1 === ww ? ww : 2 * ww < 1 ? .5 * 2 ** (10 * (2 * ww - 1)) : .5 * (2 - 2 ** (-10 * (2 * ww - 1))),
```

#### 2813. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27432-L27433` → after: `L26639-L26640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26639-L26640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26639-L26640) · [Before (L27432-L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27432-L27433)

```diff
-         in_elastic: II => 0 === II || 1 === II ? II : -(2 ** (10 * (II - 1))) * wI(II - 1, .7),
-         out_elastic: II => 0 === II || 1 === II ? II : 2 ** (2 * II * -10) * wI(2 * II, .7) + 1,
+         in_elastic: ww => 0 === ww || 1 === ww ? ww : -(2 ** (10 * (ww - 1))) * ow(ww - 1, .7),
+         out_elastic: ww => 0 === ww || 1 === ww ? ww : 2 ** (2 * ww * -10) * ow(2 * ww, .7) + 1,
```

#### 2814. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27475-L27476` → after: `L26682-L26683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26682-L26683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26682-L26683) · [Before (L27475-L27476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27475-L27476)

```diff
-           const pI = II > iI ? iI : II;
-           return pI < JI ? JI : pI
+           const Fw = ww > Uw ? Uw : ww;
+           return Fw < Pw ? Pw : Fw
```

#### 2815. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27505` → after: `L26712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26712) · [Before (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27505)

```diff
-           return [`ease_${JI}`, JI.includes("elastic") || JI.includes("bounce") ? DI(pI, 2) : pI]
+           return [`ease_${Pw}`, Pw.includes("elastic") || Pw.includes("bounce") ? Ew(Fw, 2) : Fw]
```

#### 2816. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27600` → after: `L26807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26807) · [Before (L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27600)

```diff
-             if (pI < II.length && NI.test(II[pI])) throw new bI(`malformed number '${II.slice(iI,pI+1)}'`, iI);
+             if (Fw < ww.length && mw.test(ww[Fw])) throw new zw(`malformed number '${ww.slice(Uw,Fw+1)}'`, Uw);
```

#### 2817. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27618` → after: `L26825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26825) · [Before (L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27618)

```diff
-           if (void 0 === EI) throw new bI(`unexpected character '${pI}'`, iI);
+           if (void 0 === jw) throw new zw(`unexpected character '${Fw}'`, Uw);
```

#### 2818. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27633` → after: `L26840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26840) · [Before (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27633)

```diff
-       jI = II => II.kind === VI.End ? "end of expression" : `'${II.text}'`;
+       iw = ww => ww.kind === Bw.End ? "end of expression" : `'${ww.text}'`;
```

#### 2819. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27683` → after: `L26890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26890) · [Before (L27683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27683)

```diff
-         if (this.depth--, null !== II.constant) return HI(II.constant) ? JI : iI;
+         if (this.depth--, null !== ww.constant) return Ww(ww.constant) ? Pw : Uw;
```

#### 2820. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27698` → after: `L26905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26905) · [Before (L27698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27698)

```diff
-             gI = null !== (iI = pI(rI.text, JI, EI)) && void 0 !== iI ? iI : ZI(rI.text, JI.evaluate, EI.evaluate);
+             pw = null !== (Uw = Fw(Dw.text, Pw, jw)) && void 0 !== Uw ? Uw : aw(Dw.text, Pw.evaluate, jw.evaluate);
```

#### 2821. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27719` → after: `L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26926) · [Before (L27719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27719)

```diff
-         throw new bI(`expected an expression but found ${jI(II)}`, II.offset)
+         throw new zw(`expected an expression but found ${iw(ww)}`, ww.offset)
```

#### 2822. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27727` → after: `L26934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26934) · [Before (L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27727)

```diff
-         if (-1 === pI) throw new bI(`unknown identifier '${II.text}'`, II.offset);
+         if (-1 === Fw) throw new zw(`unknown identifier '${ww.text}'`, ww.offset);
```

#### 2823. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27734` → after: `L26941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26941) · [Before (L27734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27734)

```diff
-             if (void 0 === JI) throw new bI(`unknown query '${II.text}'`, II.offset);
+             if (void 0 === Pw) throw new zw(`unknown query '${ww.text}'`, ww.offset);
```

#### 2824. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27744` → after: `L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26951) · [Before (L27744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27744)

```diff
-             if (void 0 === JI) throw new bI(`unknown variable '${II.text}'`, II.offset);
+             if (void 0 === Pw) throw new zw(`unknown variable '${ww.text}'`, ww.offset);
```

#### 2825. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27754` → after: `L26961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26961) · [Before (L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27754)

```diff
-         throw new bI(null !== (JI = nI.get(rI)) && void 0 !== JI ? JI : `unknown identifier '${II.text}'`, II.offset)
+         throw new zw(null !== (Pw = Hw.get(Dw)) && void 0 !== Pw ? Pw : `unknown identifier '${ww.text}'`, ww.offset)
```

#### 2826. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27758` → after: `L26965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26965) · [Before (L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27758)

```diff
-         if (II.startsWith("random") || II.startsWith("die_roll")) throw new bI(`'${JI.text}' is non-deterministic and not supported`, JI.offset);
+         if (ww.startsWith("random") || ww.startsWith("die_roll")) throw new zw(`'${Pw.text}' is non-deterministic and not supported`, Pw.offset);
```

#### 2827. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27760` → after: `L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26967) · [Before (L27760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27760)

```diff
-         if (void 0 === iI) throw new bI(`unknown function '${JI.text}'`, JI.offset);
+         if (void 0 === Uw) throw new zw(`unknown function '${Pw.text}'`, Pw.offset);
```

#### 2828. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27769` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26976) · [Before (L27769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27769)

```diff
-         if (pI.length !== iI.arity) throw new bI(`'${JI.text}' takes ${iI.arity} argument(s) but was given ${pI.length}`, JI.offset);
+         if (Fw.length !== Uw.arity) throw new zw(`'${Pw.text}' takes ${Uw.arity} argument(s) but was given ${Fw.length}`, Pw.offset);
```

#### 2829. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27774` → after: `L26981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R26981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L26981) · [Before (L27774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27774)

```diff
-           for (let MI = 1; MI < (null !== (wI = iI.cost) && void 0 !== wI ? wI : 1); MI++) {
+           for (let Lw = 1; Lw < (null !== (ow = Uw.cost) && void 0 !== ow ? ow : 1); Lw++) {
```

#### 2830. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27811` → after: `L27018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27018) · [Before (L27811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27811)

```diff
-           throw new bI(`expected '${II}' but found ${jI(JI)}`, JI.offset)
+           throw new zw(`expected '${ww}' but found ${iw(Pw)}`, Pw.offset)
```

#### 2831. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27816` → after: `L27023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27023) · [Before (L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27816)

```diff
-         if (II.kind !== VI.End) throw new bI(`unexpected ${jI(II)}`, II.offset)
+         if (ww.kind !== Bw.End) throw new zw(`unexpected ${iw(ww)}`, ww.offset)
```

#### 2832. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27819` → after: `L27026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27026) · [Before (L27819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27819)

```diff
-     const dI = II => Number.isFinite(II) ? II : 0;
+     const Rw = ww => Number.isFinite(ww) ? ww : 0;
```

#### 2833. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27831` → after: `L27038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27038) · [Before (L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27831)

```diff
-         if (II.length > fI) throw new bI(`expression is longer than ${fI} characters`, fI);
+         if (ww.length > xw) throw new zw(`expression is longer than ${xw} characters`, xw);
```

#### 2834. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27845` → after: `L27052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27052) · [Before (L27845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27845)

```diff
-           error: `${iI.message} at offset ${iI.offset}`
+           error: `${Uw.message} at offset ${Uw.offset}`
```

#### 2835. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27851` → after: `L27058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27058) · [Before (L27851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27851)

```diff
-   45803: (II, JI, iI) => {
+   45229: (ww, Pw, Uw) => {
```

#### 2836. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27854` → after: `L27061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27061) · [Before (L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27854)

```diff
-       h: () => EI,
+       f: () => jw,
```

#### 2837. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27857-L27859` → after: `L27064-L27066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27064-L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27064-L27066) · [Before (L27857-L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27857-L27859)

```diff
-       p: () => kI,
-       q: () => DI,
-       r: () => PI
+       n: () => ew,
+       r: () => Ew,
+       v: () => hw
```

#### 2838. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27861-L27863` → after: `L27068-L27070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27068-L27070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27068-L27070) · [Before (L27861-L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27861-L27863)

```diff
-     var pI = iI(955),
-       rI = iI(12989),
-       mI = iI(45809);
+     var Fw = Uw(958),
+       Dw = Uw(12813),
+       uw = Uw(45234);
```

#### 2839. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27866` → after: `L27073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27073) · [Before (L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27866)

```diff
-       return null !== JI && void 0 !== JI ? JI : II ? 0 : pI.g.ezBridgeGrowMs
+       return null !== Pw && void 0 !== Pw ? Pw : ww ? 0 : Fw.h.ezBridgeGrowMs
```

#### 2840. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27891-L27892` → after: `L27098-L27099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27098-L27099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27098-L27099) · [Before (L27891-L27892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27891-L27892)

```diff
-       const JI = rI.e[II];
-       return !!JI && (!(II in mI.e) && (JI.model ? "Slab" === JI.model : !JI.twoDBlockItem))
+       const Pw = Dw.h[ww];
+       return !!Pw && (!(ww in uw.g) && (Pw.model ? "Slab" === Pw.model : !Pw.twoDBlockItem))
```

#### 2841. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27904` → after: `L27111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27111) · [Before (L27904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27904)

```diff
-       return eI(JI.startedAtMs, JI.endsAtMs, iI) >= pI ? JI : II
+       return Qw(Pw.startedAtMs, Pw.endsAtMs, Uw) >= Fw ? Pw : ww
```

#### 2842. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27918` → after: `L27125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27125) · [Before (L27918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27918)

```diff
-   46118: (II, JI, iI) => {
+   45538: (ww, Pw, Uw) => {
```

#### 2843. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27920` → after: `L27127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27127) · [Before (L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27920)

```diff
-       return void 0 !== II && null !== II && II > 0 ? II : void 0
+       return void 0 !== ww && null !== ww && ww > 0 ? ww : void 0
```

#### 2844. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27928` → after: `L27135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27135) · [Before (L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27928)

```diff
-         wI = null !== gI && void 0 !== gI ? gI : mI,
+         ow = null !== pw && void 0 !== pw ? pw : uw,
```

#### 2845. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27930` → after: `L27137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27137) · [Before (L27930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27930)

```diff
-         uI = void 0 === MI ? wI : 60 / MI * 1e3,
+         Kw = void 0 === Lw ? ow : 60 / Lw * 1e3,
```

#### 2846. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27932-L27933` → after: `L27139-L27140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27139-L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27139-L27140) · [Before (L27932-L27933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27932-L27933)

```diff
-         kI = null !== (iI = null !== (rI = null !== xI && void 0 !== xI ? xI : gI) && void 0 !== rI ? rI : II.cadenceMs) && void 0 !== iI ? iI : mI,
-         eI = void 0 !== (PI = JI.equipDelay) && null !== PI && PI >= 0 ? PI : void 0;
+         ew = null !== (Uw = null !== (Dw = null !== tw && void 0 !== tw ? tw : pw) && void 0 !== Dw ? Dw : ww.cadenceMs) && void 0 !== Uw ? Uw : uw,
+         Qw = void 0 !== (hw = Pw.equipDelay) && null !== hw && hw >= 0 ? hw : void 0;
```

#### 2847. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27935` → after: `L27142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27142) · [Before (L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27935)

```diff
-       const DI = JI => null !== eI && void 0 !== eI ? eI : JI || void 0 !== xI ? void 0 : II.equipDelay;
+       const Ew = Pw => null !== Qw && void 0 !== Qw ? Qw : Pw || void 0 !== tw ? void 0 : ww.equipDelay;
```

#### 2848. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27949` → after: `L27156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27156) · [Before (L27949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27949)

```diff
-       A: () => rI,
+       c: () => ow,
```

#### 2849. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27951-L27956` → after: `L27158-L27163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27158-L27163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27158-L27163) · [Before (L27951-L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27951-L27956)

```diff
-       h: () => gI,
-       l: () => MI,
-       p: () => EI,
-       s: () => uI,
-       t: () => xI,
-       x: () => mI
+       g: () => Lw,
+       i: () => jw,
+       m: () => Kw,
+       q: () => tw,
+       u: () => uw,
+       v: () => Dw
```

#### 2850. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27958` → after: `L27165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27165) · [Before (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27958)

```diff
-     const EI = 1e3 / iI(955).g.clientTicksPerSecond / 2,
+     const jw = 1e3 / Uw(958).h.clientTicksPerSecond / 2,
```

#### 2851. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27978` → after: `L27185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27185) · [Before (L27978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27978)

```diff
-         const pI = this.restart ? II : function(II, JI, iI, pI, rI) {
+         const Fw = this.restart ? ww : function(ww, Pw, Uw, Fw, Dw) {
```

#### 2852. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27992` → after: `L27199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27199) · [Before (L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27992)

```diff
-         firstShotDue: void 0 === rI ? pI + mI(II, JI) + EI : iI + Math.max(rI, EI),
+         firstShotDue: void 0 === Dw ? Fw + uw(ww, Pw) + jw : Uw + Math.max(Dw, jw),
```

#### 2853. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27997` → after: `L27204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27204) · [Before (L27997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L27997)

```diff
-   9604: (II, JI, iI) => {
+   9368: (ww, Pw, Uw) => {
```

#### 2854. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28001` → after: `L27208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27208) · [Before (L28001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28001)

```diff
-       g: () => kI
+       e: () => ew
```

#### 2855. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28003` → after: `L27210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27210) · [Before (L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28003)

```diff
-     var pI = iI(9606);
+     var Fw = Uw(9371);
```

#### 2856. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28006` → after: `L27213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27213) · [Before (L28006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28006)

```diff
-       return II && JI === pI.o.DEFAULT
+       return ww && Pw === Fw.k.DEFAULT
```

#### 2857. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28016` → after: `L27223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27223) · [Before (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28016)

```diff
-         this.Ar = 0, this.Vr = 0, this.yVelocity = 0
+         this.MD = 0, this.mD = 0, this.yVelocity = 0
```

#### 2858. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28019` → after: `L27226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27226) · [Before (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28019)

```diff
-         this.Ar = 0, this.Vr = 0, this.yVelocity = 0
+         this.MD = 0, this.mD = 0, this.yVelocity = 0
```

#### 2859. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28025-L28026` → after: `L27232-L27233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27232-L27233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27232-L27233) · [Before (L28025-L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28025-L28026)

```diff
-       II.Ar = JI ? Math.min(II.Ar + EI / mI * rI, EI) : 0, 0 === iI ? II.Vr = 0 : pI ? II.Vr = rI : II.Vr += rI;
-       const xI = Math.min(II.Vr, mI) / mI,
+       ww.MD = Pw ? Math.min(ww.MD + jw / uw * Dw, jw) : 0, 0 === Uw ? ww.mD = 0 : Fw ? ww.mD = Dw : ww.mD += Dw;
+       const tw = Math.min(ww.mD, uw) / uw,
```

#### 2860. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28031` → after: `L27238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27238) · [Before (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28031)

```diff
-   45711: (II, JI, iI) => {
+   45143: (ww, Pw, Uw) => {
```

#### 2861. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28033` → after: `L27240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27240) · [Before (L28033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28033)

```diff
-       d: () => pI
+       e: () => Fw
```

#### 2862. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28037-L28038` → after: `L27244-L27770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27244-L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/127.js#L27244-L27770) · [Before (L28037-L28038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/127.js#L28037-L28038)

```diff
-   38956: () => {},
-   46094: II => {
+   38579: () => {},
+   44755: (ww, Pw, Uw) => {
+     var Fw = {
+       "./67/67_Atlas.png": 30518,
+       "./67/67_Model.glb": 36970,
+       "./67/67_Reconstructed.glb": 36979,
+       "./67/variations/0_67_default.png": 30524,
+       "./Armour Collector/Armour Collector_Atlas.png": 30528,
+       "./Armour Collector/Armour Collector_Model.glb": 36988,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 36994,
+       "./Armour Collector/variations/0_armour collector_default.png": 30533,
+       "./Bear/BearSaddle_Atlas.png": 30539,
+       "./Bear/Bear_Atlas.png": 30546,
+       "./Bear/Bear_Model.glb": 37002,
+       "./Bear/variations/0_bear_default.png": 30554,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 30561,
+ ... (511 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   12286: (II, JI, iI) => {
+   12080: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L6)

```diff
-       d: () => gI,
+       e: () => pw,
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L8-L9)

```diff
-       j: () => EI,
-       k: () => wI
+       h: () => jw,
+       l: () => ow
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L11)

```diff
-     var pI = iI(2706);
+     var Fw = Uw(2654);
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L15)

```diff
-       return null !== (II = null === (JI = pI.d.get("_spectatorHud")) || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null
+       return null !== (ww = null === (Pw = Fw.b.get("_spectatorHud")) || void 0 === Pw ? void 0 : Pw.watchingId) && void 0 !== ww ? ww : null
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L31)

```diff
-       return null === iI ? JI(II) : `${II}` === `${iI}`
+       return null === Uw ? Pw(ww) : `${ww}` === `${Uw}`
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L36)

```diff
-       return pI.d.subscribe("_spectatorHud", (() => {
+       return Fw.b.subscribe("_spectatorHud", (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L42)

```diff
-   42578: (II, JI, iI) => {
+   42109: (ww, Pw, Uw) => {
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L45-L46` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L45-L47) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L45-L46)

```diff
-       c: () => MI,
-       e: () => DI,
+       D: () => lw,
+       H: () => Hw,
+       d: () => Lw,
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L49` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L51) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L49)

```diff
-       m: () => KI,
+       l: () => Aw,
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L51-L55` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L53-L55) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L51-L55)

```diff
-       q: () => LI,
-       s: () => PI,
-       u: () => HI,
-       x: () => cI,
-       y: () => yI
+       t: () => Zw,
+       w: () => hw,
+       x: () => Ww
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L57-L59` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L57-L59) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L57-L59)

```diff
-     var pI = iI(1937),
-       rI = iI(42586),
-       mI = iI(19);
+     var Fw = Uw(1874),
+       Dw = Uw(42116),
+       uw = Uw(25);
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L74)

```diff
-       (0, rI.b)(JI, uI) || (uI = JI, mI.p.Mx(EI, uI))
+       (0, Dw.d)(Pw, Kw) || (Kw = Pw, uw.l.Kt(jw, Kw))
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L82)

```diff
-       0 === II.size && 0 === xI.size || (xI = new Map(II), mI.p.Mx(gI, xI))
+       0 === ww.size && 0 === tw.size || (tw = new Map(ww), uw.l.Kt(pw, tw))
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L90)

```diff
-       II.length === kI.size && II.every(((II, JI) => kI.get(II) === JI)) || (kI = new Map(II.map(((II, JI) => [II, JI]))), mI.p.Mx(wI, kI))
+       ww.length === ew.size && ww.every(((ww, Pw) => ew.get(ww) === Pw)) || (ew = new Map(ww.map(((ww, Pw) => [ww, Pw]))), uw.l.Kt(ow, ew))
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L100)

```diff
-         return pI ? null !== (rI = pI.stepsAway) && void 0 !== rI ? rI : 1 : JI.has(II.name) ? -1 : 0
+         return Fw ? null !== (Dw = Fw.stepsAway) && void 0 !== Dw ? Dw : 1 : Pw.has(ww.name) ? -1 : 0
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L124)

```diff
-       mI.p.Mx(MI, iI)
+       uw.l.Kt(Lw, Uw)
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L132)

```diff
-       return (0, pI.e)(EI, eI)
+       return (0, Fw.b)(jw, Qw)
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L136)

```diff
-       return (0, pI.e)(gI, DI)
+       return (0, Fw.b)(pw, Ew)
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L140)

```diff
-       return (0, pI.e)(wI, XI)
+       return (0, Fw.b)(ow, gw)
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L143)

```diff
-   42316: (II, JI, iI) => {
+   41848: (ww, Pw, Uw) => {
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L147-L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L148) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L147-L148)

```diff
-       h: () => rI,
-       k: () => gI,
+       i: () => pw,
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L150)

```diff
-       n: () => kI
+       p: () => ew
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L152)

```diff
-     var pI = iI(42324);
+     var Fw = Uw(41853);
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L176)

```diff
-       return JI.style[II] = "0", JI.style.height = 100 * pI.d + "%", JI.style.background = "#000000", JI.style.pointerEvents = "auto", kI(JI), JI
+       return Pw.style[ww] = "0", Pw.style.height = 100 * Fw.c + "%", Pw.style.background = "#000000", Pw.style.pointerEvents = "auto", ew(Pw), Pw
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L208)

```diff
-         } = this.getElements(), rI = null !== (iI = wI) && void 0 !== iI ? iI : this.getContainer();
+         } = this.getElements(), Dw = null !== (Uw = ow) && void 0 !== Uw ? Uw : this.getContainer();
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L210)

```diff
-         const mI = this.markHost(JI > 0 ? wI : null, JI >= 1);
+         const uw = this.markHost(Pw > 0 ? ow : null, Pw >= 1);
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L260)

```diff
-   42509: (II, JI, iI) => {
+   42044: (ww, Pw, Uw) => {
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L266-L268` → after: `L263-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L263-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L263-L268) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L266-L268)

```diff
-       h: () => xI,
-       k: () => gI,
-       n: () => PI,
+       f: () => Dw,
+       i: () => ew,
+       j: () => tw,
+       l: () => pw,
+       m: () => hw,
+       q: () => Ew,
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L270-L271` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L270-L271) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L270-L271)

```diff
-       u: () => MI,
-       y: () => wI
+       s: () => ow,
+       t: () => Kw
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L290)

```diff
-       return JI < mI ? JI : 0
+       return Pw < uw ? Pw : 0
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L319)

```diff
-   42780: (II, JI, iI) => {
+   42329: (ww, Pw, Uw) => {
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L322-L324` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L322-L324) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L322-L324)

```diff
-       f: () => MI,
-       h: () => xI,
-       l: () => uI
+       c: () => Lw,
+       d: () => tw,
+       h: () => Kw
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L326)

```diff
-     var pI = iI(42509);
+     var Fw = Uw(42044);
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L334)

```diff
-       const rI = iI * pI.d;
+       const Dw = Uw * Fw.f;
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L351-L352` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L351-L352) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L351-L352)

```diff
-         const rI = null !== (JI = II.dragHeading) && void 0 !== JI ? JI : 0,
-           mI = null !== (iI = II.dragPitch) && void 0 !== iI ? iI : 0;
+         const Dw = null !== (Pw = ww.dragHeading) && void 0 !== Pw ? Pw : 0,
+           uw = null !== (Uw = ww.dragPitch) && void 0 !== Uw ? Uw : 0;
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L354)

```diff
-         this.yaw = (0, pI.y)(0, this.yaw + rI);
+         this.yaw = (0, Fw.s)(0, this.yaw + Dw);
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L384-L387` → after: `L384-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L384-L387) · [Before (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L384-L387)

```diff
-         const rI = iI > 0 ? II.pitch + this.pitch - pI.b : II.pitch + this.pitch + pI.b;
-         (iI > 0 ? rI > 0 : iI < 0 && rI < 0) && (this.pitch -= iI > 0 ? Math.min(rI, iI) : Math.max(rI, iI)), Number.isFinite(II.pitch) && (this.pitch = Math.max(-pI.b - EI - II.pitch, Math.min(pI.b + EI - II.pitch, this.pitch)));
-         const mI = (0, pI.h)(II.pitch + this.pitch);
-         return JI.heading = (0, pI.u)(II.heading + this.yaw), JI.pitch = mI, JI
+         const Dw = Uw > 0 ? ww.pitch + this.pitch - Fw.e : ww.pitch + this.pitch + Fw.e;
+         (Uw > 0 ? Dw > 0 : Uw < 0 && Dw < 0) && (this.pitch -= Uw > 0 ? Math.min(Dw, Uw) : Math.max(Dw, Uw)), Number.isFinite(ww.pitch) && (this.pitch = Math.max(-Fw.e - jw - ww.pitch, Math.min(Fw.e + jw - ww.pitch, this.pitch)));
+         const uw = (0, Fw.j)(ww.pitch + this.pitch);
+         return Pw.heading = (0, Fw.r)(ww.heading + this.yaw), Pw.pitch = uw, Pw
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L391)

```diff
-   42772: (II, JI, iI) => {
+   42322: (ww, Pw, Uw) => {
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L393-L394` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L393) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L393-L394)

```diff
-       c: () => EI,
-       f: () => rI,
+       d: () => jw,
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L396-L398` → after: `L395-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L395-L398) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L396-L398)

```diff
-       h: () => pI,
-       l: () => uI,
-       n: () => xI,
+       i: () => uw,
+       j: () => Fw,
+       k: () => Kw,
+       m: () => tw,
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L448)

```diff
-           iI > rI ? II = uI : JI = uI, uI = (II + JI) / 2
+           Uw > Dw ? ww = Kw : Pw = Kw, Kw = (ww + Pw) / 2
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L469)

```diff
-   42324: (II, JI, iI) => {
+   41853: (ww, Pw, Uw) => {
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L471-L472` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L471-L472) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L471-L472)

```diff
-       d: () => pI,
-       f: () => rI
+       c: () => Fw,
+       e: () => Dw
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L477)

```diff
-   42238: (II, JI, iI) => {
+   41778: (ww, Pw, Uw) => {
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L479)

```diff
-     (0, iI(1566).c)(pI)
+     (0, Uw(1527).d)(Fw)
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L481)

```diff
-   42609: (II, JI, iI) => {
+   42141: (ww, Pw, Uw) => {
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L483)

```diff
-       b: () => PI,
+       d: () => hw,
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L486)

```diff
-       k: () => kI
+       j: () => ew
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L488)

```diff
-     var pI = iI(42614);
+     var Fw = Uw(42147);
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L491-L494` → after: `L491-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L491-L494) · [Before (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L491-L494)

```diff
-     var EI = iI(12971),
-       gI = iI(42620),
-       wI = iI(4581),
-       MI = iI(19);
+     var jw = Uw(12797),
+       pw = Uw(42150),
+       ow = Uw(4508),
+       Lw = Uw(25);
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L507)

```diff
-       return "refetchCode" === II || II === pI.f || II === pI.c || "devDownloadJson" === II || II.startsWith("Plugin")
+       return "refetchCode" === ww || ww === Fw.i || ww === Fw.e || "devDownloadJson" === ww || ww.startsWith("Plugin")
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L512-L513) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L512-L513)

```diff
-         if (II !== pI.f)
-           if (II !== pI.c)
+         if (ww !== Fw.i)
+           if (ww !== Fw.e)
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L516)

```diff
-                 if (II !== gI.g)
+                 if (ww !== pw.i)
```

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L518` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L518) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L518)

```diff
-                     if (II !== EI.j) Promise.all([iI.e(156), iI.e(152), iI.e(147)]).then((() => iI(56505))).then((iI => {
+                     if (ww !== jw.h) Promise.all([Uw.e(156), Uw.e(152), Uw.e(147)]).then((() => Uw(55781))).then((Uw => {
```

#### 56. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L524)

```diff
-                       console.error(`Game message ${II} failed`, JI)
+                       console.error(`Game message ${ww} failed`, Pw)
```

#### 57. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L529)

```diff
-                       iI.e(255).then((() => iI(12965))).then((II => {
+                       Uw.e(255).then((() => Uw(12789))).then((ww => {
```

#### 58. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L535)

```diff
-                         console.error(`Game message ${II} failed`, JI)
+                         console.error(`Game message ${ww} failed`, Pw)
```

#### 59. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L551)

```diff
-           return JI.length > 0 ? JI : null
+           return Pw.length > 0 ? Pw : null
```

#### 60. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L554)

```diff
-         iI.e(377).then((() => iI(56497))).then((II => {
+         Uw.e(377).then((() => Uw(55775))).then((ww => {
```

#### 61. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L560)

```diff
-           console.error(`Game message ${II} failed`, JI)
+           console.error(`Game message ${ww} failed`, Pw)
```

#### 62. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L562)

```diff
-       } else(0, wI.c)() && Promise.all([iI.e(271), iI.e(315), iI.e(298)]).then((() => iI(44965))).then((II => {
+       } else(0, ow.b)() && Promise.all([Uw.e(271), Uw.e(315), Uw.e(298)]).then((() => Uw(44422))).then((ww => {
```

#### 63. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L570-L574` → after: `L570-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L570-L574) · [Before (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L570-L574)

```diff
-       else MI.p.Mx("showPetUi", JI);
-       else MI.p.Mx("WorldLinkedSchematic", JI);
-       else MI.p.Mx("codeBlockRun", JI);
-       else MI.p.Mx("worldCodeCallbackActivity", JI);
-       else MI.p.Mx("refetchCode")
+       else Lw.l.Kt("showPetUi", Pw);
+       else Lw.l.Kt("WorldLinkedSchematic", Pw);
+       else Lw.l.Kt("codeBlockRun", Pw);
+       else Lw.l.Kt("worldCodeCallbackActivity", Pw);
+       else Lw.l.Kt("refetchCode")
```

#### 64. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L577)

```diff
-   42586: (II, JI, iI) => {
+   42116: (ww, Pw, Uw) => {
```

#### 65. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L582)

```diff
-       b: () => pI
+       d: () => Fw
```

#### 66. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L585)

```diff
-   7869: (II, JI, iI) => {
+   7791: (ww, Pw, Uw) => {
```

#### 67. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L589` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L588-L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L589)

```diff
-       f: () => gI
+       f: () => uw,
+       i: () => pw
```

#### 68. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L591-L592)

```diff
-     var pI = iI(4343),
-       rI = iI(7873);
+     var Fw = Uw(4302),
+       Dw = Uw(7800);
```

#### 69. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L610)

```diff
-       const JI = rI.e[255 & II];
+       const Pw = Dw.d[255 & ww];
```

#### 70. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L622)

```diff
-   42437: (II, JI, iI) => {
+   41976: (ww, Pw, Uw) => {
```

#### 71. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L625-L628` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L626-L628) · [Before (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L625-L628)

```diff
-       h: () => kI,
-       k: () => DI,
-       o: () => hI,
-       s: () => xI
+       g: () => Ew,
+       j: () => sw,
+       k: () => tw
```

#### 72. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L630-L635` → after: `L630-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L630-L635) · [Before (L630-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L630-L635)

```diff
-     var pI = iI(12),
-       rI = iI(4343),
-       mI = iI(4349),
-       EI = iI(4357),
-       gI = iI(4523),
-       wI = iI(19);
+     var Fw = Uw(18),
+       Dw = Uw(4302),
+       uw = Uw(4308),
+       jw = Uw(4311),
+       pw = Uw(4447),
+       ow = Uw(25);
```

#### 73. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L641)

```diff
-       const iI = (0, mI.w)(rI.f.Joystick, 0, II, JI, 0);
+       const Uw = (0, uw.k)(Dw.k.Joystick, 0, ww, Pw, 0);
```

#### 74. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L737)

```diff
-         if (!JI) return void this.write(rI.f.TouchZone, II, 0, 0, 0);
+         if (!Pw) return void this.write(Dw.k.TouchZone, ww, 0, 0, 0);
```

#### 75. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L742)

```diff
-         this.write(rI.f.TouchZone, II, mI.x - this.canvasLeft, mI.y - this.canvasTop, HI(iI.width, iI.height));
+         this.write(Dw.k.TouchZone, ww, uw.x - this.canvasLeft, uw.y - this.canvasTop, Ww(Uw.width, Uw.height));
```

#### 76. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L744)

```diff
-         this.write(rI.f.TouchZone, 256 | II, 0, 0, EI ? HI(EI.width, EI.height) : 0)
+         this.write(Dw.k.TouchZone, 256 | ww, 0, 0, jw ? Ww(jw.width, jw.height) : 0)
```

#### 77. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L756-L757` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L756-L757) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L756-L757)

```diff
-     }(mI.w);
-     (0, wI.r)(gI.g, (() => {
+     }(uw.k);
+     (0, ow.o)(pw.f, (() => {
```

#### 78. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L761)

```diff
-   42620: (II, JI, iI) => {
+   42150: (ww, Pw, Uw) => {
```

#### 79. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L763-L765` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L763-L765) · [Before (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L763-L765)

```diff
-       c: () => rI,
-       g: () => pI,
-       k: () => gI
+       e: () => Dw,
+       i: () => Fw,
+       m: () => pw
```

#### 80. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L776)

```diff
-       return EI(II) && mI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
+       return jw(ww) && uw.includes(ww.achKind) ? ww : (console.warn("Ignored a malformed achievements message"), null)
```

#### 81. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L779)

```diff
-   12971: (II, JI, iI) => {
+   12797: (ww, Pw, Uw) => {
```

#### 82. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L782-L783` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L782-L783) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L782-L783)

```diff
-       g: () => EI,
-       j: () => pI
+       f: () => jw,
+       h: () => Fw
```

#### 83. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L835)

```diff
-   42614: (II, JI, iI) => {
+   42147: (ww, Pw, Uw) => {
```

#### 84. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L837-L841` → after: `L837-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L837-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/128.js#L837-L841) · [Before (L837-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/128.js#L837-L841)

```diff
-       c: () => gI,
-       f: () => EI,
-       g: () => rI,
-       h: () => mI,
-       l: () => pI
+       e: () => pw,
+       i: () => jw,
+       m: () => Dw,
+       q: () => uw,
+       t: () => Fw
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L9` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L4-L9) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L4-L9)

```diff
-   44341: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => mI,
-       f: () => EI
-     });
-     var pI = iI(19);
+   43805: (ww, Pw, Uw) => {
+     Uw.d(Pw, {
+       d: () => uw,
+       g: () => jw
+     });
+     var Fw = Uw(25);
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17-L20` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L17-L20) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L17-L20)

```diff
-       rI !== II && (rI = II, pI.p.Mx("replayViewer|videoExportChanged"))
-     }
-   },
-   39455: (II, JI, iI) => {
+       Dw !== ww && (Dw = ww, Fw.l.Kt("replayViewer|videoExportChanged"))
+     }
+   },
+   39064: (ww, Pw, Uw) => {
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L23)

```diff
-       d: () => mI,
+       e: () => uw,
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L44)

```diff
-           }] = await Promise.all([Promise.resolve().then((() => iI(2421))), Promise.resolve().then((() => iI(1857)))]);
+           }] = await Promise.all([Promise.resolve().then((() => Uw(2360))), Promise.resolve().then((() => Uw(1813)))]);
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L60-L70` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L60-L70) · [Before (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L60-L70)

```diff
-   42197: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => kI,
-       d: () => uI,
-       e: () => eI,
-       g: () => xI
-     });
-     var pI = iI(468),
-       rI = iI(1167),
-       mI = iI(1265),
-       EI = iI(32);
+   41747: (ww, Pw, Uw) => {
+     Uw.d(Pw, {
+       d: () => ew,
+       g: () => Kw,
+       k: () => Qw,
+       n: () => tw
+     });
+     var Fw = Uw(472),
+       Dw = Uw(1153),
+       uw = Uw(1240),
+       jw = Uw(36);
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L81)

```diff
-       (0, mI.j)(II, gI)
+       (0, uw.e)(ww, pw)
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L90)

```diff
-       return (0, mI.d)(II, gI)
+       return (0, uw.c)(ww, pw)
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L95)

```diff
-       const iI = (0, mI.d)(JI, gI),
+       const Uw = (0, uw.c)(Pw, pw),
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L104-L108` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L104-L108) · [Before (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L104-L108)

```diff
-       return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
-           const rI = (0, pI.Xb)(II),
-             mI = (0, pI.Xb)(JI),
-             EI = (0, pI.Rb)(II),
-             gI = (0, pI.Rb)(JI);
+       return ew = null !== Uw && null !== Kw && (0, uw.d)(Pw, pw) && function(ww, Pw, Uw) {
+           const Dw = (0, Fw.Wb)(ww),
+             uw = (0, Fw.Wb)(Pw),
+             jw = (0, Fw.Tb)(ww),
+             pw = (0, Fw.Tb)(Pw);
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L110)

```diff
-         }(uI, II, xI) ? iI : (0, rI.e)(), (0, mI.m)(JI, gI, kI), JI.setItem(wI, II),
+         }(Kw, ww, tw) ? Uw : (0, Dw.d)(), (0, uw.i)(Pw, pw, ew), Pw.setItem(ow, ww),
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L116-L117` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L116-L118) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L116-L117)

```diff
-   44398: (II, JI, iI) => {
-     iI.d(JI, {
+   43885: (ww, Pw, Uw) => {
+     Uw.d(Pw, {
+       c: () => ew,
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L121-L125` → after: `L122-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L122-L125) · [Before (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L121-L125)

```diff
-       l: () => EI,
-       m: () => wI,
-       p: () => xI
-     });
-     var pI = iI(5879);
+       j: () => ow,
+       n: () => tw
+     });
+     var Fw = Uw(5790);
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L151)

```diff
-         return null === II ? JI : null === JI ? II : Math.min(II, JI)
+         return null === ww ? Pw : null === Pw ? ww : Math.min(ww, Pw)
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L156-L161` → after: `L156-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L156-L161) · [Before (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L156-L161)

```diff
-         return iI >= 1 && iI <= 64 ? iI : null
-       }(location.search), (0, pI.m)() ? MI : null)
-     }
- 
-     function xI(II, JI) {
-       return null === JI ? II : {
+         return Uw >= 1 && Uw <= 64 ? Uw : null
+       }(location.search), (0, Fw.i)() ? Lw : null)
+     }
+ 
+     function tw(ww, Pw) {
+       return null === Pw ? ww : {
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L168)

```diff
-       return null === JI ? II : xI(null !== II && void 0 !== II ? II : {
+       return null === Pw ? ww : tw(null !== ww && void 0 !== ww ? ww : {
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L174-L176` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L174-L175) · [Before (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L174-L176)

```diff
-   7869: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => wI,
+   7791: (ww, Pw, Uw) => {
+     Uw.d(Pw, {
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L178-L181` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L177-L181) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L178-L181)

```diff
-       f: () => gI
-     });
-     var pI = iI(4343),
-       rI = iI(7873);
+       f: () => uw,
+       i: () => pw
+     });
+     var Fw = Uw(4302),
+       Dw = Uw(7800);
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L199)

```diff
-       const JI = rI.e[255 & II];
+       const Pw = Dw.d[255 & ww];
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L211)

```diff
-   44418: (II, JI, iI) => {
+   43903: (ww, Pw, Uw) => {
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L214)

```diff
-       d: () => mI
+       c: () => uw
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L231-L238` → after: `L231-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L231-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L231-L238) · [Before (L231-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L231-L238)

```diff
-   41741: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => uI,
-       f: () => wI,
-       j: () => gI,
-       n: () => MI
-     });
-     var pI = iI(2692);
+   41258: (ww, Pw, Uw) => {
+     Uw.d(Pw, {
+       b: () => Kw,
+       c: () => ow,
+       d: () => pw,
+       g: () => Lw
+     });
+     var Fw = Uw(2640);
```

#### 22. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L252)

```diff
-       rI = II, mI++, (0, pI.e)();
+       Dw = ww, uw++, (0, Fw.c)();
```

#### 23. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L260-L262` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/129.js#L260-L262) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/129.js#L260-L262)

```diff
-   44489: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => mI,
+   43987: (ww, Pw, Uw) => {
+     Uw.d(Pw, {
+       c: () => uw,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (138 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   41769: (II, JI, iI) => {
+   41283: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L6-L7)

```diff
-       e: () => gI,
-       i: () => EI
+       d: () => pw,
+       g: () => jw
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L9)

```diff
-     var pI = iI(6337);
+     var Fw = Uw(6190);
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L14)

```diff
-       return mI ??= iI.e(311).then((() => iI(41596))).then((II => {
+       return uw ??= Uw.e(311).then((() => Uw(41131))).then((ww => {
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L22)

```diff
-             mI = (0, pI.u)(JI);
+             uw = (0, Fw.A)(Pw);
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L26)

```diff
-             for (const gI of iI.split(pI.r)) rI.add(gI);
+             for (const pw of Uw.split(Fw.y)) Dw.add(pw);
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L28)

```diff
-         }(JI.split(pI.r), iI, mI)
+         }(Pw.split(Fw.y), Uw, uw)
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L39)

```diff
-   41669: (II, JI, iI) => {
+   41202: (ww, Pw, Uw) => {
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L41-L44` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L41-L44) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L41-L44)

```diff
-       d: () => KI,
-       f: () => FI,
-       g: () => NI,
-       h: () => AI
+       e: () => Aw,
+       h: () => Mw,
+       j: () => mw,
+       n: () => fw
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L46-L63` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L46-L63) · [Before (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L46-L63)

```diff
-     var pI = iI(41673),
-       rI = iI(10254),
-       mI = iI(10335),
-       EI = iI(41677),
-       gI = iI(41681),
-       wI = iI(41690),
-       MI = iI(10689),
-       uI = iI(10803),
-       xI = iI(41693),
-       kI = iI(11008),
-       eI = iI(10089),
-       PI = iI(11270),
-       DI = iI(41696),
-       LI = iI(41705),
-       XI = iI(11308),
-       HI = iI(41713),
- ... (2 more removed lines; see GitHub link above)
+     var Fw = Uw(41208),
+       Dw = Uw(9984),
+       uw = Uw(10082),
+       jw = Uw(41213),
+       pw = Uw(41218),
+       ow = Uw(41224),
+       Lw = Uw(10409),
+       Kw = Uw(10531),
+       tw = Uw(41228),
+       ew = Uw(10757),
+       Qw = Uw(9843),
+       hw = Uw(11032),
+       Ew = Uw(41233),
+       Zw = Uw(41235),
+       gw = Uw(11063),
+       Ww = Uw(41239),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L65-L69` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L65-L69) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L65-L69)

```diff
-         redTeam: mI.h,
-         blueTeam: LI.e,
-         greenTeam: qI.c,
-         yellowTeam: XI.h,
-         cyanTeam: wI.f,
+         redTeam: uw.i,
+         blueTeam: Zw.g,
+         greenTeam: nw.h,
+         yellowTeam: gw.d,
+         cyanTeam: ow.e,
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L71-L78` → after: `L71-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L71-L78) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L71-L78)

```diff
-         pinkTeam: uI.e,
-         grayTeam: xI.d,
-         blackTeam: DI.f,
-         orangeTeam: HI.f,
-         lilacTeam: EI.g,
-         purpleTeam: kI.c,
-         magentaTeam: gI.g,
-         brownTeam: pI.f,
+         pinkTeam: Kw.f,
+         grayTeam: tw.e,
+         blackTeam: Ew.h,
+         orangeTeam: Ww.e,
+         lilacTeam: jw.f,
+         purpleTeam: ew.e,
+         magentaTeam: pw.c,
+         brownTeam: Fw.h,
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L80-L81)

```diff
-         lightGrayTeam: MI.f,
-         lightBlueTeam: PI.e
+         lightGrayTeam: Lw.c,
+         lightBlueTeam: hw.f
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L86)

```diff
-       return `team-${II.iconName}`
+       return `team-${ww.iconName}`
```

#### 15. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L91)

```diff
-         JI = hI.D[VI];
+         Pw = sw.z[Bw];
```

#### 16. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L115)

```diff
-       return "string" === typeof II && nI && null !== (JI = cI.get(II.toLowerCase())) && void 0 !== JI ? JI : null
+       return "string" === typeof ww && Hw && null !== (Pw = dw.get(ww.toLowerCase())) && void 0 !== Pw ? Pw : null
```

#### 17. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L124)

```diff
-   41658: (II, JI, iI) => {
+   41185: (ww, Pw, Uw) => {
```

#### 18. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L126-L130` → after: `L126-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L126-L130) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L126-L130)

```diff
-       e: () => EI,
-       h: () => wI,
-       l: () => xI,
-       p: () => uI,
-       t: () => kI
+       b: () => jw,
+       c: () => ow,
+       d: () => tw,
+       g: () => Kw,
+       h: () => ew
```

#### 19. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L132-L134` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L132-L134) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L132-L134)

```diff
-     var pI = iI(11396);
-     var rI = iI(41661),
-       mI = iI(1923);
+     var Fw = Uw(11162);
+     var Dw = Uw(41190),
+       uw = Uw(1866);
```

#### 20. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L141)

```diff
-         path: "string" === typeof pI ? pI : pI.join(" ")
+         path: "string" === typeof Fw ? Fw : Fw.join(" ")
```

#### 21. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L145)

```diff
-       ["trophy", EI(pI.h)]
+       ["trophy", jw(Fw.e)]
```

#### 22. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L150)

```diff
-       return null !== (JI = gI.get(II)) && void 0 !== JI ? JI : null
+       return null !== (Pw = pw.get(ww)) && void 0 !== Pw ? Pw : null
```

#### 23. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L152)

```diff
-     const MI = new Set(["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right" … [truncated]
+     const Lw = new Set(["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right" … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L159)

```diff
-       return void 0 !== (0, mI.i)("brands") && void 0 !== (0, mI.i)("solid")
+       return void 0 !== (0, uw.k)("brands") && void 0 !== (0, uw.k)("solid")
```

#### 25. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L163)

```diff
-       const JI = (0, mI.f)(II, (0, mI.l)(II));
+       const Pw = (0, uw.g)(ww, (0, uw.n)(ww));
```

#### 26. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L167)

```diff
-   41741: (II, JI, iI) => {
+   41258: (ww, Pw, Uw) => {
```

#### 27. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L169-L172` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L169-L172) · [Before (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L169-L172)

```diff
-       e: () => uI,
-       f: () => wI,
-       j: () => gI,
-       n: () => MI
+       b: () => Kw,
+       c: () => ow,
+       d: () => pw,
+       g: () => Lw
```

#### 28. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L174)

```diff
-     var pI = iI(2692);
+     var Fw = Uw(2640);
```

#### 29. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L188)

```diff
-       rI = II, mI++, (0, pI.e)();
+       Dw = ww, uw++, (0, Fw.c)();
```

#### 30. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L196)

```diff
-   41764: (II, JI, iI) => {
+   41278: (ww, Pw, Uw) => {
```

#### 31. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L198)

```diff
-       c: () => EI,
+       b: () => jw,
```

#### 32. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L201)

```diff
-     var pI = iI(41769);
+     var Fw = Uw(41283);
```

#### 33. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L206)

```diff
-       return rI ??= iI.e(89).then((() => iI(46280))).catch((II => {
+       return Dw ??= Uw.e(89).then((() => Uw(45728))).catch((ww => {
```

#### 34. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L212)

```diff
-       return mI ??= Promise.all([EI(), (0, pI.i)()]).then((II => {
+       return uw ??= Promise.all([jw(), (0, Fw.g)()]).then((ww => {
```

#### 35. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L220)

```diff
-   41664: (II, JI, iI) => {
+   41199: (ww, Pw, Uw) => {
```

#### 36. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L222)

```diff
-       b: () => nI
+       d: () => Hw
```

#### 37. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L224-L228` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L224-L228) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L224-L228)

```diff
-     var pI = iI(7895),
-       rI = iI(1630),
-       mI = iI(756),
-       EI = iI(2860),
-       gI = iI(2858);
+     var Fw = Uw(7818),
+       Dw = Uw(1591),
+       uw = Uw(769),
+       jw = Uw(2826),
+       pw = Uw(2820);
```

#### 38. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L234-L236` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L234-L236) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L234-L236)

```diff
-     var eI = iI(2748),
-       PI = iI(41669),
-       DI = iI(41649);
+     var Qw = Uw(2695),
+       hw = Uw(41202),
+       Ew = Uw(41181);
```

#### 39. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L256)

```diff
-       return "string" === typeof II ? (0, DI.n)(II, JI) : JI
+       return "string" === typeof ww ? (0, Ew.r)(ww, Pw) : Pw
```

#### 40. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L265)

```diff
-       const pI = null !== (iI = II.applyTo) && void 0 !== iI ? iI : "both";
+       const Fw = null !== (Uw = ww.applyTo) && void 0 !== Uw ? Uw : "both";
```

#### 41. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L271)

```diff
-       return "glow" === II.style ? JI * kI : Math.ceil(JI / 2) + 1
+       return "glow" === ww.style ? Pw * ew : Math.ceil(Pw / 2) + 1
```

#### 42. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L276)

```diff
-       const nI = null !== (pI = qI(II.info)) && void 0 !== pI ? pI : {},
+       const Hw = null !== (Fw = nw(ww.info)) && void 0 !== Fw ? Fw : {},
```

#### 43. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L281)

```diff
-         AI = "" === CI || !0 === II.mesh ? CI : (0, rI.e)(CI, !iI.canSeeRealPlayerNames, NI);
+         fw = "" === qw || !0 === ww.mesh ? qw : (0, Dw.d)(qw, !Uw.canSeeRealPlayerNames, mw);
```

#### 44. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L285)

```diff
-         WI = nI.content ? (0, DI.e)(nI.content, DI.b.DEFAULT_FONT_SIZE, iI, bI) : [{
+         Yw = Hw.content ? (0, Ew.h)(Hw.content, Ew.e.DEFAULT_FONT_SIZE, Uw, zw) : [{
```

#### 45. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L288)

```diff
-           size: DI.b.DEFAULT_FONT_SIZE,
+           size: Ew.e.DEFAULT_FONT_SIZE,
```

#### 46. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L293)

```diff
-         oI = jI ? (0, PI.g)(nI.backgroundColor) : null;
+         kw = iw ? (0, hw.j)(Hw.backgroundColor) : null;
```

#### 47. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L299)

```diff
-         const II = (0, DI.o)(rI);
+         const ww = (0, Ew.t)(Dw);
```

#### 48. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L309-L310` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L309-L310) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L309-L310)

```diff
-         rank: eI.k[fI]
-       }), "number" === typeof II.Ru && GI.push({
+         rank: Qw.j[xw]
+       }), "number" === typeof ww.rK && Sw.push({
```

#### 49. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L312-L313` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L312-L313) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L312-L313)

```diff
-         text: ` ${II.Ru}m`,
-         size: DI.b.DEFAULT_FONT_SIZE,
+         text: ` ${ww.rK}m`,
+         size: Ew.e.DEFAULT_FONT_SIZE,
```

#### 50. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L316) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L316)

```diff
-       const sI = FI ? (0, DI.e)(FI, DI.b.DEFAULT_SUBTITLE_FONT_SIZE, iI) : null,
+       const Gw = Mw ? (0, Ew.h)(Mw, Ew.e.DEFAULT_SUBTITLE_FONT_SIZE, Uw) : null,
```

#### 51. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L321-L322` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L321-L322) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L321-L322)

```diff
-         aI = (0, DI.d)(GI, JI, iI),
-         OI = (0, DI.d)(null !== sI && void 0 !== sI ? sI : [], JI, iI),
+         Ow = (0, Ew.g)(Sw, Pw, Uw),
+         Tw = (0, Ew.g)(null !== Gw && void 0 !== Gw ? Gw : [], Pw, Uw),
```

#### 52. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L324-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L324-L325)

```diff
-           width: DI.b.EFFECT_ICON_SIZE * TI.length,
-           height: TI.length > 0 ? DI.b.EFFECT_ICON_SIZE : 0
+           width: Ew.e.EFFECT_ICON_SIZE * yw.length,
+           height: yw.length > 0 ? Ew.e.EFFECT_ICON_SIZE : 0
```

#### 53. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L330)

```diff
-         lI = "never" === (null !== (xI = null === tI || void 0 === tI ? void 0 : tI.display) && void 0 !== xI ? xI : "onDamage") ? 0 : QI + UI,
+         Xw = "never" === (null !== (tw = null === vw || void 0 === vw ? void 0 : vw.display) && void 0 !== tw ? tw : "onDamage") ? 0 : rw + Iw,
```

#### 54. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L332)

```diff
-         zI = Math.max(DI.b.VERTICAL_PADDING, lI, RI);
+         bw = Math.max(Ew.e.VERTICAL_PADDING, Xw, Vw);
```

#### 55. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L335-L336` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L335-L336) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L335-L336)

```diff
-         const II = cI(SI) + DI.b.HORIZONTAL_PADDING / 2;
-         BI = Math.max(BI, Math.max(aI.width, OI.width) + DI.b.HORIZONTAL_PADDING + 2 * II)
+         const ww = dw(Cw) + Ew.e.HORIZONTAL_PADDING / 2;
+         wP = Math.max(wP, Math.max(Ow.width, Tw.width) + Ew.e.HORIZONTAL_PADDING + 2 * ww)
```

#### 56. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L339-L340` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L339-L340) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L339-L340)

```diff
-         JJ = aI.width + DI.b.HORIZONTAL_PADDING,
-         iJ = OI.width + DI.b.HORIZONTAL_PADDING,
+         UP = Ow.width + Ew.e.HORIZONTAL_PADDING,
+         FP = Tw.width + Ew.e.HORIZONTAL_PADDING,
```

#### 57. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L355)

```diff
-           if ((0, gI.y)(II, nI.backgroundColor, pI, wI), (0, DI.l)(GI, (BI - JJ) / 2 + DI.b.HORIZONTAL_PADDING / 2, mJ, aI.height, II, iI, JI), sI) {
+           if ((0, pw.w)(ww, Hw.backgroundColor, Fw, ow), (0, Ew.n)(Sw, (wP - UP) / 2 + Ew.e.HORIZONTAL_PADDING / 2, jP, Ow.height, ww, Uw, Pw), Gw) {
```

#### 58. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L363)

```diff
-             (0, gI.y)(II, nI.subtitleBackgroundColor, rI, MI), (0, DI.l)(sI, (BI - iJ) / 2 + DI.b.HORIZONTAL_PADDING / 2, pI, OI.height, II, iI, JI)
+             (0, pw.w)(ww, Hw.subtitleBackgroundColor, Dw, Lw), (0, Ew.n)(Gw, (wP - FP) / 2 + Ew.e.HORIZONTAL_PADDING / 2, Fw, Tw.height, ww, Uw, Pw)
```

#### 59. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L371)

```diff
-               const pI = [...Array.isArray(iI) && iI.length > 0 ? iI : LI].sort(((II, JI) => II.healthFraction - JI.healthFraction)),
+               const Fw = [...Array.isArray(Uw) && Uw.length > 0 ? Uw : Zw].sort(((ww, Pw) => ww.healthFraction - Pw.healthFraction)),
```

#### 60. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L373)

```diff
-               return (null !== rI && void 0 !== rI ? rI : pI[pI.length - 1]).colour
+               return (null !== Dw && void 0 !== Dw ? Dw : Fw[Fw.length - 1]).colour
```

#### 61. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L407)

```diff
-               if (II.save(), (0, gI.E)(II, "strokeStyle", (0, gI.n)(II, JI.colour, (0, gI.g)(wI), "black"), "black"), II.lineWidth = pI, II.lineJoin = "round", "glow" === JI.style) {
+               if (ww.save(), (0, pw.E)(ww, "strokeStyle", (0, pw.l)(ww, Pw.colour, (0, pw.f)(ow), "black"), "black"), ww.lineWidth = Fw, ww.lineJoin = "round", "glow" === Pw.style) {
```

#### 62. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L409)

```diff
-                 (0, gI.E)(II, "shadowColor", null !== (uI = (0, EI.c)(JI.colour)) && void 0 !== uI ? uI : "black", "black"), II.shadowBlur = pI * kI, MI(wI), MI(wI)
+                 (0, pw.E)(ww, "shadowColor", null !== (Kw = (0, jw.h)(Pw.colour)) && void 0 !== Kw ? Kw : "black", "black"), ww.shadowBlur = Fw * ew, Lw(ow), Lw(ow)
```

#### 63. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L422)

```diff
-           }(0, DI.g)(JI, II);
+           }(0, Ew.i)(Pw, ww);
```

#### 64. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L431)

```diff
-   41649: (II, JI, iI) => {
+   41181: (ww, Pw, Uw) => {
```

#### 65. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L438` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L436-L437) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L438)

```diff
-       l: () => KI,
+       i: () => dw,
+       j: () => lw,
```

#### 66. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L439-L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L440)

```diff
-       o: () => PI
+       r: () => ew,
+       t: () => hw
```

#### 67. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L442-L446` → after: `L442-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L442-L446) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L442-L446)

```diff
-     var pI = iI(756),
-       rI = iI(453),
-       mI = iI(2858),
-       EI = iI(2849),
-       gI = iI(41658);
+     var Fw = Uw(769),
+       Dw = Uw(459),
+       uw = Uw(2820),
+       jw = Uw(2814),
+       pw = Uw(41185);
```

#### 68. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L459)

```diff
-       return (0, mI.r)(II.size, II.face)
+       return (0, uw.p)(ww.size, ww.face)
```

#### 69. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L467-L468` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L467-L468) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L467-L468)

```diff
-       const iI = "number" === typeof II ? II : "string" === typeof II ? Number(II.replace("px", "")) : NaN;
-       return Number.isFinite(iI) && iI > 0 ? iI : JI
+       const Uw = "number" === typeof ww ? ww : "string" === typeof ww ? Number(ww.replace("px", "")) : NaN;
+       return Number.isFinite(Uw) && Uw > 0 ? Uw : Pw
```

#### 70. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L472)

```diff
-       return xI(II) ? II : void 0
+       return tw(ww) ? ww : void 0
```

#### 71. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L476-L477` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L476-L477) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L476-L477)

```diff
-       const JI = "number" === typeof II ? pI.x[II] : II;
-       return "string" === typeof JI && Object.hasOwn(pI.l, JI) ? pI.l[JI] : void 0
+       const Pw = "number" === typeof ww ? Fw.y[ww] : ww;
+       return "string" === typeof Pw && Object.hasOwn(Fw.h, Pw) ? Fw.h[Pw] : void 0
```

#### 72. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L481)

```diff
-       return "string" === typeof II ? II : xI(II) ? "string" === typeof II.translationKey ? JI.translate(II.translationKey, II.params).map((II => "string" === typeof II ? II : II.icon)).join("") : "string" === typeof II.entityName ? JI.shownPlayerName(II.entityName) : "" : void 0 … [truncated]
+       return "string" === typeof ww ? ww : tw(ww) ? "string" === typeof ww.translationKey ? Pw.translate(ww.translationKey, ww.params).map((ww => "string" === typeof ww ? ww : ww.icon)).join("") : "string" === typeof ww.entityName ? Pw.shownPlayerName(ww.entityName) : "" : void 0 … [truncated]
```

#### 73. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L502)

```diff
-             colour: (0, rI.Dc)(II),
+             colour: (0, Dw.nc)(ww),
```

#### 74. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L507)

```diff
-         if (xI(XI) && (0, rI.Rb)(XI)) {
+         if (tw(gw) && (0, Dw.Ib)(gw)) {
```

#### 75. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L512)

```diff
-             ...(0, mI.B)(II, JI)
+             ...(0, uw.A)(ww, Pw)
```

#### 76. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L517-L518` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L517-L518) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L517-L518)

```diff
-         xI(XI) && (0, rI.Nb)(XI) ? (II = iI.keyBindingText(String(XI.action)), HI = eI(XI.style)) : xI(XI) && "str" in XI ? (II = XI.str, HI = eI(XI.style)) : (II = XI, HI = xI(XI) && "entityName" in XI ? {
-           color: (0, rI.Dc)(eI(XI.style))
+         tw(gw) && (0, Dw.Gb)(gw) ? (ww = Uw.keyBindingText(String(gw.action)), Ww = Qw(gw.style)) : tw(gw) && "str" in gw ? (ww = gw.str, Ww = Qw(gw.style)) : (ww = gw, Ww = tw(gw) && "entityName" in gw ? {
+           color: (0, Dw.nc)(Qw(gw.style))
```

#### 77. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L521)

```diff
-           hI = null !== (MI = (0, rI.Dc)(HI)) && void 0 !== MI ? MI : pI,
+           sw = null !== (Lw = (0, Dw.nc)(Ww)) && void 0 !== Lw ? Lw : Fw,
```

#### 78. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L573)

```diff
-       return "icon" === II.kind ? II.size : "bar" === II.kind ? II.width : "rank" === II.kind ? II.rank.icon === pI.p ? EI.b + wI.HORIZONTAL_PADDING : function(II, JI) {
+       return "icon" === ww.kind ? ww.size : "bar" === ww.kind ? ww.width : "rank" === ww.kind ? ww.rank.icon === Fw.l ? jw.b + ow.HORIZONTAL_PADDING : function(ww, Pw) {
```

#### 79. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L616-L617` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L616-L617) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L616-L617)

```diff
-           rI = null !== (LI = II.opacity) && void 0 !== LI ? LI : 1,
-           mI = (0, gI.h)(II.icon);
+           Dw = null !== (Zw = ww.opacity) && void 0 !== Zw ? Zw : 1,
+           uw = (0, pw.c)(ww.icon);
```

#### 80. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L619-L620)

```diff
-         if (mI) return nI(mI, JI, pI, II.size, null !== (XI = II.colour) && void 0 !== XI ? XI : "white", rI, xI), II.size;
-         if ((0, gI.p)(II.icon, kI.isItemName)) {
+         if (uw) return Hw(uw, Pw, Fw, ww.size, null !== (gw = ww.colour) && void 0 !== gw ? gw : "white", Dw, tw), ww.size;
+         if ((0, pw.g)(ww.icon, ew.isItemName)) {
```

#### 81. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L623)

```diff
-           if (iI) nI(iI, JI, pI, II.size, null !== (HI = II.colour) && void 0 !== HI ? HI : "white", rI, xI);
+           if (Uw) Hw(Uw, Pw, Fw, ww.size, null !== (Ww = ww.colour) && void 0 !== Ww ? Ww : "white", Dw, tw);
```

#### 82. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L635)

```diff
-       if ("bar" === II.kind) return (0, mI.u)(xI, II.bar, {
+       if ("bar" === ww.kind) return (0, uw.s)(tw, ww.bar, {
```

#### 83. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L642)

```diff
-         const mI = null !== PI && void 0 !== PI ? PI : hI(II, xI, kI);
+         const uw = null !== hw && void 0 !== hw ? hw : sw(ww, tw, ew);
```

#### 84. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L648)

```diff
-           if (kI.icon === pI.p) return void(0, EI.f)(gI, JI, iI, rI, mI, ((II, JI, iI, pI, rI, mI) => {
+           if (ew.icon === Fw.l) return void(0, jw.i)(pw, Pw, Uw, Dw, uw, ((ww, Pw, Uw, Fw, Dw, uw) => {
```

#### 85. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L663-L664` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L663-L664) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L663-L664)

```diff
-       const ZI = null !== PI && void 0 !== PI ? PI : xI.measureText(II.text).width;
-       return (0, mI.I)(xI, null !== (DI = II.opacity) && void 0 !== DI ? DI : 1, (() => {
+       const aw = null !== hw && void 0 !== hw ? hw : tw.measureText(ww.text).width;
+       return (0, uw.F)(tw, null !== (Ew = ww.opacity) && void 0 !== Ew ? Ew : 1, (() => {
```

#### 86. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L672)

```diff
-         }(II.text, JI, iI + rI - wI.VERTICAL_PADDING + 5, qI, null !== (pI = II.colour) && void 0 !== pI ? pI : "white", xI)
+         }(ww.text, Pw, Uw + Dw - ow.VERTICAL_PADDING + 5, nw, null !== (Fw = ww.colour) && void 0 !== Fw ? Fw : "white", tw)
```

#### 87. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L684)

```diff
-         of II) JI.imageSmoothingEnabled = !1, (0, mI.I)(JI, gI, (() => {
+         of ww) Pw.imageSmoothingEnabled = !1, (0, uw.F)(Pw, pw, (() => {
```

#### 88. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L691)

```diff
-       (0, mI.I)(gI, EI, (() => {
+       (0, uw.F)(pw, jw, (() => {
```

#### 89. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L707)

```diff
-   41732: (II, JI, iI) => {
+   41250: (ww, Pw, Uw) => {
```

#### 90. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L709-L713` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L709-L713) · [Before (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L709-L713)

```diff
-       c: () => JJ,
-       g: () => gJ,
-       h: () => lI,
-       l: () => zI,
-       p: () => BI,
+       b: () => UP,
+       f: () => oP,
+       i: () => Xw,
+       k: () => bw,
+       o: () => wP,
```

#### 91. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L716-L717` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L716-L717) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L716-L717)

```diff
-       w: () => vI,
-       x: () => QI
+       v: () => Nw,
+       y: () => rw
```

#### 92. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L719-L731` → after: `L719-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L719-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L719-L731) · [Before (L719-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L719-L731)

```diff
-     var pI = iI(7895),
-       rI = iI(41777),
-       mI = iI(39084),
-       EI = iI(6334),
-       gI = iI(6327),
-       wI = iI(1923),
-       MI = iI(41645),
-       uI = iI(114),
-       xI = iI(1622),
-       kI = iI(41669),
-       eI = iI(41741),
-       PI = iI(468),
-       DI = iI(41748);
+     var Fw = Uw(7818),
+       Dw = Uw(41286),
+       uw = Uw(38707),
+       jw = Uw(6183),
+       pw = Uw(6179),
+       ow = Uw(1866),
+       Lw = Uw(41179),
+       Kw = Uw(127),
+       tw = Uw(1587),
+       ew = Uw(41202),
+       Qw = Uw(41258),
+       hw = Uw(472),
+       Ew = Uw(41261);
```

#### 93. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L746) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L746)

```diff
-       ZI = new RegExp(`[${hI.rest.map((II=>{let[JI,iI]=II;return`\\u{${JI.toString(16)}}-\\u{${iI.toString(16)}}`})).join("")}]`, "u");
+       aw = new RegExp(`[${sw.rest.map((ww=>{let[Pw,Uw]=ww;return`\\u{${Pw.toString(16)}}-\\u{${Uw.toString(16)}}`})).join("")}]`, "u");
```

#### 94. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L750)

```diff
-         console.warn(`[bloxd-wasm-client] the text font's ${II} file did not load`, JI)
+         console.warn(`[bloxd-wasm-client] the text font's ${ww} file did not load`, Pw)
```

#### 95. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L757-L765` → after: `L757-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L757-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L757-L765) · [Before (L757-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L757-L765)

```diff
-     var FI = iI(41764),
-       NI = iI(11681),
-       AI = iI(11095),
-       VI = iI(11287),
-       bI = iI(11408),
-       WI = iI(11520),
-       GI = iI(11542),
-       jI = iI(11557),
-       oI = iI(41658);
+     var Mw = Uw(41278),
+       mw = Uw(11502),
+       fw = Uw(10850),
+       Bw = Uw(11040),
+       zw = Uw(11192),
+       Yw = Uw(11317),
+       Sw = Uw(11337),
+       iw = Uw(11357),
+       kw = Uw(41185);
```

#### 96. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L767-L769` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L767-L769) · [Before (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L767-L769)

```diff
-         youtube: NI.d,
-         "person-military-pointing": AI.c,
-         sparkle: VI.d,
+         youtube: mw.g,
+         "person-military-pointing": fw.d,
+         sparkle: Bw.f,
```

#### 97. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L772-L774` → after: `L772-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L772-L774) · [Before (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L772-L774)

```diff
-         wrench: GI.g,
-         zap: jI.e,
-         ...kI.d
+         wrench: Sw.i,
+         zap: iw.g,
+         ...ew.e
```

#### 98. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L778)

```diff
-         return [JI, (0, oI.e)(iI)]
+         return [Pw, (0, kw.b)(Uw)]
```

#### 99. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L809)

```diff
-     }(0, kI.h)((() => {
+     }(0, ew.n)((() => {
```

#### 100. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L811)

```diff
-     })), (0, wI.u)((() => {
+     })), (0, ow.s)((() => {
```

#### 101. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L823)

```diff
-           this.latin = new FontFace(LI, `url(${(0,DI.h)()}) format("woff2")`, {
+           this.latin = new FontFace(Zw, `url(${(0,Ew.d)()}) format("woff2")`, {
```

#### 102. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L828)

```diff
-           const II = new FontFace(LI, `url(${(0,DI.j)()}) format("woff2")`, {
+           const ww = new FontFace(Zw, `url(${(0,Ew.e)()}) format("woff2")`, {
```

#### 103. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L849) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L849)

```diff
-         await this.load(), this.loadFor(II), await document.fonts.load(`16px '${LI}'`, II).catch((JI => {
+         await this.load(), this.loadFor(ww), await document.fonts.load(`16px '${Zw}'`, ww).catch((Pw => {
```

#### 104. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L872)

```diff
-           const JI = II.flatMap((II => null === II ? [] : [(0, PI.zc)(II)]));
+           const Pw = ww.flatMap((ww => null === ww ? [] : [(0, hw.tc)(ww)]));
```

#### 105. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L889) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L889)

```diff
-       const rI = iI ? `${II}#${iI.join(",")}` : II,
+       const Dw = Uw ? `${ww}#${Uw.join(",")}` : ww,
```

#### 106. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L893)

```diff
-         image: null !== (pI = pJ.get(rI)) && void 0 !== pI ? pI : null
+         image: null !== (Fw = DP.get(Dw)) && void 0 !== Fw ? Fw : null
```

#### 107. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L904)

```diff
-             const mI = (0, MI.g)(II.width, II.height),
+             const uw = (0, Lw.c)(ww.width, ww.height),
```

#### 108. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L908)

```diff
-             return mI.drawImage(II, 0, 0), mI.globalCompositeOperation = "multiply", mI.fillStyle = `rgb(${iI}, ${pI}, ${rI})`, mI.fillRect(0, 0, EI.width, EI.height), mI.globalCompositeOperation = "destination-in", mI.drawImage(II, 0, 0), EI
+             return uw.drawImage(ww, 0, 0), uw.globalCompositeOperation = "multiply", uw.fillStyle = `rgb(${Uw}, ${Fw}, ${Dw})`, uw.fillRect(0, 0, jw.width, jw.height), uw.globalCompositeOperation = "destination-in", uw.drawImage(ww, 0, 0), jw
```

#### 109. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L916)

```diff
-         console.warn(`[bloxd-wasm-client] text icon ${II} did not load`, JI), iJ.get(rI) === EI && (iJ.delete(rI), pJ.delete(rI), null !== EI.image && vI(!1))
+         console.warn(`[bloxd-wasm-client] text icon ${ww} did not load`, Pw), FP.get(Dw) === jw && (FP.delete(Dw), DP.delete(Dw), null !== jw.image && Nw(!1))
```

#### 110. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L918)

```diff
-     }(0, eI.e)((() => {
+     }(0, Qw.b)((() => {
```

#### 111. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L933)

```diff
-       return mJ.has(II) ? rJ(`icon:${II}`, (async () => {
+       return jP.has(ww) ? uP(`icon:${ww}`, (async () => {
```

#### 112. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L935)

```diff
-         return null !== (JI = null === (iI = (0, eI.j)()) || void 0 === iI ? void 0 : iI.textureUrl(II)) && void 0 !== JI ? JI : (await (0, FI.c)()).ingameIconUrl(II)
+         return null !== (Pw = null === (Uw = (0, Qw.d)()) || void 0 === Uw ? void 0 : Uw.textureUrl(ww)) && void 0 !== Pw ? Pw : (await (0, Mw.b)()).ingameIconUrl(ww)
```

#### 113. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L949)

```diff
-       shownPlayerName: II => (0, xI.d)(II, aI.hiddenNames),
+       shownPlayerName: ww => (0, tw.g)(ww, Ow.hiddenNames),
```

#### 114. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L951-L952` → after: `L951-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L951-L952) · [Before (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L951-L952)

```diff
-         const iI = "object" === typeof JI && null !== JI ? JI : void 0;
-         return aI.translate(II, (0, xI.g)(iI, aI.hiddenNames))
+         const Uw = "object" === typeof Pw && null !== Pw ? Pw : void 0;
+         return Ow.translate(ww, (0, tw.j)(Uw, Ow.hiddenNames))
```

#### 115. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L958)

```diff
-         if ("unasked" === MJ && (MJ = "loading", (0, gI.g)().then((() => {
+         if ("unasked" === KP && (KP = "loading", (0, pw.f)().then((() => {
```

#### 116. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L963) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L963)

```diff
-         const JI = (0, EI.e)(II),
+         const Pw = (0, jw.d)(ww),
```

#### 117. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L966) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L966)

```diff
-         const pI = (0, gI.e)(II),
+         const Fw = (0, pw.c)(ww),
```

#### 118. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L969-L971` → after: `L969-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L969-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L969-L971) · [Before (L969-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L969-L971)

```diff
-         const MI = void 0 !== JI && "GrayscaleArmour" === (0, mI.itemTypeOf)(JI) || Object.hasOwn(rI.c, II),
-           uI = null !== pI && void 0 !== pI ? pI : II;
-         return rJ(wI ? `block:${uI}` : `item:${uI}`, (async () => {
+         const Lw = void 0 !== Pw && "GrayscaleArmour" === (0, uw.itemTypeOf)(Pw) || Object.hasOwn(Dw.e, ww),
+           Kw = null !== Fw && void 0 !== Fw ? Fw : ww;
+         return uP(ow ? `block:${Kw}` : `item:${Kw}`, (async () => {
```

#### 119. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L973)

```diff
-           const iI = (0, eI.j)(),
+           const Uw = (0, Qw.d)(),
```

#### 120. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L975-L976` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L975-L976) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L975-L976)

```diff
-           return null !== (II = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.textureUrl(uI)) && void 0 !== JI ? JI : pI.itemSpriteUrl(uI)) && void 0 !== II ? II : wI ? null : pI.notFoundUrl()
-         }), MI ? (0, rI.e)(II) : void 0)
+           return null !== (ww = null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.textureUrl(Kw)) && void 0 !== Pw ? Pw : Fw.itemSpriteUrl(Kw)) && void 0 !== ww ? ww : ow ? null : Fw.notFoundUrl()
+         }), Lw ? (0, Dw.i)(ww) : void 0)
```

#### 121. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L982-L983` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L982-L983) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L982-L983)

```diff
-         const iI = (0, oI.t)(II);
-         return iI ? (sI.set(II, iI), iI) : ((0, oI.l)() ? SI.has(II) || (SI.add(II), console.warn(`[bloxd-wasm-client] unknown rank icon "${II}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : tI = !0, null)
+         const Uw = (0, kw.h)(ww);
+         return Uw ? (Gw.set(ww, Uw), Uw) : ((0, kw.d)() ? Cw.has(ww) || (Cw.add(ww), console.warn(`[bloxd-wasm-client] unknown rank icon "${ww}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : vw = !0, null)
```

#### 122. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L985)

```diff
-       isItemName: II => void 0 !== (0, EI.e)(II),
+       isItemName: ww => void 0 !== (0, jw.d)(ww),
```

#### 123. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L997) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L997)

```diff
-   41748: (II, JI, iI) => {
+   41261: (ww, Pw, Uw) => {
```

#### 124. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L999)

```diff
-       return iI(41755)
+       return Uw(41270)
```

#### 125. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1003` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1003) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1003)

```diff
-       return iI(41758)
+       return Uw(41274)
```

#### 126. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1011-L1012` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1012) · [Before (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1011-L1012)

```diff
-       h: () => pI,
-       j: () => rI
+       e: () => Dw
```

#### 127. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1015` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1015) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1015)

```diff
-   41777: (II, JI, iI) => {
+   41286: (ww, Pw, Uw) => {
```

#### 128. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1027-L1028` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1027-L1028) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1027-L1028)

```diff
-       c: () => mI,
-       e: () => pI
+       e: () => uw,
+       i: () => Fw
```

#### 129. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1056)

```diff
-   41661: (II, JI, iI) => {
+   41190: (ww, Pw, Uw) => {
```

#### 130. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1061` → after: `L1059-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1059-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1059-L1061) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1061)

```diff
-       g: () => xI
+       e: () => Ew,
+       g: () => hw,
+       h: () => tw
```

#### 131. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1063` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1063) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1063)

```diff
-     var pI = iI(39331);
+     var Fw = Uw(38945);
```

#### 132. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1067) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1067)

```diff
-       gI = pI.d,
+       pw = Fw.b,
```

#### 133. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1122` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1122) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1122)

```diff
-         }))) && void 0 !== JI ? JI : kI[0])[0]
+         }))) && void 0 !== Pw ? Pw : ew[0])[0]
```

#### 134. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1127)

```diff
-   39331: (II, JI, iI) => {
+   38945: (ww, Pw, Uw) => {
```

#### 135. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1129` → after: `L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1129) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1129)

```diff
-       d: () => pI
+       b: () => Fw
```

#### 136. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1133) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1133)

```diff
-   7895: (II, JI, iI) => {
+   7818: (ww, Pw, Uw) => {
```

#### 137. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1139` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1139) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1139)

```diff
-   41755: (II, JI, iI) => {
+   41270: (ww, Pw, Uw) => {
```

#### 138. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1142` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/130.js#L1142) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/130.js#L1142)

```diff
-   41758: (II, JI, iI) => {
+   41274: (ww, Pw, Uw) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   7915: (II, JI, iI) => {
+   7836: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L6-L7)

```diff
-       c: () => GI,
-       e: () => WI
+       b: () => Sw,
+       f: () => Yw
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L9-L10)

```diff
-     var pI = iI(7921),
-       rI = iI(453);
+     var Fw = Uw(7845),
+       Dw = Uw(459);
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L21-L23)

```diff
-       DI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${PI}$`),
-       LI = new RegExp(`[?\uff1f]${PI}$`),
-       XI = new RegExp(`[!\uff01]${PI}$`),
+       Ew = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${hw}$`),
+       Zw = new RegExp(`[?\uff1f]${hw}$`),
+       gw = new RegExp(`[!\uff01]${hw}$`),
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L26-L27)

```diff
-       hI = new RegExp(`[${qI}]`),
-       ZI = new RegExp(`[${qI}]|[^${qI}]+`, "g"),
+       sw = new RegExp(`[${nw}]`),
+       aw = new RegExp(`[${nw}]|[^${nw}]+`, "g"),
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L42)

```diff
-       const rI = null !== (JI = iI.match(KI)) && void 0 !== JI ? JI : [];
+       const Dw = null !== (Pw = Uw.match(Aw)) && void 0 !== Pw ? Pw : [];
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L45)

```diff
-         const II = null !== (mI = null === (EI = iI.match(/\p{L}/gu)) || void 0 === EI ? void 0 : EI.length) && void 0 !== mI ? mI : 0;
+         const ww = null !== (uw = null === (jw = Uw.match(/\p{L}/gu)) || void 0 === jw ? void 0 : jw.length) && void 0 !== uw ? uw : 0;
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L65)

```diff
-         PI = null !== (iI = null === eI || void 0 === eI ? void 0 : eI.syllableMs) && void 0 !== iI ? iI : pI.c,
+         hw = null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.syllableMs) && void 0 !== Uw ? Uw : Fw.b,
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L68)

```diff
-           for (const pI of (0, rI.Jc)(II))
+           for (const Fw of (0, Dw.xc)(ww))
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L88)

```diff
-                 for (const rI of null !== (iI = II.match(ZI)) && void 0 !== iI ? iI : []) {
+                 for (const Dw of null !== (Uw = ww.match(aw)) && void 0 !== Uw ? Uw : []) {
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L115)

```diff
-         const II = null !== (VI = null === (bI = pI.at(-1)) || void 0 === bI ? void 0 : bI.text) && void 0 !== VI ? VI : "",
+         const ww = null !== (Bw = null === (zw = Fw.at(-1)) || void 0 === zw ? void 0 : zw.text) && void 0 !== Bw ? Bw : "",
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L129)

```diff
-             EI += yI(`${nI(XI.text)}|${rI}`) * mI.variationSemitones;
+             jw += lw(`${Hw(gw.text)}|${Dw}`) * uw.variationSemitones;
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L141)

```diff
-           AI += pI * PI + (DI.test(XI.text) ? EI : HI.test(XI.text) ? mI : 0)
+           fw += Fw * hw + (Ew.test(gw.text) ? jw : Ww.test(gw.text) ? uw : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L145)

```diff
-         pieces: qI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
+         pieces: nw.map((ww => "space" === ww.kind ? ww : "icon" === ww.kind ? {
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L157-L159` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L157-L159) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L157-L159)

```diff
-     var NI = iI(1566),
-       AI = iI(1612),
-       VI = iI(2687);
+     var mw = Uw(1527),
+       fw = Uw(1577),
+       Bw = Uw(2634);
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L164)

```diff
-       return (0, NI.s)(JI, II.translationKey, (0, NI.o)(II.params, VI.b.shown))
+       return (0, mw.v)(Pw, ww.translationKey, (0, mw.u)(ww.params, Bw.b.shown))
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L168)

```diff
-       const JI = void 0 === II.voice ? null : (0, pI.k)(II.voice),
+       const Pw = void 0 === ww.voice ? null : (0, Fw.m)(ww.voice),
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L186)

```diff
-   66761: (II, JI, iI) => {
+   66221: (ww, Pw, Uw) => {
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L190-L195` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L190-L195) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L190-L195)

```diff
-     var pI = iI(991),
-       rI = iI(114),
-       mI = iI(4034),
-       EI = iI(45935),
-       gI = iI(66752),
-       wI = iI(47002);
+     var Fw = Uw(997),
+       Dw = Uw(127),
+       uw = Uw(4014),
+       jw = Uw(45347),
+       pw = Uw(66214),
+       ow = Uw(46418);
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L198)

```diff
-         this.bounds = new Int32Array(6 * wI.f), this.next = new Float64Array(4 * wI.f), this.sent = new Float64Array(4 * wI.f), this.nG = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+         this.bounds = new Int32Array(6 * ow.h), this.next = new Float64Array(4 * ow.h), this.sent = new Float64Array(4 * ow.h), this.Uy = 0, this.midX = 0, this.midY = 0, this.midZ = 0
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L234)

```diff
-         let rI = JI === this.nG;
+         let Dw = Pw === this.Uy;
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L236)

```diff
-         rI || (pI.set(iI), this.nG = JI, II.setLavaLights(pI, JI))
+         Dw || (Fw.set(Uw), this.Uy = Pw, ww.setLavaLights(Fw, Pw))
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L239-L240` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L239-L240) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L239-L240)

```diff
-     var uI = iI(12989),
-       xI = iI(45947);
+     var Kw = Uw(12813),
+       tw = Uw(45367);
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L256)

```diff
-         blendMode: mI.f.Add,
+         blendMode: uw.g.Add,
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L272-L273` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L272-L273) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L272-L273)

```diff
-       const JI = uI.e[II];
-       return 0 !== II && !JI.model && !JI.Pk && !JI.transTex
+       const Pw = Kw.h[ww];
+       return 0 !== ww && !Pw.model && !Pw.pe && !Pw.transTex
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L300)

```diff
-         this.lava = II, this.fluidColumn = JI, this.hang = new gI.e(DI, 4, hI), this.land = new gI.e(qI, 4, hI), this.falls = Array.from({
+         this.lava = ww, this.fluidColumn = Pw, this.hang = new pw.c(Ew, 4, sw), this.land = new pw.c(nw, 4, sw), this.falls = Array.from({
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L302)

```diff
-         }, ((II, JI) => new gI.e(function(II) {
+         }, ((ww, Pw) => new pw.c(function(ww) {
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L331)

```diff
-         if (!(0, xI.i)(EI) || !this.dripsUnder(II, JI, mI, pI)) return;
+         if (!(0, tw.f)(jw) || !this.dripsUnder(ww, Pw, uw, Fw)) return;
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L371-L372` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L371-L372) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L371-L372)

```diff
-             if (uI.e[JI].Pk) {
-               const iI = !HI(kI) && JI < this.fluidColumn.length && II.drawsLoweredFluidTops() ? this.fluidColumn[JI] & EI.c : 0;
+             if (Kw.h[Pw].pe) {
+               const Uw = !Ww(ew) && Pw < this.fluidColumn.length && ww.drawsLoweredFluidTops() ? this.fluidColumn[Pw] & jw.e : 0;
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L377)

```diff
-               wI.speck = (0, xI.i)(JI), wI.drop = 4 * (mI - eI - (wI.speck ? 1 : 0));
+               ow.speck = (0, tw.f)(Pw), ow.drop = 4 * (uw - Qw - (ow.speck ? 1 : 0));
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L476-L478` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L476-L478) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L476-L478)

```diff
-     var FI = iI(955),
-       NI = iI(12961),
-       AI = iI(19);
+     var Mw = Uw(958),
+       mw = Uw(12782),
+       fw = Uw(25);
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L481)

```diff
-       WI = FI.g.ue * FI.g.playerEyeToHeightRatio;
+       Yw = Mw.h.FQ * Mw.h.playerEyeToHeightRatio;
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L489)

```diff
-           Up: this.popAt,
+           TF: this.popAt,
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L512)

```diff
-         const pI = (0, NI.f)("lavaPop");
+         const Fw = (0, mw.e)("lavaPop");
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L519) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L519)

```diff
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (AI.p.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (AI.p.unsubscribe(this.adWatch), this.adWatch = null)
+         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (fw.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (fw.l.unsubscribe(this.adWatch), this.adWatch = null)
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L547)

```diff
-         wI ? Math.abs(gI - this.levels[JI]) > .002 && (this.levels[JI] = gI, wI.setRelativeVolume(gI)) : (this.levels[JI] = gI, this.loops[JI] = II.playSound(this.localPlayerId, "lavaNear", gI, 1, void 0, !0), this.volumeWatch ??= AI.p.subscribe("appManagerUpdated|soundVolume", t … [truncated]
+         ow ? Math.abs(pw - this.levels[Pw]) > .002 && (this.levels[Pw] = pw, ow.setRelativeVolume(pw)) : (this.levels[Pw] = pw, this.loops[Pw] = ww.playSound(this.localPlayerId, "lavaNear", pw, 1, void 0, !0), this.volumeWatch ??= fw.l.subscribe("appManagerUpdated|soundVolume", t … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L599)

```diff
-         blendMode: mI.f.Add,
+         blendMode: uw.g.Add,
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L614)

```diff
-         blendMode: mI.f.Add,
+         blendMode: uw.g.Add,
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L629)

```diff
-         blendMode: mI.f.Standard,
+         blendMode: uw.g.Standard,
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L670-L671` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L670-L671) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L670-L671)

```diff
-         this.localPlayerId = II, this.sounds = JI, this.lava = new Uint8Array(65536), this.fluidColumn = (0, EI.m)(), this.embers = new gI.e(YI, JJ, lI), this.pops = new gI.e(RI, iJ, vI), this.popSmoke = new gI.e(QI, pJ, zI), this.smoke = new gI.e(UI, rJ, BI), this.drips = new yI … [truncated]
-         for (const iI of (0, EI.e)("lava")) this.lava[iI] = 1;
+         this.localPlayerId = ww, this.sounds = Pw, this.lava = new Uint8Array(65536), this.fluidColumn = (0, jw.r)(), this.embers = new pw.c(Jw, UP, Xw), this.pops = new pw.c(Vw, FP, Nw), this.popSmoke = new pw.c(rw, DP, bw), this.smoke = new pw.c(Iw, uP, wP), this.drips = new lw … [truncated]
+         for (const Uw of (0, jw.i)("lava")) this.lava[Uw] = 1;
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L708) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L708)

```diff
-         this.x0 = Math.floor(II[0]) - 8, this.y0 = Math.floor(II[1]) - 5, this.z0 = Math.floor(II[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = II[0], this.ear[1] = II[1] + WI, this.ear[2] = II[2], this.feetY = II[1], this.band = 0, this.lights.Ax(t … [truncated]
+         this.x0 = Math.floor(ww[0]) - 8, this.y0 = Math.floor(ww[1]) - 5, this.z0 = Math.floor(ww[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ww[0], this.ear[1] = ww[1] + Yw, this.ear[2] = ww[2], this.feetY = ww[1], this.band = 0, this.lights.zt(t … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L733)

```diff
-             HI = PI + 1 - (kI ? (this.fluidColumn[uI] & EI.c) / 16 : 0);
+             Ww = hw + 1 - (ew ? (this.fluidColumn[Kw] & jw.e) / 16 : 0);
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L775) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L775)

```diff
-               return "undefined" !== typeof window && (II = (0, rI.isMobile)(), JI = (0, pI.e)(), II && null !== JI && uJ.has(JI));
+               return "undefined" !== typeof window && (ww = (0, Dw.isMobile)(), Pw = (0, Fw.b)(), ww && null !== Pw && tP.has(Pw));
```

#### 44. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L789)

```diff
-   66752: (II, JI, iI) => {
+   66214: (ww, Pw, Uw) => {
```

#### 45. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L792)

```diff
-       e: () => mI
+       c: () => uw
```

#### 46. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L808)

```diff
-         const mI = null !== (pI = this.particles) && void 0 !== pI ? pI : this.make(II, JI, iI);
+         const uw = null !== (Fw = this.particles) && void 0 !== Fw ? Fw : this.make(ww, Pw, Uw);
```

#### 47. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L833)

```diff
-             texture: null !== (iI = II.texture) && void 0 !== iI ? iI : II.soft ? rI : "square_particle",
+             texture: null !== (Uw = ww.texture) && void 0 !== Uw ? Uw : ww.soft ? Dw : "square_particle",
```

#### 48. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L863)

```diff
-   7921: (II, JI, iI) => {
+   7845: (ww, Pw, Uw) => {
```

#### 49. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L865-L867` → after: `L865-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L865-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L865-L867) · [Before (L865-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L865-L867)

```diff
-       c: () => rI,
-       e: () => pI,
-       g: () => mI,
+       b: () => Dw,
+       d: () => Fw,
+       h: () => uw,
```

#### 50. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L869)

```diff
-       k: () => EI
+       m: () => jw
```

#### 51. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1013` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/131.js#L1013) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/131.js#L1013)

```diff
-       return "string" !== typeof II ? II : Object.hasOwn(mI, II) ? mI[II] : null
+       return "string" !== typeof ww ? ww : Object.hasOwn(uw, ww) ? uw[ww] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   7927: (II, JI, iI) => {
+   7858: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/132.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/132.js#L15-L17)

```diff
-     var pI, rI = iI(7931),
-       mI = iI(6468),
-       EI = iI(7280);
+     var Fw, Dw = Uw(7863),
+       uw = Uw(6345),
+       jw = Uw(7206);
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/132.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/132.js#L35)

```diff
-       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
+       Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/132.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/132.js#L104)

```diff
-           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
+           } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/132.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/132.js#L112)

```diff
-       for (const mI of EI.c) document.addEventListener(mI, MI, {
+       for (const uw of jw.b) document.addEventListener(uw, Lw, {
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/132.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/132.js#L177)

```diff
-     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
+     nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   7927: (II, JI, iI) => {
+   7858: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L15-L17)

```diff
-     var pI, rI = iI(7931),
-       mI = iI(6468),
-       EI = iI(7280);
+     var Fw, Dw = Uw(7863),
+       uw = Uw(6345),
+       jw = Uw(7206);
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L35)

```diff
-       rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
+       Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L104)

```diff
-           } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
+           } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L112)

```diff
-       for (const mI of EI.c) document.addEventListener(mI, MI, {
+       for (const uw of jw.b) document.addEventListener(uw, Lw, {
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L177)

```diff
-     qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
+     nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L181)

```diff
-   12950: (II, JI, iI) => {
+   12765: (ww, Pw, Uw) => {
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L183-L186` → after: `L183-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L183-L186) · [Before (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L183-L186)

```diff
-     var pI = iI(7927),
-       rI = iI(12952),
-       mI = iI(12961),
-       EI = iI(2342);
+     var Fw = Uw(7858),
+       Dw = Uw(12773),
+       uw = Uw(12782),
+       jw = Uw(2285);
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L188)

```diff
-     (0, EI.c)((II => {
+     (0, jw.b)((ww => {
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/133.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/133.js#L190)

```diff
-         src: [...(0, mI.w)("uiClick").src]
+         src: [...(0, uw.r)("uiClick").src]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   38402: (II, JI, iI) => {
+   38075: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/134.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/134.js#L9-L10)

```diff
-     var pI = iI(6074),
-       rI = iI(7927);
+     var Fw = Uw(5956),
+       Dw = Uw(7858);
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/134.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/134.js#L47)

```diff
-               gI += iI - (null !== (pI = EI.get(JI)) && void 0 !== pI ? pI : 0), EI.set(JI, iI);
+               pw += Uw - (null !== (Fw = jw.get(Pw)) && void 0 !== Fw ? Fw : 0), jw.set(Pw, Uw);
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/134.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/134.js#L77)

```diff
-   7927: (II, JI, iI) => {
+   7858: (ww, Pw, Uw) => {
```
