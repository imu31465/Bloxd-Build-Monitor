# Changed — Bundle Modifications Report (Part 050 / 119)

- **Updated at**: `2026-12-28T00:08 JST`
- **Part**: `50 / 119` (**440** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 24. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L867)

```diff
-         let kt = Math.abs(tt - this.anchor) > Math.abs(rt - this.anchor) ? tt : rt;
+         let aZ = Math.abs(ZZ - this.anchor) > Math.abs(fZ - this.anchor) ? ZZ : fZ;
```

#### 25. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L890)

```diff
-         this.Kn = tt, this.mainIndex = rt
+         this.PC = ZZ, this.mainIndex = fZ
```

#### 26. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L894)

```diff
-         return tt.empty ? this : qt.create(this.Kn.map((Bt => Bt.map(tt, rt))), this.mainIndex)
+         return ZZ.empty ? this : DZ.create(this.PC.map((QZ => QZ.map(ZZ, fZ))), this.mainIndex)
```

#### 27. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L898-L900` → after: `L898-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L898-L900) · [Before (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L898-L900)

```diff
-         if (this.Kn.length != tt.Kn.length || this.mainIndex != tt.mainIndex) return !1;
-         for (let Bt = 0; Bt < this.Kn.length; Bt++)
-           if (!this.Kn[Bt].eq(tt.Kn[Bt], rt)) return !1;
+         if (this.PC.length != ZZ.PC.length || this.mainIndex != ZZ.mainIndex) return !1;
+         for (let QZ = 0; QZ < this.PC.length; QZ++)
+           if (!this.PC[QZ].eq(ZZ.PC[QZ], fZ)) return !1;
```

#### 28. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L904)

```diff
-         return this.Kn[this.mainIndex]
+         return this.PC[this.mainIndex]
```

#### 29. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L907)

```diff
-         return 1 == this.Kn.length ? this : new qt([this.main], 0)
+         return 1 == this.PC.length ? this : new DZ([this.main], 0)
```

#### 30. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L911) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L911)

```diff
-         return qt.create([tt].concat(this.Kn), rt ? 0 : this.mainIndex + 1)
+         return DZ.create([ZZ].concat(this.PC), fZ ? 0 : this.mainIndex + 1)
```

#### 31. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L915)

```diff
-           Bt = this.Kn.slice();
+           QZ = this.PC.slice();
```

#### 32. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L920)

```diff
-           Kn: this.Kn.map((tt => tt.toJSON())),
+           PC: this.PC.map((ZZ => ZZ.toJSON())),
```

#### 33. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L925-L926` → after: `L925-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L925-L926) · [Before (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L925-L926)

```diff
-         if (!tt || !Array.isArray(tt.Kn) || "number" != typeof tt.main || tt.main >= tt.Kn.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new qt(tt.Kn.map((tt => At.fromJSON(tt))), tt.main)
+         if (!ZZ || !Array.isArray(ZZ.PC) || "number" != typeof ZZ.main || ZZ.main >= ZZ.PC.length) throw new RangeError("Invalid JSON representation for EditorSelection");
+         return new DZ(ZZ.PC.map((ZZ => VZ.fromJSON(ZZ))), ZZ.main)
```

#### 34. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L937) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L937)

```diff
-           if (St.empty ? St.from <= Bt : St.from < Bt) return qt.normalized(tt.slice(), rt);
+           if (sZ.empty ? sZ.from <= QZ : sZ.from < QZ) return DZ.normalized(ZZ.slice(), fZ);
```

#### 35. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L946)

```diff
-         return At.create(tt, tt, (0 == rt ? 0 : rt < 0 ? 8 : 16) | (null == Bt ? 7 : Math.min(6, Bt)) | (null !== kt && void 0 !== kt ? kt : 16777215) << 6)
+         return VZ.create(ZZ, ZZ, (0 == fZ ? 0 : fZ < 0 ? 8 : 16) | (null == QZ ? 7 : Math.min(6, QZ)) | (null !== aZ && void 0 !== aZ ? aZ : 16777215) << 6)
```

#### 36. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L949)

```diff
-         let Nt = (null !== Bt && void 0 !== Bt ? Bt : 16777215) << 6 | (null == kt ? 7 : Math.min(6, kt));
+         let GZ = (null !== QZ && void 0 !== QZ ? QZ : 16777215) << 6 | (null == aZ ? 7 : Math.min(6, aZ));
```

#### 37. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L970) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L970)

```diff
-       for (let Bt of tt.Kn)
+       for (let QZ of ZZ.PC)
```

#### 38. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L983)

```diff
-         return new ot(tt.combine || (tt => tt), tt.compareInput || ((tt, rt) => tt === rt), tt.compare || (tt.combine ? (tt, rt) => tt === rt : et), !!tt.static, tt.enables)
+         return new FZ(ZZ.combine || (ZZ => ZZ), ZZ.compareInput || ((ZZ, fZ) => ZZ === fZ), ZZ.compare || (ZZ.combine ? (ZZ, fZ) => ZZ === fZ : TZ), !!ZZ.static, ZZ.enables)
```

#### 39. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1018)

```diff
-         for (let dt of this.dependencies) "doc" == dt ? Lt = !0 : "selection" == dt ? Yt = !0 : 0 == (1 & (null !== (rt = tt[dt.id]) && void 0 !== rt ? rt : 1)) && Dt.push(tt[dt.id]);
+         for (let gZ of this.dependencies) "doc" == gZ ? yZ = !0 : "selection" == gZ ? rZ = !0 : 0 == (1 & (null !== (fZ = ZZ[gZ.id]) && void 0 !== fZ ? fZ : 1)) && NZ.push(ZZ[gZ.id]);
```

#### 40. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1209)

```diff
-                 if (!rt) throw new Error(`Unrecognized extension value in extension set (${tt}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
+                 if (!fZ) throw new Error(`Unrecognized extension value in extension set (${ZZ}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
```

#### 41. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1274) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1274)

```diff
-         return new Xr
+         return new of
```

#### 42. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1277)

```diff
-     class Xr {
+     class of {
```

#### 43. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1376` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1376) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1376)

```diff
-         selection: kt && (kt instanceof qt ? kt : qt.single(kt.anchor, kt.head)),
+         selection: aZ && (aZ instanceof DZ ? aZ : DZ.single(aZ.anchor, aZ.head)),
```

#### 44. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1400` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1400) · [Before (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1400)

```diff
-         return kt == tt ? tt : hr.create(rt, tt.changes, tt.selection, kt.effects, kt.annotations, kt.scrollIntoView)
+         return aZ == ZZ ? ZZ : bf.create(fZ, ZZ.changes, ZZ.selection, aZ.effects, aZ.annotations, aZ.scrollIntoView)
```

#### 45. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1410` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1410) · [Before (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1410)

```diff
-           Array.isArray(rt) && (Bt = !0 === Bt ? rt : Or(Bt, rt))
+           Array.isArray(fZ) && (QZ = !0 === QZ ? fZ : Af(QZ, fZ))
```

#### 46. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1424` → after: `L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1424) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1424)

```diff
-           tt = Bt instanceof hr ? Bt : Array.isArray(Bt) && 1 == Bt.length && Bt[0] instanceof hr ? Bt[0] : cr(rt, mr(Bt), !1)
+           ZZ = QZ instanceof bf ? QZ : Array.isArray(QZ) && 1 == QZ.length && QZ[0] instanceof bf ? QZ[0] : Lf(fZ, Mf(QZ), !1)
```

#### 47. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1433` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1433) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1433)

```diff
-       return null == tt ? br : Array.isArray(tt) ? tt : [tt]
+       return null == ZZ ? ef : Array.isArray(ZZ) ? ZZ : [ZZ]
```

#### 48. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1502` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1502) · [Before (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1502)

```diff
-           Bt = tt(rt.Kn[0]),
+           QZ = ZZ(fZ.PC[0]),
```

#### 49. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1506-L1507` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1506-L1507) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1506-L1507)

```diff
-         for (let gt = 1; gt < rt.Kn.length; gt++) {
-           let Bt = tt(rt.Kn[gt]),
+         for (let pZ = 1; pZ < fZ.PC.length; pZ++) {
+           let QZ = ZZ(fZ.PC[pZ]),
```

#### 50. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1522` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1522) · [Before (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1522)

```diff
-         return tt instanceof pt ? tt : pt.of(tt, this.doc.length, this.facet(sr.lineSeparator))
+         return ZZ instanceof EZ ? ZZ : EZ.of(ZZ, this.doc.length, this.facet(Hf.lineSeparator))
```

#### 51. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1590` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1590) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1590)

```diff
-           return !kt || kt > Bt.length ? tt : Bt[kt - 1]
+           return !aZ || aZ > QZ.length ? ZZ : QZ[aZ - 1]
```

#### 52. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1690-L1691` → after: `L1690-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1690-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1690-L1691) · [Before (L1690-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1690-L1691)

```diff
-           if (kt == Nt) return Lt >= 0 ? Nt : gt;
-           Lt >= 0 ? gt = kt : Nt = kt + 1
+           if (aZ == GZ) return yZ >= 0 ? GZ : pZ;
+           yZ >= 0 ? pZ = aZ : GZ = aZ + 1
```

#### 53. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L1785` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L1785) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L1785)

```diff
-         return 0 == rt.length ? St : new qr(Bt, rt, St || qr.empty, kt)
+         return 0 == fZ.length ? sZ : new Of(QZ, fZ, sZ || Of.empty, aZ)
```

#### 54. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L2101) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L2101)

```diff
-           St = kt < 0 ? tt.to + Yt : Bt.to,
+           sZ = aZ < 0 ? ZZ.to + rZ : QZ.to,
```

#### 55. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L2143` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/360.js#L2143) · [Before (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/360.js#L2143)

```diff
-         Nt += 9 == tt.charCodeAt(St) ? Bt - Nt % Bt : 1, St = jt(tt, St)
+         GZ += 9 == ZZ.charCodeAt(sZ) ? QZ - GZ % QZ : 1, sZ = WZ(ZZ, sZ)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/361.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/361.js#L4)

```diff
-   54666: (tt, rt, Bt) => {
+   55178: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L6412` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/361.js#L6412) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/361.js#L6412)

```diff
-   54659: (tt, rt, Bt) => {
+   55169: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L7379` → after: `L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R7379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/361.js#L7379) · [Before (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/361.js#L7379)

```diff
- 	 * Players can buy a product more than once, so \`productIds\` has one entry per refunded purchase: a product bought twice and refunded twice is in it twice. It is called after \`onPlayerJoin\` and the player's \`onPlayerMembershipChanged\` calls.
+ 	 * Players can buy a product more than once, so \`productIds\` has one entry per refunded purchase: a product bought twice and refunded twice is in it twice. It is called shortly after \`onPlayerJoin\` and the player's \`onPlayerMembershipChanged\` calls; other callbacks for the … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/362.js#L4)

```diff
-   54675: (tt, rt, Bt) => {
+   55184: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/362.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/362.js#L15-L16)

```diff
-       b: () => nt,
-       c: () => Lt
+       e: () => CZ,
+       f: () => yZ
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/362.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/362.js#L104)

```diff
-             gt = null != kt ? kt : Bt.createTextSpan(0, Nt.length),
+             pZ = null != aZ ? aZ : QZ.createTextSpan(0, GZ.length),
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/362.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/362.js#L181)

```diff
-           return null != (Bt = tt.get(rt)) ? Bt : tt.get(xt(rt))
+           return null != (QZ = ZZ.get(fZ)) ? QZ : ZZ.get(IZ(fZ))
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/362.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/362.js#L215)

```diff
-             return St.get(kt) || (Lt = Bt.createSourceFile(kt, tt.readFile(kt), null != (gt = null != Nt ? Nt : rt.target) ? gt : dt(Bt).target, !1), St.set(Lt.fileName, Lt), Lt)
+             return sZ.get(aZ) || (yZ = QZ.createSourceFile(aZ, ZZ.readFile(aZ), null != (pZ = null != GZ ? GZ : fZ.target) ? pZ : gZ(QZ).target, !1), sZ.set(yZ.fileName, yZ), yZ)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (4625 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4)

```diff
-   54690: (tt, rt, Bt) => {
+   55206: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23)

```diff
-         BreakpointResolver: () => tBt,
+         BreakpointResolver: () => ZQZ,
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L27)

```diff
-         CallHierarchy: () => BBt,
+         CallHierarchy: () => QQZ,
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37)

```diff
-         Completions: () => pxt,
+         Completions: () => EIZ,
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L57)

```diff
-         FindAllReferences: () => JUt,
+         FindAllReferences: () => kKZ,
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L64)

```diff
-         GoToDefinition: () => bMt,
+         GoToDefinition: () => LvZ,
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L75)

```diff
-         InlayHints: () => HMt,
+         InlayHints: () => RvZ,
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L82)

```diff
-         JsDoc: () => EMt,
+         JsDoc: () => jvZ,
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L93)

```diff
-         MapCode: () => Xit,
+         MapCode: () => huZ,
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L112)

```diff
-         OrganizeImports: () => Pit,
+         OrganizeImports: () => AuZ,
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L115)

```diff
-         OutliningElementsCollector: () => gWt,
+         OutliningElementsCollector: () => sqZ,
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L125)

```diff
-         PreparePasteEdits: () => GZt,
+         PreparePasteEdits: () => loZ,
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L132)

