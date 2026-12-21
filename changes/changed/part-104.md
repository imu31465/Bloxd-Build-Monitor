# Changed — Bundle Modifications Report (Part 104 / 145)

- **Updated at**: `2026-12-21T13:26 JST`
- **Part**: `104 / 145` (**444** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 103](part-103.md) · [Part 105 →](part-105.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (wnn0nb.b9159c50 → dgk76.0ac415f8 · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (846 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 716. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7897` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7801) · [Before (L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7897)

```diff
-           }).getResult() || "inGame" !== Me.d.get("gameState")) return
+           }).getResult() || "inGame" !== rk.c.get("gameState")) return
```

#### 717. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7899-L7900` → after: `L7803-L7804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7803-L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7803-L7804) · [Before (L7899-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7899-L7900)

```diff
-       const ee = await (0, te.d)();
-       "stay" !== ee && "inGame" === Me.d.get("gameState") && ("save" === ee && (0, te.g)(), (0, qe.g)())
+       const kk = await (0, Tk.c)();
+       "stay" !== kk && "inGame" === rk.c.get("gameState") && ("save" === kk && (0, Tk.g)(), (0, Yk.f)())
```

#### 718. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7903` → after: `L7807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7807) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7903)

```diff
-   12110: (ee, Pe, Ne) => {
+   11950: (kk, Rk, jk) => {
```

#### 719. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7905-L7906` → after: `L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7809) · [Before (L7905-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7905-L7906)

```diff
-       $: () => We,
-       C: () => De,
+       A: () => dk,
```

#### 720. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7909` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7812) · [Before (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7909)

```diff
-       I: () => ue,
+       J: () => yk,
```

#### 721. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7911-L7912` → after: `L7814-L7815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7814-L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7814-L7815) · [Before (L7911-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7911-L7912)

```diff
-       O: () => Re,
-       S: () => Le,
+       M: () => Ek,
+       Q: () => Yk,
```

#### 722. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7914-L7915` → after: `L7817-L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7817-L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7817-L7820) · [Before (L7914-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7914-L7915)

```diff
-       Y: () => Me,
-       _: () => Se,
+       W: () => Sk,
+       Z: () => pk,
+       b: () => Zk,
+       bb: () => Hk,
```

#### 723. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7921-L7923` → after: `L7826-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7826-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7826-L7828) · [Before (L7921-L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7921-L7923)

```diff
-       h: () => le,
-       i: () => te,
-       m: () => je,
+       j: () => nk,
+       l: () => Bk,
+       p: () => qk,
```

#### 724. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7925-L7926` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7830) · [Before (L7925-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7925-L7926)

```diff
-       r: () => Ze,
-       u: () => ye,
+       s: () => Ak,
```

#### 725. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7928` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7832) · [Before (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7928)

```diff
-       y: () => de
+       x: () => Fk
```

#### 726. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7971` → after: `L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7875) · [Before (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L7971)

```diff
-           return "linear" === Pe ? Ne : Ne * Ne
+           return "linear" === Rk ? jk : jk * jk
```

#### 727. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8015` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7919) · [Before (L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8015)

```diff
-         return ee ? this.held ? !!(this.timing && Pe >= this.nextFireMs) && (this.nextFireMs = Pe + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Pe + (null !== (Ne = null === (Me = this.timing) || void 0 === Me ? void 0 : Me.in … [truncated]
+         return kk ? this.held ? !!(this.timing && Rk >= this.nextFireMs) && (this.nextFireMs = Rk + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Rk + (null !== (jk = null === (rk = this.timing) || void 0 === rk ? void 0 : rk.in … [truncated]
```

#### 728. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8035` → after: `L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7939) · [Before (L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8035)

```diff
-         return ee !== this.direction && (this.timer.reset(), this.direction = ee), this.timer.update(null !== ee, Pe) ? ee : null
+         return kk !== this.direction && (this.timer.reset(), this.direction = kk), this.timer.update(null !== kk, Rk) ? kk : null
```

#### 729. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8042` → after: `L7946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7946) · [Before (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8042)

```diff
-   12667: (ee, Pe, Ne) => {
+   12547: (kk, Rk, jk) => {
```

#### 730. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8044-L8045` → after: `L7948-L7949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7948-L7949) · [Before (L8044-L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8044-L8045)

```diff
-       d: () => qe,
-       f: () => ye
+       e: () => Yk,
+       h: () => Qk
```

#### 731. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8053` → after: `L7957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7957) · [Before (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8053)

```diff
-   12619: (ee, Pe, Ne) => {
+   12502: (kk, Rk, jk) => {
```

#### 732. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8055-L8056` → after: `L7959-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7959-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7959-L7960) · [Before (L8055-L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8055-L8056)

```diff
-       e: () => Ye,
-       i: () => ye
+       b: () => wk,
+       f: () => Qk
```

#### 733. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8058-L8061` → after: `L7962-L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7962-L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7962-L7965) · [Before (L8058-L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8058-L8061)

```diff
-     var Me = Ne(12157),
-       qe = Ne(12110);
-     const ye = ee => (0, qe.$)(ee, (0, Me.g)().buttonRepeat),
-       Ye = ee => new qe.e((() => ye(ee)))
+     var rk = jk(11989),
+       Yk = jk(11950);
+     const Qk = kk => (0, Yk.Z)(kk, (0, rk.j)().buttonRepeat),
+       wk = kk => new Yk.c((() => Qk(kk)))
```

#### 734. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8063` → after: `L7967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7967) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8063)

```diff
-   12171: (ee, Pe, Ne) => {
+   12001: (kk, Rk, jk) => {
```

#### 735. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8067` → after: `L7970-L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7970-L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7970-L7971) · [Before (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8067)

```diff
-       i: () => te
+       g: () => Qk,
+       j: () => Tk
```

#### 736. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8070-L8071` → after: `L7974-L7975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7974-L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7974-L7975) · [Before (L8070-L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8070-L8071)

```diff
-       qe = Ne(12157);
-     const ye = (ee, Pe) => "OpenShop" === ee ? "shop" === Pe : "OpenLobbyLeaderboard" !== ee || "leaderboard" === Pe;
+       Yk = jk(11989);
+     const Qk = (kk, Rk) => "OpenShop" === kk ? "shop" === Rk : "OpenLobbyLeaderboard" !== kk || "leaderboard" === Rk;
```

#### 737. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8074` → after: `L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7978) · [Before (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8074)

```diff
-         ee !== Ye && (Ye = ee, Me.l.Dx(qe.e, (0, qe.g)()))
+         kk !== wk && (wk = kk, rk.l.EA(Yk.e, (0, Yk.j)()))
```

#### 738. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8076` → after: `L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7980) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8076)

```diff
-       le = () => ((ee, Pe) => "shop" === ee && Pe ? "shop" : "leaderboard")((0, qe.g)().leaderboardButton, Ye)
+       ck = () => ((kk, Rk) => "shop" === kk && Rk ? "shop" : "leaderboard")((0, Yk.j)().leaderboardButton, wk)
```

#### 739. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8078` → after: `L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7982) · [Before (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8078)

```diff
-   12165: (ee, Pe, Ne) => {
+   11994: (kk, Rk, jk) => {
```

#### 740. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8080` → after: `L7984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7984) · [Before (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8080)

```diff
-       C: () => Fe,
+       A: () => lk,
```

#### 741. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8083-L8085` → after: `L7988-L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7988-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7988-L7991) · [Before (L8083-L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8083-L8085)

```diff
-       L: () => xe,
-       O: () => Ve,
-       Q: () => se,
+       I: () => dk,
+       J: () => yk,
+       N: () => bk,
+       R: () => ak,
```

#### 742. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8087-L8091` → after: `L7993-L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7993-L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L7993-L7997) · [Before (L8087-L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8087-L8091)

```diff
-       V: () => ze,
-       Y: () => de,
-       Z: () => he,
-       bb: () => ue,
-       c: () => Ae,
+       T: () => Lk,
+       X: () => Dk,
+       _: () => Gk,
+       ab: () => Bk,
+       b: () => Xk,
```

#### 743. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8096-L8097` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8003) · [Before (L8096-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8096-L8097)

```diff
-       ib: () => Je,
-       j: () => Ye,
+       jb: () => Sk,
```

#### 744. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8101-L8106` → after: `L8008-L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8008-L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8008-L8009) · [Before (L8101-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8101-L8106)

```diff
-       o: () => ve,
-       ob: () => Se,
-       q: () => pe,
-       sb: () => ne,
-       u: () => Qe,
-       wb: () => je,
+       p: () => Zk,
+       t: () => tk,
```

#### 745. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8110-L8111` → after: `L8014-L8015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8014-L8015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8014-L8015) · [Before (L8110-L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8110-L8111)

```diff
-     var Me = Ne(12148),
-       qe = Ne(12110);
+     var rk = jk(11985),
+       Yk = jk(11950);
```

#### 746. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8143` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8047) · [Before (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8143)

```diff
-       xe = ee => `${Math.round(ee)}%`,
+       Ak = kk => `${Math.round(kk)}%`,
```

#### 747. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8145` → after: `L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8049) · [Before (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8145)

```diff
-       Le = ee => `${ee.toFixed(1)}\xd7`,
+       Ek = kk => `${kk.toFixed(1)}\xd7`,
```

#### 748. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8325` → after: `L8229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8229) · [Before (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8325)

```diff
-       Je = Me.g.map((ee => {
+       Hk = rk.c.map((kk => {
```

#### 749. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8339` → after: `L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8243) · [Before (L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8339)

```diff
-       ve = qe.Y.filter((ee => "Home" !== ee)),
+       Zk = Yk.U.filter((kk => "Home" !== kk)),
```

#### 750. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8350` → after: `L8254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8254) · [Before (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8350)

```diff
-         const Me = Pe - (null !== (Ne = this.startMs) && void 0 !== Ne ? Ne : Pe) >= 250;
+         const rk = Rk - (null !== (jk = this.startMs) && void 0 !== jk ? jk : Rk) >= 250;
```

#### 751. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8403` → after: `L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8307) · [Before (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8403)

```diff
-   12704: (ee, Pe, Ne) => {
+   12584: (kk, Rk, jk) => {
```

#### 752. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8406-L8410` → after: `L8310-L8314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8310-L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8310-L8314) · [Before (L8406-L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8406-L8410)

```diff
-       c: () => Re,
-       f: () => qe.h,
-       g: () => qe.i,
-       j: () => qe.j,
-       k: () => qe.m
+       d: () => Ck,
+       h: () => Yk.o,
+       j: () => Yk.r,
+       n: () => Yk.u,
+       r: () => Yk.y
```

#### 753. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8412-L8413` → after: `L8316-L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8316-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8316-L8317) · [Before (L8412-L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8412-L8413)

```diff
-     var Me = Ne(3186),
-       qe = Ne(1639);
+     var rk = jk(3168),
+       Yk = jk(1618);
```

#### 754. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8428` → after: `L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8332) · [Before (L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8428)

```diff
-             const Ne = (null !== (Me = ee[ye]) && void 0 !== Me ? Me : 0) - (null !== (qe = Pe[ye]) && void 0 !== qe ? qe : 0);
+             const jk = (null !== (rk = kk[Qk]) && void 0 !== rk ? rk : 0) - (null !== (Yk = Rk[Qk]) && void 0 !== Yk ? Yk : 0);
```

#### 755. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8441` → after: `L8345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8345) · [Before (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8441)

```diff
-         return null !== (Ne = Ye(ee.root, Pe.root)) && void 0 !== Ne ? Ne : ee.order > Pe.order
+         return null !== (jk = wk(kk.root, Rk.root)) && void 0 !== jk ? jk : kk.order > Rk.order
```

#### 756. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8450-L8451` → after: `L8354-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8354-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8354-L8355) · [Before (L8450-L8451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8450-L8451)

```diff
-           Ne = "number" === typeof Pe ? Pe : null;
-         if (null !== Ne && Ne === Qe && xe === (0, qe.c)()) return se;
+           jk = "number" === typeof Rk ? Rk : null;
+         if (null !== jk && jk === Uk && Ak === (0, Yk.e)()) return yk;
```

#### 757. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8454-L8455` → after: `L8358-L8359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8358-L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8358-L8359) · [Before (L8454-L8455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8454-L8455)

```diff
-           Re = [...document.querySelectorAll("[data-pad-covers]")].filter(Me.m);
-         for (const se of (0, qe.f)()) {
+           Ck = [...document.querySelectorAll("[data-pad-covers]")].filter(rk.v);
+         for (const yk of (0, Yk.i)()) {
```

#### 758. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8457` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8361) · [Before (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8457)

```diff
-             Pe = !!ee && (0, Me.m)(ee) && !le(ee, Re);
+             Rk = !!kk && (0, rk.v)(kk) && !ck(kk, Ck);
```

#### 759. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8466-L8467` → after: `L8370-L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8370-L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8370-L8371) · [Before (L8466-L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8466-L8467)

```diff
-         se = ye, Qe = Ne, xe = (0, qe.c)();
-         for (const Me of Ye)(0, qe.g)(Me);
+         yk = Qk, Uk = jk, Ak = (0, Yk.e)();
+         for (const rk of wk)(0, Yk.l)(rk);
```

#### 760. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8475` → after: `L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8379) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8475)

```diff
-   12838: (ee, Pe, Ne) => {
+   12726: (kk, Rk, jk) => {
```

#### 761. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8484-L8485` → after: `L8388-L8389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8388-L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8388-L8389) · [Before (L8484-L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8484-L8485)

```diff
-       d: () => qe,
-       h: () => Me
+       c: () => Yk,
+       d: () => rk
```

#### 762. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8488` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8392) · [Before (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8488)

```diff
-   12717: (ee, Pe, Ne) => {
+   12598: (kk, Rk, jk) => {
```

#### 763. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8490-L8491` → after: `L8394-L8395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8394-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8394-L8395) · [Before (L8490-L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8490-L8491)

```diff
-       c: () => ye,
-       g: () => qe
+       b: () => Qk,
+       e: () => Yk
```

#### 764. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8499` → after: `L8403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8403) · [Before (L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8499)

```diff
-           "Air" === te && Me.l.Dx(qe)
+           "Air" === Tk && rk.l.EA(Yk)
```

#### 765. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8504` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8408) · [Before (L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8504)

```diff
-   12697: (ee, Pe, Ne) => {
+   12577: (kk, Rk, jk) => {
```

#### 766. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8506` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8410) · [Before (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8506)

```diff
-       c: () => qe
+       e: () => Yk
```

#### 767. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8508` → after: `L8412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8412) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8508)

```diff
-     var Me = Ne(1597);
+     var rk = jk(1586);
```

#### 768. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8513` → after: `L8417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8417) · [Before (L8513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8513)

```diff
-         const Ne = (0, Me.c)();
+         const jk = (0, rk.e)();
```

#### 769. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8523` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8427) · [Before (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8523)

```diff
-   12884: (ee, Pe, Ne) => {
+   12784: (kk, Rk, jk) => {
```

#### 770. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8539` → after: `L8443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8443) · [Before (L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8539)

```diff
-       ee !== ye && (ye = ee, Me.l.Dx(qe, ee))
+       kk !== Qk && (Qk = kk, rk.l.EA(Yk, kk))
```

#### 771. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8546` → after: `L8450-L8546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8450-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8450-L8546) · [Before (L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8546)

```diff
-   12206: (ee, Pe, Ne) => {
+   12037: (kk, Rk, jk) => {
+     var rk = {
+       "./nintendo/A.svg": 12042,
+       "./nintendo/B.svg": 12044,
+       "./nintendo/Down.svg": 12049,
+       "./nintendo/Home.svg": 12054,
+       "./nintendo/LB.svg": 12060,
+       "./nintendo/LS.svg": 12069,
+       "./nintendo/LT.svg": 12078,
+       "./nintendo/Left.svg": 12082,
+       "./nintendo/LeftStick.svg": 12088,
+       "./nintendo/Menu.svg": 12092,
+       "./nintendo/RB.svg": 12094,
+       "./nintendo/RS.svg": 12099,
+       "./nintendo/RT.svg": 12103,
+       "./nintendo/Right.svg": 12110,
+ ... (81 more added lines; see GitHub link above)
```

#### 772. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8549` → after: `L8549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8549) · [Before (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8549)

```diff
-   12210: (ee, Pe, Ne) => {
+   12044: (kk, Rk, jk) => {
```

#### 773. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8552` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8552) · [Before (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8552)

```diff
-   12219: (ee, Pe, Ne) => {
+   12049: (kk, Rk, jk) => {
```

#### 774. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8555` → after: `L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8555) · [Before (L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8555)

```diff
-   12225: (ee, Pe, Ne) => {
+   12054: (kk, Rk, jk) => {
```

#### 775. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8558` → after: `L8558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8558) · [Before (L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8558)

```diff
-   12227: (ee, Pe, Ne) => {
+   12060: (kk, Rk, jk) => {
```

#### 776. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8561` → after: `L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8561) · [Before (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8561)

```diff
-   12236: (ee, Pe, Ne) => {
+   12069: (kk, Rk, jk) => {
```

#### 777. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8564` → after: `L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8564) · [Before (L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8564)

```diff
-   12238: (ee, Pe, Ne) => {
+   12078: (kk, Rk, jk) => {
```

#### 778. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8567` → after: `L8567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8567) · [Before (L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8567)

```diff
-   12246: (ee, Pe, Ne) => {
+   12082: (kk, Rk, jk) => {
```

#### 779. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8570` → after: `L8570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8570) · [Before (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8570)

```diff
-   12248: (ee, Pe, Ne) => {
+   12088: (kk, Rk, jk) => {
```

#### 780. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8573` → after: `L8573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8573) · [Before (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8573)

```diff
-   12251: (ee, Pe, Ne) => {
+   12092: (kk, Rk, jk) => {
```

#### 781. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8576` → after: `L8576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8576) · [Before (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8576)

```diff
-   12258: (ee, Pe, Ne) => {
+   12094: (kk, Rk, jk) => {
```

#### 782. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8579` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8579) · [Before (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8579)

```diff
-   12262: (ee, Pe, Ne) => {
+   12099: (kk, Rk, jk) => {
```

#### 783. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8582` → after: `L8582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8582) · [Before (L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8582)

```diff
-   12268: (ee, Pe, Ne) => {
+   12103: (kk, Rk, jk) => {
```

#### 784. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8585` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8585) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8585)

```diff
-   12274: (ee, Pe, Ne) => {
+   12110: (kk, Rk, jk) => {
```

#### 785. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8588` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8588) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8588)

```diff
-   12282: (ee, Pe, Ne) => {
+   12116: (kk, Rk, jk) => {
```

#### 786. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8591` → after: `L8591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8591) · [Before (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8591)

```diff
-   12289: (ee, Pe, Ne) => {
+   12125: (kk, Rk, jk) => {
```

#### 787. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8594` → after: `L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8594) · [Before (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8594)

```diff
-   12298: (ee, Pe, Ne) => {
+   12127: (kk, Rk, jk) => {
```

#### 788. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8597` → after: `L8597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8597) · [Before (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8597)

```diff
-   12305: (ee, Pe, Ne) => {
+   12130: (kk, Rk, jk) => {
```

#### 789. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8600` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8600) · [Before (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8600)

```diff
-   12310: (ee, Pe, Ne) => {
+   12134: (kk, Rk, jk) => {
```

#### 790. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8603` → after: `L8603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8603) · [Before (L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8603)

```diff
-   12312: (ee, Pe, Ne) => {
+   12142: (kk, Rk, jk) => {
```

#### 791. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8606` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8606) · [Before (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8606)

```diff
-   12321: (ee, Pe, Ne) => {
+   12146: (kk, Rk, jk) => {
```

#### 792. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8609` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8609) · [Before (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8609)

```diff
-   12323: (ee, Pe, Ne) => {
+   12153: (kk, Rk, jk) => {
```

#### 793. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8612` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8612) · [Before (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8612)

```diff
-   12326: (ee, Pe, Ne) => {
+   12160: (kk, Rk, jk) => {
```

#### 794. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8615` → after: `L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8615) · [Before (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8615)

```diff
-   12333: (ee, Pe, Ne) => {
+   12169: (kk, Rk, jk) => {
```

#### 795. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8618` → after: `L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8618) · [Before (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8618)

```diff
-   12336: (ee, Pe, Ne) => {
+   12174: (kk, Rk, jk) => {
```

#### 796. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8621` → after: `L8621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8621) · [Before (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8621)

```diff
-   12339: (ee, Pe, Ne) => {
+   12182: (kk, Rk, jk) => {
```

#### 797. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8624` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8624) · [Before (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8624)

```diff
-   12346: (ee, Pe, Ne) => {
+   12190: (kk, Rk, jk) => {
```

#### 798. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8627` → after: `L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8627) · [Before (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8627)

```diff
-   12349: (ee, Pe, Ne) => {
+   12199: (kk, Rk, jk) => {
```

#### 799. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8630` → after: `L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8630) · [Before (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8630)

```diff
-   12354: (ee, Pe, Ne) => {
+   12208: (kk, Rk, jk) => {
```

#### 800. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8633` → after: `L8633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8633) · [Before (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8633)

```diff
-   12361: (ee, Pe, Ne) => {
+   12214: (kk, Rk, jk) => {
```

#### 801. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8636` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8636) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8636)

```diff
-   12366: (ee, Pe, Ne) => {
+   12223: (kk, Rk, jk) => {
```

#### 802. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8639` → after: `L8639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8639) · [Before (L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8639)

```diff
-   12369: (ee, Pe, Ne) => {
+   12229: (kk, Rk, jk) => {
```

#### 803. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8642` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8642) · [Before (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8642)

```diff
-   12375: (ee, Pe, Ne) => {
+   12234: (kk, Rk, jk) => {
```

#### 804. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8645` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8645) · [Before (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8645)

```diff
-   12384: (ee, Pe, Ne) => {
+   12238: (kk, Rk, jk) => {
```

#### 805. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8648` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8648) · [Before (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8648)

```diff
-   12389: (ee, Pe, Ne) => {
+   12245: (kk, Rk, jk) => {
```

#### 806. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8651` → after: `L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8651) · [Before (L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8651)

```diff
-   12396: (ee, Pe, Ne) => {
+   12253: (kk, Rk, jk) => {
```

#### 807. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8654` → after: `L8654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8654) · [Before (L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8654)

```diff
-   12402: (ee, Pe, Ne) => {
+   12257: (kk, Rk, jk) => {
```

#### 808. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8657` → after: `L8657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8657) · [Before (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8657)

```diff
-   12408: (ee, Pe, Ne) => {
+   12259: (kk, Rk, jk) => {
```

#### 809. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8660` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8660) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8660)

```diff
-   12415: (ee, Pe, Ne) => {
+   12262: (kk, Rk, jk) => {
```

#### 810. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8663` → after: `L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8663) · [Before (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8663)

```diff
-   12419: (ee, Pe, Ne) => {
+   12270: (kk, Rk, jk) => {
```

#### 811. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8666` → after: `L8666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8666) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8666)

```diff
-   12426: (ee, Pe, Ne) => {
+   12277: (kk, Rk, jk) => {
```

#### 812. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8669` → after: `L8669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8669) · [Before (L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8669)

```diff
-   12431: (ee, Pe, Ne) => {
+   12279: (kk, Rk, jk) => {
```

#### 813. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8672` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8672) · [Before (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8672)

```diff
-   12435: (ee, Pe, Ne) => {
+   12286: (kk, Rk, jk) => {
```

#### 814. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8675` → after: `L8675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8675) · [Before (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8675)

```diff
-   12444: (ee, Pe, Ne) => {
+   12293: (kk, Rk, jk) => {
```

#### 815. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8678` → after: `L8678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8678) · [Before (L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8678)

```diff
-   12450: (ee, Pe, Ne) => {
+   12300: (kk, Rk, jk) => {
```

#### 816. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8681` → after: `L8681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8681) · [Before (L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8681)

```diff
-   12456: (ee, Pe, Ne) => {
+   12308: (kk, Rk, jk) => {
```

#### 817. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8684` → after: `L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8684) · [Before (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8684)

```diff
-   12458: (ee, Pe, Ne) => {
+   12316: (kk, Rk, jk) => {
```

#### 818. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8687` → after: `L8687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8687) · [Before (L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8687)

```diff
-   12463: (ee, Pe, Ne) => {
+   12322: (kk, Rk, jk) => {
```

#### 819. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8690` → after: `L8690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8690) · [Before (L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8690)

```diff
-   12466: (ee, Pe, Ne) => {
+   12326: (kk, Rk, jk) => {
```

#### 820. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8693` → after: `L8693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8693) · [Before (L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8693)

```diff
-   12472: (ee, Pe, Ne) => {
+   12332: (kk, Rk, jk) => {
```

#### 821. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8696` → after: `L8696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8696) · [Before (L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8696)

```diff
-   12474: (ee, Pe, Ne) => {
+   12335: (kk, Rk, jk) => {
```

#### 822. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8699` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8699) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8699)

```diff
-   12481: (ee, Pe, Ne) => {
+   12343: (kk, Rk, jk) => {
```

#### 823. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8702` → after: `L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8702) · [Before (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8702)

```diff
-   12488: (ee, Pe, Ne) => {
+   12351: (kk, Rk, jk) => {
```

#### 824. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8705` → after: `L8705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8705) · [Before (L8705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8705)

```diff
-   12490: (ee, Pe, Ne) => {
+   12356: (kk, Rk, jk) => {
```

#### 825. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8708` → after: `L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8708) · [Before (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8708)

```diff
-   12492: (ee, Pe, Ne) => {
+   12364: (kk, Rk, jk) => {
```

#### 826. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8711` → after: `L8711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8711) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8711)

```diff
-   12500: (ee, Pe, Ne) => {
+   12367: (kk, Rk, jk) => {
```

#### 827. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8714` → after: `L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8714) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8714)

```diff
-   12503: (ee, Pe, Ne) => {
+   12370: (kk, Rk, jk) => {
```

#### 828. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8717` → after: `L8717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8717) · [Before (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8717)

```diff
-   12505: (ee, Pe, Ne) => {
+   12379: (kk, Rk, jk) => {
```

#### 829. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8720` → after: `L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8720) · [Before (L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8720)

```diff
-   12512: (ee, Pe, Ne) => {
+   12385: (kk, Rk, jk) => {
```

#### 830. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8723` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8723) · [Before (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8723)

```diff
-   12519: (ee, Pe, Ne) => {
+   12392: (kk, Rk, jk) => {
```

#### 831. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8726` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8726) · [Before (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8726)

```diff
-   12523: (ee, Pe, Ne) => {
+   12400: (kk, Rk, jk) => {
```

#### 832. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8729` → after: `L8729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8729) · [Before (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8729)

```diff
-   12530: (ee, Pe, Ne) => {
+   12404: (kk, Rk, jk) => {
```

#### 833. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8732` → after: `L8732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8732) · [Before (L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8732)

```diff
-   12537: (ee, Pe, Ne) => {
+   12407: (kk, Rk, jk) => {
```

#### 834. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8735` → after: `L8735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8735) · [Before (L8735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8735)

```diff
-   12546: (ee, Pe, Ne) => {
+   12415: (kk, Rk, jk) => {
```

#### 835. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8738` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8738) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8738)

```diff
-   12548: (ee, Pe, Ne) => {
+   12421: (kk, Rk, jk) => {
```

#### 836. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8741` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8741) · [Before (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8741)

```diff
-   12556: (ee, Pe, Ne) => {
+   12426: (kk, Rk, jk) => {
```

#### 837. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8744` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8744) · [Before (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8744)

```diff
-   12562: (ee, Pe, Ne) => {
+   12435: (kk, Rk, jk) => {
```

#### 838. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8747` → after: `L8747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8747) · [Before (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8747)

```diff
-   12566: (ee, Pe, Ne) => {
+   12442: (kk, Rk, jk) => {
```

#### 839. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8750` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8750) · [Before (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8750)

```diff
-   12571: (ee, Pe, Ne) => {
+   12447: (kk, Rk, jk) => {
```

#### 840. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8753` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8753) · [Before (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8753)

```diff
-   12578: (ee, Pe, Ne) => {
+   12454: (kk, Rk, jk) => {
```

#### 841. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8756` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8756) · [Before (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8756)

```diff
-   12586: (ee, Pe, Ne) => {
+   12463: (kk, Rk, jk) => {
```

#### 842. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8759` → after: `L8759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8759) · [Before (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8759)

```diff
-   12593: (ee, Pe, Ne) => {
+   12469: (kk, Rk, jk) => {
```

#### 843. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8762` → after: `L8762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8762) · [Before (L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8762)

```diff
-   12596: (ee, Pe, Ne) => {
+   12472: (kk, Rk, jk) => {
```

#### 844. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8765` → after: `L8765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8765) · [Before (L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8765)

```diff
-   12600: (ee, Pe, Ne) => {
+   12480: (kk, Rk, jk) => {
```

#### 845. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8768` → after: `L8768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8768) · [Before (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8768)

```diff
-   12604: (ee, Pe, Ne) => {
+   12483: (kk, Rk, jk) => {
```

#### 846. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8771` → after: `L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/controller.js#L8771) · [Before (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/controller.js#L8771)

```diff
-   12611: (ee, Pe, Ne) => {
+   12491: (kk, Rk, jk) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00)

#### 1. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4)

```diff
-   10338: (ee, Pe, Ne) => {
+   10213: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L9-L15` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L15) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L15)

```diff
-     var Me = Ne(2488),
-       qe = Ne(99),
-       ye = Ne(846),
-       Ye = Ne(818),
-       te = Ne(10343),
-       le = Ne(1082),
-       se = Ne(10351);
+     var rk = jk(2471),
+       Yk = jk(117),
+       Qk = jk(835),
+       wk = jk(803),
+       Tk = jk(10219),
+       ck = jk(1089),
+       yk = jk(10223);
```

#### 3. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L17)

```diff
-     const xe = (0, te.b)().then((ee => {
+     const Ak = (0, Tk.e)().then((kk => {
```

#### 4. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L23)

```diff
-       const ee = (0, Ye.v)(),
-         Pe = null !== ee && void 0 !== ee ? ee : (0, Ye.n)(),
+       const kk = (0, wk.y)(),
+         Rk = null !== kk && void 0 !== kk ? kk : (0, wk.p)(),
```

#### 5. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L25)

```diff
-       return [Pe ? `webgl ${Pe.vendor} / ${Pe.renderer} (${ee?"the renderer's context":"a probe"})` : "webgl ?", Ne ? `webgpu adapter ${Ne.vendor||"?"}/${Ne.architecture||"?"}` : "webgpu adapter ?"].join("; ")
+       return [Rk ? `webgl ${Rk.vendor} / ${Rk.renderer} (${kk?"the renderer's context":"a probe"})` : "webgl ?", jk ? `webgpu adapter ${jk.vendor||"?"}/${jk.architecture||"?"}` : "webgpu adapter ?"].join("; ")
```

#### 6. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32)

```diff
-         he = (0, se.h)({
+         Lk = (0, yk.f)({
```

#### 7. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36)

```diff
-           appIosVersion: le.n,
+           appIosVersion: ck.m,
```

#### 8. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L40)

```diff
-       return [`os ${me} ${he}; user agent's ${null!==(ee=Le.os.name)&&void 0!==ee?ee:"?"} ${null!==(Pe=Le.os.version)&&void 0!==Pe?Pe:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,qe.getPlatformType)()}`, `browser ${null!==(Ne=Le.browser.nam … [truncated]
+       return [`os ${Gk} ${Lk}; user agent's ${null!==(kk=Ek.os.name)&&void 0!==kk?kk:"?"} ${null!==(Rk=Ek.os.version)&&void 0!==Rk?Rk:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Yk.getPlatformType)()}`, `browser ${null!==(jk=Ek.browser.nam … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43)

```diff
-   10351: (ee, Pe, Ne) => {
+   10223: (kk, Rk, jk) => {
```

#### 10. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L45` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L45-L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L45)

```diff
-       b: () => Qe,
+       c: () => Uk,
+       d: () => Ak,
```

#### 11. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L47-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L48-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L47-L49)

```diff
-       h: () => te,
-       j: () => Ye,
-       n: () => le
+       i: () => wk,
+       j: () => ck
```

#### 12. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51)

```diff
-     var Me = Ne(1068);
+     var rk = jk(1074);
```

#### 13. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L68)

```diff
-         const Pe = (0, Me.d)(ee.userAgent);
+         const Rk = (0, rk.f)(kk.userAgent);
```

#### 14. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92)

```diff
-           why: `the user agent says ${ye}, frozen from iOS 26`
+           why: `the user agent says ${Qk}, frozen from iOS 26`
```

#### 15. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L111-L113` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113)

```diff
-       if ("none" === Pe.source) return Pe.why ? `? (${Pe.why})` : "?";
-       const Ne = "client_hints" === Pe.source && "windows" === ee.os ? `${le(Pe.version)}, ` : "";
-       return `${Pe.version} (${Ne}${ye[Pe.source]})`
+       if ("none" === Rk.source) return Rk.why ? `? (${Rk.why})` : "?";
+       const jk = "client_hints" === Rk.source && "windows" === kk.os ? `${ck(Rk.version)}, ` : "";
+       return `${Rk.version} (${jk}${Qk[Rk.source]})`
```

#### 16. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123)

```diff
-       return (null !== (Pe = ee.fullVersionList) && void 0 !== Pe ? Pe : []).filter((ee => {
+       return (null !== (Rk = kk.fullVersionList) && void 0 !== Rk ? Rk : []).filter((kk => {
```

#### 17. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140)

```diff
-         }))) && void 0 !== Pe ? Pe : Ne[0];
-       return null !== Me && void 0 !== Me ? Me : null
+         }))) && void 0 !== Rk ? Rk : jk[0];
+       return null !== rk && void 0 !== rk ? rk : null
```

#### 18. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149)

```diff
-         return `${Pe} ${Ne}`
+         return `${Rk} ${jk}`
```

#### 19. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151)

```diff
-       return `${ee.platform} ${ee.platformVersion||"?"}, ${Pe.join(", ")||"?"}, ${ee.architecture||"?"} ${ee.bitness||"?"}-bit, model ${ee.model||"?"}, mobile ${ee.mobile}`
+       return `${kk.platform} ${kk.platformVersion||"?"}, ${Rk.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
```

#### 20. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154)

```diff
-   10343: (ee, Pe, Ne) => {
+   10219: (kk, Rk, jk) => {
```

#### 21. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L156)

```diff
-       b: () => qe
+       e: () => Yk
```

#### 22. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166)

```diff
-           return `failed (${String(ee)})`
+           return `failed (${String(kk)})`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (4061 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064)

#### 1. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4` → after: `L4-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4-L187) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4)

```diff
-   32894: (ee, Pe, Ne) => {
+   13264: (kk, Rk, jk) => {
+     jk.r(Rk), jk.d(Rk, {
+       blockMetadata: () => wk.h,
+       getDefaultModel: () => Uk,
+       getDefaultSkyBox: () => Ak,
+       getDefaultTexture: () => yk,
+       textureNameToIndex: () => wk.u
+     });
+     var rk = jk(6184),
+       Yk = jk(38532),
+       Qk = jk(1543),
+       wk = jk(9674),
+       Tk = jk(774);
+     const ck = {
+       block: kk => jk(13268)(`./${kk}.png`),
+       item: kk => jk(20959)(`./${kk}.png`)
+ ... (168 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L6-L136` → after: `L189-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L189-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L189-L319) · [Before (L6-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L6-L136)

```diff
-       "./Player_Atlas.png": 31787,
-       "./astro_set_1_attachable.png": 31794,
-       "./astro_set_2_attachable.png": 31796,
-       "./astro_set_3_attachable.png": 31804,
-       "./astro_set_4_attachable.png": 31807,
-       "./beaver_lumberjack.png": 31814,
-       "./bee_set_1_attachable.png": 31817,
-       "./bee_set_2_attachable.png": 31823,
-       "./bee_set_3_attachable_blue.png": 31832,
-       "./bee_set_3_attachable_green.png": 31836,
-       "./bee_set_3_attachable_red.png": 31844,
-       "./bee_set_4_attachable.png": 31850,
-       "./bubbles_attachables.png": 31855,
-       "./bubbles_leg.png": 31863,
-       "./bubbles_tail.png": 31871,
-       "./capeTextures/cape_cow_cream.png": 31875,
- ... (115 more removed lines; see GitHub link above)
+       "./Player_Atlas.png": 31865,
+       "./astro_set_1_attachable.png": 31872,
+       "./astro_set_2_attachable.png": 31877,
+       "./astro_set_3_attachable.png": 31884,
+       "./astro_set_4_attachable.png": 31893,
+       "./beaver_lumberjack.png": 31895,
+       "./bee_set_1_attachable.png": 31900,
+       "./bee_set_2_attachable.png": 31909,
+       "./bee_set_3_attachable_blue.png": 31915,
+       "./bee_set_3_attachable_green.png": 31918,
+       "./bee_set_3_attachable_red.png": 31926,
+       "./bee_set_4_attachable.png": 31935,
+       "./bubbles_attachables.png": 31938,
+       "./bubbles_leg.png": 31942,
+       "./bubbles_tail.png": 31951,
+       "./capeTextures/cape_cow_cream.png": 31959,
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L153` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L336) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L153)

```diff
-     }, qe.resolve = ye, ee.exports = qe, qe.id = 32894
+     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 32943
```

#### 4. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L155` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L338) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L155)

```diff
-   37422: (ee, Pe, Ne) => {
+   37540: (kk, Rk, jk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L157-L327` → after: `L340-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L340-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L340-L510) · [Before (L157-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L157-L327)

```diff
-       "./67/67_Model.glb": 37430,
-       "./67/67_Reconstructed.glb": 37437,
-       "./Armour Collector/Armour Collector_Model.glb": 37446,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 37450,
-       "./Bear/Bear_Model.glb": 37455,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 37457,
-       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 37465,
-       "./Camel/Camel_Model.glb": 37470,
-       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 37479,
-       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 37486,
-       "./Cave Golem/Cave Golem_Model.glb": 37493,
-       "./Cow/Cow_Model.glb": 37495,
-       "./Crone/Crone_Model.glb": 37501,
-       "./Deer/Deer_Model.glb": 37503,
-       "./Desert Fennec/Desert Fennec_Model.glb": 37509,
-       "./Diamond Guardian/Diamond Guardian_Model.glb": 37511,
- ... (155 more removed lines; see GitHub link above)
+       "./67/67_Model.glb": 37545,
+       "./67/67_Reconstructed.glb": 37553,
+       "./Armour Collector/Armour Collector_Model.glb": 37555,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 37561,
+       "./Bear/Bear_Model.glb": 37566,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 37575,
+       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 37584,
+       "./Camel/Camel_Model.glb": 37590,
+       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 37598,
+       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 37604,
+       "./Cave Golem/Cave Golem_Model.glb": 37613,
+       "./Cow/Cow_Model.glb": 37617,
+       "./Crone/Crone_Model.glb": 37626,
+       "./Deer/Deer_Model.glb": 37634,
+       "./Desert Fennec/Desert Fennec_Model.glb": 37642,
+       "./Diamond Guardian/Diamond Guardian_Model.glb": 37651,
+ ... (155 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L344` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L527) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L344)

```diff
-     }, qe.resolve = ye, ee.exports = qe, qe.id = 37422
+     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 37540
```

#### 7. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L346` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L529) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L346)

```diff
-   31043: (ee, Pe, Ne) => {
+   31118: (kk, Rk, jk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L348-L685` → after: `L531-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L531-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L531-L868) · [Before (L348-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L348-L685)

```diff
-       "./67/67_Atlas.png": 31045,
-       "./67/variations/0_67_default.png": 31048,
-       "./Armour Collector/Armour Collector_Atlas.png": 31056,
-       "./Armour Collector/variations/0_armour collector_default.png": 31061,
-       "./Bear/BearSaddle_Atlas.png": 31069,
-       "./Bear/Bear_Atlas.png": 31077,
-       "./Bear/variations/0_bear_default.png": 31083,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 31089,
-       "./Bobino Musculino/variations/0_bobino musculino_default.png": 31095,
-       "./Camel/CamelSaddle_Atlas.png": 31103,
-       "./Camel/Camel_Armour.png": 31106,
-       "./Camel/Camel_Atlas.png": 31109,
-       "./Camel/variations/0_camel_default.png": 31115,
-       "./Camel/variations/1_camel_brown.png": 31117,
-       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 31126,
-       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 31134,
- ... (322 more removed lines; see GitHub link above)
+       "./67/67_Atlas.png": 31124,
+       "./67/variations/0_67_default.png": 31133,
+       "./Armour Collector/Armour Collector_Atlas.png": 31140,
+       "./Armour Collector/variations/0_armour collector_default.png": 31146,
+       "./Bear/BearSaddle_Atlas.png": 31148,
+       "./Bear/Bear_Atlas.png": 31155,
+       "./Bear/variations/0_bear_default.png": 31158,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 31167,
+       "./Bobino Musculino/variations/0_bobino musculino_default.png": 31173,
+       "./Camel/CamelSaddle_Atlas.png": 31176,
+       "./Camel/Camel_Armour.png": 31185,
+       "./Camel/Camel_Atlas.png": 31191,
+       "./Camel/variations/0_camel_default.png": 31194,
+       "./Camel/variations/1_camel_brown.png": 31202,
+       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 31209,
+       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 31217,
+ ... (322 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L702` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L885) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L702)

```diff
-     }, qe.resolve = ye, ee.exports = qe, qe.id = 31043
+     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 31118
```

#### 10. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L704` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L887) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L704)

```diff
-   32896: (ee, Pe, Ne) => {
+   32945: (kk, Rk, jk) => {
```

#### 11. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L706-L1535` → after: `L889-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L889-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L889-L1718) · [Before (L706-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L706-L1535)

```diff
-       "./2_block.glb": 32899,
-       "./67.glb": 32904,
-       "./Artisan Bench.glb": 32911,
-       "./Aspen Door Hinge Right.glb": 32920,
-       "./Aspen Door.glb": 32924,
-       "./Aspen Item Pedestal.glb": 32926,
-       "./Aspen Ladder.glb": 32931,
-       "./Aspen Trapdoor.glb": 32939,
-       "./Black Banner.glb": 32947,
-       "./Black Bed.glb": 32956,
-       "./Black Directional Arrow.glb": 32959,
-       "./Black Strongbed.glb": 32962,
-       "./Blue Banner.glb": 32970,
-       "./Blue Bed.glb": 32974,
-       "./Blue Directional Arrow.glb": 32981,
-       "./Blue Present.glb": 32984,
- ... (814 more removed lines; see GitHub link above)
+       "./2_block.glb": 32949,
+       "./67.glb": 32954,
+       "./Artisan Bench.glb": 32958,
+       "./Aspen Door Hinge Right.glb": 32963,
+       "./Aspen Door.glb": 32969,
+       "./Aspen Item Pedestal.glb": 32978,
+       "./Aspen Ladder.glb": 32985,
+       "./Aspen Trapdoor.glb": 32987,
+       "./Black Banner.glb": 32989,
+       "./Black Bed.glb": 32996,
+       "./Black Directional Arrow.glb": 33004,
+       "./Black Strongbed.glb": 33006,
+       "./Blue Banner.glb": 33015,
+       "./Blue Bed.glb": 33019,
+       "./Blue Directional Arrow.glb": 33026,
+       "./Blue Present.glb": 33030,
+ ... (814 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1552` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1735) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1552)

```diff
-     }, qe.resolve = ye, ee.exports = qe, qe.id = 32896
+     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 32945
```

#### 13. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1554` → after: `L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1737) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1554)

```diff
-   13375: (ee, Pe, Ne) => {
+   13268: (kk, Rk, jk) => {
```

#### 14. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1556-L1705` → after: `L1739-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1739-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1739-L1888) · [Before (L1556-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1556-L1705)

```diff
-       "./allium.png": 13382,
-       "./alloy_kiln_back.png": 13387,
-       "./alloy_kiln_front.png": 13394,
-       "./alloy_kiln_side.png": 13398,
-       "./alloy_kiln_side_running0.png": 13406,
-       "./alloy_kiln_side_running1.png": 13408,
-       "./alloy_kiln_side_running2.png": 13410,
-       "./alloy_kiln_side_running3.png": 13418,
-       "./alloy_kiln_top.png": 13421,
-       "./andesite_brick.png": 13423,
-       "./apple_block_bottom.png": 13426,
-       "./apple_block_side.png": 13428,
-       "./apple_block_top.png": 13432,
-       "./armour_lucky_block.png": 13438,
-       "./armour_lucky_block_rare.png": 13442,
-       "./armour_lucky_block_super.png": 13448,
- ... (134 more removed lines; see GitHub link above)
+       "./allium.png": 13274,
+       "./alloy_kiln_back.png": 13280,
+       "./alloy_kiln_front.png": 13284,
+       "./alloy_kiln_side.png": 13293,
+       "./alloy_kiln_side_running0.png": 13300,
+       "./alloy_kiln_side_running1.png": 13309,
+       "./alloy_kiln_side_running2.png": 13317,
+       "./alloy_kiln_side_running3.png": 13325,
+       "./alloy_kiln_top.png": 13329,
+       "./andesite_brick.png": 13333,
+       "./apple_block_bottom.png": 13342,
+       "./apple_block_side.png": 13350,
+       "./apple_block_top.png": 13352,
+       "./armour_lucky_block.png": 13360,
+       "./armour_lucky_block_rare.png": 13366,
+       "./armour_lucky_block_super.png": 13374,
+ ... (134 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1707-L1708` → after: `L1890-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1890-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1890-L1891) · [Before (L1707-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1707-L1708)

```diff
-       "./burner_drill_side_running2.png": 14149,
-       "./burner_drill_side_running3.png": 14156,
+       "./burner_drill_side_running2.png": 14146,
+       "./burner_drill_side_running3.png": 14155,
```

#### 16. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1710-L1717` → after: `L1893-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1893-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1893-L1900) · [Before (L1710-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1710-L1717)

```diff
-       "./cactus_dry.png": 14169,
-       "./cactus_side.png": 7390,
-       "./cactus_top.png": 14171,
-       "./camel_painting_art.png": 14177,
-       "./camel_painting_art_option2.png": 14182,
-       "./carrot_block_bottom.png": 14190,
-       "./carrot_block_side.png": 14192,
-       "./carrot_block_top.png": 14201,
+       "./cactus_dry.png": 14170,
+       "./cactus_side.png": 7363,
+       "./cactus_top.png": 14173,
+       "./camel_painting_art.png": 14175,
+       "./camel_painting_art_option2.png": 14183,
+       "./carrot_block_bottom.png": 14188,
+       "./carrot_block_side.png": 14193,
+       "./carrot_block_top.png": 14198,
```

#### 17. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1720-L1736` → after: `L1903-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1903-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1903-L1919) · [Before (L1720-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1720-L1736)

```diff
-       "./carrot_plant_stage2.png": 14222,
-       "./carved_messy_stone.png": 14229,
-       "./carved_pumpkin.png": 14234,
-       "./catnip.png": 14243,
-       "./cauliflower_plant_stage0.png": 14245,
-       "./cauliflower_plant_stage1.png": 14253,
-       "./cauliflower_plant_stage2.png": 14259,
-       "./cedar_door_bottom.png": 14263,
-       "./cedar_door_top.png": 14272,
-       "./cedar_sapling.png": 14279,
-       "./centrifuge_back.png": 14284,
-       "./centrifuge_back_running0.png": 14291,
-       "./centrifuge_back_running1.png": 14294,
-       "./centrifuge_back_running2.png": 14302,
-       "./centrifuge_back_running3.png": 14311,
-       "./centrifuge_bottom.png": 14313,
- ... (1 more removed lines; see GitHub link above)
+       "./carrot_plant_stage2.png": 14216,
+       "./carved_messy_stone.png": 14222,
+       "./carved_pumpkin.png": 14231,
+       "./catnip.png": 14233,
+       "./cauliflower_plant_stage0.png": 14238,
+       "./cauliflower_plant_stage1.png": 14240,
+       "./cauliflower_plant_stage2.png": 14244,
+       "./cedar_door_bottom.png": 14252,
+       "./cedar_door_top.png": 14261,
+       "./cedar_sapling.png": 14267,
+       "./centrifuge_back.png": 14276,
+       "./centrifuge_back_running0.png": 14283,
+       "./centrifuge_back_running1.png": 14289,
+       "./centrifuge_back_running2.png": 14295,
+       "./centrifuge_back_running3.png": 14300,
+       "./centrifuge_bottom.png": 14306,
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1738-L2983` → after: `L1921-L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1921-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1921-L3166) · [Before (L1738-L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1738-L2983)

```diff
-       "./centrifuge_side_flip_running0.png": 14325,
-       "./centrifuge_side_flip_running1.png": 14332,
-       "./centrifuge_side_flip_running2.png": 14337,
-       "./centrifuge_side_flip_running3.png": 14342,
-       "./centrifuge_side_running0.png": 14345,
-       "./centrifuge_side_running1.png": 14350,
-       "./centrifuge_side_running2.png": 14358,
-       "./centrifuge_side_running3.png": 14363,
-       "./centrifuge_top.png": 14371,
-       "./chalk.png": 14380,
-       "./chalk_black.png": 14387,
-       "./chalk_blue.png": 14391,
-       "./chalk_bricks_black.png": 14397,
-       "./chalk_bricks_blue.png": 14405,
-       "./chalk_bricks_brown.png": 14412,
-       "./chalk_bricks_cyan.png": 14421,
- ... (1230 more removed lines; see GitHub link above)
+       "./centrifuge_side_flip_running0.png": 14326,
+       "./centrifuge_side_flip_running1.png": 14333,
+       "./centrifuge_side_flip_running2.png": 14338,
+       "./centrifuge_side_flip_running3.png": 14341,
+       "./centrifuge_side_running0.png": 14350,
+       "./centrifuge_side_running1.png": 14357,
+       "./centrifuge_side_running2.png": 14362,
+       "./centrifuge_side_running3.png": 14366,
+       "./centrifuge_top.png": 14374,
+       "./chalk.png": 14376,
+       "./chalk_black.png": 14381,
+       "./chalk_blue.png": 14387,
+       "./chalk_bricks_black.png": 14391,
+       "./chalk_bricks_blue.png": 14399,
+       "./chalk_bricks_brown.png": 14401,
+       "./chalk_bricks_cyan.png": 14405,
+ ... (1230 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3000` → after: `L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3183) · [Before (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3000)

```diff
-     }, qe.resolve = ye, ee.exports = qe, qe.id = 13375
+     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 13268
```

#### 20. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3002` → after: `L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3185) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3002)

```diff
-   30535: (ee, Pe, Ne) => {
+   30588: (kk, Rk, jk) => {
```

#### 21. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3004-L3099` → after: `L3187-L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3187-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3187-L3282) · [Before (L3004-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3004-L3099)

```diff
-       "./Air Walk.png": 30537,
-       "./Antlers Bonus.png": 30539,
-       "./Arrow Damage Enchantment.png": 30548,
-       "./Arrow Speed Enchantment.png": 30552,
-       "./Attack Speed Enchantment.png": 30556,
-       "./Blindness.png": 30561,
-       "./Boating.png": 30568,
-       "./Bounciness.png": 30571,
-       "./Brain Rot.png": 30575,
-       "./Break Speed Enchantment.png": 30584,
-       "./Bunny Hop.png": 30587,
-       "./Critical Damage Enchantment.png": 30596,
-       "./Cross.png": 30603,
-       "./Damage Enchantment.png": 30605,
-       "./Damage Reduction.png": 30611,
-       "./Damage.png": 30613,
- ... (80 more removed lines; see GitHub link above)
+       "./Air Walk.png": 30595,
+       "./Antlers Bonus.png": 30598,
+       "./Arrow Damage Enchantment.png": 30603,
+       "./Arrow Speed Enchantment.png": 30605,
+       "./Attack Speed Enchantment.png": 30610,
+       "./Blindness.png": 30613,
+       "./Boating.png": 30615,
+       "./Bounciness.png": 30619,
+       "./Brain Rot.png": 30623,
+       "./Break Speed Enchantment.png": 30631,
+       "./Bunny Hop.png": 30634,
+       "./Critical Damage Enchantment.png": 30637,
+       "./Cross.png": 30644,
+       "./Damage Enchantment.png": 30653,
+       "./Damage Reduction.png": 30657,
+       "./Damage.png": 30663,
+ ... (80 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3116` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3299) · [Before (L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3116)

```diff
-     }, qe.resolve = ye, ee.exports = qe, qe.id = 30535
+     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 30588
```

#### 23. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3118` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3301) · [Before (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3118)

```diff
-   21044: (ee, Pe, Ne) => {
+   20959: (kk, Rk, jk) => {
```

#### 24. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3120-L3289` → after: `L3303-L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3303-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3303-L3472) · [Before (L3120-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3120-L3289)

```diff
-       "./67.png": 21049,
-       "./67_projectile_base.png": 21051,
-       "./67_projectile_boosted.png": 21056,
-       "./AK-47.png": 21059,
-       "./AWP.png": 21062,
-       "./Block-19.png": 21067,
-       "./DMR.png": 21069,
-       "./Deagle.png": 21072,
-       "./Double-barreled.png": 21078,
-       "./FMR.png": 21085,
-       "./GPMG.png": 21093,
-       "./M16.png": 21099,
-       "./M1911.png": 21103,
-       "./MP40.png": 21110,
-       "./Mini Izu.png": 21113,
-       "./Minigun.png": 21115,
- ... (154 more removed lines; see GitHub link above)
+       "./67.png": 20965,
+       "./67_projectile_base.png": 20972,
+       "./67_projectile_boosted.png": 20976,
+       "./AK-47.png": 20983,
+       "./AWP.png": 20991,
+       "./Block-19.png": 20997,
+       "./DMR.png": 21006,
+       "./Deagle.png": 21013,
+       "./Double-barreled.png": 21019,
+       "./FMR.png": 21027,
+       "./GPMG.png": 21029,
+       "./M16.png": 21033,
+       "./M1911.png": 21036,
+       "./MP40.png": 21039,
+       "./Mini Izu.png": 21048,
+       "./Minigun.png": 21056,
+ ... (154 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3291-L3294` → after: `L3474-L3477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3474-L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3474-L3477) · [Before (L3291-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3291-L3294)

```diff
-       "./blue_paint_bow.png": 21926,
-       "./blue_paint_bow_charging_2.png": 21934,
-       "./blue_paint_bow_charging_3.png": 21938,
-       "./blue_paint_bow_charging_4.png": 21945,
+       "./blue_paint_bow.png": 21923,
+       "./blue_paint_bow_charging_2.png": 21927,
+       "./blue_paint_bow_charging_3.png": 21935,
+       "./blue_paint_bow_charging_4.png": 21944,
```

#### 26. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3297-L3447` → after: `L3480-L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3480-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3480-L3630) · [Before (L3297-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3297-L3447)

```diff
-       "./blue_popup_tower.png": 21960,
-       "./blue_present.png": 21964,
-       "./blue_strongbed.png": 21971,
-       "./blueberry_bush_stage0.png": 21973,
-       "./blueberry_bush_stage1.png": 21977,
-       "./blueberry_bush_stage2.png": 21986,
-       "./board.png": 21993,
-       "./bombfish.png": 22001,
-       "./bone.png": 22008,
-       "./bone_antlers_icon.png": 22017,
-       "./bone_meal.png": 22026,
-       "./boned_sturgeon.png": 22034,
-       "./book.png": 22042,
-       "./book_page.png": 22048,
-       "./boomerang_fish.png": 22055,
-       "./boulder_bass.png": 22057,
- ... (135 more removed lines; see GitHub link above)
+       "./blue_popup_tower.png": 21957,
+       "./blue_present.png": 21960,
+       "./blue_strongbed.png": 21966,
+       "./blueberry_bush_stage0.png": 21975,
+       "./blueberry_bush_stage1.png": 21979,
+       "./blueberry_bush_stage2.png": 21988,
+       "./board.png": 21997,
+       "./bombfish.png": 21999,
+       "./bone.png": 22003,
+       "./bone_antlers_icon.png": 22012,
+       "./bone_meal.png": 22015,
+       "./boned_sturgeon.png": 22020,
+       "./book.png": 22028,
+       "./book_page.png": 22033,
+       "./boomerang_fish.png": 22037,
+       "./boulder_bass.png": 22046,
+ ... (135 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3449-L3468` → after: `L3632-L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3632-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3632-L3651) · [Before (L3449-L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3449-L3468)

```diff
-       "./caught_wildcat_leopard.png": 22798,
-       "./caught_wildcat_siamese.png": 22806,
-       "./caught_wildcat_tabby.png": 22808,
-       "./caught_wolf_brown.png": 22811,
-       "./caught_wolf_default.png": 22818,
-       "./caught_wolf_grey.png": 22823,
-       "./caught_wolf_spectral.png": 22827,
-       "./caught_wolf_white.png": 22834,
-       "./cauliflower_plant_stage0.png": 22841,
-       "./cauliflower_plant_stage1.png": 22844,
-       "./cauliflower_plant_stage2.png": 22846,
-       "./cave_golem_spawn_orb.png": 22855,
-       "./cave_golem_spawner_block_icon.png": 22858,
-       "./cedar_door.png": 22866,
-       "./cedar_fence.png": 22870,
-       "./cedar_fence_gate.png": 22879,
- ... (4 more removed lines; see GitHub link above)
+       "./caught_wildcat_leopard.png": 22801,
+       "./caught_wildcat_siamese.png": 22804,
+       "./caught_wildcat_tabby.png": 22806,
+       "./caught_wolf_brown.png": 22813,
+       "./caught_wolf_default.png": 22822,
+       "./caught_wolf_grey.png": 22824,
+       "./caught_wolf_spectral.png": 22828,
+       "./caught_wolf_white.png": 22835,
+       "./cauliflower_plant_stage0.png": 22839,
+       "./cauliflower_plant_stage1.png": 22846,
+       "./cauliflower_plant_stage2.png": 22849,
+       "./cave_golem_spawn_orb.png": 22858,
+       "./cave_golem_spawner_block_icon.png": 22863,
+       "./cedar_door.png": 22868,
+       "./cedar_fence.png": 22873,
+       "./cedar_fence_gate.png": 22880,
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3470-L3747` → after: `L3653-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3653-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3653-L3930) · [Before (L3470-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3470-L3747)

```diff
-       "./charcoal.png": 22916,
-       "./cheese.png": 22921,
-       "./cherry.png": 22928,
-       "./cherry_door.png": 22937,
-       "./cherry_fence.png": 22941,
-       "./cherry_fence_gate.png": 22943,
-       "./cherry_item_pedestal.png": 22948,
-       "./cherry_sapling.png": 22950,
-       "./cherry_trapdoor.png": 22958,
-       "./chicken.png": 22960,
-       "./chili_pepper.png": 22968,
-       "./chili_pepper_seeds.png": 22976,
-       "./choir_bell.png": 22978,
-       "./chunk_map.png": 22985,
-       "./cinder_leviathan.png": 22994,
-       "./city_mini.png": 23001,
- ... (262 more removed lines; see GitHub link above)
+       "./charcoal.png": 22910,
+       "./cheese.png": 22917,
+       "./cherry.png": 22919,
+       "./cherry_door.png": 22924,
+       "./cherry_fence.png": 22931,
+       "./cherry_fence_gate.png": 22933,
+       "./cherry_item_pedestal.png": 22938,
+       "./cherry_sapling.png": 22945,
+       "./cherry_trapdoor.png": 22951,
+       "./chicken.png": 22957,
+       "./chili_pepper.png": 22962,
+       "./chili_pepper_seeds.png": 22964,
+       "./choir_bell.png": 22971,
+       "./chunk_map.png": 22973,
+       "./cinder_leviathan.png": 22977,
+       "./city_mini.png": 22983,
+ ... (262 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3749` → after: `L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3932) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3749)

```diff
-       "./firecracker_brown.png": 24439,
+       "./firecracker_brown.png": 24441,
```

#### 30. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3751-L4045` → after: `L3934-L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3934-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3934-L4228) · [Before (L3751-L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3751-L4045)

```diff
-       "./firecracker_gray.png": 24449,
-       "./firecracker_green.png": 24451,
-       "./firecracker_light_blue.png": 24455,
-       "./firecracker_light_gray.png": 24459,
-       "./firecracker_lime.png": 24466,
-       "./firecracker_magenta.png": 24469,
-       "./firecracker_orange.png": 24473,
-       "./firecracker_pebble.png": 24481,
-       "./firecracker_pebble_black.png": 24486,
-       "./firecracker_pebble_blue.png": 24489,
-       "./firecracker_pebble_brown.png": 24492,
-       "./firecracker_pebble_cyan.png": 24496,
-       "./firecracker_pebble_gray.png": 24500,
-       "./firecracker_pebble_green.png": 24505,
-       "./firecracker_pebble_light_blue.png": 24513,
-       "./firecracker_pebble_light_gray.png": 24520,
- ... (279 more removed lines; see GitHub link above)
+       "./firecracker_gray.png": 24453,
+       "./firecracker_green.png": 24462,
+       "./firecracker_light_blue.png": 24464,
+       "./firecracker_light_gray.png": 24471,
+       "./firecracker_lime.png": 24473,
+       "./firecracker_magenta.png": 24478,
+       "./firecracker_orange.png": 24481,
+       "./firecracker_pebble.png": 24487,
+       "./firecracker_pebble_black.png": 24490,
+       "./firecracker_pebble_blue.png": 24495,
+       "./firecracker_pebble_brown.png": 24501,
+       "./firecracker_pebble_cyan.png": 24506,
+       "./firecracker_pebble_gray.png": 24515,
+       "./firecracker_pebble_green.png": 24517,
+       "./firecracker_pebble_light_blue.png": 24524,
+       "./firecracker_pebble_light_gray.png": 24527,
+ ... (279 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4047-L4071` → after: `L4230-L4254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4230-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4230-L4254) · [Before (L4047-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4047-L4071)

```diff
-       "./lantern.png": 26022,
-       "./lava_bucket.png": 26028,
-       "./lavaflow_trout.png": 26031,
-       "./lavawake_slopefish.png": 26038,
-       "./leaf_bed.png": 26040,
-       "./leather.png": 26048,
-       "./lettuce.png": 26053,
-       "./lettuce_plant_stage0.png": 26060,
-       "./lettuce_plant_stage1.png": 26067,
-       "./lettuce_plant_stage2.png": 26069,
-       "./light_blue_balloon.png": 26075,
-       "./light_blue_bed.png": 26082,
-       "./light_blue_car.png": 26085,
-       "./light_blue_directional_arrow.png": 26090,
-       "./light_blue_heavy_paintball_gun.png": 26093,
-       "./light_blue_kart.png": 26098,
- ... (9 more removed lines; see GitHub link above)
+       "./lantern.png": 26028,
+       "./lava_bucket.png": 26033,
+       "./lavaflow_trout.png": 26041,
+       "./lavawake_slopefish.png": 26049,
+       "./leaf_bed.png": 26051,
+       "./leather.png": 26055,
+       "./lettuce.png": 26058,
+       "./lettuce_plant_stage0.png": 26067,
+       "./lettuce_plant_stage1.png": 26074,
+       "./lettuce_plant_stage2.png": 26083,
+       "./light_blue_balloon.png": 26088,
+       "./light_blue_bed.png": 26093,
+       "./light_blue_car.png": 26095,
+       "./light_blue_directional_arrow.png": 26097,
+       "./light_blue_heavy_paintball_gun.png": 26102,
+       "./light_blue_kart.png": 26107,
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4073-L4076` → after: `L4256-L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4256-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4256-L4259) · [Before (L4073-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4073-L4076)

```diff
-       "./light_gray_heavy_paintball_gun.png": 26159,
-       "./light_gray_kart.png": 26164,
-       "./light_gray_paint_bow.png": 26172,
-       "./light_gray_paint_bow_charging_2.png": 26175,
+       "./light_gray_heavy_paintball_gun.png": 26158,
+       "./light_gray_kart.png": 26162,
+       "./light_gray_paint_bow.png": 26171,
+       "./light_gray_paint_bow_charging_2.png": 26177,
```

#### 33. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4078-L4100` → after: `L4261-L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4261-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4261-L4283) · [Before (L4078-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4078-L4100)

```diff
-       "./light_gray_paint_bow_charging_4.png": 26190,
-       "./light_gray_paintball.png": 26196,
-       "./light_gray_paintball_gun.png": 26201,
-       "./light_gray_popup_tower.png": 26204,
-       "./light_gray_strongbed.png": 26211,
-       "./light_grey_directional_arrow.png": 26213,
-       "./lily_of_the_valley.png": 26220,
-       "./lily_pad.png": 26226,
-       "./lime_balloon.png": 26231,
-       "./lime_bed.png": 26238,
-       "./lime_directional_arrow.png": 26243,
-       "./lime_heavy_paintball_gun.png": 26249,
-       "./lime_kart.png": 26252,
-       "./lime_paint_bow.png": 26261,
-       "./lime_paint_bow_charging_2.png": 26268,
-       "./lime_paint_bow_charging_3.png": 26277,
- ... (7 more removed lines; see GitHub link above)
+       "./light_gray_paint_bow_charging_4.png": 26183,
+       "./light_gray_paintball.png": 26188,
+       "./light_gray_paintball_gun.png": 26196,
+       "./light_gray_popup_tower.png": 26205,
+       "./light_gray_strongbed.png": 26214,
+       "./light_grey_directional_arrow.png": 26223,
+       "./lily_of_the_valley.png": 26230,
+       "./lily_pad.png": 26238,
+       "./lime_balloon.png": 26240,
+       "./lime_bed.png": 26249,
+       "./lime_directional_arrow.png": 26255,
+       "./lime_heavy_paintball_gun.png": 26257,
+       "./lime_kart.png": 26264,
+       "./lime_paint_bow.png": 26266,
+       "./lime_paint_bow_charging_2.png": 26274,
+       "./lime_paint_bow_charging_3.png": 26281,
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4102-L4108` → after: `L4285-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4285-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4285-L4291) · [Before (L4102-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4102-L4108)

```diff
-       "./lucky_clover.png": 26340,
-       "./lucky_rod.png": 26342,
-       "./lucky_sword_upgrade.png": 26344,
-       "./lucky_tools_upgrade.png": 26353,
-       "./lunite.png": 26359,
-       "./machine_hull.png": 26366,
-       "./machine_parts.png": 26372,
+       "./lucky_clover.png": 26341,
+       "./lucky_rod.png": 26345,
+       "./lucky_sword_upgrade.png": 26354,
+       "./lucky_tools_upgrade.png": 26360,
+       "./lunite.png": 26362,
+       "./machine_hull.png": 26365,
+       "./machine_parts.png": 26371,
```

#### 35. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4110-L4238` → after: `L4293-L4421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4293-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4293-L4421) · [Before (L4110-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4110-L4238)

```diff
-       "./magenta_bed.png": 26383,
-       "./magenta_directional_arrow.png": 26386,
-       "./magenta_heavy_paintball_gun.png": 26394,
-       "./magenta_kart.png": 26400,
-       "./magenta_paint_bow.png": 26405,
-       "./magenta_paint_bow_charging_2.png": 26414,
-       "./magenta_paint_bow_charging_3.png": 26418,
-       "./magenta_paint_bow_charging_4.png": 26421,
-       "./magenta_paintball.png": 26429,
-       "./magenta_paintball_gun.png": 26433,
-       "./magenta_popup_tower.png": 26437,
-       "./magenta_strongbed.png": 26446,
-       "./magma_golem_spawn_orb.png": 26455,
-       "./magma_golem_spawner_block_icon.png": 26461,
-       "./magma_sardinella.png": 26466,
-       "./magma_trout.png": 26475,
- ... (113 more removed lines; see GitHub link above)
+       "./magenta_bed.png": 26382,
+       "./magenta_directional_arrow.png": 26390,
+       "./magenta_heavy_paintball_gun.png": 26393,
+       "./magenta_kart.png": 26399,
+       "./magenta_paint_bow.png": 26406,
+       "./magenta_paint_bow_charging_2.png": 26412,
+       "./magenta_paint_bow_charging_3.png": 26419,
+       "./magenta_paint_bow_charging_4.png": 26422,
+       "./magenta_paintball.png": 26424,
+       "./magenta_paintball_gun.png": 26429,
+       "./magenta_popup_tower.png": 26436,
+       "./magenta_strongbed.png": 26441,
+       "./magma_golem_spawn_orb.png": 26448,
+       "./magma_golem_spawner_block_icon.png": 26457,
+       "./magma_sardinella.png": 26460,
+       "./magma_trout.png": 26464,
+ ... (113 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4240-L4520` → after: `L4423-L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4423-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4423-L4703) · [Before (L4240-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4240-L4520)

```diff
-       "./needlefish.png": 27127,
-       "./net.png": 27130,
-       "./netherite_hoe.png": 27132,
-       "./night_vision_soup.png": 27140,
-       "./nomai_moray.png": 27143,
-       "./northern_wolffish.png": 27148,
-       "./noticeboard.png": 27155,
-       "./noticeboard_standing.png": 27158,
-       "./noticeboard_standing_bottom.png": 27160,
-       "./noticeboard_standing_bottom_left.png": 27163,
-       "./noticeboard_standing_bottom_right.png": 27165,
-       "./noticeboard_standing_left.png": 27169,
-       "./noticeboard_standing_leg.png": 27175,
-       "./noticeboard_standing_right.png": 27181,
-       "./noticeboard_standing_top.png": 27186,
-       "./noticeboard_standing_top_left.png": 27190,
- ... (265 more removed lines; see GitHub link above)
+       "./needlefish.png": 27132,
+       "./net.png": 27137,
+       "./netherite_hoe.png": 27140,
+       "./night_vision_soup.png": 27142,
+       "./nomai_moray.png": 27147,
+       "./northern_wolffish.png": 27153,
+       "./noticeboard.png": 27157,
+       "./noticeboard_standing.png": 27159,
+       "./noticeboard_standing_bottom.png": 27165,
+       "./noticeboard_standing_bottom_left.png": 27168,
+       "./noticeboard_standing_bottom_right.png": 27177,
+       "./noticeboard_standing_left.png": 27181,
+       "./noticeboard_standing_leg.png": 27189,
+       "./noticeboard_standing_right.png": 27194,
+       "./noticeboard_standing_top.png": 27196,
+       "./noticeboard_standing_top_left.png": 27200,
+ ... (265 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4522-L4692` → after: `L4705-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4705-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4705-L4875) · [Before (L4522-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4522-L4692)

```diff
-       "./serpentite_crossbow.png": 28699,
-       "./serpentite_crossbow_charged.png": 28705,
-       "./serpentite_crossbow_charging_2.png": 28708,
-       "./serpentite_crossbow_charging_3.png": 28715,
-       "./serpentite_crossbow_charging_4.png": 28721,
-       "./serpentite_dagger.png": 28729,
-       "./serpentite_fragment.png": 28732,
-       "./serpentite_gauntlets.png": 28735,
-       "./serpentite_helmet.png": 28737,
-       "./serpentite_hoe.png": 28741,
-       "./serpentite_leggings.png": 28745,
-       "./serpentite_mace.png": 28747,
-       "./serpentite_pickaxe.png": 28750,
-       "./serpentite_shovel.png": 28759,
-       "./serpentite_spear.png": 28767,
-       "./serpentite_sword.png": 28773,
- ... (155 more removed lines; see GitHub link above)
+       "./serpentite_crossbow.png": 28698,
+       "./serpentite_crossbow_charged.png": 28702,
+       "./serpentite_crossbow_charging_2.png": 28705,
+       "./serpentite_crossbow_charging_3.png": 28709,
+       "./serpentite_crossbow_charging_4.png": 28714,
+       "./serpentite_dagger.png": 28717,
+       "./serpentite_fragment.png": 28725,
+       "./serpentite_gauntlets.png": 28729,
+       "./serpentite_helmet.png": 28731,
+       "./serpentite_hoe.png": 28734,
+       "./serpentite_leggings.png": 28741,
+       "./serpentite_mace.png": 28744,
+       "./serpentite_pickaxe.png": 28752,
+       "./serpentite_shovel.png": 28755,
+       "./serpentite_spear.png": 28758,
+       "./serpentite_sword.png": 28765,
+ ... (155 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4694-L4760` → after: `L4877-L4943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4877-L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4877-L4943) · [Before (L4694-L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4694-L4760)

```diff
-       "./strawberry_bush_stage0.png": 29637,
-       "./strawberry_bush_stage1.png": 29642,
-       "./strawberry_bush_stage2.png": 29645,
-       "./strength_arrow.png": 29652,
-       "./strength_potion.png": 29656,
-       "./string.png": 29658,
-       "./strongfish_green.png": 29662,
-       "./strongfish_moon.png": 29670,
-       "./strongfish_red.png": 29672,
-       "./stuffed_pepper.png": 29677,
-       "./sturdy_rod.png": 29685,
-       "./sugar_cane_plant_stage0.png": 29687,
-       "./sugar_cane_plant_stage1.png": 29690,
-       "./sugar_cane_plant_stage2.png": 29696,
-       "./sugar_cane_plant_stage2_top.png": 29705,
-       "./sumpback_carp.png": 29713,
- ... (51 more removed lines; see GitHub link above)
+       "./strawberry_bush_stage0.png": 29631,
+       "./strawberry_bush_stage1.png": 29638,
+       "./strawberry_bush_stage2.png": 29643,
+       "./strength_arrow.png": 29646,
+       "./strength_potion.png": 29653,
+       "./string.png": 29656,
+       "./strongfish_green.png": 29658,
+       "./strongfish_moon.png": 29662,
+       "./strongfish_red.png": 29664,
+       "./stuffed_pepper.png": 29671,
+       "./sturdy_rod.png": 29677,
+       "./sugar_cane_plant_stage0.png": 29682,
+       "./sugar_cane_plant_stage1.png": 29689,
+       "./sugar_cane_plant_stage2.png": 29691,
+       "./sugar_cane_plant_stage2_top.png": 29695,
+       "./sumpback_carp.png": 29698,
+ ... (51 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4762-L4859` → after: `L4945-L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4945-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4945-L5042) · [Before (L4762-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4762-L4859)

```diff
-       "./vine.png": 30017,
-       "./vine_coloured.png": 30021,
-       "./void_net.png": 30027,
-       "./volcanic_catfish.png": 30036,
-       "./volcanic_semperi.png": 30039,
-       "./voltite_cell.png": 30042,
-       "./voltite_dust.png": 30049,
-       "./voltplate_armour_2.png": 30051,
-       "./voltplate_boots.png": 30055,
-       "./voltplate_chestplate.png": 30059,
-       "./voltplate_gauntlets.png": 30063,
-       "./voltplate_helmet.png": 30066,
-       "./voltplate_leggings.png": 30071,
-       "./warped_trapdoor.png": 30079,
-       "./water_bottle.png": 30086,
-       "./water_bucket.png": 30090,
- ... (82 more removed lines; see GitHub link above)
+       "./vine.png": 30011,
+       "./vine_coloured.png": 30013,
+       "./void_net.png": 30017,
+       "./volcanic_catfish.png": 30023,
+       "./volcanic_semperi.png": 30026,
+       "./voltite_cell.png": 30032,
+       "./voltite_dust.png": 30040,
+       "./voltplate_armour_2.png": 30042,
+       "./voltplate_boots.png": 30046,
+       "./voltplate_chestplate.png": 30054,
+       "./voltplate_gauntlets.png": 30057,
+       "./voltplate_helmet.png": 30062,
+       "./voltplate_leggings.png": 30067,
+       "./warped_trapdoor.png": 30071,
+       "./water_bottle.png": 30079,
+       "./water_bucket.png": 30084,
+ ... (82 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4876-L5059` → after: `L5059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5059) · [Before (L4876-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4876-L5059)

```diff
-     }, qe.resolve = ye, ee.exports = qe, qe.id = 21044
-   },
-   13373: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       blockMetadata: () => Ye.e,
-       getDefaultModel: () => Qe,
-       getDefaultSkyBox: () => xe,
-       getDefaultTexture: () => se,
-       textureNameToIndex: () => Ye.s
-     });
-     var Me = Ne(6209),
-       qe = Ne(38342),
-       ye = Ne(1541),
-       Ye = Ne(9736),
-       te = Ne(749);
-     const le = {
- ... (168 more removed lines; see GitHub link above)
+     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 20959
```

#### 41. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5061` → after: `L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5061) · [Before (L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5061)

```diff
-   32899: ee => {
+   32949: kk => {
```

#### 42. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5064)

```diff
-   32904: ee => {
+   32954: kk => {
```

#### 43. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5067` → after: `L5067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5067) · [Before (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5067)

```diff
-   32911: ee => {
+   32958: kk => {
```

#### 44. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5070` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5070) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5070)

```diff
-   32920: ee => {
+   32963: kk => {
```

#### 45. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5073` → after: `L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5073) · [Before (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5073)

```diff
-   32924: ee => {
+   32969: kk => {
```

#### 46. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5076` → after: `L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5076) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5076)

```diff
-   32926: ee => {
+   32978: kk => {
```

#### 47. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5079` → after: `L5079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5079) · [Before (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5079)

```diff
-   32931: ee => {
+   32985: kk => {
```

#### 48. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5082` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5082) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5082)

```diff
-   32939: ee => {
+   32987: kk => {
```

#### 49. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5085` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5085) · [Before (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5085)

```diff
-   32947: ee => {
+   32989: kk => {
```

#### 50. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5088` → after: `L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5088) · [Before (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5088)

```diff
-   32956: ee => {
+   32996: kk => {
```

#### 51. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5091` → after: `L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5091) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5091)

```diff
-   32959: ee => {
+   33004: kk => {
```

#### 52. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5094` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5094) · [Before (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5094)

```diff
-   32962: ee => {
+   33006: kk => {
```

#### 53. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5097` → after: `L5097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5097) · [Before (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5097)

```diff
-   32970: ee => {
+   33015: kk => {
```

#### 54. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5100` → after: `L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5100) · [Before (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5100)

```diff
-   32974: ee => {
+   33019: kk => {
```

#### 55. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5103` → after: `L5103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5103) · [Before (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5103)

```diff
-   32981: ee => {
+   33026: kk => {
```

#### 56. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5106` → after: `L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5106) · [Before (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5106)

```diff
-   32984: ee => {
+   33030: kk => {
```

#### 57. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5109` → after: `L5109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5109) · [Before (L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5109)

```diff
-   32991: ee => {
+   33039: kk => {
```

#### 58. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5112` → after: `L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5112) · [Before (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5112)

```diff
-   33e3: ee => {
+   33046: kk => {
```

#### 59. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5115` → after: `L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5115) · [Before (L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5115)

```diff
-   33008: ee => {
+   33052: kk => {
```

#### 60. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5118` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5118) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5118)

```diff
-   33015: ee => {
+   33055: kk => {
```

#### 61. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5121` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5121) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5121)

```diff
-   33018: ee => {
+   33060: kk => {
```

#### 62. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5124` → after: `L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124)

```diff
-   33020: ee => {
+   33069: kk => {
```

#### 63. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5127` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127)

```diff
-   33029: ee => {
+   33071: kk => {
```

#### 64. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130)

```diff
-   33031: ee => {
+   33073: kk => {
```

#### 65. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5133` → after: `L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133) · [Before (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133)

```diff
-   33039: ee => {
+   33081: kk => {
```

#### 66. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5136` → after: `L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136) · [Before (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136)

```diff
-   33041: ee => {
+   33087: kk => {
```

#### 67. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5139` → after: `L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139) · [Before (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139)

```diff
-   33046: ee => {
+   33095: kk => {
```

#### 68. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142)

```diff
-   33051: ee => {
+   33097: kk => {
```

#### 69. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5145` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145)

```diff
-   33053: ee => {
+   33106: kk => {
```

#### 70. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148)

```diff
-   33062: ee => {
+   33110: kk => {
```

#### 71. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5151` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151)

```diff
-   33071: ee => {
+   33119: kk => {
```

#### 72. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154)

```diff
-   33078: ee => {
+   33124: kk => {
```

#### 73. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5157` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157)

```diff
-   33080: ee => {
+   33127: kk => {
```

#### 74. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5160` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160)

```diff
-   33082: ee => {
+   33132: kk => {
```

#### 75. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5163` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163) · [Before (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163)

```diff
-   33091: ee => {
+   33139: kk => {
```

#### 76. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166)

```diff
-   33097: ee => {
+   33147: kk => {
```

#### 77. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5169` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169)

```diff
-   33101: ee => {
+   33155: kk => {
```

#### 78. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5172` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172)

```diff
-   33105: ee => {
+   33157: kk => {
```

#### 79. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175)

```diff
-   33112: ee => {
+   33163: kk => {
```

#### 80. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5178` → after: `L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178) · [Before (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178)

```diff
-   33121: ee => {
+   33169: kk => {
```

#### 81. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5181` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181)

```diff
-   33126: ee => {
+   33174: kk => {
```

#### 82. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5184` → after: `L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184) · [Before (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184)

```diff
-   33128: ee => {
+   33180: kk => {
```

#### 83. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5187` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187)

```diff
-   33130: ee => {
+   33185: kk => {
```

#### 84. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190)

```diff
-   33138: ee => {
+   33190: kk => {
```

#### 85. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193)

```diff
-   33143: ee => {
+   33195: kk => {
```

#### 86. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5196` → after: `L5196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196) · [Before (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196)

```diff
-   33151: ee => {
+   33199: kk => {
```

#### 87. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199)

```diff
-   33154: ee => {
+   33201: kk => {
```

#### 88. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5202` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202)

```diff
-   33160: ee => {
+   33205: kk => {
```

#### 89. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5205` → after: `L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205) · [Before (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205)

```diff
-   33164: ee => {
+   33214: kk => {
```

#### 90. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5208` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208) · [Before (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208)

```diff
-   33173: ee => {
+   33220: kk => {
```

#### 91. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5211` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211) · [Before (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211)

```diff
-   33175: ee => {
+   33225: kk => {
```

#### 92. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5214` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214)

```diff
-   33183: ee => {
+   33229: kk => {
```

#### 93. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5217` → after: `L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217) · [Before (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217)

```diff
-   33185: ee => {
+   33238: kk => {
```

#### 94. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5220` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220) · [Before (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220)

```diff
-   33191: ee => {
+   33241: kk => {
```

#### 95. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223)

```diff
-   33193: ee => {
+   33245: kk => {
```

#### 96. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5226` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226)

```diff
-   33201: ee => {
+   33251: kk => {
```

#### 97. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229)

```diff
-   33210: ee => {
+   33253: kk => {
```

#### 98. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5232` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232)

```diff
-   33219: ee => {
+   33255: kk => {
```

#### 99. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5235` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235)

```diff
-   33221: ee => {
+   33261: kk => {
```

#### 100. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5238` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238)

```diff
-   33229: ee => {
+   33265: kk => {
```

#### 101. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5241` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241)

```diff
-   33236: ee => {
+   33267: kk => {
```

#### 102. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244)

```diff
-   33242: ee => {
+   33275: kk => {
```

#### 103. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247)

```diff
-   33247: ee => {
+   33282: kk => {
```

#### 104. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5250` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250)

```diff
-   33249: ee => {
+   33291: kk => {
```

#### 105. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253)

```diff
-   33256: ee => {
+   33300: kk => {
```

#### 106. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256)

```diff
-   33262: ee => {
+   33304: kk => {
```

#### 107. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5259` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259)

```diff
-   33267: ee => {
+   33313: kk => {
```

#### 108. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5262` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262) · [Before (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262)

```diff
-   33271: ee => {
+   33318: kk => {
```

#### 109. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265)

```diff
-   33276: ee => {
+   33327: kk => {
```

#### 110. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268)

```diff
-   33283: ee => {
+   33330: kk => {
```

#### 111. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271)

```diff
-   33292: ee => {
+   33335: kk => {
```

#### 112. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5274` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274) · [Before (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274)

```diff
-   33298: ee => {
+   33342: kk => {
```

#### 113. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5277` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277) · [Before (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277)

```diff
-   33301: ee => {
+   33346: kk => {
```

#### 114. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280)

```diff
-   33303: ee => {
+   33354: kk => {
```

#### 115. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5283` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283) · [Before (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283)

```diff
-   33306: ee => {
+   33362: kk => {
```

#### 116. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5286` → after: `L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286) · [Before (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286)

```diff
-   33313: ee => {
+   33370: kk => {
```

#### 117. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289)

```diff
-   33321: ee => {
+   33378: kk => {
```

#### 118. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5292` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292)

```diff
-   33329: ee => {
+   33384: kk => {
```

#### 119. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5295` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295)

```diff
-   33335: ee => {
+   33387: kk => {
```

#### 120. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5298` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298)

```diff
-   33337: ee => {
+   33394: kk => {
```

#### 121. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5301` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301) · [Before (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301)

```diff
-   33343: ee => {
+   33402: kk => {
```

#### 122. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5304` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304) · [Before (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304)

```diff
-   33349: ee => {
+   33410: kk => {
```

#### 123. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307)

```diff
-   33355: ee => {
+   33417: kk => {
```

#### 124. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5310` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310)

```diff
-   33357: ee => {
+   33424: kk => {
```

#### 125. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5313` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313)

```diff
-   33361: ee => {
+   33429: kk => {
```

#### 126. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5316` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316) · [Before (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316)

```diff
-   33364: ee => {
+   33431: kk => {
```

#### 127. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5319` → after: `L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319) · [Before (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319)

```diff
-   33369: ee => {
+   33436: kk => {
```

#### 128. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5322` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322)

```diff
-   33372: ee => {
+   33441: kk => {
```

#### 129. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5325` → after: `L5325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325)

```diff
-   33381: ee => {
+   33445: kk => {
```

#### 130. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5328` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328)

```diff
-   33384: ee => {
+   33452: kk => {
```

#### 131. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5331` → after: `L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331)

```diff
-   33392: ee => {
+   33456: kk => {
```

#### 132. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5334` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334)

```diff
-   33395: ee => {
+   33459: kk => {
```

#### 133. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5337` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337)

```diff
-   33398: ee => {
+   33468: kk => {
```

#### 134. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5340` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340)

```diff
-   33403: ee => {
+   33477: kk => {
```

#### 135. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5343` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343)

```diff
-   33409: ee => {
+   33484: kk => {
```

#### 136. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5346` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346)

```diff
-   33413: ee => {
+   33487: kk => {
```

#### 137. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349)

```diff
-   33422: ee => {
+   33490: kk => {
```

#### 138. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5352` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352)

```diff
-   33427: ee => {
+   33493: kk => {
```

#### 139. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5355` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355)

```diff
-   33434: ee => {
+   33495: kk => {
```

#### 140. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5358` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358) · [Before (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358)

```diff
-   33440: ee => {
+   33502: kk => {
```

#### 141. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361)

```diff
-   33446: ee => {
+   33510: kk => {
```

#### 142. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5364` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364)

```diff
-   33448: ee => {
+   33519: kk => {
```

#### 143. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367)

```diff
-   33454: ee => {
+   33527: kk => {
```

#### 144. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5370` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370)

```diff
-   33456: ee => {
+   33534: kk => {
```

#### 145. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373)

```diff
-   33465: ee => {
+   33543: kk => {
```

#### 146. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5376` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376)

```diff
-   33473: ee => {
+   33546: kk => {
```

#### 147. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5379` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379)

```diff
-   33479: ee => {
+   33551: kk => {
```

#### 148. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5382` → after: `L5382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382) · [Before (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382)

```diff
-   33485: ee => {
+   33556: kk => {
```

#### 149. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5385` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385)

```diff
-   33487: ee => {
+   33559: kk => {
```

#### 150. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5388` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388) · [Before (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388)

```diff
-   33492: ee => {
+   33567: kk => {
```

#### 151. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5391` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391) · [Before (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391)

```diff
-   33498: ee => {
+   33576: kk => {
```

#### 152. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5394` → after: `L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394) · [Before (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394)

```diff
-   33503: ee => {
+   33579: kk => {
```

#### 153. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5397` → after: `L5397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397) · [Before (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397)

```diff
-   33506: ee => {
+   33588: kk => {
```

#### 154. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5400` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400)

```diff
-   33508: ee => {
+   33590: kk => {
```

#### 155. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403)

```diff
-   33514: ee => {
+   33593: kk => {
```

#### 156. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406)

```diff
-   33522: ee => {
+   33602: kk => {
```

#### 157. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5409` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409)

```diff
-   33524: ee => {
+   33611: kk => {
```

#### 158. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5412` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412)

```diff
-   33531: ee => {
+   33617: kk => {
```

#### 159. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415)

```diff
-   33533: ee => {
+   33619: kk => {
```

#### 160. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5418` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418)

```diff
-   33542: ee => {
+   33626: kk => {
```

#### 161. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5421` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421) · [Before (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421)

```diff
-   33548: ee => {
+   33630: kk => {
```

#### 162. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424)

```diff
-   33556: ee => {
+   33637: kk => {
```

#### 163. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427)

```diff
-   33562: ee => {
+   33645: kk => {
```

#### 164. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5430` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430)

```diff
-   33564: ee => {
+   33650: kk => {
```

#### 165. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5433` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433) · [Before (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433)

```diff
-   33572: ee => {
+   33659: kk => {
```

#### 166. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5436` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436) · [Before (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436)

```diff
-   33576: ee => {
+   33662: kk => {
```

#### 167. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439)

```diff
-   33582: ee => {
+   33669: kk => {
```

#### 168. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442)

```diff
-   33588: ee => {
+   33678: kk => {
```

#### 169. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5445` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445)

```diff
-   33590: ee => {
+   33686: kk => {
```

#### 170. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448)

```diff
-   33598: ee => {
+   33693: kk => {
```

#### 171. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451)

```diff
-   33600: ee => {
+   33698: kk => {
```

#### 172. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5454` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454)

```diff
-   33602: ee => {
+   33700: kk => {
```

#### 173. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457)

```diff
-   33610: ee => {
+   33704: kk => {
```

#### 174. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460)

```diff
-   33618: ee => {
+   33711: kk => {
```

#### 175. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463)

```diff
-   33627: ee => {
+   33717: kk => {
```

#### 176. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5466` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466)

```diff
-   33630: ee => {
+   33724: kk => {
```

#### 177. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5469` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469)

```diff
-   33634: ee => {
+   33731: kk => {
```

#### 178. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5472` → after: `L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472)

```diff
-   33638: ee => {
+   33736: kk => {
```

#### 179. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5475` → after: `L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475) · [Before (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475)

```diff
-   33640: ee => {
+   33738: kk => {
```

#### 180. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478)

```diff
-   33643: ee => {
+   33740: kk => {
```

#### 181. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5481` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481)

```diff
-   33646: ee => {
+   33744: kk => {
```

#### 182. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5484` → after: `L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484)

```diff
-   33651: ee => {
+   33748: kk => {
```

#### 183. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487)

```diff
-   33656: ee => {
+   33753: kk => {
```

#### 184. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490)

```diff
-   33662: ee => {
+   33762: kk => {
```

#### 185. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5493` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493) · [Before (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493)

```diff
-   33668: ee => {
+   33764: kk => {
```

#### 186. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5496` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496) · [Before (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496)

```diff
-   33674: ee => {
+   33766: kk => {
```

#### 187. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5499` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499)

```diff
-   33679: ee => {
+   33769: kk => {
```

#### 188. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5502` → after: `L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502)

```diff
-   33681: ee => {
+   33771: kk => {
```

#### 189. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505)

```diff
-   33689: ee => {
+   33777: kk => {
```

#### 190. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5508` → after: `L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508) · [Before (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508)

```diff
-   33696: ee => {
+   33785: kk => {
```

#### 191. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5511` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511)

```diff
-   33705: ee => {
+   33790: kk => {
```

#### 192. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5514` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514)

```diff
-   33712: ee => {
+   33795: kk => {
```

#### 193. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517)

```diff
-   33716: ee => {
+   33797: kk => {
```

#### 194. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520)

```diff
-   33723: ee => {
+   33806: kk => {
```

#### 195. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523)

```diff
-   33728: ee => {
+   33810: kk => {
```

#### 196. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526)

```diff
-   33734: ee => {
+   33814: kk => {
```

#### 197. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5529` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529)

```diff
-   33740: ee => {
+   33820: kk => {
```

#### 198. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5532` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532)

```diff
-   33749: ee => {
+   33829: kk => {
```

#### 199. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535)

```diff
-   33754: ee => {
+   33832: kk => {
```

#### 200. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5538` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538)

```diff
-   33758: ee => {
+   33836: kk => {
```

#### 201. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541)

```diff
-   33761: ee => {
+   33841: kk => {
```

#### 202. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544)

```diff
-   33769: ee => {
+   33843: kk => {
```

#### 203. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547) · [Before (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547)

```diff
-   33771: ee => {
+   33845: kk => {
```

#### 204. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550)

```diff
-   33778: ee => {
+   33851: kk => {
```

#### 205. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553)

```diff
-   33784: ee => {
+   33857: kk => {
```

#### 206. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5556` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5556) · [Before (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5556)

```diff
-   33787: ee => {
+   33864: kk => {
```

#### 207. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5559` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5559) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5559)

```diff
-   33790: ee => {
+   33870: kk => {
```

#### 208. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5562` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5562) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5562)

```diff
-   33793: ee => {
+   33875: kk => {
```

#### 209. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5565) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5565)

```diff
-   33800: ee => {
+   33881: kk => {
```

#### 210. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5568` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5568) · [Before (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5568)

```diff
-   33808: ee => {
+   33885: kk => {
```

#### 211. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5571` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5571) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5571)

```diff
-   33814: ee => {
+   33888: kk => {
```

#### 212. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5574` → after: `L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5574) · [Before (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5574)

```diff
-   33817: ee => {
+   33897: kk => {
```

#### 213. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5577` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5577) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5577)

```diff
-   33822: ee => {
+   33906: kk => {
```

#### 214. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5580` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5580) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5580)

```diff
-   33828: ee => {
+   33915: kk => {
```

#### 215. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5583` → after: `L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5583) · [Before (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5583)

```diff
-   33834: ee => {
+   33920: kk => {
```

#### 216. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5586` → after: `L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5586) · [Before (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5586)

```diff
-   33838: ee => {
+   33922: kk => {
```

#### 217. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5589` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5589) · [Before (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5589)

```diff
-   33841: ee => {
+   33929: kk => {
```

#### 218. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5592` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5592) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5592)

```diff
-   33846: ee => {
+   33934: kk => {
```

#### 219. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5595) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5595)

```diff
-   33854: ee => {
+   33941: kk => {
```

#### 220. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5598` → after: `L5598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5598) · [Before (L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5598)

```diff
-   33861: ee => {
+   33944: kk => {
```

#### 221. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5601` → after: `L5601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5601) · [Before (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5601)

```diff
-   33870: ee => {
+   33953: kk => {
```

#### 222. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5604` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5604) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5604)

```diff
-   33872: ee => {
+   33961: kk => {
```

#### 223. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5607` → after: `L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5607) · [Before (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5607)

```diff
-   33876: ee => {
+   33969: kk => {
```

#### 224. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5610` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5610) · [Before (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5610)

```diff
-   33880: ee => {
+   33975: kk => {
```

#### 225. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5613` → after: `L5613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5613) · [Before (L5613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5613)

```diff
-   33883: ee => {
+   33978: kk => {
```

#### 226. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5616)

```diff
-   33892: ee => {
+   33986: kk => {
```

#### 227. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5619` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5619) · [Before (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5619)

```diff
-   33896: ee => {
+   33994: kk => {
```

#### 228. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5622) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5622)

```diff
-   33905: ee => {
+   34003: kk => {
```

#### 229. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5625` → after: `L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5625) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5625)

```diff
-   33908: ee => {
+   34012: kk => {
```

#### 230. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5628` → after: `L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5628) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5628)

```diff
-   33916: ee => {
+   34014: kk => {
```

#### 231. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5631` → after: `L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5631) · [Before (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5631)

```diff
-   33924: ee => {
+   34021: kk => {
```

#### 232. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5634` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5634) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5634)

```diff
-   33929: ee => {
+   34030: kk => {
```

#### 233. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5637) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5637)

```diff
-   33934: ee => {
+   34038: kk => {
```

#### 234. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5640` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5640) · [Before (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5640)

```diff
-   33941: ee => {
+   34043: kk => {
```

#### 235. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5643` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5643) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5643)

```diff
-   33950: ee => {
+   34049: kk => {
```

#### 236. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5646` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5646) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5646)

```diff
-   33952: ee => {
+   34055: kk => {
```

#### 237. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5649` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5649) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5649)

```diff
-   33956: ee => {
+   34059: kk => {
```

#### 238. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5652` → after: `L5652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5652) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5652)

```diff
-   33961: ee => {
+   34068: kk => {
```

#### 239. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5655)

```diff
-   33970: ee => {
+   34072: kk => {
```

#### 240. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5658` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5658) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5658)

```diff
-   33974: ee => {
+   34075: kk => {
```

#### 241. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5661` → after: `L5661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5661) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5661)

```diff
-   33982: ee => {
+   34082: kk => {
```

#### 242. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5664` → after: `L5664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5664) · [Before (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5664)

```diff
-   33991: ee => {
+   34091: kk => {
```

#### 243. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5667` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5667) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5667)

```diff
-   33998: ee => {
+   34097: kk => {
```

#### 244. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5670) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5670)

```diff
-   34e3: ee => {
+   34104: kk => {
```

#### 245. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5673` → after: `L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5673) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5673)

```diff
-   34006: ee => {
+   34109: kk => {
```

#### 246. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5676` → after: `L5676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5676) · [Before (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5676)

```diff
-   34010: ee => {
+   34118: kk => {
```

#### 247. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5679` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5679) · [Before (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5679)

```diff
-   34017: ee => {
+   34126: kk => {
```

#### 248. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5682` → after: `L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5682) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5682)

```diff
-   34019: ee => {
+   34130: kk => {
```

#### 249. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5685` → after: `L5685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5685) · [Before (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5685)

```diff
-   34028: ee => {
+   34134: kk => {
```

#### 250. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5688` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5688) · [Before (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5688)

```diff
-   34030: ee => {
+   34140: kk => {
```

#### 251. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5691` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5691) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5691)

```diff
-   34037: ee => {
+   34148: kk => {
```

#### 252. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5694` → after: `L5694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5694) · [Before (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5694)

```diff
-   34045: ee => {
+   34156: kk => {
```

#### 253. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5697` → after: `L5697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5697) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5697)

```diff
-   34053: ee => {
+   34161: kk => {
```

#### 254. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5700` → after: `L5700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5700) · [Before (L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5700)

```diff
-   34057: ee => {
+   34164: kk => {
```

#### 255. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5703` → after: `L5703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5703) · [Before (L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5703)

```diff
-   34061: ee => {
+   34166: kk => {
```

#### 256. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5706` → after: `L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5706) · [Before (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5706)

```diff
-   34066: ee => {
+   34175: kk => {
```

#### 257. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5709` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5709) · [Before (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5709)

```diff
-   34068: ee => {
+   34180: kk => {
```

#### 258. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5712` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5712) · [Before (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5712)

```diff
-   34075: ee => {
+   34184: kk => {
```

#### 259. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5715` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5715) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5715)

```diff
-   34081: ee => {
+   34188: kk => {
```

#### 260. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5718` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5718) · [Before (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5718)

```diff
-   34085: ee => {
+   34197: kk => {
```

#### 261. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5721` → after: `L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5721) · [Before (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5721)

```diff
-   34092: ee => {
+   34204: kk => {
```

#### 262. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5724` → after: `L5724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5724) · [Before (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5724)

```diff
-   34096: ee => {
+   34208: kk => {
```

#### 263. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5727` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5727) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5727)

```diff
-   34104: ee => {
+   34211: kk => {
```

#### 264. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5730` → after: `L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5730) · [Before (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5730)

```diff
-   34113: ee => {
+   34214: kk => {
```

#### 265. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5733` → after: `L5733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5733) · [Before (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5733)

```diff
-   34120: ee => {
+   34219: kk => {
```

#### 266. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5736` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5736) · [Before (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5736)

```diff
-   34124: ee => {
+   34225: kk => {
```

#### 267. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5739)

```diff
-   34126: ee => {
+   34231: kk => {
```

#### 268. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5742` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5742) · [Before (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5742)

```diff
-   34128: ee => {
+   34236: kk => {
```

#### 269. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5745)

```diff
-   34132: ee => {
+   34243: kk => {
```

#### 270. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5748` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5748) · [Before (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5748)

```diff
-   34141: ee => {
+   34245: kk => {
```

#### 271. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5751` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5751) · [Before (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5751)

```diff
-   34150: ee => {
+   34249: kk => {
```

#### 272. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5754` → after: `L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5754) · [Before (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5754)

```diff
-   34157: ee => {
+   34253: kk => {
```

#### 273. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5757` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5757) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5757)

```diff
-   34159: ee => {
+   34260: kk => {
```

#### 274. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5760` → after: `L5760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5760) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5760)

```diff
-   34167: ee => {
+   34263: kk => {
```

#### 275. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5763` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5763) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5763)

```diff
-   34172: ee => {
+   34269: kk => {
```

#### 276. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5766` → after: `L5766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5766) · [Before (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5766)

```diff
-   34176: ee => {
+   34272: kk => {
```

#### 277. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5769` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5769) · [Before (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5769)

```diff
-   34184: ee => {
+   34281: kk => {
```

#### 278. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5772` → after: `L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5772) · [Before (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5772)

```diff
-   34187: ee => {
+   34283: kk => {
```

#### 279. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5775) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5775)

```diff
-   34193: ee => {
+   34287: kk => {
```

#### 280. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5778` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5778) · [Before (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5778)

```diff
-   34197: ee => {
+   34295: kk => {
```

#### 281. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5781` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5781) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5781)

```diff
-   34203: ee => {
+   34302: kk => {
```

#### 282. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5784` → after: `L5784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5784) · [Before (L5784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5784)

```diff
-   34206: ee => {
+   34307: kk => {
```

#### 283. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5787` → after: `L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5787) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5787)

```diff
-   34211: ee => {
+   34313: kk => {
```

#### 284. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5790` → after: `L5790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5790) · [Before (L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5790)

```diff
-   34214: ee => {
+   34317: kk => {
```

#### 285. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5793` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5793) · [Before (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5793)

```diff
-   34221: ee => {
+   34323: kk => {
```

#### 286. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5796` → after: `L5796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5796) · [Before (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5796)

```diff
-   34227: ee => {
+   34326: kk => {
```

#### 287. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5799` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5799) · [Before (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5799)

```diff
-   34230: ee => {
+   34333: kk => {
```

#### 288. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5802)

```diff
-   34234: ee => {
+   34338: kk => {
```

#### 289. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5805` → after: `L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5805) · [Before (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5805)

```diff
-   34241: ee => {
+   34345: kk => {
```

#### 290. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5808` → after: `L5808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5808) · [Before (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5808)

```diff
-   34247: ee => {
+   34350: kk => {
```

#### 291. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5811` → after: `L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5811) · [Before (L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5811)

```diff
-   34255: ee => {
+   34354: kk => {
```