```diff
-         Rename: () => iWt,
+         Rename: () => KqZ,
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L143)

```diff
-         SignatureHelp: () => wWt,
+         SignatureHelp: () => nqZ,
```

#### 15. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L146)

```diff
-         SmartSelectionRange: () => IWt,
+         SmartSelectionRange: () => mqZ,
```

#### 16. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L151)

```diff
-         SymbolDisplay: () => Lft,
+         SymbolDisplay: () => GzZ,
```

#### 17. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L157)

```diff
-         ThrottledCancellationToken: () => lrt,
+         ThrottledCancellationToken: () => FfZ,
```

#### 18. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L218)

```diff
-         buildOverload: () => YXt,
+         buildOverload: () => pnZ,
```

#### 19. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L259)

```diff
-         classifier: () => QBt,
+         classifier: () => JQZ,
```

#### 20. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L269)

```diff
-         codefix: () => hBt,
+         codefix: () => bQZ,
```

#### 21. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L390-L391` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L390-L391) · [Before (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L390-L391)

```diff
-         createLanguageService: () => Hrt,
-         createLanguageServiceSourceFile: () => Jrt,
+         createLanguageService: () => mfZ,
+         createLanguageServiceSourceFile: () => VfZ,
```

#### 22. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L406)

```diff
-         createOverload: () => LXt,
+         createOverload: () => GnZ,
```

#### 23. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L477)

```diff
-         displayPartsToString: () => srt,
+         displayPartsToString: () => ifZ,
```

#### 24. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L556)

```diff
-         first: () => Xr,
+         first: () => of,
```

#### 25. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L607)

```diff
-         formatting: () => eft,
+         formatting: () => FzZ,
```

#### 26. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L665)

```diff
-         getContainingObjectLiteralElement: () => Irt,
+         getContainingObjectLiteralElement: () => xfZ,
```

#### 27. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L679)

```diff
-         getDefaultCompilerOptions: () => Crt,
+         getDefaultCompilerOptions: () => HfZ,
```

#### 28. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L682)

```diff
-         getDefaultLibFilePath: () => Rrt,
+         getDefaultLibFilePath: () => jfZ,
```

#### 29. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L874` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L874) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L874)

```diff
-         getNameTable: () => vrt,
+         getNameTable: () => lfZ,
```

#### 30. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L945` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L945) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L945)

```diff
-         getPropertySymbolsFromContextualType: () => Grt,
+         getPropertySymbolsFromContextualType: () => wfZ,
```

#### 31. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L1006)

```diff
-         getSupportedCodeFixes: () => Vrt,
+         getSupportedCodeFixes: () => PfZ,
```

#### 32. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1541` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L1541) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L1541)

```diff
-         isModuleIdentifier: () => of,
+         isModuleIdentifier: () => Vz,
```

#### 33. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L1930)

```diff
-         pasteEdits: () => EZt,
+         pasteEdits: () => woZ,
```

#### 34. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2022-L2023` → after: `L2022-L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2022-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2022-L2023) · [Before (L2022-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2022-L2023)

```diff
-         server: () => fht,
-         servicesVersion: () => irt,
+         server: () => ubZ,
+         servicesVersion: () => ufZ,
```

#### 35. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2122` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2122) · [Before (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2122)

```diff
-         textChanges: () => Wft,
+         textChanges: () => vzZ,
```

#### 36. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2145) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2145)

```diff
-         toEditorSettings: () => prt,
+         toEditorSettings: () => EfZ,
```

#### 37. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2154) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2154)

```diff
-         tracing: () => kS,
+         tracing: () => as,
```

#### 38. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2156-L2157` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2156-L2157) · [Before (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2156-L2157)

```diff
-         transferSourceFileChildren: () => as,
-         transform: () => Ert,
+         transferSourceFileChildren: () => ii,
+         transform: () => BfZ,
```

#### 39. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2231` → after: `L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2231) · [Before (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2231)

```diff
-         updateLanguageServiceSourceFile: () => Art,
+         updateLanguageServiceSourceFile: () => DfZ,
```

#### 40. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2571` → after: `L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2571) · [Before (L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2571)

```diff
-         for (let St = 0; St < tt.length; St++) rt(tt[St]) ? kt = void 0 === kt ? St : kt : void 0 !== kt && (Bt(kt, St), kt = void 0);
+         for (let sZ = 0; sZ < ZZ.length; sZ++) fZ(ZZ[sZ]) ? aZ = void 0 === aZ ? sZ : aZ : void 0 !== aZ && (QZ(aZ, sZ), aZ = void 0);
```

#### 41. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2576` → after: `L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2576) · [Before (L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2576)

```diff
-         return void 0 === rt || 0 === rt.length ? tt : void 0 === tt || 0 === tt.length ? rt : [...tt, ...rt]
+         return void 0 === fZ || 0 === fZ.length ? ZZ : void 0 === ZZ || 0 === ZZ.length ? fZ : [...ZZ, ...fZ]
```

#### 42. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2670` → after: `L2670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2670) · [Before (L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2670)

```diff
-         tt: for (let St = 0, Nt = 0; Nt < rt.length; Nt++) {
+         ZZ: for (let sZ = 0, GZ = 0; GZ < fZ.length; GZ++) {
```

#### 43. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2672` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2672) · [Before (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2672)

```diff
-           rt: for (const gt = St; St < tt.length; St++) switch (St > gt && Kk.assertGreaterThanOrEqual(Bt(tt[St], tt[St - 1]), 0), Bt(rt[Nt], tt[St])) {
+           fZ: for (const pZ = sZ; sZ < ZZ.length; sZ++) switch (sZ > pZ && oa.assertGreaterThanOrEqual(QZ(ZZ[sZ], ZZ[sZ - 1]), 0), QZ(fZ[GZ], ZZ[sZ])) {
```

#### 44. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2686` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2686) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2686)

```diff
-         return void 0 === rt ? tt : void 0 === tt ? [rt] : (tt.push(rt), tt)
+         return void 0 === fZ ? ZZ : void 0 === ZZ ? [fZ] : (ZZ.push(fZ), ZZ)
```

#### 45. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2690` → after: `L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2690) · [Before (L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2690)

```diff
-         return void 0 === tt ? rt : void 0 === rt ? tt : kB(tt) ? kB(rt) ? Gt(tt, rt) : Yr(tt, rt) : kB(rt) ? Yr(rt, tt) : [tt, rt]
+         return void 0 === ZZ ? fZ : void 0 === fZ ? ZZ : sQ(ZZ) ? sQ(fZ) ? xZ(ZZ, fZ) : yf(ZZ, fZ) : sQ(fZ) ? yf(fZ, ZZ) : [ZZ, fZ]
```

#### 46. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2694` → after: `L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2694) · [Before (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2694)

```diff
-         return rt < 0 ? tt.length + rt : rt
+         return fZ < 0 ? ZZ.length + fZ : fZ
```

#### 47. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2714` → after: `L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2714) · [Before (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2714)

```diff
-         return 0 === tt.length ? Dt : tt.slice().sort(rt)
+         return 0 === ZZ.length ? NZ : ZZ.slice().sort(fZ)
```

#### 48. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2741` → after: `L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2741) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2741)

```diff
-       function Xr(tt) {
+       function of(ZZ) {
```

#### 49. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2916` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2916) · [Before (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2916)

```diff
-               Nt = `${rt(St)}`;
+               GZ = `${fZ(sZ)}`;
```

#### 50. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L2987` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L2987) · [Before (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L2987)

```diff
-           for (const tt of Bt.values()) kB(tt) ? yield* tt: yield tt
+           for (const ZZ of QZ.values()) sQ(ZZ) ? yield* ZZ: yield ZZ
```

#### 51. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3050` → after: `L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3050) · [Before (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3050)

```diff
-         return kB(tt) ? tt : [tt]
+         return sQ(ZZ) ? ZZ : [ZZ]
```

#### 52. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3062` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3062) · [Before (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3062)

```diff
-         return void 0 !== tt && rt(tt) ? tt : void 0
+         return void 0 !== ZZ && fZ(ZZ) ? ZZ : void 0
```

#### 53. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3066` → after: `L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3066) · [Before (L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3066)

```diff
-         return void 0 !== tt && rt(tt) ? tt : Kk.fail(`Invalid cast. The supplied value ${tt} did not pass the test '${Kk.getFunctionName(rt)}'.`)
+         return void 0 !== ZZ && fZ(ZZ) ? ZZ : oa.fail(`Invalid cast. The supplied value ${ZZ} did not pass the test '${oa.getFunctionName(fZ)}'.`)
```

#### 54. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3106` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3106) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3106)

```diff
-           const kt = `${typeof Bt}:${Bt}`;
+           const aZ = `${typeof QZ}:${QZ}`;
```

#### 55. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3143` → after: `L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3143) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3143)

```diff
-         return yr(tt, ((tt, Bt) => -1 === rt(tt, Bt) ? tt : Bt))
+         return Xf(ZZ, ((ZZ, QZ) => -1 === fZ(ZZ, QZ) ? ZZ : QZ))
```

#### 56. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3159)

```diff
-         return tt ? mB : FB
+         return ZZ ? XQ : EQ
```

#### 57. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3219-L3220` → after: `L3219-L3220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3219-L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3219-L3220) · [Before (L3219-L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3219-L3220)

```diff
-             Yt = Math.ceil(Lt > Bt ? Lt - Bt : 1),
-             Dt = Math.floor(rt.length > Bt + Lt ? Bt + Lt : rt.length);
+             rZ = Math.ceil(yZ > QZ ? yZ - QZ : 1),
+             NZ = Math.floor(fZ.length > QZ + yZ ? QZ + yZ : fZ.length);
```

#### 58. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3268` → after: `L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3268) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3268)

```diff
-         return rt === tt.length ? tt : tt.slice(0, rt)
+         return fZ === ZZ.length ? ZZ : ZZ.slice(0, fZ)
```

#### 59. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3295` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3295) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3295)

```diff
-         return tt ? UB : WB
+         return ZZ ? vQ : zQ
```

#### 60. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3303` → after: `L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3303) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3303)

```diff
-         return `${rt}*${Bt}`
+         return `${fZ}*${QZ}`
```

#### 61. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3456)

```diff
-           const Bt = new Error(tt ? `Debug Failure. ${tt}` : "Debug Failure.");
+           const QZ = new Error(ZZ ? `Debug Failure. ${ZZ}` : "Debug Failure.");
```

#### 62. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3461` → after: `L3461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3461) · [Before (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3461)

```diff
-           tt || (rt = rt ? `False expression: ${rt}` : "False expression.", Bt && (rt += "\r\nVerbose Debug Information: " + ("string" === typeof Bt ? Bt : Bt())), Dt(rt, kt || dt))
+           ZZ || (fZ = fZ ? `False expression: ${fZ}` : "False expression.", QZ && (fZ += "\r\nVerbose Debug Information: " + ("string" === typeof QZ ? QZ : QZ())), NZ(fZ, aZ || gZ))
```

#### 63. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3474` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3474) · [Before (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3474)

```diff
-           return Dt(`${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Illegal value:"} ${"object"===typeof tt&&pr(tt,"kind")&&pr(tt,"pos")?"SyntaxKind: "+Xt(tt.kind):JSON.stringify(tt)}`, rt || Ut)
+           return NZ(`${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Illegal value:"} ${"object"===typeof ZZ&&Ef(ZZ,"kind")&&Ef(ZZ,"pos")?"SyntaxKind: "+nZ(ZZ.kind):JSON.stringify(ZZ)}`, fZ || KZ)
```

#### 64. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3527` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3527) · [Before (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3527)

```diff
-           return Dt(`${Bt||"Unexpected node."}\r\nNode ${Xt(rt.kind)} was unexpected.`, kt || tt)
+           return NZ(`${QZ||"Unexpected node."}\r\nNode ${nZ(fZ.kind)} was unexpected.`, aZ || ZZ)
```

#### 65. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3530` → after: `L3530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3530) · [Before (L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3530)

```diff
-             Dt(`Expected ${rt} === ${Bt}. ${kt?St?`${kt} ${St}`:kt:""}`, Nt || tt)
+             NZ(`Expected ${fZ} === ${QZ}. ${aZ?sZ?`${aZ} ${sZ}`:aZ:""}`, GZ || ZZ)
```

#### 66. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3533` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3533) · [Before (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3533)

```diff
-           rt >= Bt && Dt(`Expected ${rt} < ${Bt}. ${kt||""}`, St || tt)
+           fZ >= QZ && NZ(`Expected ${fZ} < ${QZ}. ${aZ||""}`, sZ || ZZ)
```

#### 67. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3535` → after: `L3535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3535) · [Before (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3535)

```diff
-           rt > Bt && Dt(`Expected ${rt} <= ${Bt}`, kt || tt)
+           fZ > QZ && NZ(`Expected ${fZ} <= ${QZ}`, aZ || ZZ)
```

#### 68. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3537` → after: `L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3537) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3537)

```diff
-           rt < Bt && Dt(`Expected ${rt} >= ${Bt}`, kt || tt)
+           fZ < QZ && NZ(`Expected ${fZ} >= ${QZ}`, aZ || ZZ)
```

#### 69. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3543` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3543) · [Before (L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3543)

```diff
-           Yt(1, "assertEachNode") && dt(void 0 === Bt || Zt(rt, Bt), kt || "Unexpected node.", (() => `Node array did not pass test '${it(Bt)}'.`), St || tt)
+           rZ(1, "assertEachNode") && gZ(void 0 === QZ || oZ(fZ, QZ), aZ || "Unexpected node.", (() => `Node array did not pass test '${uZ(QZ)}'.`), sZ || ZZ)
```

#### 70. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3545` → after: `L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3545) · [Before (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3545)

```diff
-           Yt(1, "assertNode") && dt(void 0 !== rt && (void 0 === Bt || Bt(rt)), kt || "Unexpected node.", (() => `Node ${Xt(null==rt?void 0:rt.kind)} did not pass test '${it(Bt)}'.`), St || tt)
+           rZ(1, "assertNode") && gZ(void 0 !== fZ && (void 0 === QZ || QZ(fZ)), aZ || "Unexpected node.", (() => `Node ${nZ(null==fZ?void 0:fZ.kind)} did not pass test '${uZ(QZ)}'.`), sZ || ZZ)
```

#### 71. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3547` → after: `L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3547) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3547)

```diff
-           Yt(1, "assertNotNode") && dt(void 0 === rt || void 0 === Bt || !Bt(rt), kt || "Unexpected node.", (() => `Node ${Xt(rt.kind)} should not have passed test '${it(Bt)}'.`), St || tt)
+           rZ(1, "assertNotNode") && gZ(void 0 === fZ || void 0 === QZ || !QZ(fZ), aZ || "Unexpected node.", (() => `Node ${nZ(fZ.kind)} should not have passed test '${uZ(QZ)}'.`), sZ || ZZ)
```

#### 72. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3549` → after: `L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3549) · [Before (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3549)

```diff
-           Yt(1, "assertOptionalNode") && dt(void 0 === Bt || void 0 === rt || Bt(rt), kt || "Unexpected node.", (() => `Node ${Xt(null==rt?void 0:rt.kind)} did not pass test '${it(Bt)}'.`), St || tt)
+           rZ(1, "assertOptionalNode") && gZ(void 0 === QZ || void 0 === fZ || QZ(fZ), aZ || "Unexpected node.", (() => `Node ${nZ(null==fZ?void 0:fZ.kind)} did not pass test '${uZ(QZ)}'.`), sZ || ZZ)
```

#### 73. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3551` → after: `L3551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3551) · [Before (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3551)

```diff
-           Yt(1, "assertOptionalToken") && dt(void 0 === Bt || void 0 === rt || rt.kind === Bt, kt || "Unexpected node.", (() => `Node ${Xt(null==rt?void 0:rt.kind)} was not a '${Xt(Bt)}' token.`), St || tt)
+           rZ(1, "assertOptionalToken") && gZ(void 0 === QZ || void 0 === fZ || fZ.kind === QZ, aZ || "Unexpected node.", (() => `Node ${nZ(null==fZ?void 0:fZ.kind)} was not a '${nZ(QZ)}' token.`), sZ || ZZ)
```

#### 74. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3553` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3553) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3553)

```diff
-           Yt(1, "assertMissingNode") && dt(void 0 === rt, Bt || "Unexpected node.", (() => `Node ${Xt(rt.kind)} was unexpected'.`), kt || tt)
+           rZ(1, "assertMissingNode") && gZ(void 0 === fZ, QZ || "Unexpected node.", (() => `Node ${nZ(fZ.kind)} was unexpected'.`), aZ || ZZ)
```

#### 75. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3555` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3555) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3555)

```diff
-           return `{ name: ${VD(tt.escapedName)}; flags: ${jt(tt.flags)}; declarations: ${yt(tt.declarations,(tt=>Xt(tt.kind)))} }`
+           return `{ name: ${DN(ZZ.escapedName)}; flags: ${WZ(ZZ.flags)}; declarations: ${XZ(ZZ.declarations,(ZZ=>nZ(ZZ.kind)))} }`
```

#### 76. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3621` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3621) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3621)

```diff
-                 return `${tt}${rt?` (${mt(rt)})`:""}`
+                 return `${ZZ}${fZ?` (${MZ(fZ)})`:""}`
```

#### 77. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3640` → after: `L3640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3640) · [Before (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3640)

```diff
-               value: tt => `NodeArray ${tt=String(tt).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
+               value: ZZ => `NodeArray ${ZZ=String(ZZ).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
```

#### 78. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3657` → after: `L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3657) · [Before (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3657)

```diff
-                 return `${tt} '${JD(this)}'${rt?` (${jt(rt)})`:""}`
+                 return `${ZZ} '${FN(this)}'${fZ?` (${WZ(fZ)})`:""}`
```

#### 79. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3670` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3670) · [Before (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3670)

```diff
-                 return `${tt}${this.symbol?` '${JD(this.symbol)}'`:""}${rt?` (${bt(rt)})`:""}`
+                 return `${ZZ}${this.symbol?` '${FN(this.symbol)}'`:""}${fZ?` (${eZ(fZ)})`:""}`
```

#### 80. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3686) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3686)

```diff
-                 return void 0 === rt && (rt = this.Kd.typeToString(this), tt.set(this, rt)), rt
+                 return void 0 === fZ && (fZ = this.mp.typeToString(this), ZZ.set(this, fZ)), fZ
```

#### 81. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3698` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3698) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3698)

```diff
-                 return null == (tt = this.Kd) ? void 0 : tt.signatureToString(this)
+                 return null == (ZZ = this.mp) ? void 0 : ZZ.signatureToString(this)
```

#### 82. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3706` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3706) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3706)

```diff
-                 return `${Kx(this)?"GeneratedIdentifier":Py(this)?`Identifier '${TD(this)}'`:cy(this)?`PrivateIdentifier '${TD(this)}'`:Dy(this)?`StringLiteral ${JSON.stringify(this.text.length<10?this.text:this.text.slice(10)+"...")}`:Ly(this)?`NumericLiteral ${this.text}`:Yy(th … [truncated]
+                 return `${nI(this)?"GeneratedIdentifier":AX(this)?`Identifier '${YN(this)}'`:WX(this)?`PrivateIdentifier '${YN(this)}'`:yX(this)?`StringLiteral ${JSON.stringify(this.text.length<10?this.text:this.text.slice(10)+"...")}`:GX(this)?`NumericLiteral ${this.text}`:pX(th … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3767` → after: `L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3767) · [Before (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3767)

```diff
-                 return ft(this.sources, this.targets || yt(this.sources, (() => "any")), ((tt, rt) => `${tt.__debugTypeToString()} -> ${"string"===typeof rt?rt:rt.__debugTypeToString()}`)).join(", ");
+                 return zZ(this.sources, this.targets || XZ(this.sources, (() => "any")), ((ZZ, fZ) => `${ZZ.__debugTypeToString()} -> ${"string"===typeof fZ?fZ:fZ.__debugTypeToString()}`)).join(", ");
```

#### 84. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3769` → after: `L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3769) · [Before (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3769)

```diff
-                 return ft(this.sources, this.targets, ((tt, rt) => `${tt.__debugTypeToString()} -> ${rt().__debugTypeToString()}`)).join(", ");
+                 return zZ(this.sources, this.targets, ((ZZ, fZ) => `${ZZ.__debugTypeToString()} -> ${fZ().__debugTypeToString()}`)).join(", ");
```

#### 85. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3852` → after: `L3852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3852) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3852)

```diff
-               return `\n${Bt.join("\n")}\n`;
+               return `\n${QZ.join("\n")}\n`;
```

#### 86. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3938` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3938) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3938)

```diff
-             if (rt && (Bt = `${Bt}#${kt(tt)}`), 128 & tt.flags) {
+             if (fZ && (QZ = `${QZ}#${aZ(ZZ)}`), 128 & ZZ.flags) {
```

#### 87. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3949` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3949) · [Before (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3949)

```diff
-               Bt += ` (${rt.join(", ")})`
+               QZ += ` (${fZ.join(", ")})`
```

#### 88. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L3952-L3953` → after: `L3952-L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3952-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L3952-L3953) · [Before (L3952-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L3952-L3953)

```diff
-             })(tt) && tt.node && (Bt += ` (${Kt(tt.node)})`);
-             return "circularity" === rt ? `Circular(${Bt})` : Bt
+             })(ZZ) && ZZ.node && (QZ += ` (${hZ(ZZ.node)})`);
+             return "circularity" === fZ ? `Circular(${QZ})` : QZ
```

#### 89. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4027-L4028` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4027-L4028) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4027-L4028)

```diff
-             const Nt = kt ? kB(kt) ? kt : kt.split(".") : Dt,
-               gt = St ? kB(St) ? St : St.split(".") : Dt;
+             const GZ = aZ ? sQ(aZ) ? aZ : aZ.split(".") : NZ,
+               pZ = sZ ? sQ(sZ) ? sZ : sZ.split(".") : NZ;
```

#### 90. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4262` → after: `L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4262) · [Before (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4262)

```diff
-         return `${tt.operator}${tt.operand}`
+         return `${ZZ.operator}${ZZ.operand}`
```

#### 91. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4269` → after: `L4269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4269) · [Before (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4269)

```diff
-               } = Bt(54692);
+               } = QZ(55209);
```

#### 92. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4330` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4330) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4330)

```diff
-       var kS, SS, NS = {
+       var as, ss, Gs = {
```

#### 93. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4401-L4402` → after: `L4401-L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4401-L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4401-L4402) · [Before (L4401-L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4401-L4402)

```diff
-           if (Kk.assert(!kS, "Tracing already started"), void 0 === rt) try {
-             rt = Bt(54700)
+           if (oa.assert(!as, "Tracing already started"), void 0 === fZ) try {
+             fZ = QZ(55216)
```

#### 94. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4404` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4404) · [Before (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4404)

```diff
-             throw new Error(`tracing requires having fs\n(original error: ${Wt.message||Wt})`)
+             throw new Error(`tracing requires having fs\n(original error: ${qZ.message||qZ})`)
```

#### 95. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4409-L4411` → after: `L4409-L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4409-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4409-L4411) · [Before (L4409-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4409-L4411)

```diff
-           const nt = "build" === kt ? `.${process.pid}-${++St}` : "server" === kt ? `.${process.pid}` : "",
-             Ut = Eg(dt, `trace${nt}.json`),
-             Mt = Eg(dt, `types${nt}.json`);
+           const CZ = "build" === aZ ? `.${process.pid}-${++sZ}` : "server" === aZ ? `.${process.pid}` : "",
+             KZ = ay(gZ, `trace${CZ}.json`),
+             vZ = ay(gZ, `types${CZ}.json`);
```

#### 96. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4416` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4416) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4416)

```diff
-           }), Nt = rt.openSync(Ut, "w"), kS = tt;
+           }), GZ = fZ.openSync(KZ, "w"), as = ZZ;
```

#### 97. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4442` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4442) · [Before (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4442)

```diff
-           Kk.assert(kS, "Tracing is not in progress"), Kk.assert(!!gt.length === ("server" !== kt)), rt.writeSync(Nt, "\n]\n"), rt.closeSync(Nt), kS = void 0, gt.length ? function(tt) {
+           oa.assert(as, "Tracing is not in progress"), oa.assert(!!pZ.length === ("server" !== aZ)), fZ.writeSync(GZ, "\n]\n"), fZ.closeSync(GZ), as = void 0, pZ.length ? function(ZZ) {
```

#### 98. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4456) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4456)

```diff
-                 mt = null == (Bt = ht.Kd) ? void 0 : Bt.typeToString(ht)
+                 MZ = null == (QZ = bZ.mp) ? void 0 : QZ.typeToString(bZ)
```

#### 99. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4512` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4512) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4512)

```diff
-               const ut = ht.Kd.getRecursionIdentity(ht);
+               const UZ = bZ.mp.getRecursionIdentity(bZ);
```

#### 100. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4579` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4579) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4579)

```diff
-           "server" === kt && "checkTypes" === Bt || (xS("beginTracing"), rt.writeSync(Nt, `,\n{"pid":1,"tid":1,"ph":"${tt}","cat":"${Bt}","ts":${Yt},"name":"${St}"`), Lt && rt.writeSync(Nt, `,${Lt}`), gt && rt.writeSync(Nt, `,"args":${JSON.stringify(gt)}`), rt.writeSync(Nt, "}"), … [truncated]
+           "server" === aZ && "checkTypes" === QZ || (Is("beginTracing"), fZ.writeSync(GZ, `,\n{"pid":1,"tid":1,"ph":"${ZZ}","cat":"${QZ}","ts":${rZ},"name":"${sZ}"`), yZ && fZ.writeSync(GZ, `,${yZ}`), pZ && fZ.writeSync(GZ, `,"args":${JSON.stringify(pZ)}`), fZ.writeSync(GZ, "}"), … [truncated]
```

#### 101. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4904` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L4904) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L4904)

```diff
-           dt(rt).pollScheduled = tt.setTimeout(250 === rt ? Yt : Lt, rt, 250 === rt ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", dt(rt))
+           gZ(fZ).pollScheduled = ZZ.setTimeout(250 === fZ ? rZ : yZ, fZ, 250 === fZ ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", gZ(fZ))
```

#### 102. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5043` → after: `L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5043) · [Before (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5043)

```diff
-           NB(Bt) ? gt = Bt : Lt = Bt, xt.forEach(((tt, Bt) => {
+           pQ(QZ) ? pZ = QZ : yZ = QZ, IZ.forEach(((ZZ, QZ) => {
```

#### 103. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5064)

```diff
-           Ut = void 0, ig(`sysLog:: onTimerToUpdateChildWatches:: ${nt.size}`);
+           KZ = void 0, op(`sysLog:: onTimerToUpdateChildWatches:: ${CZ.size}`);
```

#### 104. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5081` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5081) · [Before (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5081)

```diff
-           ig(`sysLog:: invokingWatchers:: Elapsed:: ${Ek()-rt}ms:: ${nt.size}`), xt.forEach(((tt, rt) => {
+           op(`sysLog:: invokingWatchers:: Elapsed:: ${Ba()-fZ}ms:: ${CZ.size}`), IZ.forEach(((ZZ, fZ) => {
```

#### 105. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5091` → after: `L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5091) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5091)

```diff
-           ig(`sysLog:: Elapsed:: ${Ek()-rt}ms:: onTimerToUpdateChildWatches:: ${nt.size} ${Ut}`)
+           op(`sysLog:: Elapsed:: ${Ba()-fZ}ms:: onTimerToUpdateChildWatches:: ${CZ.size} ${KZ}`)
```

#### 106. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5273` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5273) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5273)

```diff
-             fallbackPolling: void 0 === kt ? rt : kt
+             fallbackPolling: void 0 === aZ ? fZ : aZ
```

#### 107. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5293` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5293) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5293)

```diff
-                     watchDirectory: 0, fallbackPolling: void 0 !== rt ? rt : void 0
+                     watchDirectory: 0, fallbackPolling: void 0 !== fZ ? fZ : void 0
```

#### 108. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5317` → after: `L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5317) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5317)

```diff
-           return dg(St ? Xt : Zt, Lt, tt, kt, (kt => function(tt, rt, kt, St, Lt, Yt) {
+           return Kp(sZ ? nZ : oZ, yZ, ZZ, aZ, (aZ => function(ZZ, fZ, aZ, sZ, yZ, rZ) {
```

#### 109. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5328` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5328) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5328)

```diff
-               xt && (ft(`sysLog:: ${tt}:: Changing watcher to ${rt===Ut?"Present":"Missing"}FileSystemEntryWatcher`), xt.close(), xt = rt())
+               IZ && (zZ(`sysLog:: ${ZZ}:: Changing watcher to ${fZ===KZ?"Present":"Missing"}FileSystemEntryWatcher`), IZ.close(), IZ = fZ())
```

#### 110. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5332` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5332) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5332)

```diff
-               if (jt) return ft(`sysLog:: ${tt}:: Defaulting to watchFile`), Kt();
+               if (WZ) return zZ(`sysLog:: ${ZZ}:: Defaulting to watchFile`), hZ();
```

#### 111. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5334` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5334) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5334)

```diff
-                 const Bt = (1 !== rt && Wt ? st : Nt)(tt, St, it ? Mt : kt);
+                 const QZ = (1 !== fZ && qZ ? tZ : GZ)(ZZ, sZ, uZ ? vZ : aZ);
```

#### 112. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5339)

```diff
-                 return jt || (jt = "ENOSPC" === Bt.code), ft(`sysLog:: ${tt}:: Changing to watchFile`), Kt()
+                 return WZ || (WZ = "ENOSPC" === QZ.code), zZ(`sysLog:: ${ZZ}:: Changing to watchFile`), hZ()
```

#### 113. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5348)

```diff
-                 Nt && kt(rt, Nt, gt), kt(rt, St, gt), it ? nt(gt === rg ? Zt : Ut) : gt === rg && nt(Zt)
+                 GZ && aZ(fZ, GZ, pZ), aZ(fZ, sZ, pZ), uZ ? CZ(pZ === sp ? oZ : KZ) : pZ === sp && CZ(oZ)
```

#### 114. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5382-L5384` → after: `L5382-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5382-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5382-L5384) · [Before (L5382-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5382-L5384)

```diff
-             rt = Bt(54700),
-             St = Bt(54704),
-             Nt = Bt(54710);
+             fZ = QZ(55216),
+             sZ = QZ(55220),
+             GZ = QZ(55222);
```

#### 115. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5387` → after: `L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5387) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5387)

```diff
-             gt = Bt(54718)
+             pZ = QZ(55230)
```

#### 116. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5569-L5570` → after: `L5569-L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5569-L5570) · [Before (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5569-L5570)

```diff
-               createHash: gt ? mt : GN,
-               createSHA256Hash: gt ? mt : void 0,
+               createHash: pZ ? MZ : Zp,
+               createSHA256Hash: pZ ? MZ : void 0,
```

#### 117. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5581` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5581) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5581)

```diff
-                 const kt = Bt(54731);
+                 const aZ = QZ(55251);
```

#### 118. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5612)

```diff
-                   Bt(54720).install()
+                   QZ(55239).install()
```

#### 119. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5631` → after: `L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5631) · [Before (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5631)

```diff
-                     module: Bt(54729)(kt),
+                     module: QZ(55247)(aZ),
```

#### 120. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5673` → after: `L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5673) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5673)

```diff
-                       gt = `file://${1===zg(Nt)?"":"/"}${Nt}`;
+                       pZ = `file://${1===mp(GZ)?"":"/"}${GZ}`;
```

#### 121. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5677` → after: `L5677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5677) · [Before (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5677)

```diff
-                         fL(gt, rt, Ut) ? St.callFrame.url = hL(gt, rt, gt, EB(Ut), !0) : tt.test(rt) || (St.callFrame.url = (kt.has(rt) ? kt : kt.set(rt, `external${Bt}.js`)).get(rt), Bt++)
+                         Jy(pZ, fZ, KZ) ? sZ.callFrame.url = Ly(pZ, fZ, pZ, Za(KZ), !0) : ZZ.test(fZ) || (sZ.callFrame.url = (aZ.has(fZ) ? aZ : aZ.set(fZ, `external${QZ}.js`)).get(fZ), QZ++)
```

#### 122. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5695` → after: `L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5695) · [Before (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5695)

```diff
-                 const Bt = "string" === typeof rt ? rt : rt.name;
+                 const QZ = "string" === typeof fZ ? fZ : fZ.name;
```

#### 123. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5769` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5769) · [Before (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5769)

```diff
-               return tt.getEnvironmentVariable(`${rt}_${Bt.toUpperCase()}`)
+               return ZZ.getEnvironmentVariable(`${fZ}_${QZ.toUpperCase()}`)
```

#### 124. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5845` → after: `L5845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5845) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5845)

```diff
-           const Bt = tt.indexOf(47 === rt ? jg : Pg, 2);
+           const QZ = ZZ.indexOf(47 === fZ ? Mp : Xp, 2);
```

#### 125. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5884` → after: `L5884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5884) · [Before (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5884)

```diff
-         return rt < 0 ? ~rt : rt
+         return fZ < 0 ? ~fZ : fZ
```

#### 126. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5889` → after: `L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5889) · [Before (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5889)

```diff
-         return rt === tt.length ? tt : (tt = LL(tt)).slice(0, Math.max(rt, tt.lastIndexOf(jg)))
+         return fZ === ZZ.length ? ZZ : (ZZ = Iy(ZZ)).slice(0, Math.max(fZ, ZZ.lastIndexOf(Mp)))
```

#### 127. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5914` → after: `L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5914) · [Before (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5914)

```diff
-         }(LL(tt), rt, Bt ? wB : hB);
+         }(Iy(ZZ), fZ, QZ ? bQ : AQ);
```

#### 128. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5959` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L5959) · [Before (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L5959)

```diff
-         for (let St of Bt) St && (St = Gg(St), tt = tt && 0 === zg(St) ? YL(tt) + St : St);
+         for (let sZ of QZ) sZ && (sZ = fy(sZ), ZZ = ZZ && 0 === mp(sZ) ? Cy(ZZ) + sZ : sZ);
```

#### 129. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6007` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6007) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6007)

```diff
-         return void 0 !== rt ? rt : (rt = BL(tt, ""), rt && Jg(tt) ? YL(rt) : rt)
+         return void 0 !== fZ ? fZ : (fZ = py(ZZ, ""), fZ && Fp(ZZ) ? Cy(fZ) : fZ)
```

#### 130. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6030` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6030) · [Before (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6030)

```diff
-         return Jg(tt) ? tt : tt + jg
+         return Fp(ZZ) ? ZZ : ZZ + Mp
```

#### 131. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6034` → after: `L6034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6034) · [Before (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6034)

```diff
-         return ag(tt) || sg(tt) ? tt : "./" + tt
+         return Up(ZZ) || kp(ZZ) ? ZZ : "./" + ZZ
```

#### 132. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6039` → after: `L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6039) · [Before (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6039)

```diff
-         return St ? tt.slice(0, tt.length - St.length) + (kk(rt, ".") ? rt : "." + rt) : tt
+         return sZ ? ZZ.slice(0, ZZ.length - sZ.length) + (sa(fZ, ".") ? fZ : "." + fZ) : ZZ
```

#### 133. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6044` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6044) · [Before (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6044)

```diff
-         return Bt ? tt.slice(0, tt.length - Bt.length) + (kk(rt, ".") ? rt : "." + rt) : dL(tt, rt)
+         return QZ ? ZZ.slice(0, ZZ.length - QZ.length) + (sa(fZ, ".") ? fZ : "." + fZ) : vy(ZZ, fZ)
```

#### 134. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6087` → after: `L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6087) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6087)

```diff
-         const gt = kt ? wB : hB;
+         const pZ = aZ ? bQ : AQ;
```

#### 135. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6089` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6089) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6089)

```diff
-           if (!(0 === Lt ? wB : gt)(St[Lt], Nt[Lt])) return !1
+           if (!(0 === yZ ? bQ : pZ)(sZ[yZ], GZ[yZ])) return !1
```

#### 136. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6105` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6105) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6105)

```diff
-           if (!(0 === gt ? wB : Bt)(kt(St[gt]), kt(Nt[gt]))) break
+           if (!(0 === pZ ? bQ : QZ)(aZ(sZ[pZ]), aZ(GZ[pZ]))) break
```

#### 137. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L6116)

```diff
-         return Ig(ZL(tt, rt, "boolean" === typeof Bt && Bt ? wB : hB, "function" === typeof Bt ? Bt : UB))
+         return Zy(by(ZZ, fZ, "boolean" === typeof QZ && QZ ? bQ : AQ, "function" === typeof QZ ? QZ : vQ))
```

#### 138. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8475` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8475) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8475)

```diff
-           tt < rt[Bt] ? St = Bt : kt = Bt + 2
+           ZZ < fZ[QZ] ? sZ = QZ : aZ = QZ + 2
```

#### 139. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8481` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8481) · [Before (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8481)

```diff
-         return zL(tt, rt >= 2 ? TL : CL)
+         return my(ZZ, fZ >= 2 ? Yy : Vy)
```

#### 140. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8533` → after: `L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8533) · [Before (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8533)

```diff
-         (rt < 0 || rt >= tt.length) && (St ? rt = rt < 0 ? 0 : rt >= tt.length ? tt.length - 1 : rt : Kk.fail(`Bad line number. Line: ${rt}, lineStarts.length: ${tt.length} , line map is correct? ${void 0!==kt?Nr(tt,EL(kt)):"unknown"}`));
+         (fZ < 0 || fZ >= ZZ.length) && (sZ ? fZ = fZ < 0 ? 0 : fZ >= ZZ.length ? ZZ.length - 1 : fZ : oa.fail(`Bad line number. Line: ${fZ}, lineStarts.length: ${ZZ.length} , line map is correct? ${void 0!==aZ?sf(ZZ,ar(aZ)):"unknown"}`));
```

#### 141. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8535` → after: `L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8535) · [Before (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8535)

```diff
-         return St ? Nt > tt[rt + 1] ? tt[rt + 1] : "string" === typeof kt && Nt > kt.length ? kt.length : Nt : (rt < tt.length - 1 ? Kk.assert(Nt < tt[rt + 1]) : void 0 !== kt && Kk.assert(Nt <= kt.length), Nt)
+         return sZ ? GZ > ZZ[fZ + 1] ? ZZ[fZ + 1] : "string" === typeof aZ && GZ > aZ.length ? aZ.length : GZ : (fZ < ZZ.length - 1 ? oa.assert(GZ < ZZ[fZ + 1]) : void 0 !== aZ && oa.assert(GZ <= aZ.length), GZ)
```

#### 142. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8560` → after: `L8560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8560) · [Before (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8560)

```diff
-           gt = Nt ? rt : Bt,
+           pZ = GZ ? fZ : QZ,
```

#### 143. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8563` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8563) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8563)

```diff
-         return Nt ? Lt - Yt : Yt - Lt
+         return GZ ? yZ - rZ : rZ - yZ
```

#### 144. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8738` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8738) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8738)

```diff
-         tt: for (; Bt >= 0 && Bt < rt.length;) {
+         ZZ: for (; QZ >= 0 && QZ < fZ.length;) {
```

#### 145. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8837` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L8837) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L8837)

```diff
-           return zL(tt, rt >= 2 ? uL : VL)
+           return my(ZZ, fZ >= 2 ? Oy : Dy)
```

#### 146. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10098` → after: `L10098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10098) · [Before (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10098)

```diff
-           return void 0 === St ? tt : Yr(tt, {
+           return void 0 === sZ ? ZZ : yf(ZZ, {
```

#### 147. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10511` → after: `L10511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10511) · [Before (L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10511)

```diff
-         return tt && rt ? rt(tt) ? tt : void 0 : tt
+         return ZZ && fZ ? fZ(ZZ) ? ZZ : void 0 : ZZ
```

#### 148. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10530` → after: `L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10530) · [Before (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10530)

```diff
-           if (aD(tt)) return !rt || rt(tt) ? tt : void 0;
+           if (UN(ZZ)) return !fZ || fZ(ZZ) ? ZZ : void 0;
```

#### 149. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10536` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10536) · [Before (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10536)

```diff
-         return tt.length >= 2 && 95 === tt.charCodeAt(0) && 95 === tt.charCodeAt(1) ? "_" + tt : tt
+         return ZZ.length >= 2 && 95 === ZZ.charCodeAt(0) && 95 === ZZ.charCodeAt(1) ? "_" + ZZ : ZZ
```

#### 150. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10585` → after: `L10585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10585) · [Before (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10585)

```diff
-         return rt && Py(rt) ? rt : void 0
+         return fZ && AX(fZ) ? fZ : void 0
```

#### 151. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10637` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10637) · [Before (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10637)

```diff
-             return Py(rt) ? rt : void 0
+             return AX(fZ) ? fZ : void 0
```

#### 152. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10836` → after: `L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10836) · [Before (L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10836)

```diff
-         return "string" === typeof tt ? tt : null == tt ? void 0 : tt.map((tt => 322 === tt.kind ? tt.text : function(tt) {
+         return "string" === typeof ZZ ? ZZ : null == ZZ ? void 0 : ZZ.map((ZZ => 322 === ZZ.kind ? ZZ.text : function(ZZ) {
```

#### 153. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10840` → after: `L10840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L10840) · [Before (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L10840)

```diff
-           return `{@${rt} ${Bt}${kt}${tt.text}}`
+           return `{@${fZ} ${QZ}${aZ}${ZZ.text}}`
```

#### 154. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L11945` → after: `L11945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L11945) · [Before (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L11945)

```diff
-           Lt = gt && (2 === cO(rt.getCompilerOptions()) ? [cL.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [gt]] : [cL.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
+           yZ = pZ && (2 === SA(fZ.getCompilerOptions()) ? [dy.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [pZ]] : [dy.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
```

#### 155. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L11967` → after: `L11967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L11967) · [Before (L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L11967)

```diff
-         return Bt ? `${rt}/${Bt}` : rt
+         return QZ ? `${fZ}/${QZ}` : fZ
```

#### 156. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L11971` → after: `L11971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L11971) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L11971)

```diff
-         return `${IU(tt)}@${tt.version}${tt.peerDependencies??""}`
+         return `${lK(ZZ)}@${ZZ.version}${ZZ.peerDependencies??""}`
```

#### 157. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12028` → after: `L12028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12028) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12028)

```diff
-         return `${rt.fileName}(${Bt.line+1},${Bt.character+1})`
+         return `${fZ.fileName}(${QZ.line+1},${QZ.character+1})`
```

#### 158. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12112` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12112) · [Before (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12112)

```diff
-         const Bt = new Map(rt.map((rt => [`${gY(tt,rt.range.end).line}`, rt]))),
+         const QZ = new Map(fZ.map((fZ => [`${gr(ZZ,fZ.range.end).line}`, fZ]))),
```

#### 159. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12125-L12126` → after: `L12125-L12126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12125-L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12125-L12126) · [Before (L12125-L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12125-L12126)

```diff
-             if (!Bt.has(`${tt}`)) return !1;
-             return kt.set(`${tt}`, !0), !0
+             if (!QZ.has(`${ZZ}`)) return !1;
+             return aZ.set(`${ZZ}`, !0), !0
```

#### 160. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12406` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12406) · [Before (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12406)

```diff
-             const rt = 2 & Bt ? jX : 1 & Bt || 16777216 & CM(tt) ? KX : XX;
+             const fZ = 2 & QZ ? bn : 1 & QZ || 16777216 & iv(ZZ) ? un : zn;
```

#### 161. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12413` → after: `L12413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12413) · [Before (L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12413)

```diff
-             const rt = 1 & Bt || 16777216 & CM(tt) ? KX : XX,
+             const fZ = 1 & QZ || 16777216 & iv(ZZ) ? un : zn,
```

#### 162. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12433` → after: `L12433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12433) · [Before (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12433)

```diff
-         return Kk.fail(`Literal kind '${tt.kind}' not accounted for.`)
+         return oa.fail(`Literal kind '${ZZ.kind}' not accounted for.`)
```

#### 163. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12437` → after: `L12437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12437) · [Before (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12437)

```diff
-         return NB(tt) ? `"${KX(tt)}"` : "" + tt
+         return pQ(ZZ) ? `"${un(ZZ)}"` : "" + ZZ
```

#### 164. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12733` → after: `L12733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12733) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12733)

```diff
-           messageText: kt.next ? kt : kt.messageText,
+           messageText: aZ.next ? aZ : aZ.messageText,
```

#### 165. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L12746` → after: `L12746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L12746) · [Before (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L12746)

```diff
-           messageText: rt.next ? rt : rt.messageText,
+           messageText: fZ.next ? fZ : fZ.messageText,
```

#### 166. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L13405` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L13405) · [Before (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L13405)

```diff
-           } = nQ(Bt.members, rt), gt = CQ(tt) ? tt : St && CQ(St) ? St : void 0;
+           } = CJ(QZ.members, fZ), pZ = HJ(ZZ) ? ZZ : sZ && HJ(sZ) ? sZ : void 0;
```

#### 167. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L13674` → after: `L13674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L13674) · [Before (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L13674)

```diff
-           return 219 === rt.kind || 220 === rt.kind ? tt : void 0
+           return 219 === fZ.kind || 220 === fZ.kind ? ZZ : void 0
```

#### 168. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L13676` → after: `L13676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L13676) · [Before (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L13676)

```diff
-         return 219 === tt.kind || 232 === tt.kind || 220 === tt.kind || aF(tt) && (0 === tt.properties.length || rt) ? tt : void 0
+         return 219 === ZZ.kind || 232 === ZZ.kind || 220 === ZZ.kind || Ed(ZZ) && (0 === ZZ.properties.length || fZ) ? ZZ : void 0
```

#### 169. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L13704` → after: `L13704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L13704) · [Before (L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L13704)

```diff
-       function of(tt) {
+       function Vz(ZZ) {
```

#### 170. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L13709` → after: `L13709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L13709) · [Before (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L13709)

```diff
-         return (sF(tt) || Gf(tt)) && of(tt.expression) && "exports" === kK(tt)
+         return (td(ZZ) || Tz(ZZ)) && Vz(ZZ.expression) && "exports" === jz(ZZ)
```

#### 171. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L13724` → after: `L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L13724) · [Before (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L13724)

```diff
-         return 5 === rt || Xf(tt) ? rt : 0
+         return 5 === fZ || qz(ZZ) ? fZ : 0
```

#### 172. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L13758` → after: `L13758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L13758) · [Before (L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L13758)

```diff
-         return Ly(rt) || WU(rt) ? rt : tt
+         return GX(fZ) || uK(fZ) ? fZ : ZZ
```

#### 173. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14082` → after: `L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14082) · [Before (L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14082)

```diff
-             Bt = xr(Bt, (rt ? td : ED)(kt));
+             QZ = gf(QZ, (fZ ? sg : ag)(aZ));
```

#### 174. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14086` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14086) · [Before (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14086)

```diff
-             Bt = xr(Bt, (rt ? kd : Bd)(kt));
+             QZ = gf(QZ, (fZ ? yg : pg)(aZ));
```

#### 175. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14109` → after: `L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14109) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14109)

```diff
-         return 304 === rt.kind || 278 === rt.kind || 173 === rt.kind || 245 === rt.kind && 212 === tt.kind || 254 === rt.kind || PK(rt) || Nw(tt) ? rt : rt.parent && (jK(rt.parent) === tt || Nw(rt)) ? rt.parent : rt.parent && rt.parent.parent && (jK(rt.parent.parent) || OK(rt.par … [truncated]
+         return 304 === fZ.kind || 278 === fZ.kind || 173 === fZ.kind || 245 === fZ.kind && 212 === ZZ.kind || 254 === fZ.kind || Jh(fZ) || Gc(ZZ) ? fZ : fZ.parent && (nh(fZ.parent) === ZZ || Gc(fZ)) ? fZ.parent : fZ.parent && fZ.parent.parent && (nh(fZ.parent.parent) || oh(fZ.par … [truncated]
```

#### 176. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14136` → after: `L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14136) · [Before (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14136)

```diff
-         if (rt) return Hy(rt) && rt.type && yx(rt.type) ? rt.type : yx(rt) ? rt : void 0
+         if (fZ) return TX(fZ) && fZ.type && EI(fZ.type) ? fZ.type : EI(fZ) ? fZ : void 0
```

#### 177. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14150` → after: `L14150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14150) · [Before (L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14150)

```diff
-         return Bt && Bt.jsDoc && rt === wr(Bt.jsDoc) ? Bt : void 0
+         return QZ && QZ.jsDoc && fZ === Jf(QZ.jsDoc) ? QZ : void 0
```

#### 178. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14176` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14176) · [Before (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14176)

```diff
-               return Bw(Bt.operatorToken.kind) && Bt.left === tt ? Bt : void 0;
+               return Qc(QZ.operatorToken.kind) && QZ.left === ZZ ? QZ : void 0;
```

#### 179. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14181` → after: `L14181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14181) · [Before (L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14181)

```diff
-               return 46 === St || 47 === St ? kt : void 0;
+               return 46 === sZ || 47 === sZ ? aZ : void 0;
```

#### 180. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14185` → after: `L14185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14185) · [Before (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14185)

```diff
-               return Nt.initializer === tt ? Nt : void 0;
+               return GZ.initializer === ZZ ? GZ : void 0;
```

#### 181. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14317` → after: `L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14317) · [Before (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14317)

```diff
-             if (An(rt)) return rt.name === tt ? rt : void 0;
+             if (YC(fZ)) return fZ.name === ZZ ? fZ : void 0;
```

#### 182. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14320` → after: `L14320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14320) · [Before (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14320)

```diff
-               return Ms(tt) && tt.name === rt ? tt : void 0
+               return ui(ZZ) && ZZ.name === fZ ? ZZ : void 0
```

#### 183. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14323` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14323) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14323)

```diff
-               return GF(Bt) && 0 !== Hf(Bt) && (Bt.left.symbol || Bt.symbol) && HD(Bt) === tt ? Bt : void 0
+               return wd(QZ) && 0 !== Yz(QZ) && (QZ.left.symbol || QZ.symbol) && jN(QZ) === ZZ ? QZ : void 0
```

#### 184. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14326` → after: `L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14326) · [Before (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14326)

```diff
-             return An(rt) && rt.name === tt ? rt : void 0;
+             return YC(fZ) && fZ.name === ZZ ? fZ : void 0;
```

#### 185. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14421` → after: `L14421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14421) · [Before (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14421)

```diff
-         return Tp(tt) ? fZ(tt) || Dt : ux(tt) && Gt(xk(UZ(tt)), iZ(tt)) || Dt
+         return UE(ZZ) ? Co(ZZ) || NZ : DI(ZZ) && xZ(Ca(ro(ZZ)), go(ZZ)) || NZ
```

#### 186. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14562` → after: `L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14562) · [Before (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14562)

```diff
-         return `__#${rl(tt)}@${rt}`
+         return `__#${QF(ZZ)}@${fZ}`
```

#### 187. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14933` → after: `L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14933) · [Before (L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14933)

```diff
-         const Bt = 96 === rt ? MX : 39 === rt ? UX : nX;
+         const QZ = 96 === fZ ? In : 39 === fZ ? gn : Nn;
```

#### 188. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14953` → after: `L14953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L14953) · [Before (L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L14953)

```diff
-         const Bt = 39 === rt ? wX : QX;
+         const QZ = 39 === fZ ? nn : hn;
```

#### 189. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15269` → after: `L15269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR15269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L15269) · [Before (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L15269)

```diff
-         return aZ(rt) ? (Bt = rt, 178 === rt.kind ? St = rt : 179 === rt.kind ? Nt = rt : Kk.fail("Accessor has wrong kind")) : nt(tt, (tt => {
+         return eo(fZ) ? (QZ = fZ, 178 === fZ.kind ? sZ = fZ : 179 === fZ.kind ? GZ = fZ : oa.fail("Accessor has wrong kind")) : CZ(ZZ, (ZZ => {
```

#### 190. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15285` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR15285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L15285) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L15285)

```diff
-         return rt || !Xf(tt) ? rt : tx(tt) ? tt.typeExpression && tt.typeExpression.type : Pd(tt)
+         return fZ || !qz(ZZ) ? fZ : QI(ZZ) ? ZZ.typeExpression && ZZ.typeExpression.type : Mg(ZZ)
```

#### 191. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L15728) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L15728)

```diff
-         const Bt = NB(rt) ? rt : rt.readFile(tt);
+         const QZ = pQ(fZ) ? fZ : fZ.readFile(ZZ);
```

#### 192. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15896` → after: `L15896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR15896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L15896) · [Before (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L15896)

```diff
-           return tt.parent && 32 & tt.parent.flags ? Bt : -8 & Bt
+           return ZZ.parent && 32 & ZZ.parent.flags ? QZ : -8 & QZ
```

#### 193. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16124` → after: `L16124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16124) · [Before (L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16124)

```diff
-         this.flags = rt, (Kk.isDebugging || kS) && (this.Kd = tt)
+         this.flags = fZ, (oa.isDebugging || as) && (this.mp = ZZ)
```

#### 194. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16128` → after: `L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16128) · [Before (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16128)

```diff
-         this.flags = rt, Kk.isDebugging && (this.Kd = tt)
+         this.flags = fZ, oa.isDebugging && (this.mp = ZZ)
```

#### 195. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16273` → after: `L16273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16273) · [Before (L16273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16273)

```diff
-           messageText: tt.next ? tt : tt.messageText,
+           messageText: ZZ.next ? ZZ : ZZ.messageText,
```

#### 196. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16285` → after: `L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16285) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16285)

```diff
-           next: void 0 === tt || Array.isArray(tt) ? tt : [tt]
+           next: void 0 === ZZ || Array.isArray(ZZ) ? ZZ : [ZZ]
```

#### 197. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16357-L16358` → after: `L16357-L16358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16357-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16357-L16358) · [Before (L16357-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16357-L16358)

```diff
-           const Bt = "string" === typeof tt ? tt : tt.messageText,
-             kt = "string" === typeof rt ? rt : rt.messageText;
+           const QZ = "string" === typeof ZZ ? ZZ : ZZ.messageText,
+             aZ = "string" === typeof fZ ? fZ : fZ.messageText;
```

#### 198. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16378` → after: `L16378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16378) · [Before (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16378)

```diff
-         if (2 & tt.transformFlags) return tU(tt) || Ka(tt) ? tt : sV(tt, fO)
+         if (2 & ZZ.transformFlags) return BC(ZZ) || ht(ZZ) ? ZZ : iP(ZZ, qA)
```

#### 199. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16639` → after: `L16639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16639) · [Before (L16639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16639)

```diff
-         return TU(WT.type, ((rt, Bt) => rt === tt ? Bt : void 0))
+         return PK(qU.type, ((fZ, QZ) => fZ === ZZ ? QZ : void 0))
```

#### 200. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16676` → after: `L16676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16676) · [Before (L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16676)

```diff
-         return tt ? `${tt}/${5===rt.jsx?"jsx-dev-runtime":"jsx-runtime"}` : void 0
+         return ZZ ? `${ZZ}/${5===fZ.jsx?"jsx-dev-runtime":"jsx-runtime"}` : void 0
```

#### 201. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16754` → after: `L16754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16754) · [Before (L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16754)

```diff
-           doubleAsteriskRegexFragment: `(?:/${Uj}[^/.][^/]*)*?`,
+           doubleAsteriskRegexFragment: `(?:/${CW}[^/.][^/]*)*?`,
```

#### 202. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16759` → after: `L16759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16759) · [Before (L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16759)

```diff
-           doubleAsteriskRegexFragment: `(?:/${Uj}[^/.][^/]*)*?`,
+           doubleAsteriskRegexFragment: `(?:/${CW}[^/.][^/]*)*?`,
```

#### 203. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16776` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16776) · [Before (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16776)

```diff
-         return `^(?:${kt.map((tt=>`(?:${tt})`)).join("|")})${"exclude"===Bt?"(?:$|/)":"$"}`
+         return `^(?:${aZ.map((ZZ=>`(?:${ZZ})`)).join("|")})${"exclude"===QZ?"(?:$|/)":"$"}`
```

#### 204. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16789` → after: `L16789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16789) · [Before (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16789)

```diff
-         return kt && `^(?:${kt})${"exclude"===Bt?"(?:$|/)":"$"}`
+         return aZ && `^(?:${aZ})${"exclude"===QZ?"(?:$|/)":"$"}`
```

#### 205. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16816` → after: `L16816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16816) · [Before (L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16816)

```diff
-         return "*" === tt ? rt : "?" === tt ? "[^/]" : "\\" + tt
+         return "*" === ZZ ? fZ : "?" === ZZ ? "[^/]" : "\\" + ZZ
```

#### 206. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16823` → after: `L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16823) · [Before (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16823)

```diff
-           includeFilePatterns: yt(Zj(Bt, Nt, "files"), (tt => `^${tt}$`)),
+           includeFilePatterns: XZ(hW(QZ, GZ, "files"), (ZZ => `^${ZZ}$`)),
```

#### 207. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16879` → after: `L16879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16879) · [Before (L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16879)

```diff
-             const rt = Fg(Bt) ? Bt : kL(Eg(tt, Bt));
+             const fZ = Hp(QZ) ? QZ : yy(ay(ZZ, QZ));
```

#### 208. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16890` → after: `L16890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16890) · [Before (L16890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16890)

```diff
-         return rt < 0 ? Vg(tt) ? LL(lg(tt)) : tt : tt.substring(0, tt.lastIndexOf(jg, rt))
+         return fZ < 0 ? Dp(ZZ) ? Iy(lp(ZZ)) : ZZ : ZZ.substring(0, ZZ.lastIndexOf(Mp, fZ))
```

#### 209. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16942-L16943` → after: `L16942-L16943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16942-L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16942-L16943) · [Before (L16942-L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16942-L16943)

```diff
-         if (!rt || 0 === rt.length) return Bt ? Vj : Fj;
-         const kt = Bt ? Vj : Fj,
+         if (!fZ || 0 === fZ.length) return QZ ? HW : XW;
+         const aZ = QZ ? HW : XW,
```

#### 210. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16952` → after: `L16952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR16952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L16952) · [Before (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L16952)

```diff
-         return tt && sO(tt) ? rt === Vj ? Tj : rt === Fj ? aj : [...rt, [".json"]] : rt
+         return ZZ && tA(ZZ) ? fZ === HW ? PW : fZ === XW ? EW : [...fZ, [".json"]] : fZ
```

#### 211. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17043` → after: `L17043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17043) · [Before (L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17043)

```diff
-         return -1 === rt ? tt : -1 !== tt.indexOf("*", rt + 1) ? void 0 : {
+         return -1 === fZ ? ZZ : -1 !== ZZ.indexOf("*", fZ + 1) ? void 0 : {
```

#### 212. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17078` → after: `L17078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17078) · [Before (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17078)

```diff
-         return void 0 !== rt ? rt : Kk.fail(`File ${tt} has unknown extension.`)
+         return void 0 !== fZ ? fZ : oa.fail(`File ${ZZ} has unknown extension.`)
```

#### 213. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17102` → after: `L17102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17102) · [Before (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17102)

```diff
-         return (null == Bt ? void 0 : Bt.has(rt)) ? rt : void 0 !== kt && 0 !== kt.length ? Bk(kt, (tt => tt), rt) : void 0
+         return (null == QZ ? void 0 : QZ.has(fZ)) ? fZ : void 0 !== aZ && 0 !== aZ.length ? aa(aZ, (ZZ => ZZ), fZ) : void 0
```

#### 214. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17121` → after: `L17121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17121) · [Before (L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17121)

```diff
-           Nt < Bt ? Bt = Nt : Nt > kt && (kt = Nt)
+           GZ < QZ ? QZ = GZ : GZ > aZ && (aZ = GZ)
```

#### 215. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17230` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17230) · [Before (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17230)

```diff
-           base10Value: PP(`${rt?tt.slice(1):tt}n`)
+           base10Value: WS(`${fZ?ZZ.slice(1):ZZ}n`)
```

#### 216. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17314` → after: `L17314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17314) · [Before (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17314)

```diff
-         return tt ? (CV(tt, kU(tt) ? Bt : function(tt, rt) {
+         return ZZ ? (HP(ZZ, QK(ZZ) ? QZ : function(ZZ, fZ) {
```

#### 217. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17590` → after: `L17590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17590) · [Before (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17590)

```diff
-         return `${tt.namespace.escapedText}:${TD(tt.name)}`
+         return `${ZZ.namespace.escapedText}:${YN(ZZ.name)}`
```

#### 218. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17594` → after: `L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17594) · [Before (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17594)

```diff
-         return `${TD(tt.namespace)}:${TD(tt.name)}`
+         return `${YN(ZZ.namespace)}:${YN(ZZ.name)}`
```

#### 219. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17850-L17851` → after: `L17850-L17851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17850-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17850-L17851) · [Before (L17850-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17850-L17851)

```diff
-           const st = NB(Yt) ? Yt : Yt.escapedText;
-           tt: for (; tt;) {
+           const tZ = pQ(rZ) ? rZ : rZ.escapedText;
+           ZZ: for (; ZZ;) {
```

#### 220. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L17879` → after: `L17879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR17879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L17879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L17879) · [Before (L17879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L17879)

```diff
-                   !nt || !mO(rt) || 33554432 & tt.flags || rM(tt) === rM(Pt.valueDeclaration) || St(jt, cL.Cannot_access_0_from_another_file_without_qualification_when_1_is_enabled_Use_2_instead, VD(st), Mt, `${VD(Nt(tt).escapedName)}.${VD(st)}`);
+                   !CZ || !eA(fZ) || 33554432 & ZZ.flags || Zv(ZZ) === Zv(SZ.valueDeclaration) || sZ(WZ, dy.Cannot_access_0_from_another_file_without_qualification_when_1_is_enabled_Use_2_instead, DN(tZ), vZ, `${DN(GZ(ZZ).escapedName)}.${DN(tZ)}`);
```

#### 221. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18008` → after: `L18008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18008) · [Before (L18008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18008)

```diff
-                 return mQ(tt) ? !it : gt(tt.name);
+                 return MJ(ZZ) ? !uZ : pZ(ZZ.name);
```

#### 222. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18095` → after: `L18095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18095) · [Before (L18095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18095)

```diff
-         Ac = new Set([...Tc, ...Tc.map((tt => `node:${tt}`)), ...Jc]);
+         VL = new Set([...PL, ...PL.map((ZZ => `node:${ZZ}`)), ...kL]);
```

#### 223. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18293` → after: `L18293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18293) · [Before (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18293)

```diff
-                 return Bt.arguments ? rt : tt.createParenthesizedExpression(rt)
+                 return QZ.arguments ? fZ : ZZ.createParenthesizedExpression(fZ)
```

#### 224. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18299` → after: `L18299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18299) · [Before (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18299)

```diff
-             return Un(rt) ? rt : NV(tt.createParenthesizedExpression(rt), rt)
+             return uC(fZ) ? fZ : GP(ZZ.createParenthesizedExpression(fZ), fZ)
```

#### 225. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18302` → after: `L18302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18302) · [Before (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18302)

```diff
-             return Wn(rt) ? rt : NV(tt.createParenthesizedExpression(rt), rt)
+             return zC(fZ) ? fZ : GP(ZZ.createParenthesizedExpression(fZ), fZ)
```

#### 226. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18364` → after: `L18364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18364) · [Before (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18364)

```diff
-               Bt = Nx(rt) && rt === kt(tt.right) ? rt : 0;
+               QZ = yI(fZ) && fZ === aZ(ZZ.right) ? fZ : 0;
```

#### 227. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18371` → after: `L18371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18371) · [Before (L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18371)

```diff
-           return 218 === Id(Bt).kind ? Bt : function(tt, rt, Bt, St) {
+           return 218 === jg(QZ).kind ? QZ : function(ZZ, fZ, QZ, sZ) {
```

#### 228. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18373` → after: `L18373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18373) · [Before (L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18373)

```diff
-             if (GF(Nt) && (gt = tt, Lt = Nt.operatorToken.kind, 61 === gt ? 56 === Lt || 57 === Lt : 61 === Lt && (56 === gt || 57 === gt))) return !0;
+             if (wd(GZ) && (pZ = ZZ, yZ = GZ.operatorToken.kind, 61 === pZ ? 56 === yZ || 57 === yZ : 61 === yZ && (56 === pZ || 57 === pZ))) return !0;
```

#### 229. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18413` → after: `L18413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18413) · [Before (L18413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18413)

```diff
-           return rX(Id(rt)) > SX(227, 28) ? rt : NV(tt.createParenthesizedExpression(rt), rt)
+           return jo(jg(fZ)) > fn(227, 28) ? fZ : GP(ZZ.createParenthesizedExpression(fZ), fZ)
```

#### 230. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18601-L18603` → after: `L18601-L18603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18601-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18601-L18603) · [Before (L18601-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18601-L18603)

```diff
-         const Bt = 8 & tt ? UB : pb,
-           kt = KB((() => 1 & tt ? xb : db(Xt))),
-           St = KB((() => 2 & tt ? Mb : nb(Xt))),
+         const QZ = 8 & ZZ ? vQ : de,
+           aZ = oQ((() => 1 & ZZ ? ge : Ne(nZ))),
+           sZ = oQ((() => 2 & ZZ ? Ke : Ie(nZ))),
```

#### 231. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18690` → after: `L18690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18690) · [Before (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18690)

```diff
-               const kt = Td(tt) ? GC(!0, rt, tt, Bt, TD) : `#generated@${tl(tt)}`,
+               const aZ = Vg(ZZ) ? wH(!0, fZ, ZZ, QZ, YN) : `#generated@${fF(ZZ)}`,
```

#### 232. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18738` → after: `L18738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18738) · [Before (L18738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18738)

```diff
-             createConstructSignature: Xr,
+             createConstructSignature: of,
```

#### 233. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L18740` → after: `L18740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR18740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L18740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L18740) · [Before (L18740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L18740)

```diff
-               return tt.typeParameters !== rt || tt.parameters !== Bt || tt.type !== kt ? Ot(Xr(rt, Bt, kt), tt) : tt
+               return ZZ.typeParameters !== fZ || ZZ.parameters !== QZ || ZZ.type !== aZ ? AZ(of(fZ, QZ, aZ), ZZ) : ZZ
```

#### 234. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L19109` → after: `L19109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR19109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L19109) · [Before (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L19109)

```diff
-             createImportClause: kS,
+             createImportClause: as,
```

#### 235. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L19112` → after: `L19112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR19112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L19112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L19112) · [Before (L19112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L19112)

```diff
-               return tt.phaseModifier !== rt || tt.name !== Bt || tt.namedBindings !== kt ? oN(kS(rt, Bt, kt), tt) : tt
+               return ZZ.phaseModifier !== fZ || ZZ.name !== QZ || ZZ.namedBindings !== aZ ? lG(as(fZ, QZ, aZ), ZZ) : ZZ
```

#### 236. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L19864` → after: `L19864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR19864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L19864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L19864) · [Before (L19864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L19864)

```diff
-           return rt.text = "string" === typeof tt ? tt : cP(tt) + "n", rt.transformFlags |= 32, rt
+           return fZ.text = "string" === typeof ZZ ? ZZ : SS(ZZ) + "n", fZ.transformFlags |= 32, fZ
```

#### 237. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L19916` → after: `L19916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR19916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L19916) · [Before (L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L19916)

```diff
-           const St = Ft(tt ? Td(tt) ? GC(!1, Bt, tt, kt, TD) : `generated@${tl(tt)}` : "", 4 | rt, Bt, kt);
+           const sZ = dZ(ZZ ? Vg(ZZ) ? wH(!1, QZ, ZZ, aZ, YN) : `generated@${fF(ZZ)}` : "", 4 | fZ, QZ, aZ);
```

#### 238. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L20010` → after: `L20010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR20010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L20010) · [Before (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L20010)

```diff
-           return 32 & tt && rt.push(et(95)), 128 & tt && rt.push(et(138)), 2048 & tt && rt.push(et(90)), 4096 & tt && rt.push(et(87)), 1 & tt && rt.push(et(125)), 2 & tt && rt.push(et(123)), 4 & tt && rt.push(et(124)), 64 & tt && rt.push(et(128)), 256 & tt && rt.push(et(126)), 16 … [truncated]
+           return 32 & ZZ && fZ.push(TZ(95)), 128 & ZZ && fZ.push(TZ(138)), 2048 & ZZ && fZ.push(TZ(90)), 4096 & ZZ && fZ.push(TZ(87)), 1 & ZZ && fZ.push(TZ(125)), 2 & ZZ && fZ.push(TZ(123)), 4 & ZZ && fZ.push(TZ(124)), 64 & ZZ && fZ.push(TZ(128)), 256 & ZZ && fZ.push(TZ(126)), 16 … [truncated]
```

#### 239. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L20060` → after: `L20060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR20060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L20060) · [Before (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L20060)

```diff
-           Nt.modifiers = JN(tt), Nt.name = AN(rt), Nt.questionToken = Bt && wy(Bt) ? Bt : void 0, Nt.exclamationToken = Bt && Qy(Bt) ? Bt : void 0, Nt.type = kt, Nt.initializer = zN(St);
+           GZ.modifiers = OG(ZZ), GZ.name = FG(fZ), GZ.questionToken = QZ && nX(QZ) ? QZ : void 0, GZ.exclamationToken = QZ && oX(QZ) ? QZ : void 0, GZ.type = aZ, GZ.initializer = RG(sZ);
```

#### 240. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L20066` → after: `L20066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR20066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L20066) · [Before (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L20066)

```diff
-           return tt.modifiers !== rt || tt.name !== Bt || tt.questionToken !== (void 0 !== kt && wy(kt) ? kt : void 0) || tt.exclamationToken !== (void 0 !== kt && Qy(kt) ? kt : void 0) || tt.type !== St || tt.initializer !== Nt ? oN(Nr(rt, Bt, kt, St, Nt), tt) : tt
+           return ZZ.modifiers !== fZ || ZZ.name !== QZ || ZZ.questionToken !== (void 0 !== aZ && nX(aZ) ? aZ : void 0) || ZZ.exclamationToken !== (void 0 !== aZ && oX(aZ) ? aZ : void 0) || ZZ.type !== sZ || ZZ.initializer !== GZ ? lG(sf(fZ, QZ, aZ, sZ, GZ), ZZ) : ZZ
```

#### 241. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L20142` → after: `L20142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR20142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L20142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L20142) · [Before (L20142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L20142)

```diff
-         function Xr(tt, rt, Bt) {
+         function of(ZZ, fZ, QZ) {
```

#### 242. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L20815` → after: `L20815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR20815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L20815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L20815) · [Before (L20815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L20815)

```diff
-         function kS(tt, rt, Bt) {
+         function as(ZZ, fZ, QZ) {
```

#### 243. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L21314` → after: `L21314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR21314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L21314) · [Before (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L21314)

```diff
-           const St = LB(tt, GZ(rt) ? rt : PN(rt));
+           const sZ = rQ(ZZ, Ro(fZ) ? fZ : MG(fZ));
```

#### 244. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L21424` → after: `L21424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR21424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L21424) · [Before (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L21424)

```diff
-             return Kk.fail(`Unsupported kind: ${Kk.formatSyntaxKind(tt)}`)
+             return oa.fail(`Unsupported kind: ${oa.formatSyntaxKind(ZZ)}`)
```

#### 245. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23109` → after: `L23109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23109) · [Before (L23109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23109)

```diff
-       function as(tt, rt) {
+       function ii(ZZ, fZ) {
```

#### 246. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23167` → after: `L23167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23167) · [Before (L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23167)

```diff
-           const kt = Xr(rt.declarations),
+           const aZ = of(fZ.declarations),
```

#### 247. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23368` → after: `L23368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23368) · [Before (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23368)

```diff
-           return 11 === St.kind ? tt.getGeneratedNameForNode(rt) : Kx(St) ? St : tt.createIdentifier(PM(Bt, St) || TD(St))
+           return 11 === sZ.kind ? ZZ.getGeneratedNameForNode(fZ) : nI(sZ) ? sZ : ZZ.createIdentifier(Wv(QZ, sZ) || YN(sZ))
```

#### 248. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23466` → after: `L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23466) · [Before (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23466)

```diff
-             if (Py(rt) || !rt.body) return Py(rt) ? rt : rt.name;
+             if (AX(fZ) || !fZ.body) return AX(fZ) ? fZ : fZ.name;
```

#### 249. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23596` → after: `L23596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23596) · [Before (L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23596)

```diff
-             case rt:
+             case fZ:
```

#### 250. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23598` → after: `L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23598) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23598)

```diff
-             case Bt:
+             case QZ:
```

#### 251. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23600` → after: `L23600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23600) · [Before (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23600)

```diff
-             case kt:
+             case aZ:
```

#### 252. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23602` → after: `L23602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23602) · [Before (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23602)

```diff
-             case St:
+             case sZ:
```

#### 253. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23604-L23605` → after: `L23604-L23605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23604-L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23604-L23605) · [Before (L23604-L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23604-L23605)

```diff
-             case Nt:
-             case gt:
+             case GZ:
+             case pZ:
```

#### 254. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23650` → after: `L23650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23650) · [Before (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23650)

```diff
-         if (void 0 !== rt) return 0 === rt.length ? rt : NV(tt.createNodeArray([], rt.hasTrailingComma), rt)
+         if (void 0 !== fZ) return 0 === fZ.length ? fZ : GP(ZZ.createNodeArray([], fZ.hasTrailingComma), fZ)
```

#### 255. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23672` → after: `L23672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23672) · [Before (L23672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23672)

```diff
-         return "object" === typeof tt ? GC(!1, tt.prefix, tt.node, tt.suffix, rt) : "string" === typeof tt ? tt.length > 0 && 35 === tt.charCodeAt(0) ? tt.slice(1) : tt : ""
+         return "object" === typeof ZZ ? wH(!1, ZZ.prefix, ZZ.node, ZZ.suffix, fZ) : "string" === typeof ZZ ? ZZ.length > 0 && 35 === ZZ.charCodeAt(0) ? ZZ.slice(1) : ZZ : ""
```

#### 256. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23676` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23676) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23676)

```diff
-         return "string" === typeof tt ? tt : function(tt, rt) {
+         return "string" === typeof ZZ ? ZZ : function(ZZ, fZ) {
```

#### 257. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23682` → after: `L23682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23682) · [Before (L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23682)

```diff
-         return rt = vC(rt, St), kt = vC(kt, St), `${tt?"#":""}${rt}${Bt=IC(Bt,St)}${kt}`
+         return fZ = lH(fZ, sZ), aZ = lH(aZ, sZ), `${ZZ?"#":""}${fZ}${QZ=xH(QZ,sZ)}${aZ}`
```

#### 258. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23789` → after: `L23789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23789) · [Before (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23789)

```diff
-         }(tt, 95) || ep(tt) && Ua(tt.moduleReference) || Hp(tt) || Na(tt) || ga(tt) ? tt : void 0
+         }(ZZ, 95) || TE(ZZ) && Kt(ZZ.moduleReference) || RE(ZZ) || Gt(ZZ) || pt(ZZ) ? ZZ : void 0
```

#### 259. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L23795` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L23795) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L23795)

```diff
-         }(tt) ? tt : sV(tt, iV)
+         }(ZZ) ? ZZ : iP(ZZ, uP)
```

#### 260. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24343` → after: `L24343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24343) · [Before (L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24343)

```diff
-         null == (Nt = kS) || Nt.push(kS.Phase.Parse, "createSourceFile", {
+         null == (GZ = as) || GZ.push(as.Phase.Parse, "createSourceFile", {
```

#### 261. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24351` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24351) · [Before (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24351)

```diff
-         } = "object" === typeof Bt ? Bt : {
+         } = "object" === typeof QZ ? QZ : {
```

#### 262. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24356` → after: `L24356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24356) · [Before (L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24356)

```diff
-           const Bt = void 0 === dt ? Dt : tt => (tt.impliedNodeFormat = dt, (Dt || TV)(tt));
+           const QZ = void 0 === gZ ? NZ : ZZ => (ZZ.impliedNodeFormat = gZ, (NZ || UP)(ZZ));
```

#### 263. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24359` → after: `L24359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24359) · [Before (L24359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24359)

```diff
-         return xS("afterParse"), nS("Parse", "beforeParse", "afterParse"), null == (gt = kS) || gt.pop(), Lt
+         return Is("afterParse"), Cs("Parse", "beforeParse", "afterParse"), null == (pZ = as) || pZ.pop(), yZ
```

#### 264. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24526` → after: `L24526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24526) · [Before (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24526)

```diff
-           return Ur(), kt ? Bt : void 0
+           return Cf(), aZ ? QZ : void 0
```

#### 265. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24565` → after: `L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24565) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24565)

```diff
-                 Yt >= 0 && xr(ft, St, Yt, xt >= 0 ? xt : void 0), gB((() => {
+                 rZ >= 0 && gf(zZ, sZ, rZ, IZ >= 0 ? IZ : void 0), yQ((() => {
```

#### 266. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24612` → after: `L24612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24612) · [Before (L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24612)

```diff
-           tt ? ct |= rt : ct &= ~rt
+           ZZ ? LZ |= fZ : LZ &= ~fZ
```

#### 267. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24615` → after: `L24615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24615) · [Before (L24615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24615)

```diff
-         function Xr(tt) {
+         function of(ZZ) {
```

#### 268. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L24836` → after: `L24836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR24836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L24836) · [Before (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L24836)

```diff
-               if (tt.length > rt.length + 2 && kk(tt, rt)) return `${rt} ${tt.slice(rt.length)}`;
+               if (ZZ.length > fZ.length + 2 && sa(ZZ, fZ)) return `${fZ} ${ZZ.slice(fZ.length)}`;
```

#### 269. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L25430` → after: `L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L25430) · [Before (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L25430)

```diff
-             return rt ? tt : mB(80, !0, cL.Identifier_expected)
+             return fZ ? ZZ : XQ(80, !0, dy.Identifier_expected)
```

#### 270. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L25546` → after: `L25546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR25546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L25546) · [Before (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L25546)

```diff
-             tt: for (;;) switch (er()) {
+             ZZ: for (;;) switch (mf()) {
```

#### 271. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L25723` → after: `L25723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR25723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L25723) · [Before (L25723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L25723)

```diff
-         function kS() {
+         function as() {
```

#### 272. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L25894` → after: `L25894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR25894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L25894) · [Before (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L25894)

```diff
-               return 142 !== er() || gt.hasPrecedingLineBreak() ? rt : (tt = rt, Ir(), bB(bt.createTypePredicateNode(void 0, tt, mS()), tt.pos))
+               return 142 !== mf() || pZ.hasPrecedingLineBreak() ? fZ : (ZZ = fZ, wf(), MQ(eZ.createTypePredicateNode(void 0, ZZ, Xs()), ZZ.pos))
```

#### 273. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L25905` → after: `L25905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR25905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L25905) · [Before (L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L25905)

```diff
-               return LB(BS) ? kS() : function() {
+               return rQ(Qs) ? as() : function() {
```

#### 274. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L26369` → after: `L26369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L26369) · [Before (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L26369)

```diff
-             if (!(43 === er() ? Nt >= tt : Nt > tt)) break;
+             if (!(43 === mf() ? GZ >= ZZ : GZ > ZZ)) break;
```

#### 275. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L26764` → after: `L26764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR26764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L26764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L26764) · [Before (L26764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L26764)

```diff
-           }() ? tt : void 0) : void 0
+           }() ? ZZ : void 0) : void 0
```

#### 276. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L27553` → after: `L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR27553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L27553) · [Before (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L27553)

```diff
-             Xr(tt), Bt = xk(8, tt ? Lg : gg), Xr(rt)
+             of(ZZ), QZ = Ca(8, ZZ ? gp : Np), of(fZ)
```

#### 277. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L27589` → after: `L27589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR27589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L27589) · [Before (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L27589)

```diff
-                 return "constructor" === tt.text ? tt : void 0
+                 return "constructor" === ZZ.text ? ZZ : void 0
```

#### 278. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L27950` → after: `L27950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR27950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L27950) · [Before (L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L27950)

```diff
-               Bt = (tt ? ZB : nB)(19),
+               QZ = (ZZ ? nQ : KQ)(19),
```

#### 279. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L27992` → after: `L27992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR27992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L27992) · [Before (L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L27992)

```diff
-               tt: for (;;) {
+               ZZ: for (;;) {
```

#### 280. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28031` → after: `L28031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR28031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L28031) · [Before (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L28031)

```diff
-               return bB(bt.createJSDocComment(it.length ? cB(it, tt, nt) : Ut.length ? Ut : void 0, Wt), tt, Nt)
+               return MQ(eZ.createJSDocComment(uZ.length ? eQ(uZ, ZZ, CZ) : KZ.length ? KZ : void 0, qZ), ZZ, GZ)
```

#### 281. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28071` → after: `L28071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR28071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L28071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L28071) · [Before (L28071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L28071)

```diff
-               return rt ? Bt : ""
+               return fZ ? QZ : ""
```

#### 282. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28279` → after: `L28279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR28279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L28279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L28279) · [Before (L28279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L28279)

```diff
-               tt: for (;;) {
+               ZZ: for (;;) {
```

#### 283. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28318` → after: `L28318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR28318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L28318) · [Before (L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L28318)

```diff
-               return St.length ? (xt.length && St.push(bB(bt.createJSDocText(xt), Nt ?? Bt)), cB(St, Bt, gt.getTokenEnd())) : xt.length ? xt : void 0
+               return sZ.length ? (IZ.length && sZ.push(MQ(eZ.createJSDocText(IZ), GZ ?? QZ)), eQ(sZ, QZ, pZ.getTokenEnd())) : IZ.length ? IZ : void 0
```

#### 284. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28761` → after: `L28761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR28761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L28761) · [Before (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L28761)

```diff
-             gt = tt.end >= Bt ? tt.end + St : Math.min(tt.end, kt);
+             pZ = ZZ.end >= QZ ? ZZ.end + sZ : Math.min(ZZ.end, aZ);
```

#### 285. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28915` → after: `L28915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR28915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L28915) · [Before (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L28915)

```diff
-           }(tt.commentDirectives, Mt.commentDirectives, nt.span.start, IY(nt.span), Ut, dt, Bt, Dt), Mt.impliedNodeFormat = tt.impliedNodeFormat, as(tt, Mt), Mt
+           }(ZZ.commentDirectives, vZ.commentDirectives, CZ.span.start, ZN(CZ.span), KZ, gZ, QZ, NZ), vZ.impliedNodeFormat = ZZ.impliedNodeFormat, ii(ZZ, vZ), vZ
```

#### 286. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L28922` → after: `L28922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR28922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L28922) · [Before (L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L28922)

```diff
-         const rt = new RegExp(`(\\s${tt}\\s*=\\s*)(?:(?:'([^']*)')|(?:"([^"]*)"))`, "im");
+         const fZ = new RegExp(`(\\s${ZZ}\\s*=\\s*)(?:(?:'([^']*)')|(?:"([^"]*)"))`, "im");
```

#### 287. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30430-L30431` → after: `L30430-L30431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30430-L30431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30430-L30431) · [Before (L30430-L30431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30430-L30431)

```diff
-           kt = (tt.deprecatedKeys ? Bt.filter((rt => !tt.deprecatedKeys.has(rt))) : Bt).map((tt => `'${tt}'`)).join(", ");
-         return rt(cL.Argument_for_0_option_must_be_Colon_1, `--${tt.name}`, kt)
+           aZ = (ZZ.deprecatedKeys ? QZ.filter((fZ => !ZZ.deprecatedKeys.has(fZ))) : QZ).map((ZZ => `'${ZZ}'`)).join(", ");
+         return fZ(dy.Argument_for_0_option_must_be_Colon_1, `--${ZZ.name}`, aZ)
```

#### 288. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30452` → after: `L30452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30452) · [Before (L30452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30452)

```diff
-             return Kk.fail(`List of ${tt.element.type} is not yet supported.`);
+             return oa.fail(`List of ${ZZ.element.type} is not yet supported.`);
```

#### 289. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30784` → after: `L30784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30784) · [Before (L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30784)

```diff
-         return "listOrElement" === tt.type ? `${bu(tt.element)} or Array` : "list" === tt.type ? "Array" : NB(tt.type) ? tt.type : "string"
+         return "listOrElement" === ZZ.type ? `${Mk(ZZ.element)} or Array` : "list" === ZZ.type ? "Array" : pQ(ZZ.type) ? ZZ.type : "string"
```

#### 290. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30835` → after: `L30835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30835) · [Before (L30835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30835)

```diff
-             files: xt(Lt) ? Lt : void 0,
+             files: IZ(yZ) ? yZ : void 0,
```

#### 291. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30918` → after: `L30918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30918) · [Before (L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30918)

```diff
-         if (kt.push("{"), kt.push(`${Bt}// ${Gh(cL.Visit_https_Colon_Slash_Slashaka_ms_Slashtsconfig_to_read_more_about_this_file)}`), kt.push(`${Bt}"compilerOptions": {`), gt(cL.File_Layout), Lt("rootDir", "./src", "optional"), Lt("outDir", "./dist", "optional"), Nt(), gt(cL.Env … [truncated]
+         if (aZ.push("{"), aZ.push(`${QZ}// ${xb(dy.Visit_https_Colon_Slash_Slashaka_ms_Slashtsconfig_to_read_more_about_this_file)}`), aZ.push(`${QZ}"compilerOptions": {`), pZ(dy.File_Layout), yZ("rootDir", "./src", "optional"), yZ("outDir", "./dist", "optional"), GZ(), pZ(dy.Env … [truncated]
```

#### 292. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30926` → after: `L30926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30926) · [Before (L30926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30926)

```diff
-           kt.push(`${Bt}${Bt}// ${Gh(tt)}`)
+           aZ.push(`${QZ}${QZ}// ${xb(ZZ)}`)
```

#### 293. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30935` → after: `L30935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30935) · [Before (L30935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30935)

```diff
-           Dt ? kt.push(`${Bt}${Bt}// "${rt}": ${Yt(rt,dt)},`) : kt.push(`${Bt}${Bt}"${rt}": ${Yt(rt,dt)},`)
+           NZ ? aZ.push(`${QZ}${QZ}// "${fZ}": ${rZ(fZ,gZ)},`) : aZ.push(`${QZ}${QZ}"${fZ}": ${rZ(fZ,gZ)},`)
```

#### 294. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30940` → after: `L30940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30940) · [Before (L30940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30940)

```diff
-           Bt || Kk.fail(`No option named ${tt}?`);
+           QZ || oa.fail(`No option named ${ZZ}?`);
```

#### 295. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30944` → after: `L30944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30944) · [Before (L30944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30944)

```diff
-             return `[${rt.map((rt=>Dt(rt,tt))).join(", ")}]`
+             return `[${fZ.map((fZ=>NZ(fZ,ZZ))).join(", ")}]`
```

#### 296. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30950` → after: `L30950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30950) · [Before (L30950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30950)

```diff
-           return rt && (tt = Cu(tt, rt) ?? Kk.fail(`No matching value of ${tt}`)), JSON.stringify(tt)
+           return fZ && (ZZ = Pk(ZZ, fZ) ?? oa.fail(`No matching value of ${ZZ}`)), JSON.stringify(ZZ)
```

#### 297. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30952` → after: `L30952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30952) · [Before (L30952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30952)

```diff
-         return kt.push(`${Bt}}`), kt.push("}"), kt.push(""), kt.join(rt)
+         return aZ.push(`${QZ}}`), aZ.push("}"), aZ.push(""), aZ.join(fZ)
```

#### 298. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30979` → after: `L30979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30979) · [Before (L30979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30979)

```diff
-         null == (Dt = kS) || Dt.push(kS.Phase.Parse, "parseJsonSourceFileConfigFileContent", {
+         null == (NZ = as) || NZ.push(as.Phase.Parse, "parseJsonSourceFileConfigFileContent", {
```

#### 299. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L30983` → after: `L30983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR30983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L30983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L30983) · [Before (L30983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L30983)

```diff
-         return null == (dt = kS) || dt.pop(), xt
+         return null == (gZ = as) || gZ.pop(), IZ
```

#### 300. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31090` → after: `L31090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31090) · [Before (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31090)

```diff
-           return kB(tt) ? tt : void 0
+           return sQ(ZZ) ? ZZ : void 0
```

#### 301. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31289` → after: `L31289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31289) · [Before (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31289)

```diff
-                 Mt === wu ? tt = Nt : Mt === hu ? tt = Lt ?? (Lt = {}) : Mt === Ou ? tt = gt ?? (gt = iJ(kt)) : Kk.fail("Unknown option"), tt[it.name] = nt
+                 vZ === bk ? ZZ = GZ : vZ === Ak ? ZZ = yZ ?? (yZ = {}) : vZ === Wk ? ZZ = pZ ?? (pZ = qV(aZ)) : oa.fail("Unknown option"), ZZ[uZ.name] = CZ
```

#### 302. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31305` → after: `L31305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31305) · [Before (L31305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31305)

```diff
-             const Lt = Bt.useCaseSensitiveFileNames ? rt : WB(rt);
+             const yZ = QZ.useCaseSensitiveFileNames ? fZ : zQ(fZ);
```

#### 303. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31323` → after: `L31323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31323) · [Before (L31323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31323)

```diff
-               dt.raw[gt] || rt[gt] && (tt[gt] = yt(rt[gt], (tt => Eu(tt) || Fg(tt) ? tt : Eg(Nt || (Nt = QL(lg(St), kt, EB(Bt.useCaseSensitiveFileNames))), tt))))
+               gZ.raw[pZ] || fZ[pZ] && (ZZ[pZ] = XZ(fZ[pZ], (ZZ => ZV(ZZ) || Hp(ZZ) ? ZZ : ay(GZ || (GZ = Wy(lp(sZ), aZ, Za(QZ.useCaseSensitiveFileNames))), ZZ))))
```

#### 304. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31351` → after: `L31351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31351) · [Before (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31351)

```diff
-           return rt.fileExists(gt) || lB(gt, ".json") || (gt = `${gt}.json`, rt.fileExists(gt)) ? gt : void kt.push(KJ(Nt, St, cL.File_0_not_found, tt))
+           return fZ.fileExists(pZ) || TQ(pZ, ".json") || (pZ = `${pZ}.json`, fZ.fileExists(pZ)) ? pZ : void aZ.push(oV(GZ, sZ, dy.File_0_not_found, ZZ))
```

#### 305. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31426-L31427` → after: `L31426-L31427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31426-L31427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31426-L31427) · [Before (L31426-L31427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31426-L31427)

```diff
-             return ou(Yt) ? Yt : function(tt, rt, Bt) {
-               tt.isFilePath && "" === (Bt = Eu(Bt = Gg(Bt)) ? Bt : BL(Bt, rt)) && (Bt = ".");
+             return Rk(rZ) ? rZ : function(ZZ, fZ, QZ) {
+               ZZ.isFilePath && "" === (QZ = ZV(QZ = fy(QZ)) ? QZ : py(QZ, fZ)) && (QZ = ".");
```

#### 306. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31484` → after: `L31484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31484) · [Before (L31484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31484)

```diff
-                 const tt = yt(Zj(xt.filter((tt => lB(tt, ".json"))), rt, "files"), (tt => `^${tt}$`));
+                 const ZZ = XZ(hW(IZ.filter((ZZ => TQ(ZZ, ".json"))), fZ, "files"), (ZZ => `^${ZZ}$`));
```

#### 307. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31570` → after: `L31570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31570) · [Before (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31570)

```diff
-               (void 0 === gt || gt < kt) && (Lt[void 0 !== St ? St : Bt] = kt, void 0 === St && Yt.set(rt, Bt), 1 === kt && tt.push(rt))
+               (void 0 === pZ || pZ < aZ) && (yZ[void 0 !== sZ ? sZ : QZ] = aZ, void 0 === sZ && rZ.set(fZ, QZ), 1 === aZ && ZZ.push(fZ))
```

#### 308. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31584` → after: `L31584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31584) · [Before (L31584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31584)

```diff
-         return rt ? tt : WB(tt)
+         return fZ ? ZZ : zQ(ZZ)
```

#### 309. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31610` → after: `L31610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31610) · [Before (L31610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31610)

```diff
-         const Nt = nt(kt, (rt => ug(tt, rt) ? rt : void 0));
+         const GZ = CZ(aZ, (fZ => Op(ZZ, fZ) ? fZ : void 0));
```

#### 310. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31624` → after: `L31624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31624) · [Before (L31624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31624)

```diff
-         const St = nt(Bt, (rt => ug(tt, rt) ? rt : void 0));
+         const sZ = CZ(QZ, (fZ => Op(ZZ, fZ) ? fZ : void 0));
```

#### 311. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31650` → after: `L31650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31650) · [Before (L31650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31650)

```diff
-             return "number" === typeof tt ? tt : "";
+             return "number" === typeof ZZ ? ZZ : "";
```

#### 312. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31652` → after: `L31652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31652) · [Before (L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31652)

```diff
-             return "boolean" === typeof tt ? tt : "";
+             return "boolean" === typeof ZZ ? ZZ : "";
```

#### 313. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31755` → after: `L31755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31755) · [Before (L31755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31755)

```diff
-         return tt.length ? tt : void 0
+         return ZZ.length ? ZZ : void 0
```

#### 314. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31759` → after: `L31759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31759) · [Before (L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31759)

```diff
-         return (null == rt ? void 0 : rt.length) ? (null == tt ? void 0 : tt.length) ? (tt.push(...rt), tt) : rt : tt
+         return (null == fZ ? void 0 : fZ.length) ? (null == ZZ ? void 0 : ZZ.length) ? (ZZ.push(...fZ), ZZ) : fZ : ZZ
```

#### 315. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31796` → after: `L31796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31796) · [Before (L31796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31796)

```diff
-         rt.traceEnabled && AJ(rt.host, cL.Expected_type_of_0_field_in_package_json_to_be_1_got_2, `typesVersions['${St}']`, "object", typeof Nt)
+         fZ.traceEnabled && YV(fZ.host, dy.Expected_type_of_0_field_in_package_json_to_be_1_got_2, `typesVersions['${sZ}']`, "object", typeof GZ)
```

#### 316. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31832` → after: `L31832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31832) · [Before (L31832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31832)

```diff
-           resolvedFileName: St ? tt : kt,
+           resolvedFileName: sZ ? ZZ : aZ,
```

#### 317. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L31999` → after: `L31999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR31999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L31999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L31999) · [Before (L31999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L31999)

```diff
-         if (kB(tt)) return `[${null==(rt=tt.map((tt=>WA(tt))))?void 0:rt.join(",")}]`;
+         if (sQ(ZZ)) return `[${null==(fZ=ZZ.map((ZZ=>zD(ZZ))))?void 0:fZ.join(",")}]`;
```

#### 318. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32001` → after: `L32001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32001) · [Before (L32001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32001)

```diff
-         for (const kt in tt) pr(tt, kt) && (Bt += `${kt}: ${WA(tt[kt])}`);
+         for (const aZ in ZZ) Ef(ZZ, aZ) && (QZ += `${aZ}: ${zD(ZZ[aZ])}`);
```

#### 319. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32006` → after: `L32006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32006) · [Before (L32006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32006)

```diff
-         return rt.map((rt => WA(rj(tt, rt)))).join("|") + `|${tt.pathsBasePath}`
+         return fZ.map((fZ => zD(ZW(ZZ, fZ)))).join("|") + `|${ZZ.pathsBasePath}`
```

#### 320. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32037` → after: `L32037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32037) · [Before (L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32037)

```diff
-               rt === Yt ? Lt = St : kt.has(rt) || kt.set(rt, St)
+               fZ === rZ ? yZ = sZ : aZ.has(fZ) || aZ.set(fZ, sZ)
```

#### 321. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32057` → after: `L32057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32057) · [Before (L32057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32057)

```diff
-         return void 0 === rt ? tt : `${rt}|${tt}`
+         return void 0 === fZ ? ZZ : `${fZ}|${ZZ}`
```

#### 322. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32252` → after: `L32252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32252) · [Before (L32252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32252)

```diff
-               return Kk.fail(`Unexpected moduleResolution: ${dt}`)
+               return oa.fail(`Unexpected moduleResolution: ${gZ}`)
```

#### 323. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32320` → after: `L32320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32320) · [Before (L32320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32320)

```diff
-         if (!kt) throw new Error(`Could not resolve JS module '${tt}' starting at '${rt}'. Looked in: ${null==St?void 0:St.join(", ")}`);
+         if (!aZ) throw new Error(`Could not resolve JS module '${ZZ}' starting at '${fZ}'. Looked in: ${null==sZ?void 0:sZ.join(", ")}`);
```

#### 324. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32375` → after: `L32375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32375) · [Before (L32375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32375)

```diff
-         if (ft && eO(Qt) && AJ(St, cL.Resolving_in_0_mode_with_conditions_1, 32 & tt ? "ESM" : "CJS", ht.conditions.map((tt => `'${tt}'`)).join(", ")), 2 === Qt) {
+         if (zZ && TA(JZ) && YV(sZ, dy.Resolving_in_0_mode_with_conditions_1, 32 & ZZ ? "ESM" : "CJS", bZ.conditions.map((ZZ => `'${ZZ}'`)).join(", ")), 2 === JZ) {
```

#### 325. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32455` → after: `L32455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32455) · [Before (L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32455)

```diff
-                   Mt = xt(Ut) ? `.${jg}${Ut.join(jg)}` : ".";
+                   vZ = IZ(KZ) ? `.${Mp}${KZ.join(Mp)}` : ".";
```

#### 326. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32531` → after: `L32531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32531) · [Before (L32531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32531)

```diff
-         return -1 === kt ? Bt ? tt.length : rt : kt
+         return -1 === aZ ? QZ ? ZZ.length : fZ : aZ
```

#### 327. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32600` → after: `L32600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32600) · [Before (L32600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32600)

```diff
-             return 4 & rt && !GV(tt + Bt) && Nt(`.d${Bt}.ts`) || void 0
+             return 4 & fZ && !wP(ZZ + QZ) && GZ(`.d${QZ}.ts`) || void 0
```

#### 328. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32739` → after: `L32739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32739) · [Before (L32739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32739)

```diff
-                 Nt += `+${gt}@${Bt}`, rt.traceEnabled && AJ(rt.host, cL.Found_peerDependency_0_with_1_version, gt, Bt)
+                 GZ += `+${pZ}@${QZ}`, fZ.traceEnabled && YV(fZ.host, dy.Found_peerDependency_0_with_1_version, pZ, QZ)
```

#### 329. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32753` → after: `L32753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32753) · [Before (L32753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32753)

```diff
-         if (void 0 !== nt) return MA(nt) ? (dt && AJ(Dt, cL.File_0_exists_according_to_earlier_cached_lookups, xt), null == (Nt = Bt.affectingLocations) || Nt.push(xt), nt.packageDirectory === tt ? nt : {
+         if (void 0 !== CZ) return uD(CZ) ? (gZ && YV(NZ, dy.File_0_exists_according_to_earlier_cached_lookups, IZ), null == (GZ = QZ.affectingLocations) || GZ.push(IZ), CZ.packageDirectory === ZZ ? CZ : {
```

#### 330. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L32988` → after: `L32988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR32988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L32988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L32988) · [Before (L32988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L32988)

```diff
-             return void 0 === tt ? tt : BL(tt, null == (kt = (Bt = rt.host).getCurrentDirectory) ? void 0 : kt.call(Bt))
+             return void 0 === ZZ ? ZZ : py(ZZ, null == (aZ = (QZ = fZ.host).getCurrentDirectory) ? void 0 : aZ.call(QZ))
```

#### 331. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33034` → after: `L33034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33034) · [Before (L33034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33034)

```diff
-           return void 0 !== rt ? rt : tt !== St && void 0
+           return void 0 !== fZ ? fZ : ZZ !== sZ && void 0
```

#### 332. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33087` → after: `L33087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33087) · [Before (L33087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33087)

```diff
-             Dt = NB(Yt) ? Yt : tk(Yt);
+             NZ = pQ(rZ) ? rZ : fa(rZ);
```

#### 333. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33116` → after: `L33116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33116) · [Before (L33116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33116)

```diff
-         return `@types/${bq(tt)}`
+         return `@types/${MY(ZZ)}`
```

#### 334. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33311` → after: `L33311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33311) · [Before (L33311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33311)

```diff
-               })), Bt
+               })), QZ
```

#### 335. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33424` → after: `L33424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33424) · [Before (L33424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33424)

```diff
-           }(tt, nt), yt = new Set, pt = 0, mt = zh.getSymbolConstructor(), Kk.attachFlowNodeDebugInfo(st), Kk.attachFlowNodeDebugInfo(Ct), tt.locals || (null == (Zt = kS) || Zt.push(kS.Phase.Bind, "bindSourceFile", {
+           }(ZZ, CZ), XZ = new Set, EZ = 0, MZ = Yb.getSymbolConstructor(), oa.attachFlowNodeDebugInfo(tZ), oa.attachFlowNodeDebugInfo(iZ), ZZ.locals || (null == (oZ = as) || oZ.push(as.Phase.Bind, "bindSourceFile", {
```

#### 336. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33426` → after: `L33426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33426) · [Before (L33426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33426)

```diff
-           }, !0), or(tt), null == (Qt = kS) || Qt.pop(), tt.symbolCount = pt, tt.classifiableNames = yt, function() {
+           }, !0), Rf(ZZ), null == (JZ = as) || JZ.pop(), ZZ.symbolCount = EZ, ZZ.classifiableNames = XZ, function() {
```

#### 337. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33445` → after: `L33445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33445) · [Before (L33445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33445)

```diff
-                       St = Ji(tt) ? tt : void 0;
+                       sZ = Pu(ZZ) ? ZZ : void 0;
```

#### 338. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33454` → after: `L33454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33454) · [Before (L33454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33454)

```diff
-                       St = Gq(tt, Bt.parent.expression) ? tt : sF(Bt.parent.expression) ? Bt.parent.expression.name : Bt.parent.expression;
+                       sZ = jY(ZZ, QZ.parent.expression) ? ZZ : td(QZ.parent.expression) ? QZ.parent.expression.name : QZ.parent.expression;
```

#### 339. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33501` → after: `L33501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33501) · [Before (L33501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33501)

```diff
-               return GM(tt) ? "__global" : `"${Bt}"`
+               return xv(ZZ) ? "__global" : `"${QZ}"`
```

#### 340. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33539` → after: `L33539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33539) · [Before (L33539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33539)

```diff
-               Kk.assert(318 === tt.parent.kind, "Impossible parameter parent kind", (() => `parent is: ${Kk.formatSyntaxKind(tt.parent.kind)}, expected JSDocFunctionType`));
+               oa.assert(318 === ZZ.parent.kind, "Impossible parameter parent kind", (() => `parent is: ${oa.formatSyntaxKind(ZZ.parent.kind)}, expected JSDocFunctionType`));
```

#### 341. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33566` → after: `L33566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33566) · [Before (L33566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33566)

```diff
-               Jp(kt) && DM(kt.type) && cQ(kt, 32) && 2887656 & dt.flags && gt.push(Tt(kt, cL.Did_you_mean_0, `export type { ${VD(kt.name.escapedText)} }`));
+               kE(aZ) && rv(aZ.type) && LJ(aZ, 32) && 2887656 & gZ.flags && pZ.push(PZ(aZ, dy.Did_you_mean_0, `export type { ${DN(aZ.name.escapedText)} }`));
```

#### 342. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33657` → after: `L33657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33657) · [Before (L33657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33657)

```diff
-                 Dr(rt, Ut), Ut = rt, Zr(tt.expression, Bt, kt), Ut = ir(Bt), Xr(tt.statement, kt, rt), Dr(rt, Ut), Ut = ir(kt)
+                 rf(fZ, KZ), KZ = fZ, hf(ZZ.expression, QZ, aZ), KZ = vf(QZ), of(ZZ.statement, aZ, fZ), rf(fZ, KZ), KZ = vf(aZ)
```

#### 343. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33665` → after: `L33665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33665) · [Before (L33665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33665)

```diff
-                 Dr(rt, Ut), Ut = rt, Xr(tt.statement, kt, Bt), Dr(Bt, Ut), Ut = ir(Bt), Zr(tt.expression, rt, kt), Ut = ir(kt)
+                 rf(fZ, KZ), KZ = fZ, of(ZZ.statement, aZ, QZ), rf(QZ, KZ), KZ = vf(QZ), hf(ZZ.expression, fZ, aZ), KZ = vf(aZ)
```

#### 344. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33674` → after: `L33674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33674) · [Before (L33674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33674)

```diff
-                 or(tt.initializer), Dr(rt, Ut), Ut = rt, Zr(tt.condition, Bt, St), Ut = ir(Bt), Xr(tt.statement, St, kt), Dr(kt, Ut), Ut = ir(kt), or(tt.incrementor), Dr(rt, Ut), Ut = ir(St)
+                 Rf(ZZ.initializer), rf(fZ, KZ), KZ = fZ, hf(ZZ.condition, QZ, sZ), KZ = vf(QZ), of(ZZ.statement, sZ, aZ), rf(aZ, KZ), KZ = vf(aZ), Rf(ZZ.incrementor), rf(fZ, KZ), KZ = vf(sZ)
```

#### 345. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33684` → after: `L33684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33684) · [Before (L33684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33684)

```diff
-                 Xr(tt.statement, Bt, rt), Dr(rt, Ut), Ut = ir(Bt)
+                 of(ZZ.statement, QZ, fZ), rf(fZ, KZ), KZ = vf(QZ)
```

#### 346. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L33727` → after: `L33727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L33727) · [Before (L33727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L33727)

```diff
-                   rt.antecedent = Gt(Gt(kt.antecedent, Nt.antecedent), St.antecedent), Ut = rt, or(tt.finallyBlock), 1 & Ut.flags ? Ut = st : (Wt && St.antecedent && Dr(Wt, gr(rt, St.antecedent, Ut)), Xt && Nt.antecedent && Dr(Xt, gr(rt, Nt.antecedent, Ut)), Ut = kt.antecedent ?  … [truncated]
+                   fZ.antecedent = xZ(xZ(aZ.antecedent, GZ.antecedent), sZ.antecedent), KZ = fZ, Rf(ZZ.finallyBlock), 1 & KZ.flags ? KZ = tZ : (qZ && sZ.antecedent && rf(qZ, Gf(fZ, sZ.antecedent, KZ)), nZ && GZ.antecedent && rf(nZ, Gf(fZ, GZ.antecedent, KZ)), KZ = aZ.antecedent ?  … [truncated]
```

#### 347. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34009` → after: `L34009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34009) · [Before (L34009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34009)

```diff
-           return 1 & rt.flags ? rt : Bt ? !(112 === Bt.kind && 64 & tt || 97 === Bt.kind && 32 & tt) || od(Bt) || Hd(Bt.parent) ? Et(Bt) ? (Lr(rt), oq(tt, Bt, rt)) : rt : st : 32 & tt ? rt : st
+           return 1 & fZ.flags ? fZ : QZ ? !(112 === QZ.kind && 64 & ZZ || 97 === QZ.kind && 32 & ZZ) || mg(QZ) || xg(QZ.parent) ? jZ(QZ) ? (pf(fZ), RY(ZZ, QZ, fZ)) : fZ : tZ : 32 & ZZ ? fZ : tZ
```

#### 348. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34032` → after: `L34032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34032) · [Before (L34032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34032)

```diff
-           return rt ? 1 === rt.length ? rt[0] : tt : st
+           return fZ ? 1 === fZ.length ? fZ[0] : ZZ : tZ
```

#### 349. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34073` → after: `L34073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34073) · [Before (L34073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34073)

```diff
-         function Xr(tt, rt, Bt) {
+         function of(ZZ, fZ, QZ) {
```

#### 350. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34086` → after: `L34086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34086) · [Before (L34086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34086)

```diff
-           const kt = 253 === tt.kind ? rt : Bt;
+           const aZ = 253 === ZZ.kind ? fZ : QZ;
```

#### 351. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34207` → after: `L34207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34207) · [Before (L34207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34207)

```diff
-             const rt = sa(tt) ? tt : LB(tt.body, zp);
+             const fZ = it(ZZ) ? ZZ : rQ(ZZ.body, YE);
```

#### 352. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34299` → after: `L34299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34299) · [Before (L34299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34299)

```diff
-           JP(rt, kt), kS && (rt.tracingPath = tt.path);
+           kS(fZ, aZ), as && (fZ.tracingPath = ZZ.path);
```

#### 353. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34700` → after: `L34700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34700) · [Before (L34700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34700)

```diff
-           Vr(tt, 512, `"${tP(tt.fileName)}"`)
+           Uf(ZZ, 512, `"${BW(ZZ.fileName)}"`)
```

#### 354. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34794` → after: `L34794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34794) · [Before (L34794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34794)

```diff
-                 return !!uf(!GF(Bt) || 57 !== Bt.operatorToken.kind && 61 !== Bt.operatorToken.kind ? Bt : Bt.right, tt)
+                 return !!tz(!wd(QZ) || 57 !== QZ.operatorToken.kind && 61 !== QZ.operatorToken.kind ? QZ : QZ.right, ZZ)
```

#### 355. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34844` → after: `L34844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34844) · [Before (L34844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34844)

```diff
-             const rt = 261 === tt.kind ? tt : tt.parent.parent;
+             const fZ = 261 === ZZ.kind ? ZZ : ZZ.parent.parent;
```

#### 356. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L34939` → after: `L34939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR34939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L34939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L34939) · [Before (L34939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L34939)

```diff
-         return gt ? gt.exportSymbol ?? gt : sa(tt) && tt.jsGlobalAugmentations && tt.jsGlobalAugmentations.has(rt) ? tt.jsGlobalAugmentations.get(rt) : Vn(tt) ? null == (Nt = null == (St = tt.symbol) ? void 0 : St.exports) ? void 0 : Nt.get(rt) : void 0
+         return pZ ? pZ.exportSymbol ?? pZ : it(ZZ) && ZZ.jsGlobalAugmentations && ZZ.jsGlobalAugmentations.has(fZ) ? ZZ.jsGlobalAugmentations.get(fZ) : UC(ZZ) ? null == (GZ = null == (sZ = ZZ.symbol) ? void 0 : sZ.exports) ? void 0 : GZ.get(fZ) : void 0
```

#### 357. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35096` → after: `L35096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35096) · [Before (L35096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35096)

```diff
-           return vj(gt, tt ?? sz(kt, rt, Bt), Bt, Kf(kt) ? kt : void 0)
+           return mW(pZ, ZZ ?? HO(aZ, fZ, QZ), QZ, vz(aZ) ? aZ : void 0)
```

#### 358. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35175` → after: `L35175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35175) · [Before (L35175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35175)

```diff
-           moduleSpecifiers: Lt && Mz(dt, Nt.autoImportSpecifierExcludeRegexes) ? Dt : [dt],
+           moduleSpecifiers: yZ && uO(gZ, GZ.autoImportSpecifierExcludeRegexes) ? NZ : [gZ],
```

#### 359. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35332` → after: `L35332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35332) · [Before (L35332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35332)

```diff
-           }(Zz(kt, lg(Nt)), Zz(kt, Mt), !aX(kt)) ? Kt : ht
+           }(nO(aZ, lp(GZ)), nO(aZ, vZ), !dn(aZ)) ? hZ : bZ
```

#### 360. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35334` → after: `L35334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35334) · [Before (L35334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35334)

```diff
-         return az(ht) || fz(Kt) < fz(ht) ? Kt : ht
+         return iO(bZ) || hO(hZ) < hO(bZ) ? hZ : bZ
```

#### 361. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35348` → after: `L35348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35348) · [Before (L35348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35348)

```diff
-         return tt.getNearestAncestorDirectoryWithPackageJson ? tt.getNearestAncestorDirectoryWithPackageJson(rt) : Qq(tt, rt, (rt => tt.fileExists(Eg(rt, "package.json")) ? rt : void 0))
+         return ZZ.getNearestAncestorDirectoryWithPackageJson ? ZZ.getNearestAncestorDirectoryWithPackageJson(fZ) : cY(ZZ, fZ, (fZ => ZZ.fileExists(ay(fZ, "package.json")) ? fZ : void 0))
```

#### 362. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35741` → after: `L35741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35741) · [Before (L35741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35741)

```diff
-             }(kt, gt) ? St : gt;
+             }(aZ, pZ) ? sZ : pZ;
```

#### 363. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35749` → after: `L35749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35749) · [Before (L35749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35749)

```diff
-               return -1 !== kt && kt < Nt ? St : St + yz(tt, Bt)
+               return -1 !== aZ && aZ < GZ ? sZ : sZ + dO(ZZ, QZ)
```

#### 364. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L35766` → after: `L35766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR35766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L35766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L35766) · [Before (L35766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L35766)

```diff
-         return Fz(tt, rt) ?? Kk.fail(`Extension ${dP(tt)} is unsupported:: FileName:: ${tt}`)
+         return EO(ZZ, fZ) ?? oa.fail(`Extension ${NS(ZZ)} is unsupported:: FileName:: ${ZZ}`)
```

#### 365. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36221` → after: `L36221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36221) · [Before (L36221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36221)

```diff
-                   void 0 === Nt && (Nt = 98304 & Bt.flags && 179 === rt.kind ? yj(nn(Bt), St.mapper) : !Bt || 133120 & Bt.flags ? CB : yj(Xb(Mn(Bt)), St.mapper));
+                   void 0 === GZ && (GZ = 98304 & QZ.flags && 179 === fZ.kind ? MW(vC(QZ), sZ.mapper) : !QZ || 133120 & QZ.flags ? PQ : MW(oe(qC(QZ)), sZ.mapper));
```

#### 366. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36392` → after: `L36392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36392) · [Before (L36392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36392)

```diff
-               const dt = Nt || (1 & Bt ? jU : OU),
+               const gZ = GZ || (1 & QZ ? AK : bK),
```

#### 367. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36563` → after: `L36563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36563) · [Before (L36563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36563)

```diff
-                           const rt = 512 & Nt.flags ? nk : BU(Nt);
+                           const fZ = 512 & GZ.flags ? Ka : fK(GZ);
```

#### 368. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36737` → after: `L36737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36737) · [Before (L36737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36737)

```diff
-                     xt = `${Fw(tt)}|${Nt.flags}|${Nt.internalFlags}`;
+                     IZ = `${Xc(ZZ)}|${GZ.flags}|${GZ.internalFlags}`;
```

#### 369. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36791` → after: `L36791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36791) · [Before (L36791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36791)

```diff
-                       const Bt = xD(tt.symbol, tt.members, tt.callSignatures, vt(rt) ? rt : Dt, tt.indexInfos);
+                       const QZ = uN(ZZ.symbol, ZZ.members, ZZ.callSignatures, mZ(fZ) ? fZ : NZ, ZZ.indexInfos);
```

#### 370. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36812` → after: `L36812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36812) · [Before (L36812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36812)

```diff
-                     return tt.target === YS ? kt : yb.createTypeOperatorNode(148, kt)
+                     return ZZ.target === rs ? aZ : Me.createTypeOperatorNode(148, aZ)
```

#### 371. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36932-L36933` → after: `L36932-L36933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36932-L36933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36932-L36933) · [Before (L36932-L36933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36932-L36933)

```diff
-                           rt.push(rm(tt, 3, `... ${Bt.length-kt} more elided ...`))
-                         } else rt.push(yb.createPropertySignature(void 0, `... ${Bt.length-kt} more ...`, void 0, void 0));
+                           fZ.push(ZM(ZZ, 3, `... ${QZ.length-aZ} more elided ...`))
+                         } else fZ.push(Me.createPropertySignature(void 0, `... ${QZ.length-aZ} more ...`, void 0, void 0));
```

#### 372. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36938` → after: `L36938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36938) · [Before (L36938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36938)

```diff
-                     } return Nt.typeStack.pop(), rt.length ? rt : void 0
+                     } return GZ.typeStack.pop(), fZ.length ? fZ : void 0
```

#### 373. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36963` → after: `L36963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36963) · [Before (L36963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36963)

```diff
-                 Nt = ht(tt, rt) ? FB : Wn(tt),
+                 GZ = bZ(ZZ, fZ) ? EQ : zC(ZZ),
```

#### 374. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L36967` → after: `L36967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L36967) · [Before (L36967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L36967)

```diff
-                   const Bt = Xr(tt.declarations);
+                   const QZ = of(ZZ.declarations);
```

#### 375. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37056` → after: `L37056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37056) · [Before (L37056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37056)

```diff
-                   if (tt.length > 2) return [Kt(tt[0], rt), 1 & rt.flags ? Rb(yb.createKeywordTypeNode(133), 3, `... ${tt.length-2} more elided ...`) : yb.createTypeReferenceNode(`... ${tt.length-2} more ...`, void 0), Kt(tt[tt.length - 1], rt)]
+                   if (ZZ.length > 2) return [hZ(ZZ[0], fZ), 1 & fZ.flags ? we(Me.createKeywordTypeNode(133), 3, `... ${ZZ.length-2} more elided ...`) : Me.createTypeReferenceNode(`... ${ZZ.length-2} more ...`, void 0), hZ(ZZ[ZZ.length - 1], fZ)]
```

#### 376. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37063` → after: `L37063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37063) · [Before (L37063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37063)

```diff
-                     rt.out.truncated = !0, St.push(1 & rt.flags ? Rb(yb.createKeywordTypeNode(133), 3, `... ${tt.length-Nt} more elided ...`) : yb.createTypeReferenceNode(`... ${tt.length-Nt} more ...`, void 0));
+                     fZ.out.truncated = !0, sZ.push(1 & fZ.flags ? we(Me.createKeywordTypeNode(133), 3, `... ${ZZ.length-GZ} more elided ...`) : Me.createTypeReferenceNode(`... ${ZZ.length-GZ} more ...`, void 0));
```

#### 377. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37274` → after: `L37274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37274) · [Before (L37274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37274)

```diff
-                 if (!Lt || iD(Lt[0], rt.enclosingDeclaration, 1 === Lt.length ? St : UD(St))) {
+                 if (!yZ || oN(yZ[0], fZ.enclosingDeclaration, 1 === yZ.length ? sZ : zN(sZ))) {
```

#### 378. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37366` → after: `L37366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37366) · [Before (L37366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37366)

```diff
-                 xt = Xr(xz(rt, Ir, Nt, Lt, St, {
+                 IZ = of(CO(fZ, wf, GZ, yZ, sZ, {
```

#### 379. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37394` → after: `L37394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37394) · [Before (L37394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37394)

```diff
-                     Dt = Sr(St[0], rt, Bt), Dt.includes("/node_modules/") ? Dt = tt : dt = yb.createImportAttributes(yb.createNodeArray([yb.createImportAttribute(yb.createStringLiteral("resolution-mode"), yb.createStringLiteral(99 === Bt ? "import" : "require"))]))
+                     NZ = af(sZ[0], fZ, QZ), NZ.includes("/node_modules/") ? NZ = ZZ : gZ = Me.createImportAttributes(Me.createNodeArray([Me.createImportAttribute(Me.createStringLiteral("resolution-mode"), Me.createStringLiteral(99 === QZ ? "import" : "require"))]))
```

#### 380. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37401` → after: `L37401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37401) · [Before (L37401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37401)

```diff
-                     im(Py(tt) ? tt : tt.right, void 0)
+                     vM(AX(ZZ) ? ZZ : ZZ.right, void 0)
```

#### 381. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37414` → after: `L37414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37414) · [Before (L37414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37414)

```diff
-                 const tt = Py(gt) ? gt : gt.right,
+                 const ZZ = AX(pZ) ? pZ : pZ.right,
```

#### 382. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37420` → after: `L37420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37420) · [Before (L37420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37420)

```diff
-                 const Nt = Bt === tt.length - 1 ? kt : Br(tt, Bt, rt),
+                 const GZ = QZ === ZZ.length - 1 ? aZ : ff(ZZ, QZ, fZ),
```

#### 383. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37470` → after: `L37470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37470) · [Before (L37470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37470)

```diff
-                   (null == (gt = rt.typeParameterNamesByText) ? void 0 : gt.has(St)) || Lr(St, rt, tt);) kt++, St = `${Bt}_${kt}`;
+                   (null == (pZ = fZ.typeParameterNamesByText) ? void 0 : pZ.has(sZ)) || pf(sZ, fZ, ZZ);) aZ++, sZ = `${QZ}_${aZ}`;
```

#### 384. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37628` → after: `L37628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37628) · [Before (L37628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37628)

```diff
-               if (Xf(tt) && (lf(Nt) || ef(Nt.parent) || qy(Nt.parent) && of(Nt.parent.left) && lf(Nt.parent.right))) return St = !0, {
+               if (qz(ZZ) && (kz(GZ) || Dz(GZ.parent) || VX(GZ.parent) && Vz(GZ.parent.left) && kz(GZ.parent.right))) return sZ = !0, {
```

#### 385. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37808` → after: `L37808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37808) · [Before (L37808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37808)

```diff
-                     rt.out.truncated = !0, it.push(rr(`... (${tt.size-St} more ...)`)), Vt(Nt[Nt.length - 1], !1, !!kt);
+                     fZ.out.truncated = !0, uZ.push(Zf(`... (${ZZ.size-sZ} more ...)`)), HZ(GZ[GZ.length - 1], !1, !!aZ);
```

#### 386. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37879` → after: `L37879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37879) · [Before (L37879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37879)

```diff
-                         rt.approximateLength += 7 + Lt.length, zt(Dt, Lt !== Nt ? -33 & bt : bt), Lt === Nt || St || (rt.approximateLength += 16 + Lt.length + Nt.length, zt(yb.createExportDeclaration(void 0, !1, yb.createNamedExports([yb.createExportSpecifier(!1, Lt, Nt)])), 0),  … [truncated]
+                         fZ.approximateLength += 7 + yZ.length, YZ(NZ, yZ !== GZ ? -33 & eZ : eZ), yZ === GZ || sZ || (fZ.approximateLength += 16 + yZ.length + GZ.length, YZ(Me.createExportDeclaration(void 0, !1, Me.createNamedExports([Me.createExportSpecifier(!1, yZ, GZ)])), 0),  … [truncated]
```

#### 387. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37890` → after: `L37890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37890) · [Before (L37890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37890)

```diff
-                         rt.out.truncated = !0, Nt.push(yb.createEnumMember(` ... ${gt.length-Lt} more ... `));
+                         fZ.out.truncated = !0, GZ.push(Me.createEnumMember(` ... ${pZ.length-yZ} more ... `));
```

#### 388. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37963` → after: `L37963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37963) · [Before (L37963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37963)

```diff
-                         const St = Xr(tt, 111551);
+                         const sZ = of(ZZ, 111551);
```

#### 389. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L37965` → after: `L37965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR37965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L37965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L37965) · [Before (L37965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L37965)

```diff
-                         const Nt = hr(`${kt}_base`),
+                         const GZ = bf(`${aZ}_base`),
```

#### 390. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38042` → after: `L38042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38042) · [Before (L38042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38042)

```diff
-                       it = xt(Yt) ? [yb.createHeritageClause(96, At(Yt, (tt => Xr(tt, 111551))))] : void 0;
+                       uZ = IZ(rZ) ? [Me.createHeritageClause(96, VZ(rZ, (ZZ => of(ZZ, 111551))))] : void 0;
```

#### 391. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38086` → after: `L38086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38086) · [Before (L38086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38086)

```diff
-                     const Yt = It(`... ${tt.length-Lt} more ... `, Bt);
+                     const rZ = lZ(`... ${ZZ.length-yZ} more ... `, QZ);
```

#### 392. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38220` → after: `L38220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38220) · [Before (L38220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38220)

```diff
-                     rt.approximateLength += 11 + Bt.length + VD(dt.escapedName).length, zt(yb.createImportEqualsDeclaration(void 0, !1, yb.createIdentifier(Bt), Ut ? dr(dt, rt, -1, !1) : yb.createExternalModuleReference(yb.createStringLiteral(Sr(dt, rt)))), Ut ? kt : 0);
+                     fZ.approximateLength += 11 + QZ.length + DN(gZ.escapedName).length, YZ(Me.createImportEqualsDeclaration(void 0, !1, Me.createIdentifier(QZ), KZ ? Nf(gZ, fZ, -1, !1) : Me.createExternalModuleReference(Me.createStringLiteral(af(gZ, fZ)))), KZ ? aZ : 0);
```

#### 393. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38230` → after: `L38230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38230) · [Before (L38230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38230)

```diff
-                     rt.approximateLength += 14 + Bt.length + 3 + (Nt ? 4 : 0), zt(yb.createImportDeclaration(void 0, yb.createImportClause(Nt ? 156 : void 0, yb.createIdentifier(Bt), void 0), kt, St), 0);
+                     fZ.approximateLength += 14 + QZ.length + 3 + (GZ ? 4 : 0), YZ(Me.createImportDeclaration(void 0, Me.createImportClause(GZ ? 156 : void 0, Me.createIdentifier(QZ), void 0), aZ, sZ), 0);
```

#### 394. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38237` → after: `L38237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38237) · [Before (L38237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38237)

```diff
-                     rt.approximateLength += 19 + Bt.length + 3 + (St ? 4 : 0), zt(yb.createImportDeclaration(void 0, yb.createImportClause(St ? 156 : void 0, void 0, yb.createNamespaceImport(yb.createIdentifier(Bt))), kt, Dt.parent.attributes), 0);
+                     fZ.approximateLength += 19 + QZ.length + 3 + (sZ ? 4 : 0), YZ(Me.createImportDeclaration(void 0, Me.createImportClause(sZ ? 156 : void 0, void 0, Me.createNamespaceImport(Me.createIdentifier(QZ))), aZ, NZ.parent.attributes), 0);
```

#### 395. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38247` → after: `L38247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38247) · [Before (L38247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38247)

```diff
-                     rt.approximateLength += 19 + Bt.length + 3 + (St ? 4 : 0), zt(yb.createImportDeclaration(void 0, yb.createImportClause(St ? 156 : void 0, void 0, yb.createNamedImports([yb.createImportSpecifier(!1, Bt !== xt ? yb.createIdentifier(xt) : void 0, yb.createIdentif … [truncated]
+                     fZ.approximateLength += 19 + QZ.length + 3 + (sZ ? 4 : 0), YZ(Me.createImportDeclaration(void 0, Me.createImportClause(sZ ? 156 : void 0, void 0, Me.createNamedImports([Me.createImportSpecifier(!1, QZ !== IZ ? Me.createIdentifier(IZ) : void 0, Me.createIdentif … [truncated]
```

#### 396. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38256` → after: `L38256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38256) · [Before (L38256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38256)

```diff
-                     Lr(VD(tt.escapedName), Mt ? xt : nt, Mt && WU(Mt) ? yb.createStringLiteral(Mt.text) : void 0);
+                     pf(DN(ZZ.escapedName), vZ ? IZ : CZ, vZ && uK(vZ) ? Me.createStringLiteral(vZ.text) : void 0);
```

#### 397. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38272` → after: `L38272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38272) · [Before (L38272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38272)

```diff
-                 rt.approximateLength += 16 + tt.length + (tt !== Bt ? Bt.length : 0), zt(yb.createExportDeclaration(void 0, !1, yb.createNamedExports([yb.createExportSpecifier(!1, tt !== Bt ? Bt : void 0, tt)]), kt), 0)
+                 fZ.approximateLength += 16 + ZZ.length + (ZZ !== QZ ? QZ.length : 0), YZ(Me.createExportDeclaration(void 0, !1, Me.createNamedExports([Me.createExportSpecifier(!1, ZZ !== QZ ? QZ : void 0, ZZ)]), aZ), 0)
```

#### 398. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38345` → after: `L38345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38345) · [Before (L38345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38345)

```diff
-                       const Bt = Nt.declarations && nt(Nt.declarations, (tt => 179 === tt.kind ? tt : VF(tt) && vf(tt) ? nt(tt.arguments[2].properties, (tt => {
+                       const QZ = GZ.declarations && CZ(GZ.declarations, (ZZ => 179 === ZZ.kind ? ZZ : Pd(ZZ) && Oz(ZZ) ? CZ(ZZ.arguments[2].properties, (ZZ => {
```

#### 399. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38383` → after: `L38383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38383) · [Before (L38383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38383)

```diff
-                   return Kk.fail(`Unhandled class member kind! ${Nt.__debugFlags||Nt.flags}`)
+                   return oa.fail(`Unhandled class member kind! ${GZ.__debugFlags||GZ.flags}`)
```

#### 400. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L38437` → after: `L38437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR38437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L38437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/363.js#L38437) · [Before (L38437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/363.js#L38437)

```diff
-               function Xr(tt, Bt) {
+               function of(ZZ, QZ) {
```
