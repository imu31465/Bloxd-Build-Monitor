# Changed — Bundle Modifications Report (Part 026 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `26 / 82` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L72-L73` → after: `L1580-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1580-L1581) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L72-L73)

```diff
-       setTexture(xx, px) {
-         return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._textures[xx] = px, this
+       static set BaseDiffuseRoughnessTextureEnabled(PP) {
+         this._BaseDiffuseRoughnessTextureEnabled !== PP && (this._BaseDiffuseRoughnessTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L75-L76` → after: `L1583-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1583-L1584) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L75-L76)

```diff
-       setInternalTexture(xx, px) {
-         return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._internalTextures[xx] = px, this
+       static get DetailTextureEnabled() {
+         return this._DetailTextureEnabled
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L78-L79` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1586-L1587) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L78-L79)

```diff
-       removeTexture(xx) {
-         delete this._textures[xx]
+       static set DetailTextureEnabled(PP) {
+         this._DetailTextureEnabled !== PP && (this._DetailTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L81-L82` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1589-L1590) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L81-L82)

```diff
-       setTextureArray(xx, px) {
-         return -1 === this._options.samplers.indexOf(xx) && this._options.samplers.push(xx), this._checkUniform(xx), this._textureArrays[xx] = px, this
+       static get DecalMapEnabled() {
+         return this._DecalMapEnabled
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L84-L85` → after: `L1592-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1592-L1593) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L84-L85)

```diff
-       setExternalTexture(xx, px) {
-         return -1 === this._options.externalTextures.indexOf(xx) && this._options.externalTextures.push(xx), this._externalTextures[xx] = px, this
+       static set DecalMapEnabled(PP) {
+         this._DecalMapEnabled !== PP && (this._DecalMapEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L87-L88` → after: `L1595-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1595-L1596) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L87-L88)

```diff
-       setFloat(xx, px) {
-         return this._checkUniform(xx), this._floats[xx] = px, this
+       static get AmbientTextureEnabled() {
+         return this._AmbientTextureEnabled
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L90-L91` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1598-L1599) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L90-L91)

```diff
-       setInt(xx, px) {
-         return this._checkUniform(xx), this._ints[xx] = px, this
+       static set AmbientTextureEnabled(PP) {
+         this._AmbientTextureEnabled !== PP && (this._AmbientTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L93-L94` → after: `L1601-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1601-L1602) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L93-L94)

```diff
-       setUInt(xx, px) {
-         return this._checkUniform(xx), this._uints[xx] = px, this
+       static get OpacityTextureEnabled() {
+         return this._OpacityTextureEnabled
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L96-L97` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1604-L1605) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L96-L97)

```diff
-       setFloats(xx, px) {
-         return this._checkUniform(xx), this._floatsArrays[xx] = px, this
+       static set OpacityTextureEnabled(PP) {
+         this._OpacityTextureEnabled !== PP && (this._OpacityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L99-L100` → after: `L1607-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1607-L1608) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L99-L100)

```diff
-       setColor3(xx, px) {
-         return this._checkUniform(xx), this._colors3[xx] = px, this
+       static get ReflectionTextureEnabled() {
+         return this._ReflectionTextureEnabled
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L102-L103` → after: `L1610-L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1610-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1610-L1611) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L102-L103)

```diff
-       setColor3Array(xx, px) {
-         return this._checkUniform(xx), this._colors3Arrays[xx] = px.reduce(((xx, px) => (xx.push(px.r, px.g, px.b), xx)), []), this
+       static set ReflectionTextureEnabled(PP) {
+         this._ReflectionTextureEnabled !== PP && (this._ReflectionTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L105-L106` → after: `L1613-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1613-L1614) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L105-L106)

```diff
-       setColor4(xx, px) {
-         return this._checkUniform(xx), this._colors4[xx] = px, this
+       static get EmissiveTextureEnabled() {
+         return this._EmissiveTextureEnabled
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L108-L109` → after: `L1616-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1616-L1617) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L108-L109)

```diff
-       setColor4Array(xx, px) {
-         return this._checkUniform(xx), this._colors4Arrays[xx] = px.reduce(((xx, px) => (xx.push(px.r, px.g, px.b, px.a), xx)), []), this
+       static set EmissiveTextureEnabled(PP) {
+         this._EmissiveTextureEnabled !== PP && (this._EmissiveTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L111-L112` → after: `L1619-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1619-L1620) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L111-L112)

```diff
-       setVector2(xx, px) {
-         return this._checkUniform(xx), this._vectors2[xx] = px, this
+       static get SpecularTextureEnabled() {
+         return this._SpecularTextureEnabled
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L114-L115` → after: `L1622-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1622-L1623) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L114-L115)

```diff
-       setVector3(xx, px) {
-         return this._checkUniform(xx), this._vectors3[xx] = px, this
+       static set SpecularTextureEnabled(PP) {
+         this._SpecularTextureEnabled !== PP && (this._SpecularTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 23. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L117-L118` → after: `L1625-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1625-L1626) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L117-L118)

```diff
-       setVector4(xx, px) {
-         return this._checkUniform(xx), this._vectors4[xx] = px, this
+       static get BumpTextureEnabled() {
+         return this._BumpTextureEnabled
```

#### 24. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L120-L121` → after: `L1628-L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1628-L1629) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L120-L121)

```diff
-       setQuaternion(xx, px) {
-         return this._checkUniform(xx), this._quaternions[xx] = px, this
+       static set BumpTextureEnabled(PP) {
+         this._BumpTextureEnabled !== PP && (this._BumpTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 25. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L123-L124` → after: `L1631-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1631-L1632) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L123-L124)

```diff
-       setQuaternionArray(xx, px) {
-         return this._checkUniform(xx), this._quaternionsArrays[xx] = px.reduce(((xx, px) => (px.toArray(xx, xx.length), xx)), []), this
+       static get LightmapTextureEnabled() {
+         return this._LightmapTextureEnabled
```

#### 26. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L126-L127` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1634-L1635) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L126-L127)

```diff
-       setMatrix(xx, px) {
-         return this._checkUniform(xx), this._matrices[xx] = px, this
+       static set LightmapTextureEnabled(PP) {
+         this._LightmapTextureEnabled !== PP && (this._LightmapTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 27. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L129-L135` → after: `L1637-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1637-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1637-L1656) · [Before (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L129-L135)

```diff
-       setMatrices(xx, px) {
-         this._checkUniform(xx);
-         const gx = new Float32Array(16 * px.length);
-         for (let Zx = 0; Zx < px.length; Zx++) {
-           px[Zx].copyToArray(gx, 16 * Zx)
-         }
-         return this._matrixArrays[xx] = gx, this
+       static get RefractionTextureEnabled() {
+         return this._RefractionTextureEnabled
+       }
+       static set RefractionTextureEnabled(PP) {
+         this._RefractionTextureEnabled !== PP && (this._RefractionTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get ColorGradingTextureEnabled() {
+         return this._ColorGradingTextureEnabled
+       }
+       static set ColorGradingTextureEnabled(PP) {
+         this._ColorGradingTextureEnabled !== PP && (this._ColorGradingTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get FresnelEnabled() {
+         return this._FresnelEnabled
+       }
+       static set FresnelEnabled(PP) {
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L137-L138` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1658-L1659) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L137-L138)

```diff
-       setMatrix3x3(xx, px) {
-         return this._checkUniform(xx), this._matrices3x3[xx] = px, this
+       static set ClearCoatTextureEnabled(PP) {
+         this._ClearCoatTextureEnabled !== PP && (this._ClearCoatTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 29. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L140-L141` → after: `L1661-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1661-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1661-L1662) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L140-L141)

```diff
-       setMatrix2x2(xx, px) {
-         return this._checkUniform(xx), this._matrices2x2[xx] = px, this
+       static get ClearCoatBumpTextureEnabled() {
+         return this._ClearCoatBumpTextureEnabled
```

#### 30. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L143-L144` → after: `L1664-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1664-L1665) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L143-L144)

```diff
-       setArray2(xx, px) {
-         return this._checkUniform(xx), this._vectors2Arrays[xx] = px, this
+       static set ClearCoatBumpTextureEnabled(PP) {
+         this._ClearCoatBumpTextureEnabled !== PP && (this._ClearCoatBumpTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 31. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L146-L147` → after: `L1667-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1667-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1667-L1668) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L146-L147)

```diff
-       setArray3(xx, px) {
-         return this._checkUniform(xx), this._vectors3Arrays[xx] = px, this
+       static get ClearCoatTintTextureEnabled() {
+         return this._ClearCoatTintTextureEnabled
```

#### 32. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L149-L150` → after: `L1670-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1670-L1671) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L149-L150)

```diff
-       setArray4(xx, px) {
-         return this._checkUniform(xx), this._vectors4Arrays[xx] = px, this
+       static set ClearCoatTintTextureEnabled(PP) {
+         this._ClearCoatTintTextureEnabled !== PP && (this._ClearCoatTintTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 33. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L152-L153` → after: `L1673-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1673-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1673-L1674) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L152-L153)

```diff
-       setUniformBuffer(xx, px) {
-         return -1 === this._options.uniformBuffers.indexOf(xx) && this._options.uniformBuffers.push(xx), this._uniformBuffers[xx] = px, this
+       static get SheenTextureEnabled() {
+         return this._SheenTextureEnabled
```

#### 34. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L155-L156` → after: `L1676-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1676-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1676-L1677) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L155-L156)

```diff
-       setTextureSampler(xx, px) {
-         return -1 === this._options.samplerObjects.indexOf(xx) && this._options.samplerObjects.push(xx), this._textureSamplers[xx] = px, this
+       static set SheenTextureEnabled(PP) {
+         this._SheenTextureEnabled !== PP && (this._SheenTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 35. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L158-L159` → after: `L1679-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1679-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1679-L1680) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L158-L159)

```diff
-       setStorageBuffer(xx, px) {
-         return -1 === this._options.storageBuffers.indexOf(xx) && this._options.storageBuffers.push(xx), this._storageBuffers[xx] = px, this
+       static get AnisotropicTextureEnabled() {
+         return this._AnisotropicTextureEnabled
```

#### 36. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L161-L164` → after: `L1682-L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1682-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1682-L1683) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L161-L164)

```diff
-       setDefine(xx, px) {
-         const gx = xx.trimEnd() + " ",
-           Zx = this.options.defines.findIndex((px => px === xx || px.startsWith(gx)));
-         return Zx >= 0 && this.options.defines.splice(Zx, 1), ("boolean" !== typeof px || px) && this.options.defines.push(gx + px), this
+       static set AnisotropicTextureEnabled(PP) {
+         this._AnisotropicTextureEnabled !== PP && (this._AnisotropicTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
```

#### 37. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L166-L167` → after: `L1685-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1685-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1685-L1686) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L166-L167)

```diff
-       isReadyForSubMesh(xx, px, gx) {
-         return this.isReady(xx, gx, px)
+       static get ThicknessTextureEnabled() {
+         return this._ThicknessTextureEnabled
```

#### 38. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L169-L173` → after: `L1688-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1688-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1688-L1829) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L169-L173)

```diff
-       isReady(xx, px, gx) {
-         const Zx = gx && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const xx = Zx ? gx._drawWrapper : this._drawWrapper;
-           if (xx.effect && xx._wasPreviouslyReady && xx._wasPreviouslyUsingInstances === px) return !0
+       static set ThicknessTextureEnabled(PP) {
+         this._ThicknessTextureEnabled !== PP && (this._ThicknessTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get RefractionIntensityTextureEnabled() {
+         return this._ThicknessTextureEnabled
+       }
+       static set RefractionIntensityTextureEnabled(PP) {
+         this._RefractionIntensityTextureEnabled !== PP && (this._RefractionIntensityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get TranslucencyIntensityTextureEnabled() {
+         return this._TranslucencyIntensityTextureEnabled
+       }
+       static set TranslucencyIntensityTextureEnabled(PP) {
+         this._TranslucencyIntensityTextureEnabled !== PP && (this._TranslucencyIntensityTextureEnabled = PP, AP.d.MarkAllMaterialsAsDirty(1))
+       }
+       static get TranslucencyColorTextureEnabled() {
+ ... (126 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L198-L322` → after: `L1832-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1832-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1832-L1833) · [Before (L198-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L198-L322)

```diff
-           const px = -1 !== zx.indexOf("#define UV1"),
-             gx = -1 !== zx.indexOf("#define UV2"),
-             Zx = -1 !== zx.indexOf("#define TANGENT"),
-             Px = -1 !== zx.indexOf("#define NORMAL"),
-             Ux = -1 !== zx.indexOf("#define VERTEXCOLOR");
-           Yx = (0, wx.R)(qx, zx, kx, xx, !0, Px, Zx, px, gx, Ux), qx.isUsingTextureForTargets && (-1 === cx.indexOf("morphTargetTextureIndices") && cx.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
-         } else zx.push("#define NUM_MORPH_INFLUENCERS 0");
-         if (xx) {
-           const gx = xx.bakedVertexAnimationManager;
-           gx && gx.isEnabled && (zx.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === cx.indexOf("bakedVertexAnimationSettings") && cx.push("bakedVertexAnimationSettings"), -1 === cx.indexOf("bakedVertexAnimationTextureSizeInverted") && cx.push("bakedVertexAnimationTextureSi … [truncated]
-         }
-         for (const Px in this._textures)
-           if (!this._textures[Px].isReady()) return !1;
-         for (const Px in this._internalTextures)
-           if (!this._internalTextures[Px].isReady) return !1;
-         xx && this.needAlphaTestingForMesh(xx) && zx.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, ax.d)(cx), (0, ax.m)(this, Ux, zx)), Ux.fogEnabled && xx?.applyFog && Ux.fogMode !== Px.d.FOGMODE_NONE && (zx.push("#define FOG"), -1 === cx.indexOf("view") & … [truncated]
- ... (109 more removed lines; see GitHub link above)
+           const PP = fP.getSize().width;
+           RP.updateFloat2("vReflectionFilteringInfo", PP, Math.log2(PP))
```

#### 40. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L324` → after: `L1835-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1835-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1835-L1854) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L324)

```diff
-         this._afterBind(px, Ux, Zx)
+         if (IP && !JP.USEIRRADIANCEMAP) {
+           const PP = fP.sphericalPolynomial;
+           if (JP.USESPHERICALFROMREFLECTIONMAP && PP)
+             if (JP.SPHERICAL_HARMONICS) {
+               const JP = PP.preScaledHarmonics;
+               RP.updateVector3("vSphericalL00", JP.l00), RP.updateVector3("vSphericalL1_1", JP.l1_1), RP.updateVector3("vSphericalL10", JP.l10), RP.updateVector3("vSphericalL11", JP.l11), RP.updateVector3("vSphericalL2_2", JP.l2_2), RP.updateVector3("vSphericalL2_1", JP.l2_1), RP … [truncated]
+             } else RP.updateFloat3("vSphericalX", PP.x.x, PP.x.y, PP.x.z), RP.updateFloat3("vSphericalY", PP.y.x, PP.y.y, PP.y.z), RP.updateFloat3("vSphericalZ", PP.z.x, PP.z.y, PP.z.z), RP.updateFloat3("vSphericalXX_ZZ", PP.xx.x - PP.zz.x, PP.xx.y - PP.zz.y, PP.xx.z - PP.zz.z),  … [truncated]
+         } else wP && JP.USEIRRADIANCEMAP && JP.USE_IRRADIANCE_DOMINANT_DIRECTION && fP.irradianceTexture && RP.updateVector3("vReflectionDominantDirection", fP.irradianceTexture._dominantDirection);
+         SP && RP.updateFloat3("vReflectionMicrosurfaceInfos", fP.getSize().width, fP.lodGenerationScale, fP.lodGenerationOffset)
+       }
+       gP && RP.updateColor3("vReflectionColor", AP)
+     }
+ 
+     function LP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L326-L331` → after: `L1856-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1856-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1856-L1880) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L326-L331)

```diff
-       getActiveTextures() {
-         const xx = super.getActiveTextures();
-         for (const px in this._textures) xx.push(this._textures[px]);
-         for (const px in this._textureArrays) {
-           const gx = this._textureArrays[px];
-           for (let px = 0; px < gx.length; px++) xx.push(gx[px])
+     }
+ 
+     function HP(PP, JP, RP) {
+       JP._needUVs = !0, JP[RP] = !0, PP.optimizeUVAllocation && PP.getTextureMatrix().isIdentityAs3x2() ? (JP[RP + "DIRECTUV"] = PP.coordinatesIndex + 1, JP["MAINUV" + (PP.coordinatesIndex + 1)] = !0) : JP[RP + "DIRECTUV"] = 0
+     }
+ 
+     function ZP(PP, JP, RP) {
+       const AP = PP.getTextureMatrix();
+       JP.fAP(RP + "Matrix", AP)
+     }
+ 
+     function nP(PP, JP, RP) {
+       RP.BAKED_VERTEX_ANIMATION_TEXTURE && RP.INSTANCES && PP.push("bakedVertexAnimationSettingsInstanced")
+     }
+ 
+     function DP(PP, JP, RP) {
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L335-L389` → after: `L1883-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1883-L1896) · [Before (L335-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L335-L389)

```diff
-       hasTexture(xx) {
-         if (super.hasTexture(xx)) return !0;
-         for (const gx in this._textures)
-           if (this._textures[gx] === xx) return !0;
-         const px = xx.getInternalTexture();
-         for (const gx in this._internalTextures)
-           if (this._internalTextures[gx] === px) return !0;
-         for (const gx in this._textureArrays) {
-           const px = this._textureArrays[gx];
-           for (let gx = 0; gx < px.length; gx++)
-             if (px[gx] === xx) return !0
-         }
-         return !1
-       }
-       clone(xx) {
-         const px = Zx.e.Clone((() => new cx(xx, this.pG(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
- ... (39 more removed lines; see GitHub link above)
+     }
+ 
+     function TP(PP, JP, RP, AP, fP) {
+       let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       PP._bindLight(JP, RP, AP, fP, sP)
+     }
+     const hP = 4,
+       aP = new WeakMap;
+ 
+     function YP(PP, JP, RP, AP) {
+       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const sP = Math.min(JP.lightSources.length, fP);
+       for (let SP = 0; SP < sP; SP++) {
+         TP(JP.lightSources[SP], SP, PP, RP, "boolean" === typeof AP ? AP : AP.SPECULARTERM, JP.receiveShadows)
```

#### 43. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L391` → after: `L1898-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L1898-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L1898-L2029) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L391)

```diff
-       dispose(xx, px, gx) {
+     }
+ 
+     function iP(PP, JP, RP, AP) {
+       RP.NUM_BONE_INFLUENCERS > 0 && (AP.addCPUSkinningFallback(0, JP), PP.push("matricesIndices"), PP.push("matricesWeights"), RP.NUM_BONE_INFLUENCERS > 4 && (PP.push("matricesIndicesExtra"), PP.push("matricesWeightsExtra")))
+     }
+ 
+     function WP(PP, JP) {
+       (JP.INSTANCES || JP.THIN_INSTANCES) && yP(PP, !!JP.PREPASS_VELOCITY), JP.INSTANCESCOLOR && PP.push("instanceColor")
+     }
+ 
+     function mP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         fP = 0;
+       for (let sP = 0; sP < RP && PP["LIGHT" + sP]; sP++) sP > 0 && (fP = AP + sP, JP.addFallback(fP, "LIGHT" + sP)), PP.SHADOWS || (PP["SHADOW" + sP] && JP.addFallback(AP, "SHADOW" + sP), PP["SHADOWPCF" + sP] && JP.addFallback(AP, "SHADOWPCF" + sP), PP["SHADOWPCSS" + sP] && JP.a … [truncated]
+       return fP
+ ... (116 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L393-L399` → after: `L2031-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2031-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2031-L2032) · [Before (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L393-L399)

```diff
-           let xx;
-           for (xx in this._textures) this._textures[xx].dispose();
-           for (xx in this._internalTextures) this._internalTextures[xx].dispose();
-           for (xx in this._textureArrays) {
-             const px = this._textureArrays[xx];
-             for (let xx = 0; xx < px.length; xx++) px[xx].dispose()
-           }
+           const PP = JP.getShadowMap();
+           PP && PP.renderList && PP.renderList.length > 0 && (GP.shadowEnabled = !0, JP.prepareDefines(fP, AP))
```

#### 45. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L403-L447` → after: `L2035-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2035-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2035-L2109) · [Before (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L403-L447)

```diff
-       serialize() {
-         const xx = Zx.e.Serialize(this);
-         let px;
-         for (px in xx.customType = "BABYLON.ShaderMaterial", xx.uniqueId = this.uniqueId, xx.options = this._options, xx.shaderPath = this._shaderPath, xx.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, xx.stencil = this.stencil.serialize(), xx.textures = {}, this._texture … [truncated]
-         for (px in xx.textureArrays = {}, this._textureArrays) {
-           xx.textureArrays[px] = [];
-           const gx = this._textureArrays[px];
-           for (let Zx = 0; Zx < gx.length; Zx++) xx.textureArrays[px].push(gx[Zx].serialize())
-         }
-         for (px in xx.ints = {}, this._ints) xx.ints[px] = this._ints[px];
-         for (px in xx.uints = {}, this._uints) xx.uints[px] = this._uints[px];
-         for (px in xx.floats = {}, this._floats) xx.floats[px] = this._floats[px];
-         for (px in xx.floatsArrays = {}, this._floatsArrays) xx.floatsArrays[px] = this._floatsArrays[px];
-         for (px in xx.colors3 = {}, this._colors3) {
-           const gx = this._colors3[px];
-           xx.colors3[px] = [gx.r, gx.g, gx.b]
- ... (29 more removed lines; see GitHub link above)
+       RP.lightmapMode != sP.b.LIGHTMAP_DEFAULT ? (GP.lightmapMode = !0, fP["LIGHTMAPEXCLUDED" + AP] = !0, fP["LIGHTMAPNOSPECULAR" + AP] = RP.lightmapMode == sP.b.LIGHTMAP_SHADOWSONLY) : (fP["LIGHTMAPEXCLUDED" + AP] = !1, fP["LIGHTMAPNOSPECULAR" + AP] = !1)
+     }
+ 
+     function cP(PP, JP, RP, AP, fP) {
+       let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         lP = function(PP, JP) {
+           let RP = !1;
+           if (PP.activeCamera) {
+             const AP = JP.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               fP = JP.CAMERA_PERSPECTIVE ? 1 : 0,
+               sP = 1 === PP.activeCamera.mode ? 1 : 0,
+               SP = 0 === PP.activeCamera.mode ? 1 : 0;
+             (AP ^ sP || fP ^ SP) && (JP.CAMERA_ORTHOGRAPHIC = 1 === sP, JP.CAMERA_PERSPECTIVE = 1 === SP, RP = !0)
+           }
+           return RP
+ ... (59 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L452-L471` → after: `L2114-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2114-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2114-L2178) · [Before (L452-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L452-L471)

```diff
-       const Px = Zx.e.Parse((() => new cx(xx.name, px, xx.shaderPath, xx.options, xx.storeEffectOnSubMeshes)), xx, px, gx);
-       let bx;
-       for (bx in xx.stencil && Px.stencil.parse(xx.stencil, px, gx), xx.textures) Px.setTexture(bx, Fx.e.Parse(xx.textures[bx], px, gx));
-       for (bx in xx.textureArrays) {
-         const Zx = xx.textureArrays[bx],
-           Ux = [];
-         for (let xx = 0; xx < Zx.length; xx++) Ux.push(Fx.e.Parse(Zx[xx], px, gx));
-         Px.setTextureArray(bx, Ux)
-       }
-       for (bx in xx.ints) Px.setInt(bx, xx.ints[bx]);
-       for (bx in xx.uints) Px.setUInt(bx, xx.uints[bx]);
-       for (bx in xx.floats) Px.setFloat(bx, xx.floats[bx]);
-       for (bx in xx.floatsArrays) Px.setFloats(bx, xx.floatsArrays[bx]);
-       for (bx in xx.colors3) {
-         const px = xx.colors3[bx];
-         Px.setColor3(bx, {
- ... (4 more removed lines; see GitHub link above)
+       const AP = JP.ORDER_INDEPENDENT_TRANSPARENCY,
+         fP = JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       JP.ORDER_INDEPENDENT_TRANSPARENCY = PP.useOrderIndependentTransparency && RP, JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !PP.Ky().getCaps().textureFloatLinearFiltering, AP === JP.ORDER_INDEPENDENT_TRANSPARENCY && fP === JP.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || JP.markAsU … [truncated]
+     }
+ 
+     function QP(PP, JP, RP) {
+       const AP = JP.PREPASS;
+       if (!JP._arePrePassDirty) return;
+       const fP = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+ ... (49 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L473-L488` → after: `L2180-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2180-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2180-L2228) · [Before (L473-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L473-L488)

```diff
-       for (bx in xx.colors3Arrays) {
-         const px = xx.colors3Arrays[bx].reduce(((xx, px, gx) => (gx % 3 === 0 ? xx.push([px]) : xx[xx.length - 1].push(px), xx)), []).map((xx => ({
-           r: xx[0],
-           g: xx[1],
-           b: xx[2]
-         })));
-         Px.setColor3Array(bx, px)
-       }
-       for (bx in xx.colors4) {
-         const px = xx.colors4[bx];
-         Px.setColor4(bx, {
-           r: px[0],
-           g: px[1],
-           b: px[2],
-           a: px[3]
-         })
+       JP.PREPASS != AP && (JP.markAsUnprocessed(), JP.markAsImageProcessingDirty())
+     }
+ 
+     function CP(PP, JP, RP, AP) {
+       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         wP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       fP && fP.push("Light" + PP), sP || (JP.push("vLightData" + PP, "vLightDiffuse" + PP, "vLightSpecular" + PP, "vLightDirection" + PP, "vLightWidth" + PP, "vLightHeight" + PP, "vLightFalloff" + PP, "vLightGround" + PP, "vSliceData" + PP, "vSliceRanges" + PP, "lightMatrix" + PP … [truncated]
+     }
+ 
+     function MP(PP, JP, RP) {
+       const AP = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       RP && AP.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L490-L504` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2230-L2231) · [Before (L490-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L490-L504)

```diff
-       for (bx in xx.colors4Arrays) {
-         const px = xx.colors4Arrays[bx].reduce(((xx, px, gx) => (gx % 4 === 0 ? xx.push([px]) : xx[xx.length - 1].push(px), xx)), []).map((xx => ({
-           r: xx[0],
-           g: xx[1],
-           b: xx[2],
-           a: xx[3]
-         })));
-         Px.setColor4Array(bx, px)
-       }
-       for (bx in xx.vectors2) {
-         const px = xx.vectors2[bx];
-         Px.setVector2(bx, {
-           x: px[0],
-           y: px[1]
-         })
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```

#### 49. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L506-L512` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2233-L2234) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L506-L512)

```diff
-       for (bx in xx.vectors3) {
-         const px = xx.vectors3[bx];
-         Px.setVector3(bx, {
-           x: px[0],
-           y: px[1],
-           z: px[2]
-         })
+       isReady(PP, JP) {
+         return !!PP && (!this._storeEffectOnSubMeshes || (!PP.wW || 0 === PP.wW.length || this.isReadyForSubMesh(PP, PP.wW[0], JP)))
```

#### 50. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L514-L521` → after: `L2236-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2236-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2236-L2295) · [Before (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L514-L521)

```diff
-       for (bx in xx.vectors4) {
-         const px = xx.vectors4[bx];
-         Px.setVector4(bx, {
-           x: px[0],
-           y: px[1],
-           z: px[2],
-           w: px[3]
-         })
+       _isReadyForSubMesh(PP) {
+         const JP = PP.materialDefines;
+         return !(this.checkReadyOnEveryCall || !PP.effect || !JP || JP._renderId !== this.YM().getRenderId())
+       }
+       bindOnlyWorldMatrix(PP) {
+         this._activeEffect.setMatrix("world", PP)
+       }
+       bindOnlyNormalMatrix(PP) {
+         this._activeEffect.setMatrix("normalMatrix", PP)
+       }
+       bind(PP, JP) {
+         JP && this.bindForSubMesh(PP, JP, JP.wW[0])
+       }
+       _afterBind(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L535-L545` → after: `L2299-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2299-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2299-L2303) · [Before (L535-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L535-L545)

```diff
-     async function dx(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       return await new Promise(((Px, Ux) => {
-         const bx = new zx.d;
-         bx.addEventListener("readystatechange", (() => {
-           if (4 == bx.readyState)
-             if (200 == bx.status) {
-               const px = vx(JSON.parse(bx.responseText), gx || sx.b.LastCreatedScene, Zx);
-               xx && (px.name = xx), Px(px)
-             } else Ux("Unable to load the ShaderMaterial")
-         })), bx.open("GET", px), bx.send()
+ 
+     function sP(PP, JP) {
+       JP.forEach(((JP, RP) => {
+         const AP = `vp_${RP}_info`;
+         PP.setFloat4(AP, JP.offset, JP.stride, JP.type, JP.normalized ? 1 : 0)
```

#### 52. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L548-L561` → after: `L2306-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2306-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2306-L2378) · [Before (L548-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L548-L561)

```diff
-     async function Yx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const Zx = this?.SnippetUrl ?? cx.SnippetUrl;
-       return await new Promise(((Px, Ux) => {
-         const bx = new zx.d;
-         bx.addEventListener("readystatechange", (() => {
-           if (4 == bx.readyState)
-             if (200 == bx.status) {
-               const Zx = JSON.parse(JSON.parse(bx.responseText).jsonPayload),
-                 Ux = vx(JSON.parse(Zx.shaderMaterial), px || sx.b.LastCreatedScene, gx);
-               Ux.snippetId = xx, Px(Ux)
-             } else Ux("Unable to load the snippet " + xx)
-         })), bx.open("GET", Zx + "/" + xx.replace(/#/g, "/")), bx.send()
-       }))
+   },
+   44867: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => GP,
+       g: () => lP
+     });
+     var AP = RP(44547),
+       fP = RP(40968),
+       sP = RP(44553);
+     let SP = (() => {
+       var PP;
+       let JP, RP, fP = [];
+       return PP = class {
+         static extractMinAndMaxIndexed(PP, JP, RP, AP, fP, sP) {
+           for (let SP = RP; SP < RP + AP; SP++) {
+             const RP = 3 * JP[SP],
+ ... (57 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L567-L568` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/332.js#L2381-L2389) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/332.js#L567-L568)

```diff
-     function nx() {
-       hx || (hx = !0, cx.Parse = vx, cx.ParseFromFileAsync = dx, cx.ParseFromSnippetAsync = Yx, cx.CreateFromSnippetAsync = qx, (0, lx.f)("BABYLON.ShaderMaterial", cx))
+     function lP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         sP = arguments.length > 4 ? arguments[4] : void 0;
+       const GP = new fP.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         lP = new fP.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return sP || (sP = 3), SP.extractMinAndMax(PP, JP, RP, sP, GP, lP), AP && (GP.x -= GP.x * AP.x + AP.y, GP.y -= GP.y * AP.x + AP.y, GP.z -= GP.z * AP.x + AP.y, lP.x += lP.x * AP.x + AP.y, lP.y += lP.y * AP.x + AP.y, lP.z += lP.z * AP.x + AP.y), {
+         minimum: GP,
+         maximum: lP
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   44583: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Wg
+   57651: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L74` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L8-L20) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L8-L74)

```diff
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px);
-     const bx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Fx = 3e3;
- 
-     function fx(xx) {
-       return xx.down && xx.inPlay && !xx.bound
-     }
- 
-     function zx(xx, px) {
-       let gx = 0,
-         Zx = xx.length;
-       for (; gx < Zx;) {
-         const Px = gx + Zx >> 1;
-         xx[Px].atMs <= px ? gx = Px + 1 : Zx = Px
- ... (51 more removed lines; see GitHub link above)
+     class AP {}
+     AP.AUTOSAMPLERSUFFIX = "Sampler", AP.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", AP.ALPHA_DISABLE = 0, AP.ALPHA_ADD = 1, AP.ALPHA_COMBINE = 2, AP.ALPHA_SUBTRACT = 3, AP.ALPHA_MULTIPLY = 4, AP.ALPHA_MAXIMIZED = 5, AP.ALPHA_ONEONE = 6, AP.ALPHA_PREMULTIPLIED = 7, AP.ALPH … [truncated]
+   },
+   57625: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => lP
+     });
+     var AP = RP(44547),
+       fP = RP(44553),
+       sP = RP(40968),
+       SP = RP(44813),
+       GP = RP(44771);
+     let lP = (() => {
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L76-L365` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L22) · [Before (L76-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L76-L365)

```diff
-       const gx = ax[xx];
-       if (void 0 !== gx) return gx;
-       const Zx = null !== (px = /^(?:Key|Digit)(.)$/.exec(xx)) && void 0 !== px ? px : /^Numpad(.+)$/.exec(xx);
-       return null !== Zx ? xx.startsWith("Numpad") ? `Num ${Zx[1]}` : Zx[1] : xx
-     }
-     const Nx = 250,
-       lx = 60;
-     var Ix = gx(1526);
-     const cx = 6;
- 
-     function vx(xx) {
-       const px = Math.max(0, Math.floor(xx / 1e3)),
-         gx = Math.floor(px / 3600),
-         Zx = Math.floor(px % 3600 / 60),
-         Px = String(px % 60).padStart(2, "0");
-       return gx > 0 ? `${gx}:${String(Zx).padStart(2,"0")}:${Px}` : `${Zx}:${Px}`
- ... (274 more removed lines; see GitHub link above)
+       let JP, RP, lP, wP, IP = SP.d,
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L367-L393` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L24-L26) · [Before (L367-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L367-L393)

```diff
-       for (const Zx of px) {
-         const xx = gx.at(-1);
-         void 0 !== xx && Zx.startMs <= xx.endMs ? xx.endMs = Math.max(xx.endMs, Zx.endMs) : gx.push({
-           ...Zx
-         })
-       }
-       return gx
-     }
-     class Qx {
-       constructor(xx) {
-         this.hI = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.hI = Jx(xx), this.positionStarts = [];
-         let px = 0;
-         for (const gx of this.hI) this.positionStarts.push(px), px += gx.endMs - gx.startMs;
-         this.durationMs = px
-       }
-       get startMs() {
- ... (11 more removed lines; see GitHub link above)
+       return PP = class extends IP {
+         constructor() {
+           super(...arguments), this._position = (0, AP.l)(this, gP), this._needProjectionMatrixCompute = !0, this._viewMatrix = sP.d.Identity(), this._projectionMatrix = sP.d.Identity()
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L395-L409` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L28-L29) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(xx) {
-         const px = Math.max(0, Math.min(this.durationMs, xx));
-         for (let gx = this.hI.length - 1; gx >= 0; gx--)
-           if (px >= this.positionStarts[gx]) return this.hI[gx].startMs + (px - this.positionStarts[gx]);
-         return this.startMs
-       }
-       contains(xx) {
-         return this.hI.some((px => xx >= px.startMs && xx < px.endMs))
-       }
-       nextPlayableTime(xx) {
-         for (const px of this.hI) {
-           if (xx < px.startMs) return px.startMs;
-           if (xx < px.endMs) return xx
+         _setPosition(PP) {
+           this._position = PP
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L411-L478` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L31-L32) · [Before (L411-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L411-L478)

```diff
-         return null
-       }
-     }
- 
-     function Kx(xx) {
-       return [...xx].sort(((xx, px) => xx.startMs - px.startMs))
-     }
- 
-     function Wx(xx, px) {
-       let gx = 1 / 0,
-         Zx = -1 / 0;
-       const Px = xx => {
-         gx = Math.min(gx, xx), Zx = Math.max(Zx, xx)
-       };
-       for (const Ux of [...xx.videoSegments, ...xx.telemetryChunks]) Px(Ux.startMs), Px(Ux.endMs);
-       for (const Ux of xx.domEvents) Px(px.toEpoch(Ux.timestamp));
- ... (52 more removed lines; see GitHub link above)
+         get position() {
+           return this._position
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L480-L494` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L34-L35) · [Before (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L480-L494)

```diff
-         this.samples.sort(((xx, px) => xx.domMs - px.domMs))
-       }
-       toEpoch(xx) {
-         return xx + this.offsetAtDom(xx)
-       }
-       toDom(xx) {
-         return xx - this.offsetAtDom(xx)
-       }
-       offsetAtDom(xx) {
-         var px, gx;
-         let Zx = 0,
-           Px = this.samples.length - 1;
-         for (; Zx < Px;) {
-           const px = Math.ceil((Zx + Px) / 2);
-           this.samples[px].domMs <= xx ? Zx = px : Px = px - 1
+         set position(PP) {
+           this._setPosition(PP)
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L496-L522` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L37-L38) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L496-L522)

```diff
-         return null !== (px = null === (gx = this.samples[Zx]) || void 0 === gx ? void 0 : gx.offsetMs) && void 0 !== px ? px : 0
-       }
-     }
-     const Mx = new Set([Dx.c.MouseMove, Dx.c.MouseInteraction, Dx.c.Scroll, Dx.c.Input, Dx.c.TouchMove, Dx.c.Drag]),
-       Gx = "bloxd-active",
-       Sx = "player_death",
-       ux = "error",
-       ix = {
-         $exception: "error",
-         [ux]: "error",
-         death: "death",
-         [Sx]: "death"
-       };
- 
-     function rx(xx, px, gx) {
-       return function(xx, px) {
- ... (11 more removed lines; see GitHub link above)
+         _setDirection(PP) {
+           this._direction = PP
```

#### 9. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L524-L532` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L40-L41) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L524-L532)

```diff
-         return gx
-       }(function(xx) {
-         const px = [];
-         for (const gx of xx) {
-           const xx = px.at(-1);
-           void 0 !== xx && gx.atMs - xx.endMs <= 5e3 ? xx.endMs = gx.atMs : px.push({
-             startMs: gx.atMs,
-             endMs: gx.atMs
-           })
+         get direction() {
+           return this._direction
```

#### 10. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L534-L594` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L43-L44) · [Before (L534-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L534-L594)

```diff
-         return px
-       }(xx), Jx([...px, ...gx])).filter((xx => xx.endMs - xx.startMs >= 1e3))
-     }
- 
-     function mx(xx) {
-       var px, gx, Zx;
-       return xx.type === Dx.b.IncrementalSnapshot ? Mx.has(null !== (gx = null === (Zx = xx.data) || void 0 === Zx ? void 0 : Zx.source) && void 0 !== gx ? gx : -1) : xx.type === Dx.b.Custom && (null === (px = xx.data) || void 0 === px ? void 0 : px.tag) === Gx
-     }
-     const Ex = {
-         [Dx.f.MouseDown]: "mouse",
-         [Dx.f.TouchStart]: "touch"
-       },
-       jx = {
-         [Dx.f.MouseUp]: "mouse",
-         [Dx.f.TouchEnd]: "touch",
-         [Dx.f.TouchCancel]: "touch"
- ... (45 more removed lines; see GitHub link above)
+         set direction(PP) {
+           this._setDirection(PP)
```

#### 11. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L596-L750` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L46-L47) · [Before (L596-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L596-L750)

```diff
-         mx(fx) && Zx.push({
-           startMs: xx,
-           endMs: xx
-         })
-       }
-       return Fx(1 / 0), Ux("mouse", 1 / 0), Ux("touch", 1 / 0), Zx.sort(((xx, px) => xx.startMs - px.startMs))
-     }
- 
-     function pp(xx, px) {
-       const gx = [];
-       for (const bx of xx)
-         if (bx.type === Dx.b.Custom) {
-           var Zx;
-           const xx = null === (Zx = bx.data) || void 0 === Zx ? void 0 : Zx.tag,
-             Px = void 0 === xx ? void 0 : ix[xx];
-           void 0 !== Px && gx.push({
- ... (139 more removed lines; see GitHub link above)
+         get shadowMinZ() {
+           return this._shadowMinZ
```

#### 12. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L752-L757` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L49-L50) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L752-L757)

```diff
-       }
-       replaceUrls(xx) {
-         this.urls.reset(zp(xx));
-         for (const px of this.chunks) {
-           const gx = xx.find((xx => xx.startMs === px.chunk.startMs && xx.endMs === px.chunk.endMs));
-           void 0 !== gx && (px.chunk = gx, "failed" === px.status && (px.status = "idle"))
+         set shadowMinZ(PP) {
+           this._shadowMinZ = PP, this.forceProjectionMatrixCompute()
```

#### 13. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L759-L977` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L52-L53) · [Before (L759-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L759-L977)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(xx) {
-         var px;
-         if (void 0 === xx.sequence) return null !== (px = xx.url) && void 0 !== px ? px : null;
-         const gx = this.urls.get(xx.sequence);
-         return "string" === typeof gx ? null : gx.url
-       }
-       startLoad(xx, px, gx) {
-         xx.status = "loading", xx.attempts++, this.loading++, gx(px).then((px => {
-           this.destroyed || (xx.status = "loaded", xx.telemetry = px, this.merge(), this.onLoaded())
-         })).catch((px => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${xx.chunk.startMs}-${xx.chunk.endMs}.`, px), xx.status = xx.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
- ... (203 more removed lines; see GitHub link above)
+         get shadowMaxZ() {
+           return this._shadowMaxZ
```

#### 14. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L979-L1004` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L55-L56) · [Before (L979-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L979-L1004)

```diff
-       }
-       settle(xx) {
-         const px = xx.iframe.contentDocument;
-         if (null === px || void 0 === px || !px.documentElement.classList.contains("rrweb-paused")) return;
-         const gx = xx.getMetaData().startTime + xx.getCurrentTime();
-         ! function(xx, px, gx, Zx) {
-           for (const Px of xx) {
-             const xx = Px.effect,
-               Ux = gx.get(px.getId(xx.target)),
-               bx = void 0 === Ux ? 1 / 0 : Zx - Ux,
-               Fx = Math.min(Math.max(bx, Number(Px.currentTime)), Number(xx.getComputedTiming().endTime));
-             Number.isFinite(Fx) && (Px.currentTime = Fx)
-           }
-         }(px.getAnimations(), xx.getMirror(), this.addedAt, gx)
-       }
-       record(xx) {
- ... (10 more removed lines; see GitHub link above)
+         set shadowMaxZ(PP) {
+           this._shadowMaxZ = PP, this.forceProjectionMatrixCompute()
```

#### 15. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1006-L1091` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L58-L59) · [Before (L1006-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1006-L1091)

```diff
-       }
-     }
-     const Np = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       lp = new Set(["srcset", "imagesrcset"]),
-       Ip = new Set(["to", "from", "by", "values"]),
-       cp = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       vp = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       dp = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       Yp = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       qp = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       hp = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       np = /^data:image\/(?!svg)/i,
-       op = "about:invalid";
- 
-     function Lp(xx, px) {
-       let {
- ... (70 more removed lines; see GitHub link above)
+         computeTransformedInformation() {
+           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = sP.s.Zero()), sP.s.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1093-L1144` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L61-L62) · [Before (L1093-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1093-L1144)

```diff
-         return Np.has(Zx) ? Lp(px, gx) ? px : null : "_csstext" === Zx ? ep(px, gx) : dp.test(px) ? Bp(px, gx) : px
-       }
-       if (Array.isArray(px)) return px.map((xx => Xp("", xx, gx)));
-       if (null !== px && "object" === typeof px) {
-         const Zx = "style" === xx.toLowerCase(),
-           Px = {};
-         for (const [xx, bx] of Object.entries(px)) Px[xx] = Xp(Zx ? "" : xx, bx, gx);
-         const {
-           id: Ux
-         } = Px;
-         if ("number" === typeof Ux && gx.styleTextIds.has(Ux))
-           for (const xx of ["textContent", "value"]) {
-             const px = Px[xx];
-             "string" === typeof px && (Px[xx] = ep(px, gx))
-           }
-         return Px
- ... (36 more removed lines; see GitHub link above)
+         getDepthScale() {
+           return 50
```

#### 17. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1146-L1160` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L64-L65) · [Before (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1146-L1160)

```diff
-         of gx) "number" === typeof Ux && px.has(Ux) && Zx.add(Px);
-       return Zx
-     }
-     const Jp = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
+         getShadowDirection(PP) {
+           return this.transformedDirection ? this.transformedDirection : this.direction
```

#### 18. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1162-L1422` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L67-L68) · [Before (L1162-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1162-L1422)

```diff
-       },
-       Qp = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       Kp = "(min-width: 0px)",
-       Wp = "(not (min-width: 0px))",
-       tp = /@media\b[^{;]*/gi,
-       Op = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       Vp = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       Mp = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function Gp(xx) {
-       const px = xx.attributes,
- ... (245 more removed lines; see GitHub link above)
+         getAbsolutePosition() {
+           return this.transformedPosition ? this.transformedPosition : this.position
```

#### 19. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1424-L1522` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L70-L71) · [Before (L1424-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1424-L1522)

```diff
-       })()))), Zx.slice(0, Px)
-     }
- 
-     function gg(xx) {
-       const px = [];
-       let gx = 0;
-       for (const kx of xx) px.push(gx), gx += kx.byteLength;
-       let Zx = 0;
-       const Px = gx => {
-           for (; px[Zx] > gx;) Zx--;
-           for (; Zx + 1 < px.length && px[Zx + 1] <= gx;) Zx++;
-           return xx[Zx][gx - px[Zx]]
-         },
-         Ux = xx => Px(xx) * 2 ** 24 + 65536 * Px(xx + 1) + 256 * Px(xx + 2) + Px(xx + 3);
-       let bx = 0,
-         Fx = !1,
- ... (83 more removed lines; see GitHub link above)
+         setDirectionToTarget(PP) {
+           return this.direction = sP.s.Normalize(PP.subtract(this.position)), this.direction
```

#### 20. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1524-L1559` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L73-L77) · [Before (L1524-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1524-L1559)

```diff
-       }
-       return null
-     }
- 
-     function fg(xx, px) {
-       return (px - xx.startMs) / 1e3
-     }
- 
-     function zg(xx) {
-       return Math.max(.4, .1 * xx)
-     }
- 
-     function kg(xx) {
-       return Math.max(.0625, Math.min(16, xx))
-     }
-     class sg {
- ... (20 more removed lines; see GitHub link above)
+         getRotation() {
+           this.direction.normalize();
+           const PP = sP.s.Cross(this.direction, GP.c.Y),
+             JP = sP.s.Cross(PP, this.direction);
+           return sP.s.RotationFromAxis(PP, JP, this.direction)
```

#### 21. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1561-L1589` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L79-L80) · [Before (L1561-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1561-L1589)

```diff
-       }
-       failedAt(xx) {
-         const px = Fg(this.segments, xx);
-         return null !== px && this.failed.has(px.sequence)
-       }
-       replaceSegments(xx, px) {
-         for (const gx of this.slots.values()) this.release(gx);
-         this.slots.clear(), this.failed.clear(), this.segments = bg(xx), this.segmentUrls.reset(this.segments), this.still = px
-       }
-       update(xx) {
-         var px, gx;
-         this.segmentUrls.update(this.segments, xx, this.clock.speed);
-         const Zx = Fg(this.segments, xx),
-           Px = function(xx, px) {
-             const gx = xx.find((xx => xx.startMs > px));
-             return void 0 === gx ? null : gx.startMs - px <= ("parts" in gx ? 15e3 : 8e3) ? gx : null
- ... (13 more removed lines; see GitHub link above)
+         needCube() {
+           return !1
```

#### 22. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1591-L1605` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L82-L83) · [Before (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: xx,
-           sumAbsDriftMs: px,
-           maxAbsDriftMs: gx,
-           withinOneFrame: Zx,
-           seeks: Px
-         } = this.stats;
-         return {
-           frames: xx,
-           meanAbsDriftMs: 0 === xx ? 0 : px / xx,
-           maxAbsDriftMs: gx,
-           withinOneFrame: 0 === xx ? 1 : Zx / xx,
-           seeks: Px
+         needProjectionMatrixCompute() {
+           return this._needProjectionMatrixCompute
```

#### 23. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1607-L1614` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L85-L86) · [Before (L1607-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1607-L1614)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         forceProjectionMatrixCompute() {
+           this._needProjectionMatrixCompute = !0
```

#### 24. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1617-L1618` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L187-L188) · [Before (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1617-L1618)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       update(PP) {
+         this.updateMipLevel(PP, 0)
```

#### 25. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1620-L1622` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L190-L191) · [Before (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1620-L1622)

```diff
-       destroy() {
-         for (const xx of this.slots.values()) this.release(xx);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       updateMipLevel(PP, JP) {
+         this._getEngine().updateRawTexture(this._texture, PP, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, JP), this._waitingForData = !1
```

#### 26. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1624-L1674` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L193-L196) · [Before (L1624-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1624-L1674)

```diff
-       sync(xx, px) {
-         const {
-           video: gx
-         } = xx;
-         if (gx.seeking) return;
-         const {
-           playing: Zx,
-           speed: Px
-         } = this.clock, Ux = Zx && Px < 16, bx = function(xx) {
-           let {
-             targetS: px,
-             currentS: gx,
-             playing: Zx,
-             speed: Px,
-             frameDurationS: Ux
-           } = xx;
- ... (35 more removed lines; see GitHub link above)
+       clone() {
+         if (!this._texture) return super.clone();
+         const PP = new fP(null, this.getSize().width, this.getSize().height, this.format, this.YM(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         return PP._texture = this._texture, this._texture.incrementReferences(), PP
```

#### 27. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1676-L1701` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L198-L199) · [Before (L1676-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1676-L1701)

```diff
-       getSlot(xx) {
-         const px = this.slots.get(xx.sequence);
-         if (void 0 !== px) return px;
-         const gx = "parts" in xx ? this.blobs.get(xx.sequence, xx.parts) : null,
-           Zx = null === gx ? this.segmentUrls.get(xx.sequence) : null;
-         if ("pending" === Zx) return null;
-         if ("failed" === Zx) return this.failed.has(xx.sequence) || (console.error(`Replay video segment ${xx.sequence} has no URLs to load.`), this.markFailed(xx)), null;
-         const Px = document.createElement("video");
-         Px.className = "brv-video", Px.muted = !0, Px.playsInline = !0, Px.preload = "auto", Px.disablePictureInPicture = !0;
-         const Ux = {
-           segment: xx,
-           video: Px,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
-         };
- ... (10 more removed lines; see GitHub link above)
+       isReady() {
+         return super.isReady() && !this._waitingForData
```

#### 28. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1703-L1708` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L201-L202) · [Before (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1703-L1708)

```diff
-       loadParts(xx, px) {
-         this.blobs.load(xx.segment.sequence, px, xx.abort.signal).then((px => {
-           if (this.slots.get(xx.segment.sequence) === xx) return null === px ? (console.error(`Replay video segment ${xx.segment.sequence} has no playable parts.`), void this.markFailed(xx.segment)) : void this.playBlob(xx, px)
-         }), (px => {
-           this.slots.get(xx.segment.sequence) === xx && (console.error(`Replay video segment ${xx.segment.sequence} failed to load.`, px), this.markFailed(xx.segment))
-         }))
+       static CreateLuminanceTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 1, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 29. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1710-L1711` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L204-L205) · [Before (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1710-L1711)

```diff
-       playBlob(xx, px) {
-         xx.objectUrl = URL.createObjectURL(px), xx.video.src = xx.objectUrl
+       static CreateLuminanceAlphaTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 2, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 30. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1713-L1714` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L207-L208) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1713-L1714)

```diff
-       markFailed(xx) {
-         this.failed.add(xx.sequence), this.onLoadFailed()
+       static CreateAlphaTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 0, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 31. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1716-L1720` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L210-L211) · [Before (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1716-L1720)

```diff
-       showStill(xx) {
-         const px = null !== xx && xx.url !== this.failedStillUrl ? xx : null;
-         null !== px && this.stillImage.getAttribute("src") !== px.url && (this.stillImage.src = px.url);
-         const gx = null !== px && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         gx !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", gx), this.stillShown = gx)
+       static CreateRGBTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 4, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1722-L1724` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L213-L214) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1722-L1724)

```diff
-       show(xx) {
-         var px;
-         this.shown !== xx && (null === (px = this.shown) || void 0 === px || px.video.classList.remove("brv-video-shown"), null === xx || void 0 === xx || xx.video.classList.add("brv-video-shown"), this.shown = xx)
+       static CreateRGBATexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 5, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1726-L1727` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L216-L217) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1726-L1727)

```diff
-       evictExcept(xx) {
-         for (const [px, gx] of this.slots) xx.includes(gx.segment) || (this.release(gx), this.slots.delete(px))
+       static CreateRGBAStorageTexture(PP, JP, RP, AP) {
+         return new fP(PP, JP, RP, 5, AP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1729-L1730` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L219-L223) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1729-L1730)

```diff
-       release(xx) {
-         this.shown === xx && (this.shown = null), xx.abort.abort(), xx.video.pause(), xx.video.removeAttribute("src"), xx.video.load(), xx.video.remove(), null !== xx.objectUrl && URL.revokeObjectURL(xx.objectUrl)
+       static CreateRTexture(PP, JP, RP, sP) {
+         let SP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           lP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : AP.h.TRILINEAR_SAMPLINGMODE;
+         return new fP(PP, JP, RP, 6, sP, SP, GP, lP, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
```

#### 35. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1732-L1756` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L225-L229) · [Before (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1732-L1756)

```diff
-       watchFrames(xx) {
-         const {
-           video: px
-         } = xx;
-         if ("function" !== typeof px.requestVideoFrameCallback) return;
-         const gx = (Zx, Px) => {
-           if (!this.slots.has(xx.segment.sequence)) return;
-           const Ux = px.ownerDocument.defaultView,
-             bx = null === Ux ? 0 : Ux.performance.timeOrigin - performance.timeOrigin,
-             Fx = fg(xx.segment, this.clock.timeAtWall(Px.expectedDisplayTime + bx)),
-             fx = this.lastPresented,
-             zx = this.wallNowMs() - this.lastSeekWallMs > 1e3;
-           if (null !== fx && fx.slot === xx && zx && this.clock.playing && Px.mediaTime > fx.mediaTimeS) {
-             const xx = Math.abs(function(xx, px, gx) {
-               return gx < xx ? 1e3 * (gx - xx) : 1e3 * Math.max(0, gx - px)
-             }(fx.mediaTimeS, Px.mediaTime, fx.clockMediaTimeS));
- ... (9 more removed lines; see GitHub link above)
+       static CreateRStorageTexture(PP, JP, RP, sP) {
+         let SP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           GP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           lP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : AP.h.TRILINEAR_SAMPLINGMODE;
+         return new fP(PP, JP, RP, 6, sP, SP, GP, lP, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
```

#### 36. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1759-L1815` → after: `L232-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L232-L261) · [Before (L1759-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1759-L1815)

```diff
-     const ag = 1 / 30,
-       wg = ["#noa-canvas", "#noa-container"];
-     class Ng {
-       constructor(xx, px) {
-         var gx, Zx, Px, Ux, bx, Fx, fx, zx;
-         let kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.Hs);
-           const xx = performance.now();
-           this.applySkips();
-           const px = this.clock.timeMs();
-           this.annotations.update(px, this.clock.speed), this.videoLayer.update(px), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(px)) : this.domLayer.update(px, this.clock.playing, xx);
-           const gx = this.getState();
-           (null === this.lastState || function(xx, px) {
-             return Object.keys(xx).some((gx => "positionMs" === gx ? Math.floor(xx.positionMs / 1e3) !== Math.floor(px.positionMs / 1e3) : xx[gx] !== px[gx]))
-           }(gx, this.lastState)) && this.emitState(gx)
- ... (41 more removed lines; see GitHub link above)
+   },
+   57682: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP.d
+     });
+     var AP = RP(44991);
+     (0, AP.f)()
+   },
+   57628: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP.b
+     });
+     var AP = RP(45010);
+     (0, AP.c)()
+   },
+   45010: (PP, JP, RP) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1817-L1827` → after: `L263-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L263-L283) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1817-L1827)

```diff
-       getState() {
-         const xx = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(xx),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(xx),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       constructor(PP) {
+         let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           AP = arguments.length > 5 ? arguments[5] : void 0,
+           fP = arguments.length > 6 ? arguments[6] : void 0,
+           GP = arguments.length > 7 ? arguments[7] : void 0;
+         super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JP, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = AP, this.useVertexAlpha = fP, this.color = new  … [truncated]
+         const lP = {
+           attributes: [SP.k.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? lP.defines.push("#define VERTEXALPHA") : lP.needAlphaBlending = !1, this.useVertexColor ? (lP.defines.push("#define VERTEXCOLOR"), lP.attributes.push(SP.k.ColorKind)) : (lP.uniforms.push("color"), this._color4 = new sP.g), GP) this.material = GP;
+         else {
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1830-L1840` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L286-L287) · [Before (L1830-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1830-L1840)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       getClassName() {
+         return "LinesMesh"
```

#### 39. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1842-L1843` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L289-L290) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 40. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1845-L1846` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L292-L296) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+       set material(PP) {
+         const JP = this.material;
+         if (JP === PP) return;
+         const RP = JP && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(PP), RP && JP?.dispose()
```

#### 41. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1848-L1849` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L298-L299) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1848-L1849)

```diff
-       seekToPosition(xx) {
-         this.seekToTime(this.timeline.toTime(xx))
+       _setInternalMaterial(PP) {
+         this._setMaterial(PP), this.material && (this.material.fillMode = wP.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 42. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1851-L1871` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L301-L302) · [Before (L1851-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1851-L1871)

```diff
-       seekBy(xx) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + xx)
-       }
-       stepFrame(xx) {
-         this.clock.pause(), this.seekBy(xx * ag * 1e3)
-       }
-       setSpeed(xx) {
-         var px;
-         this.clock.setSpeed(xx), null === (px = this.domLayer) || void 0 === px || px.setSpeed(xx), this.emit()
-       }
-       setSkipInactive(xx) {
-         this.skipInactive = xx, this.emit()
-       }
-       goToChapter(xx) {
-         const px = this.clock.timeMs(),
-           gx = 1 === xx ? this.chapters.find((xx => xx.startMs > px + 500)) : this.chapters.findLast((xx => xx.startMs < px - 2e3));
- ... (5 more removed lines; see GitHub link above)
+       get checkCollisions() {
+         return !1
```

#### 43. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1873-L1874` → after: `L304-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L304-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L304-L316) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1873-L1874)

```diff
-       getNotice(xx) {
-         return this.annotations.isHiddenAt(xx) ? "tabHidden" : this.videoLayer.failedAt(xx) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(xx) ? "videoGap" : null : "nothingToShow"
+       set checkCollisions(PP) {}
+       _bind(PP, JP) {
+         if (!this._geometry) return this;
+         const RP = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JP, RP) : this._geometry._bind(JP, RP, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: PP,
+             g: JP,
+             b: RP
+           } = this.color;
+           this._color4.set(PP, JP, RP, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
```

#### 44. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1876-L1884` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L318-L321) · [Before (L1876-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1876-L1884)

```diff
-       applySkips() {
-         var xx;
-         if (!this.clock.playing) return;
-         const px = this.clock.timeMs(),
-           gx = this.timeline.nextPlayableTime(px);
-         if (null === gx) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const Zx = this.skipInactive ? this.annotations.inactiveRanges.find((xx => gx >= xx.startMs && gx < xx.endMs - 500)) : void 0,
-           Px = null !== (xx = null === Zx || void 0 === Zx ? void 0 : Zx.endMs) && void 0 !== xx ? xx : gx;
-         Px !== px && this.seekToTime(Px)
+       _draw(PP, JP, RP) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const AP = this.YM().Ky();
+         return this._unIndexed ? AP.drawArraysType(wP.c.LineListDrawMode, PP.verticesStart, PP.verticesCount, RP) : AP.drawElementsType(wP.c.LineListDrawMode, PP.indexStart, PP.indexCount, RP), this
```

#### 45. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1886-L1887` → after: `L323-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L323-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L323-L334) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1886-L1887)

```diff
-       seekToTime(xx) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, xx))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       dispose(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JP) && this.material?.dispose(!1, !1, !0), super.dispose(PP)
+       }
+       clone(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         if (JP && void 0 === JP._addToSceneRootNodes) {
+           const RP = JP;
+           return RP.source = this, new jP(PP, this.YM(), RP.parent, RP.source, RP.doNotCloneChildren)
+         }
+         return new jP(PP, this.YM(), JP, this, RP)
```

#### 46. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1889-L1891` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L336-L342) · [Before (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1889-L1891)

```diff
-       syncDom() {
-         var xx;
-         null === (xx = this.domLayer) || void 0 === xx || xx.sync(this.clock.timeMs(), this.clock.playing)
+       createInstance(PP) {
+         const JP = new vP(PP, this);
+         if (this.sE) {
+           JP.sE = {};
+           for (const PP in this.sE) JP.sE[PP] = this.sE[PP]
+         }
+         return JP
```

#### 47. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1893-L1894` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L344-L345) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       serialize(PP) {
+         super.serialize(PP), PP.color = this.color.sGP(), PP.alpha = this.alpha
```

#### 48. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1896-L1898` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L347-L349) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1896-L1898)

```diff
-       emitState(xx) {
-         this.lastState = xx;
-         for (const px of this.listeners) px(xx)
+       static Parse(PP, JP) {
+         const RP = new jP(PP.name, JP);
+         return RP.color = sP.c.FromArray(PP.color), RP.alpha = PP.alpha, RP
```

#### 49. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1901-L2605` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L352-L355) · [Before (L1901-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L1901-L2605)

```diff
-     const lg = 2500,
-       Ig = 5;
- 
-     function cg(xx) {
-       let {
-         label: px,
-         vk: gx,
-         wide: Zx = !1
-       } = xx;
-       return (0, Ix.jsx)("span", {
-         className: `brv-key${gx?" brv-key-held":""}${Zx?" brv-key-wide":""}`,
-         children: px
-       })
-     }
-     const vg = [{
-       action: "primary",
- ... (689 more removed lines; see GitHub link above)
+     jP.ForceGLSL = !1;
+     class vP extends lP.e {
+       constructor(PP, JP) {
+         super(PP, JP), this.intersectionThreshold = JP.intersectionThreshold
```

#### 50. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2607-L2612` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/333.js#L357-L358) · [Before (L2607-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/333.js#L2607-L2612)

```diff
- 
-       function Dx(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         cx !== vx && (Xx.current = cx), kx((gx => {
-           (0, Lx.f)(gx, Xg, cx), (0, Lx.f)(gx, yg, (0, Bx.j)(xx)), px && (0, Lx.f)(gx, Dg, null)
-         }))
+       getClassName() {
+         return "InstancedLinesMesh"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L5)

```diff
-   44589: (xx, px, gx) => {
+   45017: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L8-L11) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10)

```diff
-       h: () => ff
+       i: () => HP,
+       m: () => ZP,
+       q: () => LP,
+       s: () => xP
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L12-L26` → after: `L13-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L13-L25) · [Before (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L12-L26)

```diff
-     var Zx, Px = Object.defineProperty,
-       Ux = (xx, px, gx) => ((xx, px, gx) => px in xx ? Px(xx, px, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: gx
-       }) : xx[px] = gx)(xx, "symbol" !== typeof px ? px + "" : px, gx),
-       bx = Object.defineProperty,
-       Fx = (xx, px, gx) => ((xx, px, gx) => px in xx ? bx(xx, px, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: gx
-       }) : xx[px] = gx)(xx, "symbol" !== typeof px ? px + "" : px, gx),
-       fx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(fx || {});
+     var AP = RP(44574),
+       fP = RP(44646),
+       sP = RP(40968),
+       SP = RP(44680),
+       GP = RP(45023),
+       lP = RP(44902),
+       wP = RP(44597),
+       IP = RP(44897),
+       gP = RP(40988),
+       jP = RP(44884),
+       vP = RP(44875),
+       yP = RP(44919),
+       zP = RP(41014);
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L28-L9390` → after: `L27-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L27-L45) · [Before (L28-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L28-L9390)

```diff
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       kx = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       sx = {},
-       ax = {};
- 
-     function wx(xx) {
-       if (sx[xx]) return sx[xx];
- ... (9347 more removed lines; see GitHub link above)
+       effect: null,
+       subMesh: null
+     };
+     class xP extends IP.c {
+       constructor(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         super(PP, JP, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
+           needAlphaBlending: !1,
+           needAlphaTesting: !1,
+           attributes: ["position", "normal", "uv"],
+           uniforms: ["worldViewProjection"],
+           uniformBuffers: [],
+           samplers: [],
+           externalTextures: [],
+           samplerObjects: [],
+           storageBuffers: [],
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9400-L9401` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L48-L49) · [Before (L9400-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       get shaderPath() {
+         return this._shaderPath
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9403-L9414` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L51-L52) · [Before (L9403-L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9403-L9414)

```diff
-       findActionIndex(xx) {
-         let px = 0,
-           gx = this.actions.length - 1;
-         for (; px <= gx;) {
-           const Zx = Math.floor((px + gx) / 2);
-           if (this.actions[Zx].delay < xx.delay) px = Zx + 1;
-           else {
-             if (!(this.actions[Zx].delay > xx.delay)) return Zx + 1;
-             gx = Zx - 1
-           }
-         }
-         return px
+       set shaderPath(PP) {
+         this._shaderPath = PP
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9416-L9422` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L54-L55) · [Before (L9416-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9416-L9422)

```diff
-     }
- 
-     function XF(xx, px) {
-       if (xx.type === Hb.IncrementalSnapshot && xx.data.source === Bb.MouseMove && xx.data.positions && xx.data.positions.length) {
-         const gx = xx.data.positions[0].timeOffset,
-           Zx = xx.timestamp + gx;
-         return xx.delay = Zx - px, Zx - px
+       get options() {
+         return this._options
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9424-L9444` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L57-L58) · [Before (L9424-L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9424-L9444)

```diff
-       return xx.delay = xx.timestamp - px, xx.delay
-     }
- 
-     function yF(xx, px) {
-       var gx = "function" == typeof Symbol && xx[Symbol.iterator];
-       if (!gx) return xx;
-       var Zx, Px, Ux = gx.call(xx),
-         bx = [];
-       try {
-         for (;
-           (void 0 === px || px-- > 0) && !(Zx = Ux.next()).done;) bx.push(Zx.value)
-       } catch (Fx) {
-         Px = {
-           error: Fx
-         }
-       } finally {
- ... (5 more removed lines; see GitHub link above)
+       get isMultiview() {
+         return this._multiview
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9446-L9461` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L60-L61) · [Before (L9446-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9446-L9461)

```diff
-       return bx
-     }
-     var DF, JF;
-     (JF = DF || (DF = {}))[JF.NotStarted = 0] = "NotStarted", JF[JF.Running = 1] = "Running", JF[JF.Stopped = 2] = "Stopped";
-     var QF = {
-       type: "xstate.init"
-     };
- 
-     function KF(xx) {
-       return void 0 === xx ? [] : [].concat(xx)
-     }
- 
-     function WF(xx) {
-       return {
-         type: "xstate.assign",
-         assignment: xx
+       getClassName() {
+         return "ShaderMaterial"
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9463-L9476` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L63-L64) · [Before (L9463-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9463-L9476)

```diff
-     }
- 
-     function tF(xx, px) {
-       return "string" == typeof(xx = "string" == typeof xx && px && px[xx] ? px[xx] : xx) ? {
-         type: xx
-       } : "function" == typeof xx ? {
-         type: xx.name,
-         exec: xx
-       } : xx
-     }
- 
-     function OF(xx) {
-       return function(px) {
-         return xx === px
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9478-L9492` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L66-L67) · [Before (L9478-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9478-L9492)

```diff
-     }
- 
-     function VF(xx) {
-       return "string" == typeof xx ? {
-         type: xx
-       } : xx
-     }
- 
-     function MF(xx, px) {
-       return {
-         value: xx,
-         context: px,
-         actions: [],
-         changed: !1,
-         matches: OF(xx)
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9494-L9872` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L69-L70) · [Before (L9494-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9494-L9872)

```diff
-     }
- 
-     function GF(xx, px, gx) {
-       var Zx = px,
-         Px = !1;
-       return [xx.filter((function(xx) {
-         if ("xstate.assign" === xx.type) {
-           Px = !0;
-           var px = Object.assign({}, Zx);
-           return "function" == typeof xx.assignment ? px = xx.assignment(Zx, gx) : Object.keys(xx.assignment).forEach((function(Px) {
-             px[Px] = "function" == typeof xx.assignment[Px] ? xx.assignment[Px](Zx, gx) : xx.assignment[Px]
-           })), Zx = px, !1
-         }
-         return !0
-       })), Zx, Px]
-     }
- ... (363 more removed lines; see GitHub link above)
+       _checkUniform(PP) {
+         -1 === this._options.uniforms.indexOf(PP) && this._options.uniforms.push(PP)
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9874-L9906` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L72-L73) · [Before (L9874-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9874-L9906)

```diff
-     }
-     const RF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function AF(xx) {
-       let {
-         mutation: px,
-         target: gx,
-         type: Zx,
-         imageMap: Px,
-         errorHandler: Ux
-       } = xx;
-       try {
-         const xx = function(xx, px) {
-           try {
-             return px === yb.WebGL ? xx.getContext("webgl") || xx.getContext("experimental-webgl") : xx.getContext("webgl2")
-           } catch (gx) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       setTexture(PP, JP) {
+         return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._textures[PP] = JP, this
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9908-L9963` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L75-L76) · [Before (L9908-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9908-L9963)

```diff
-     }
-     async function xf(xx) {
-       let {
-         event: px,
-         mutation: gx,
-         target: Zx,
-         imageMap: Px,
-         canvasEventMap: Ux,
-         errorHandler: bx
-       } = xx;
-       try {
-         const xx = Ux.get(px) || gx,
-           Fx = "commands" in xx ? xx.commands : [xx];
-         if ([yb.WebGL, yb.WebGL2].includes(gx.type)) {
-           for (let xx = 0; xx < Fx.length; xx++) {
-             const px = Fx[xx];
- ... (40 more removed lines; see GitHub link above)
+       setInternalTexture(PP, JP) {
+         return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._internalTextures[PP] = JP, this
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9965-L9970` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L78-L79) · [Before (L9965-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9965-L9970)

```diff
-     }
-     class pf {
-       constructor(xx) {
-         Ux(this, "mediaMap", new Map), Ux(this, "warn"), Ux(this, "service"), Ux(this, "speedService"), Ux(this, "emitter"), Ux(this, "getCurrentTime"), Ux(this, "metadataCallbackMap", new Map), this.warn = xx.warn, this.service = xx.service, this.speedService = xx.speedService,  … [truncated]
-           this.syncAllMediaElements()
-         }))
+       removeTexture(PP) {
+         delete this._textures[PP]
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9972-L9978` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L81-L82) · [Before (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9972-L9978)

```diff
-       syncAllMediaElements() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((px, gx) => {
-           this.syncTargetWithState(gx), xx.pause && gx.pause()
-         }))
+       setTextureArray(PP, JP) {
+         return -1 === this._options.samplers.indexOf(PP) && this._options.samplers.push(PP), this._checkUniform(PP), this._textureArrays[PP] = JP, this
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9980-L9981` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L84-L85) · [Before (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9980-L9981)

```diff
-       start() {
-         this.syncAllMediaElements()
+       setExternalTexture(PP, JP) {
+         return -1 === this._options.externalTextures.indexOf(PP) && this._options.externalTextures.push(PP), this._externalTextures[PP] = JP, this
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9983-L9986` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L87-L88) · [Before (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9983-L9986)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       setFloat(PP, JP) {
+         return this._checkUniform(PP), this._floats[PP] = JP, this
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L9988-L10000` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L90-L91) · [Before (L9988-L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L9988-L10000)

```diff
-       seekTo(xx) {
-         let {
-           time: px,
-           target: gx,
-           mediaState: Zx
-         } = xx;
-         if (Zx.isPlaying) {
-           const xx = (px - Zx.lastInteractionTimeOffset) / 1e3 * Zx.playbackRate,
-             Px = "duration" in gx && gx.duration;
-           if (Number.isNaN(Px)) return void this.waitForMetadata(gx);
-           let Ux = Zx.currentTimeAtLastInteraction + xx;
-           gx.loop && !1 !== Px && (Ux %= Px), gx.currentTime = Ux
-         } else gx.pause(), gx.currentTime = Zx.currentTimeAtLastInteraction
+       setInt(PP, JP) {
+         return this._checkUniform(PP), this._ints[PP] = JP, this
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10002-L10016` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L93-L94) · [Before (L10002-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10002-L10016)

```diff
-       waitForMetadata(xx) {
-         if (this.metadataCallbackMap.has(xx)) return;
-         if (!("addEventListener" in xx)) return;
-         const px = () => {
-           this.metadataCallbackMap.delete(xx);
-           const px = this.mediaMap.get(xx);
-           px && this.seekTo({
-             time: this.getCurrentTime(),
-             target: xx,
-             mediaState: px
-           })
-         };
-         this.metadataCallbackMap.set(xx, px), xx.addEventListener("loadedmetadata", px, {
-           once: !0
-         })
+       setUInt(PP, JP) {
+         return this._checkUniform(PP), this._uints[PP] = JP, this
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10018-L10041` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L96-L97) · [Before (L10018-L10041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10018-L10041)

```diff
-       getMediaStateFromMutation(xx) {
-         let {
-           target: px,
-           timeOffset: gx,
-           mutation: Zx
-         } = xx;
-         const Px = this.mediaMap.get(px),
-           {
-             type: Ux,
-             playbackRate: bx,
-             currentTime: Fx,
-             muted: fx,
-             volume: zx,
-             loop: kx
-           } = Zx;
-         return {
- ... (8 more removed lines; see GitHub link above)
+       setFloats(PP, JP) {
+         return this._checkUniform(PP), this._floatsArrays[PP] = JP, this
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10043-L10060` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L99-L100) · [Before (L10043-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10043-L10060)

```diff
-       syncTargetWithState(xx) {
-         const px = this.mediaMap.get(xx);
-         if (!px) return;
-         const {
-           muted: gx,
-           loop: Zx,
-           volume: Px,
-           isPlaying: Ux
-         } = px, bx = this.service.state.matches("paused"), Fx = px.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: xx,
-             mediaState: px
-           }), xx.volume !== Px && (xx.volume = Px), xx.muted = gx, xx.loop = Zx, xx.playbackRate !== Fx && (xx.playbackRate = Fx), Ux && !bx ? xx.play() : xx.pause()
-         } catch (fx) {
- ... (2 more removed lines; see GitHub link above)
+       setColor3(PP, JP) {
+         return this._checkUniform(PP), this._colors3[PP] = JP, this
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10062-L10088` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L102-L103) · [Before (L10062-L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10062-L10088)

```diff
-       addMediaElements(xx, px, gx) {
-         if (!["AUDIO", "VIDEO"].includes(xx.nodeName)) return;
-         const Zx = xx,
-           Px = gx.getMeta(Zx);
-         if (!Px || !("attributes" in Px)) return;
-         const Ux = this.service.state.matches("paused"),
-           bx = Px.attributes;
-         let Fx = !1;
-         Fx = bx.rr_mediaState ? "played" === bx.rr_mediaState : null !== Zx.getAttribute("autoplay"), Fx && Ux && Zx.pause();
-         let fx = 1;
-         "number" === typeof bx.rr_mediaPlaybackRate && (fx = bx.rr_mediaPlaybackRate);
-         let zx = !1;
-         zx = "boolean" === typeof bx.rr_mediaMuted ? bx.rr_mediaMuted : null !== Zx.getAttribute("muted");
-         let kx = !1;
-         kx = "boolean" === typeof bx.rr_mediaLoop ? bx.rr_mediaLoop : null !== Zx.getAttribute("loop");
-         let sx = 1;
- ... (11 more removed lines; see GitHub link above)
+       setColor3Array(PP, JP) {
+         return this._checkUniform(PP), this._colors3Arrays[PP] = JP.reduce(((PP, JP) => (PP.push(JP.r, JP.g, JP.b), PP)), []), this
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10090-L10100` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L105-L106) · [Before (L10090-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10090-L10100)

```diff
-       mediaMutation(xx) {
-         let {
-           target: px,
-           timeOffset: gx,
-           mutation: Zx
-         } = xx;
-         this.mediaMap.set(px, this.getMediaStateFromMutation({
-           target: px,
-           timeOffset: gx,
-           mutation: Zx
-         })), this.syncTargetWithState(px)
+       setColor4(PP, JP) {
+         return this._checkUniform(PP), this._colors4[PP] = JP, this
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10102-L10103` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L108-L109) · [Before (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10102-L10103)

```diff
-       isSupportedMediaElement(xx) {
-         return ["AUDIO", "VIDEO"].includes(xx.nodeName)
+       setColor4Array(PP, JP) {
+         return this._checkUniform(PP), this._colors4Arrays[PP] = JP.reduce(((PP, JP) => (PP.push(JP.r, JP.g, JP.b, JP.a), PP)), []), this
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10105-L10106` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L111-L112) · [Before (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10105-L10106)

```diff
-       reset() {
-         this.mediaMap.clear()
+       setVector2(PP, JP) {
+         return this._checkUniform(PP), this._vectors2[PP] = JP, this
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10108-L10411` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L114-L115) · [Before (L10108-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10108-L10411)

```diff
-     }
- 
-     function gf(xx, px) {
-       if ("DIALOG" !== xx.nodeName || xx instanceof pU) return;
-       const gx = xx,
-         Zx = gx.open,
-         Px = Zx && gx.matches("dialog:modal"),
-         Ux = gx.getAttribute("rr_open_mode"),
-         bx = "string" === typeof(null == px ? void 0 : px.attributes.open) || "string" === typeof gx.getAttribute("open"),
-         Fx = "modal" === Ux;
-       Zx && !(Px && "non-modal" === Ux || !Px && Fx) || (gx.isConnected ? (Zx && gx.close(), bx && (Fx ? gx.showModal() : gx.show())) : console.warn("dialog is not attached to the dom", gx))
-     }
- 
-     function Zf(xx, px) {
-       if ("DIALOG" !== xx.nodeName || xx instanceof pU) return;
-       const gx = xx;
- ... (288 more removed lines; see GitHub link above)
+       setVector3(PP, JP) {
+         return this._checkUniform(PP), this._vectors3[PP] = JP, this
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10413-L10414` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L117-L118) · [Before (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10413-L10414)

```diff
-       get timer() {
-         return this.service.state.context.timer
+       setVector4(PP, JP) {
+         return this._checkUniform(PP), this._vectors4[PP] = JP, this
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10416-L10417` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L120-L121) · [Before (L10416-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10416-L10417)

```diff
-       on(xx, px) {
-         return this.emitter.on(xx, px), this
+       setQuaternion(PP, JP) {
+         return this._checkUniform(PP), this._quaternions[PP] = JP, this
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10419-L10420` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L123-L124) · [Before (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10419-L10420)

```diff
-       off(xx, px) {
-         return this.emitter.off(xx, px), this
+       setQuaternionArray(PP, JP) {
+         return this._checkUniform(PP), this._quaternionsArrays[PP] = JP.reduce(((PP, JP) => (JP.toArray(PP, PP.length), PP)), []), this
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10422-L10430` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L126-L127) · [Before (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10422-L10430)

```diff
-       setConfig(xx) {
-         Object.keys(xx).forEach((px => {
-           xx[px], this.config[px] = xx[px]
-         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof xx.speed && this.speedService.send({
-           type: "SET_SPEED",
-           payload: {
-             speed: xx.speed
-           }
-         }), "undefined" !== typeof xx.mouseTail && (!1 === xx.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
+       setMatrix(PP, JP) {
+         return this._checkUniform(PP), this._matrices[PP] = JP, this
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10432-L10438` → after: `L129-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L129-L133) · [Before (L10432-L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10432-L10438)

```diff
-       getMetaData() {
-         const xx = this.service.state.context.events[0],
-           px = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: xx.timestamp,
-           endTime: px.timestamp,
-           totalTime: px.timestamp - xx.timestamp
+       setMatrices(PP, JP) {
+         this._checkUniform(PP);
+         const RP = new Float32Array(16 * JP.length);
+         for (let AP = 0; AP < JP.length; AP++) {
+           JP[AP].copyToArray(RP, 16 * AP)
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10441-L10442` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L137-L138) · [Before (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10441-L10442)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       setMatrix3x3(PP, JP) {
+         return this._checkUniform(PP), this._matrices3x3[PP] = JP, this
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10444-L10449` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L140-L141) · [Before (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10444-L10449)

```diff
-       getTimeOffset() {
-         const {
-           baselineTime: xx,
-           events: px
-         } = this.service.state.context;
-         return xx - px[0].timestamp
+       setMatrix2x2(PP, JP) {
+         return this._checkUniform(PP), this._matrices2x2[PP] = JP, this
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10451-L10487` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L143-L144) · [Before (L10451-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10451-L10487)

```diff
-       getMirror() {
-         return this.mirror
-       }
-       play() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var px, gx;
-         this.service.state.matches("paused") || this.service.send({
-           type: "PAUSE"
-         }), this.service.send({
-           type: "PLAY",
-           payload: {
-             timeOffset: xx
-           }
-         }), null == (gx = null == (px = this.iframe.contentDocument) ? void 0 : px.getElementsByTagName("html")[0]) || gx.classList.remove("rrweb-paused"), this.emitter.emit(Jb.Start)
-       }
-       pause(xx) {
- ... (21 more removed lines; see GitHub link above)
+       setArray2(PP, JP) {
+         return this._checkUniform(PP), this._vectors2Arrays[PP] = JP, this
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10489-L10496` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L146-L147) · [Before (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10489-L10496)

```diff
-       addEvent(xx) {
-         const px = this.config.unpackFn ? this.config.unpackFn(xx) : xx;
-         Ff(px) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: px
-           }
-         })))
+       setArray3(PP, JP) {
+         return this._checkUniform(PP), this._vectors3Arrays[PP] = JP, this
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10498-L10499` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L149-L150) · [Before (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10498-L10499)

```diff
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
+       setArray4(PP, JP) {
+         return this._checkUniform(PP), this._vectors4Arrays[PP] = JP, this
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10501-L10502` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L152-L153) · [Before (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10501-L10502)

```diff
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
+       setUniformBuffer(PP, JP) {
+         return -1 === this._options.uniformBuffers.indexOf(PP) && this._options.uniformBuffers.push(PP), this._uniformBuffers[PP] = JP, this
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10504-L10505` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L155-L156) · [Before (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10504-L10505)

```diff
-       resetCache() {
-         this.cache = Rg()
+       setTextureSampler(PP, JP) {
+         return -1 === this._options.samplerObjects.indexOf(PP) && this._options.samplerObjects.push(PP), this._textureSamplers[PP] = JP, this
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10507-L10519` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L158-L159) · [Before (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10507-L10519)

```diff
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var px;
-           if (!xx.root.isConnected) throw new Error(Ag);
-           const gx = xx.root.ownerDocument.createElement("iframe");
-           for (const [Px, Ux] of Object.entries(xx.iframeAttributes || {})) "sandbox" !== Px && gx.setAttribute(Px, Ux);
-           gx.setAttribute("sandbox", "allow-same-origin"), xx.root.appendChild(gx);
-           const Zx = gx.contentDocument;
-           if (!Zx || !gx.contentWindow) throw null == (px = gx.parentNode) || px.removeChild(gx), new Error(Ag);
-           return xZ.add(Zx), gx
-         }({
-           root: this.wrapper
-         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (BF(this.iframe.contentWindow, this.iframe.contentDocument), wb(this.iframe.contentWindow))
+       setStorageBuffer(PP, JP) {
+         return -1 === this._options.storageBuffers.indexOf(PP) && this._options.storageBuffers.push(PP), this._storageBuffers[PP] = JP, this
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10521-L10555` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L161-L164) · [Before (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10521-L10555)

```diff
-       rebuildFullSnapshot(xx) {
-         let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
-         const gx = [],
-           Zx = new Set,
-           Px = (px, Px) => {
-             if ("DIALOG" === px.nodeName && Zx.add(px), this.collectIframeAndAttachDocument(gx, px), this.mediaManager.isSupportedMediaElement(px)) {
-               const {
-                 events: gx
-               } = this.service.state.context;
-               this.mediaManager.addMediaElements(px, xx.timestamp - gx[0].timestamp, this.mirror)
-             }
-             for (const xx of this.config.plugins || []) xx.onBuild && xx.onBuild(px, {
-               id: Px,
-               replayer: this
- ... (19 more removed lines; see GitHub link above)
+       setDefine(PP, JP) {
+         const RP = PP.trimEnd() + " ",
+           AP = this.options.defines.findIndex((JP => JP === PP || JP.startsWith(RP)));
+         return AP >= 0 && this.options.defines.splice(AP, 1), ("boolean" !== typeof JP || JP) && this.options.defines.push(RP + JP), this
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10557-L10575` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L166-L167) · [Before (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10557-L10575)

```diff
-       insertStyleRules(xx, px) {
-         var gx;
-         const Zx = (Px = this.config.blockClass, [`.${Px} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var Px;
-         if (this.config.pauseAnimation && Zx.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Zx.length)
-           if (this.usingVirtualDom) {
-             const gx = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(gx, WU(gx, this.virtualDom.unserializedId)), xx.insertBefore(gx, px), gx.rules.push({
-               source: Bb.StyleSheetRule,
-               adds: Zx.map(((xx, px) => ({
-                 rule: xx,
-                 index: px
-               })))
-             })
-           } else {
-             const Px = document.createElement("style");
- ... (3 more removed lines; see GitHub link above)
+       isReadyForSubMesh(PP, JP, RP) {
+         return this.isReady(PP, RP, JP)
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10577-L10578` → after: `L169-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L169-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L169-L176) · [Before (L10577-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10577-L10578)

```diff
-       attachDocumentToIframe(xx, px) {
-         const gx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+       isReady(PP, JP, RP) {
+         const AP = RP && this._storeEffectOnSubMeshes;
+         if (this.isFrozen) {
+           const PP = AP ? RP._drawWrapper : this._drawWrapper;
+           if (PP.effect && PP._wasPreviouslyReady && PP._wasPreviouslyUsingInstances === JP) return !0
+         }
+         const sP = this.YM(),
+           GP = sP.Ky(),
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10580-L10618` → after: `L178-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L178-L187) · [Before (L10580-L10618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10580-L10618)

```diff
-           Px = new Set,
-           Ux = (xx, Ux) => {
-             "DIALOG" === xx.nodeName && Px.add(xx), this.collectIframeAndAttachDocument(Zx, xx);
-             const bx = gx.getMeta(xx);
-             if ((null == bx ? void 0 : bx.type) === Qb.Element && "HTML" === (null == bx ? void 0 : bx.tagName.toUpperCase())) {
-               const {
-                 documentElement: xx,
-                 head: gx
-               } = px.contentDocument;
-               this.insertStyleRules(xx, gx)
-             }
-             if (!this.usingVirtualDom)
-               for (const px of this.config.plugins || []) px.onBuild && px.onBuild(xx, {
-                 id: Ux,
-                 replayer: this
-               })
- ... (23 more removed lines; see GitHub link above)
+           IP = [];
+         let gP = null,
+           zP = this._shaderPath,
+           xP = this._options.uniforms,
+           LP = this._options.uniformBuffers,
+           HP = this._options.samplers;
+         GP.getCaps().multiview && sP.activeCamera && sP.activeCamera.outputRenderTarget && sP.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, wP.push("#define MULTIVIEW"), -1 !== xP.indexOf("viewProjection") && -1 === xP.indexOf("viewProjectionR") &&  … [truncated]
+         for (let fP = 0; fP < this._options.defines.length; fP++) {
+           const PP = 0 === this._options.defines[fP].indexOf("#define") ? this._options.defines[fP] : `#define ${this._options.defines[fP]}`;
+           wP.push(PP)
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10620-L10623` → after: `L189-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L189-L196) · [Before (L10620-L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10620-L10623)

```diff
-       }
-       waitForStylesheetLoad() {
-         var xx;
-         const px = null == (xx = this.iframe.contentDocument) ? void 0 : xx.head;
+         for (let fP = 0; fP < this._options.attributes.length; fP++) IP.push(this._options.attributes[fP]);
+         if (PP && PP.isVerticesDataPresent(SP.k.ColorKind) && (-1 === IP.indexOf(SP.k.ColorKind) && IP.push(SP.k.ColorKind), wP.push("#define VERTEXCOLOR")), JP && (wP.push("#define INSTANCES"), (0, vP.ib)(IP, this._materialHelperNeedsPreviousMatrices), PP?.hasThinInstances && (w … [truncated]
+           IP.push(SP.k.MatricesIndicesKind), IP.push(SP.k.MatricesWeightsKind), PP.numBoneInfluencers > 4 && (IP.push(SP.k.MatricesIndicesExtraKind), IP.push(SP.k.MatricesWeightsExtraKind));
+           const JP = PP.skeleton;
+           wP.push("#define NUM_BONE_INFLUENCERS " + PP.numBoneInfluencers), gP = new lP.c, gP.addCPUSkinningFallback(0, PP), JP.isUsingTextureForMatrices ? (wP.push("#define BONETEXTURE"), -1 === xP.indexOf("boneTextureInfo") && xP.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
+         } else wP.push("#define NUM_BONE_INFLUENCERS 0");
+         let ZP = 0;
+         const nP = PP ? PP.morphTargetManager : null;
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10625-L10653` → after: `L198-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L198-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L198-L243) · [Before (L10625-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10625-L10653)

```diff
-           const xx = new Set;
-           let gx, Zx = this.service.state;
-           const Px = () => {
-             Zx = this.service.state
-           };
-           this.emitter.on(Jb.Start, Px), this.emitter.on(Jb.Pause, Px);
-           const Ux = () => {
-             this.emitter.off(Jb.Start, Px), this.emitter.off(Jb.Pause, Px)
-           };
-           px.querySelectorAll('link[rel="stylesheet"]').forEach((px => {
-             px.sheet || (xx.add(px), px.addEventListener("load", (() => {
-               xx.delete(px), 0 === xx.size && -1 !== gx && (Zx.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Jb.LoadStylesheetEnd), gx && clearTimeout(gx), Ux())
-             })))
-           })), xx.size > 0 && (this.service.send({
-             type: "PAUSE"
-           }), this.emitter.emit(Jb.LoadStylesheetStart), gx = setTimeout((() => {
- ... (13 more removed lines; see GitHub link above)
+           const JP = -1 !== wP.indexOf("#define UV1"),
+             RP = -1 !== wP.indexOf("#define UV2"),
+             AP = -1 !== wP.indexOf("#define TANGENT"),
+             fP = -1 !== wP.indexOf("#define NORMAL"),
+             sP = -1 !== wP.indexOf("#define VERTEXCOLOR");
+           ZP = (0, vP.L)(nP, wP, IP, PP, !0, fP, AP, JP, RP, sP), nP.isUsingTextureForTargets && (-1 === xP.indexOf("morphTargetTextureIndices") && xP.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+         } else wP.push("#define NUM_MORPH_INFLUENCERS 0");
+         if (PP) {
+           const RP = PP.bakedVertexAnimationManager;
+           RP && RP.isEnabled && (wP.push("#define BAKED_VERTEX_ANIMATION_TEXTURE"), -1 === xP.indexOf("bakedVertexAnimationSettings") && xP.push("bakedVertexAnimationSettings"), -1 === xP.indexOf("bakedVertexAnimationTextureSizeInverted") && xP.push("bakedVertexAnimationTextureSi … [truncated]
+         }
+         for (const fP in this._textures)
+           if (!this._textures[fP].isReady()) return !1;
+         for (const fP in this._internalTextures)
+           if (!this._internalTextures[fP].isReady) return !1;
+         PP && this.needAlphaTestingForMesh(PP) && wP.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, jP.e)(xP), (0, jP.m)(this, sP, wP)), sP.fogEnabled && PP?.applyFog && sP.fogMode !== fP.f.FOGMODE_NONE && (wP.push("#define FOG"), -1 === xP.indexOf("view") & … [truncated]
+ ... (30 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10655-L10661` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L245-L249) · [Before (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10655-L10661)

```diff
-       preloadImages(xx, px) {
-         if ("drawImage" === xx.property && "string" === typeof xx.args[0] && !this.imageMap.has(px)) {
-           const xx = document.createElement("canvas"),
-             px = xx.getContext("2d"),
-             gx = null == px ? void 0 : px.createImageData(xx.width, xx.height);
-           null == px || px.putImageData(gx, 0, 0)
-         }
+       bindOnlyWorldMatrix(PP, JP) {
+         const RP = JP ?? this.getEffect();
+         if (!RP) return;
+         const AP = this._options.uniforms; - 1 !== AP.indexOf("world") && RP.setMatrix("world", PP);
+         const fP = this.YM(); - 1 !== AP.indexOf("worldView") && (PP.multiplyToRef(fP.getViewMatrix(), this._cachedWorldViewMatrix), RP.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== AP.indexOf("worldViewProjection") && (PP.multiplyToRef(fP.getTransformMatrix(), thi … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10663-L10687` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L251-L252) · [Before (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(xx, px) {
-         if (!this.canvasEventMap.has(px)) {
-           const gx = {
-             isUnchanged: !0
-           };
-           if ("commands" in xx) {
-             const Zx = await Promise.all(xx.commands.map((async xx => {
-               const px = await Promise.all(xx.args.map(jF(this.imageMap, null, gx)));
-               return {
-                 ...xx,
-                 args: px
-               }
-             })));
-             !1 === gx.isUnchanged && this.canvasEventMap.set(px, {
-               ...xx,
-               commands: Zx
- ... (9 more removed lines; see GitHub link above)
+       bindForSubMesh(PP, JP, RP) {
+         this.bind(PP, JP, RP._drawWrapperOverride?.effect, RP)
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10689-L10760` → after: `L254-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L254-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L254-L266) · [Before (L10689-L10760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10689-L10760)

```diff
-       applyIncremental(xx, px) {
-         var gx, Zx, Px;
-         const {
-           data: Ux
-         } = xx;
-         switch (Ux.source) {
-           case Bb.Mutation:
-             try {
-               this.applyMutation(Ux, px)
-             } catch (bx) {
-               this.warn(`Exception in mutation ${bx.message||bx}`, Ux)
-             }
-             break;
-           case Bb.Drag:
-           case Bb.TouchMove:
-           case Bb.MouseMove:
- ... (56 more removed lines; see GitHub link above)
+       bind(PP, JP, RP, AP) {
+         const fP = AP && this._storeEffectOnSubMeshes,
+           sP = RP ?? (fP ? AP.effect : this.getEffect());
+         if (!sP) return;
+         const SP = this.YM();
+         this._activeEffect = sP, this.bindOnlyWorldMatrix(PP, RP);
+         const GP = this._options.uniformBuffers;
+         let lP = !1;
+         if (sP && GP && GP.length > 0 && SP.Ky().supportsUniformBuffers)
+           for (let IP = 0; IP < GP.length; ++IP) {
+             switch (GP[IP]) {
+               case "Mesh":
+                 JP && (JP.getMeshUniformBuffer().bindToEffect(sP, "Mesh"), JP.transferToEffect(PP));
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10762-L10789` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L268-L269) · [Before (L10762-L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10762-L10789)

```diff
-               default:
-                 gx.dispatchEvent(xx)
-             }
-             break
-           }
-           case Bb.Scroll:
-             if (-1 === Ux.id) break;
-             if (this.usingVirtualDom) {
-               const xx = this.virtualDom.mirror.VUx(Ux.id);
-               if (!xx) return this.debugNodeNotFound(Ux, Ux.id);
-               xx.scrollData = Ux;
-               break
-             }
-             this.applyScroll(Ux, px);
-             break;
-           case Bb.ViewportResize:
- ... (12 more removed lines; see GitHub link above)
+               case "Scene":
+                 (0, vP.u)(sP, SP.getSceneUniformBuffer()), SP.finalizeSceneUbo(), lP = !0
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10807-L10849` → after: `L272-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L272-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L272-L314) · [Before (L10807-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10807-L10849)

```diff
-           case Bb.StyleSheetRule:
-           case Bb.StyleDeclaration:
-             this.usingVirtualDom ? Ux.styleId ? this.constructedStyleMutations.push(Ux) : Ux.id && (null == (Zx = this.virtualDom.mirror.VUx(Ux.id)) || Zx.rules.push(Ux)) : this.applyStyleSheetMutation(Ux);
-             break;
-           case Bb.CanvasMutation:
-             if (!this.config.UNSAFE_replayCanvas) return;
-             if (this.usingVirtualDom) {
-               const px = this.virtualDom.mirror.VUx(Ux.id);
-               if (!px) return this.debugNodeNotFound(Ux, Ux.id);
-               px.canvasMutations.push({
-                 event: xx,
-                 mutation: Ux
-               })
-             } else {
-               const px = this.mirror.VUx(Ux.id);
-               if (!px) return this.debugNodeNotFound(Ux, Ux.id);
- ... (27 more removed lines; see GitHub link above)
+         const wP = JP && fP ? this._mustRebind(SP, sP, AP, JP.visibility) : SP.getCachedMaterial() !== this;
+         if (sP && wP) {
+           let PP;
+           for (PP in lP || -1 === this._options.uniforms.indexOf("view") || sP.setMatrix("view", SP.getViewMatrix()), lP || -1 === this._options.uniforms.indexOf("projection") || sP.setMatrix("projection", SP.getProjectionMatrix()), lP || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (PP in this._internalTextures) sP._bindTexture(PP, this._internalTextures[PP]);
+           for (PP in this._textureArrays) sP.setTextureArray(PP, this._textureArrays[PP]);
+           for (PP in this._ints) sP.setInt(PP, this._ints[PP]);
+           for (PP in this._uints) sP.setUInt(PP, this._uints[PP]);
+           for (PP in this._floats) sP.setFloat(PP, this._floats[PP]);
+           for (PP in this._floatsArrays) sP.setArray(PP, this._floatsArrays[PP]);
+           for (PP in this._colors3) sP.setColor3(PP, this._colors3[PP]);
+           for (PP in this._colors3Arrays) sP.setArray3(PP, this._colors3Arrays[PP]);
+           for (PP in this._colors4) {
+             const JP = this._colors4[PP];
+             sP.setFloat4(PP, JP.r, JP.g, JP.b, JP.a)
+           }
+ ... (27 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10851-L10947` → after: `L316-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L316-L321) · [Before (L10851-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10851-L10947)

```diff
-       }
-       applyMutation(xx, px) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && px && (this.usingVirtualDom = !0, QU(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const fx in this.legacy_missingNodeRetryMap) try {
-             const xx = this.legacy_missingNodeRetryMap[fx],
-               px = JU(xx.node, this.virtualDom, this.mirror);
-             px && (xx.node = px)
-           } catch (Fx) {
-             this.warn(Fx)
-           }
-         const gx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         xx.removes = xx.removes.filter((px => !!gx.VUx(px.id) || (this.warnNodeNotFound(xx, px.id), !1))), xx.removes.forEach((px => {
-           var Zx;
-           const Px = gx.VUx(px.id);
-           if (!Px) return;
-           let Ux = gx.VUx(px.parentId);
- ... (81 more removed lines; see GitHub link above)
+         if (sP && JP && (wP || !this.isFrozen)) {
+           (0, vP.t)(JP, sP), JP.morphTargetManager && JP.morphTargetManager.isUsingTextureForTargets && JP.morphTargetManager._bind(sP);
+           const PP = JP.bakedVertexAnimationManager;
+           if (PP && PP.isEnabled) {
+             const PP = fP ? AP._drawWrapper : this._drawWrapper;
+             JP.bakedVertexAnimationManager?.bind(sP, !!PP._wasPreviouslyUsingInstances)
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10950-L11078` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L324) · [Before (L10950-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L10950-L11078)

```diff
-         Object.keys(Zx).length && Object.assign(this.legacy_missingNodeRetryMap, Zx), hb(xx.texts).forEach((px => {
-           var Zx;
-           const Px = gx.VUx(px.id);
-           if (!Px) {
-             if (xx.removes.find((xx => xx.id === px.id))) return;
-             return this.warnNodeNotFound(xx, px.id)
-           }
-           const Ux = Px.parentElement;
-           if (px.value && Ux && "STYLE" === Ux.tagName ? Px.textContent = jg(px.value, this.cache) : Px.textContent = px.value, this.usingVirtualDom) {
-             const xx = Px.parentNode;
-             (null == (Zx = null == xx ? void 0 : xx.rules) ? void 0 : Zx.length) > 0 && (xx.rules = [])
-           }
-         })), xx.attributes.forEach((px => {
-           var Zx;
-           const Px = gx.VUx(px.id);
-           if (!Px) {
- ... (113 more removed lines; see GitHub link above)
+         this._afterBind(JP, sP, AP)
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11080-L11127` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L326-L331) · [Before (L11080-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11080-L11127)

```diff
-       applyStyleSheetMutation(xx) {
-         var px;
-         let gx = null;
-         xx.styleId ? gx = this.styleMirror.getStyle(xx.styleId) : xx.id && (gx = (null == (px = this.mirror.VUx(xx.id)) ? void 0 : px.sheet) || null), gx && (xx.source === Bb.StyleSheetRule ? this.applyStyleSheetRule(xx, gx) : xx.source === Bb.StyleDeclaration && this.applyStyleD … [truncated]
-       }
-       applyStyleSheetRule(xx, px) {
-         var gx, Zx, Px, Ux;
-         if (null == (gx = xx.adds) || gx.forEach((xx => {
-             let {
-               rule: gx,
-               index: Zx
-             } = xx;
-             try {
-               if (Array.isArray(Zx)) {
-                 const {
-                   positions: xx,
- ... (32 more removed lines; see GitHub link above)
+       getActiveTextures() {
+         const PP = super.getActiveTextures();
+         for (const JP in this._textures) PP.push(this._textures[JP]);
+         for (const JP in this._textureArrays) {
+           const RP = this._textureArrays[JP];
+           for (let JP = 0; JP < RP.length; JP++) PP.push(RP[JP])
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11129-L11131` → after: `L333-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L333-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L333-L345) · [Before (L11129-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11129-L11131)

```diff
-         if (xx.remove) {
-           const gx = Yb(px.rules, xx.index);
-           (null == gx ? void 0 : gx.style) && gx.style.removeProperty(xx.remove.property)
+         return PP
+       }
+       hasTexture(PP) {
+         if (super.hasTexture(PP)) return !0;
+         for (const RP in this._textures)
+           if (this._textures[RP] === PP) return !0;
+         const JP = PP.getInternalTexture();
+         for (const RP in this._internalTextures)
+           if (this._internalTextures[RP] === JP) return !0;
+         for (const RP in this._textureArrays) {
+           const JP = this._textureArrays[RP];
+           for (let RP = 0; RP < JP.length; RP++)
+             if (JP[RP] === PP) return !0
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11134-L11152` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L349-L354) · [Before (L11134-L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11134-L11152)

```diff
-       applyAdoptedStyleSheet(xx) {
-         var px;
-         const gx = this.mirror.VUx(xx.id);
-         if (!gx) return;
-         null == (px = xx.styles) || px.forEach((xx => {
-           var px;
-           let Zx = null,
-             Px = null;
-           if (db(gx) ? Px = (null == (px = gx.ownerDocument) ? void 0 : px.defaultView) || null : "#document" === gx.nodeName && (Px = gx.defaultView), Px) try {
-             Zx = new Px.CSSStyleSheet, this.styleMirror.add(Zx, xx.styleId), this.applyStyleSheetRule({
-               source: Bb.StyleSheetRule,
-               adds: xx.rules
-             }, Zx)
-           } catch (Ux) {}
-         }));
-         let Zx = 0;
- ... (3 more removed lines; see GitHub link above)
+       clone(PP) {
+         const JP = AP.d.Clone((() => new xP(PP, this.YM(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         JP.name = PP, JP.id = PP, "object" === typeof JP._shaderPath && (JP._shaderPath = {
+           ...JP._shaderPath
+         }), this._options = {
+           ...this._options
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11154` → after: `L356-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L356-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L356-L389) · [Before (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11154)

```diff
-         Px(gx, xx.styleIds)
+         const RP = Object.keys(this._options);
+         for (const AP of RP) {
+           const PP = this._options[AP];
+           Array.isArray(PP) && (this._options[AP] = PP.slice(0))
+         }
+         this.stencil.copyTo(JP.stencil);
+         for (const AP in this._textures) JP.setTexture(AP, this._textures[AP]);
+         for (const AP in this._internalTextures) JP.setInternalTexture(AP, this._internalTextures[AP]);
+         for (const AP in this._textureArrays) JP.setTextureArray(AP, this._textureArrays[AP]);
+         for (const AP in this._externalTextures) JP.setExternalTexture(AP, this._externalTextures[AP]);
+         for (const AP in this._ints) JP.setInt(AP, this._ints[AP]);
+         for (const AP in this._uints) JP.setUInt(AP, this._uints[AP]);
+         for (const AP in this._floats) JP.setFloat(AP, this._floats[AP]);
+         for (const AP in this._floatsArrays) JP.setFloats(AP, this._floatsArrays[AP]);
+         for (const AP in this._colors3) JP.setColor3(AP, this._colors3[AP]);
+         for (const AP in this._colors3Arrays) JP._colors3Arrays[AP] = this._colors3Arrays[AP];
+ ... (18 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11156-L11167` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L391) · [Before (L11156-L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11156-L11167)

```diff
-       legacy_resolveMissingNode(xx, px, gx, Zx) {
-         const {
-           previousId: Px,
-           nextId: Ux
-         } = Zx, bx = Px && xx[Px], Fx = Ux && xx[Ux];
-         if (bx) {
-           const {
-             node: Zx,
-             mutation: Px
-           } = bx;
-           px.insertBefore(Zx, gx), delete xx[Px.node.id], delete this.legacy_missingNodeRetryMap[Px.node.id], (Px.previousId || Px.nextId) && this.legacy_resolveMissingNode(xx, px, Zx, Px)
-         }
+       dispose(PP, JP, RP) {
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11169-L11173` → after: `L393-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L393-L399) · [Before (L11169-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11169-L11173)

```diff
-           const {
-             node: Zx,
-             mutation: Px
-           } = Fx;
-           px.insertBefore(Zx, gx.nextSibling), delete xx[Px.node.id], delete this.legacy_missingNodeRetryMap[Px.node.id], (Px.previousId || Px.nextId) && this.legacy_resolveMissingNode(xx, px, Zx, Px)
+           let PP;
+           for (PP in this._textures) this._textures[PP].dispose();
+           for (PP in this._internalTextures) this._internalTextures[PP].dispose();
+           for (PP in this._textureArrays) {
+             const JP = this._textureArrays[PP];
+             for (let PP = 0; PP < JP.length; PP++) JP[PP].dispose()
+           }
```

#### 60. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11176-L11212` → after: `L403-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L403-L447) · [Before (L11176-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11176-L11212)

```diff
-       moveAndHover(xx, px, gx, Zx, Px) {
-         const Ux = this.mirror.VUx(gx);
-         if (!Ux) return this.debugNodeNotFound(Px, gx);
-         const bx = vb(Ux, this.iframe),
-           Fx = xx * bx.absoluteScale + bx.x,
-           fx = px * bx.absoluteScale + bx.y;
-         this.mouse.style.left = `${Fx}px`, this.mouse.style.top = `${fx}px`, Zx || this.drawMouseTail({
-           x: Fx,
-           y: fx
-         }), this.hoverElements(Ux)
-       }
-       drawMouseTail(xx) {
-         if (!this.mouseTail) return;
-         const {
-           lineCap: px,
-           lineWidth: gx,
- ... (21 more removed lines; see GitHub link above)
+       serialize() {
+         const PP = AP.d.Serialize(this);
+         let JP;
+         for (JP in PP.customType = "BABYLON.ShaderMaterial", PP.uniqueId = this.uniqueId, PP.options = this._options, PP.shaderPath = this._shaderPath, PP.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, PP.stencil = this.stencil.serialize(), PP.textures = {}, this._texture … [truncated]
+         for (JP in PP.textureArrays = {}, this._textureArrays) {
+           PP.textureArrays[JP] = [];
+           const RP = this._textureArrays[JP];
+           for (let AP = 0; AP < RP.length; AP++) PP.textureArrays[JP].push(RP[AP].serialize())
+         }
+         for (JP in PP.ints = {}, this._ints) PP.ints[JP] = this._ints[JP];
+         for (JP in PP.uints = {}, this._uints) PP.uints[JP] = this._uints[JP];
+         for (JP in PP.floats = {}, this._floats) PP.floats[JP] = this._floats[JP];
+         for (JP in PP.floatsArrays = {}, this._floatsArrays) PP.floatsArrays[JP] = this._floatsArrays[JP];
+         for (JP in PP.colors3 = {}, this._colors3) {
+           const RP = this._colors3[JP];
+           PP.colors3[JP] = [RP.r, RP.g, RP.b]
+ ... (29 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11214-L11219` → after: `L449-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L449-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L449-L471) · [Before (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11214-L11219)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(Jb.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+     }
+ 
+     function LP(PP, JP, RP) {
+       const fP = AP.d.Parse((() => new xP(PP.name, JP, PP.shaderPath, PP.options, PP.storeEffectOnSubMeshes)), PP, JP, RP);
+       let SP;
+       for (SP in PP.stencil && fP.stencil.parse(PP.stencil, JP, RP), PP.textures) fP.setTexture(SP, GP.h.Parse(PP.textures[SP], JP, RP));
+       for (SP in PP.textureArrays) {
+         const AP = PP.textureArrays[SP],
+           sP = [];
+         for (let PP = 0; PP < AP.length; PP++) sP.push(GP.h.Parse(AP[PP], JP, RP));
+         fP.setTextureArray(SP, sP)
+       }
+       for (SP in PP.ints) fP.setInt(SP, PP.ints[SP]);
+       for (SP in PP.uints) fP.setUInt(SP, PP.uints[SP]);
+       for (SP in PP.floats) fP.setFloat(SP, PP.floats[SP]);
+       for (SP in PP.floatsArrays) fP.setFloats(SP, PP.floatsArrays[SP]);
+ ... (7 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11221-L11222` → after: `L473-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L473-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L473-L488) · [Before (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11221-L11222)

```diff
-       warnNodeNotFound(xx, px) {
-         this.warn(`Node with id '${px}' not found. `, xx)
+       for (SP in PP.colors3Arrays) {
+         const JP = PP.colors3Arrays[SP].reduce(((PP, JP, RP) => (RP % 3 === 0 ? PP.push([JP]) : PP[PP.length - 1].push(JP), PP)), []).map((PP => ({
+           r: PP[0],
+           g: PP[1],
+           b: PP[2]
+         })));
+         fP.setColor3Array(SP, JP)
+       }
+       for (SP in PP.colors4) {
+         const JP = PP.colors4[SP];
+         fP.setColor4(SP, {
+           r: JP[0],
+           g: JP[1],
+           b: JP[2],
+           a: JP[3]
+         })
```

#### 63. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11224-L11225` → after: `L490-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L490-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L490-L497) · [Before (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11224-L11225)

```diff
-       warnCanvasMutationFailed(xx, px) {
-         this.warn("Has error on canvas update", px, "canvas mutation:", xx)
+       for (SP in PP.colors4Arrays) {
+         const JP = PP.colors4Arrays[SP].reduce(((PP, JP, RP) => (RP % 4 === 0 ? PP.push([JP]) : PP[PP.length - 1].push(JP), PP)), []).map((PP => ({
+           r: PP[0],
+           g: PP[1],
+           b: PP[2],
+           a: PP[3]
+         })));
+         fP.setColor4Array(SP, JP)
```

#### 64. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11227-L11228` → after: `L499-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L499-L504) · [Before (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11227-L11228)

```diff
-       debugNodeNotFound(xx, px) {
-         this.debug(`Node with id '${px}' not found. `, xx)
+       for (SP in PP.vectors2) {
+         const JP = PP.vectors2[SP];
+         fP.setVector2(SP, {
+           x: JP[0],
+           y: JP[1]
+         })
```

#### 65. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11230-L11234` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L506-L512) · [Before (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11230-L11234)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
-           this.config.logger.warn(Uf, ...px)
-         }
+       for (SP in PP.vectors3) {
+         const JP = PP.vectors3[SP];
+         fP.setVector3(SP, {
+           x: JP[0],
+           y: JP[1],
+           z: JP[2]
+         })
```

#### 66. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L11236-L11240` → after: `L514-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/334.js#L514-L521) · [Before (L11236-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/334.js#L11236-L11240)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
-           this.config.logger.log(Uf, ...px)
-         }
+       for (SP in PP.vectors4) {
+         const JP = PP.vectors4[SP];
+         fP.setVector4(SP, {
+           x: JP[0],
+           y: JP[1],
+           z: JP[2],
+           w: JP[3]
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L4-L7)

```diff
-   44591: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => ax,
-       installListedShaderPack: () => sx
+   45032: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => FR
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9-L21` → after: `L8-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L8-L423) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L9-L21)

```diff
-     var Zx = gx(8645),
-       Px = gx(4897),
-       Ux = gx(1444),
-       bx = gx(8695),
-       Fx = gx(4890),
-       fx = gx(4882),
-       zx = gx(8724),
-       kx = gx(8715);
-     async function sx(xx) {
-       const px = await (0, bx.loadPageShaderPackCompiler)();
-       if (null === px) return {
-         kind: "failed",
-         reason: "compiler"
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP);
+     const SP = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       GP = 3e3;
+ 
+     function lP(PP) {
+       return PP.down && PP.inPlay && !PP.bound
+     }
+ 
+     function wP(PP, JP) {
+       let RP = 0,
+         AP = PP.length;
+       for (; RP < AP;) {
+         const fP = RP + AP >> 1;
+         PP[fP].atMs <= JP ? RP = fP + 1 : AP = fP
+ ... (400 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L23-L26` → after: `L425-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L425-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L425-L432) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L23-L26)

```diff
-       const gx = await ax(xx, px);
-       return "failed" === gx.kind ? gx : await (0, zx.saveShaderPack)(gx.stored, px) ? ((0, fx.g)(), gx) : {
-         kind: "failed",
-         reason: "save"
+       for (const sP of [...PP.videoSegments, ...PP.telemetryChunks]) fP(sP.startMs), fP(sP.endMs);
+       for (const sP of PP.domEvents) fP(JP.toEpoch(sP.timestamp));
+       return RP < AP ? {
+         startMs: RP,
+         endMs: AP
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L29-L30` → after: `L435-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L435-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L435-L854) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L29-L30)

```diff
-     async function ax(xx, px) {
-       const gx = await async function(xx) {
+     class qP {
+       constructor(PP, JP) {
+         this.wallNowMs = JP, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = PP, this.anchorWallMs = JP()
+       }
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
+       }
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
+       }
+       timeAtWall(PP) {
+         return this.playingState ? this.anchorTimeMs + (PP - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       }
+ ... (404 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L32-L33` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L856-L857) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L32-L33)

```diff
-           packId: px,
-           sourceHash: gx
+           sequence: JP,
+           url: RP
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L35-L45` → after: `L859-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L859-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L859-L1004) · [Before (L35-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L35-L45)

```diff
-         try {
-           const xx = await fetch(`${Ux.clientSideServerUrls.s3Url}/${(0,Zx.Q)(px,gx)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!xx.ok) return console.error(`Failed to download shader pack ${px} (${xx.status})`), null;
-           const Px = await xx.json();
-           return "object" !== typeof Px || null === Px ? (console.error(`Shader pack ${px}'s source isn't an object`), null) : Px
-         } catch (Px) {
-           return console.error(`Failed to download shader pack ${px}`, Px), null
+         return void 0 === JP || void 0 === RP ? [] : [{
+           sequence: JP,
+           url: RP
+         }]
+       }))
+     }
+ 
+     function IJ(PP, JP) {
+       return PP < JP.startMs ? JP.startMs - PP : PP > JP.endMs ? 2 * (PP - JP.endMs) : 0
+     }
+     class gJ {
+       constructor(PP, JP, RP, AP) {
+         this.data = PP, this.domClock = JP, this.timeline = RP, this.options = AP, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new sJ(PP.telemetryChunks, AP.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), AP.onTelemetryFailed, AP.telemetryUrls), this.rebuild()
+       }
+ ... (130 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L48-L50` → after: `L1072-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1072-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L1072-L1118) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L48-L50)

```diff
-       if (null === gx) return {
-         kind: "failed",
-         reason: "download"
+       return YJ(AP, JP) !== AP || iJ(AP) ? "" : RP
+     }
+ 
+     function OJ(PP, JP) {
+       const RP = HJ.test(PP) ? mJ(PP, JP) : PP;
+       return RP.split("/* rr_split */").every((PP => "between" === WJ(PP))) ? RP : ""
+     }
+ 
+     function rJ(PP, JP, RP) {
+       if ("string" === typeof JP) {
+         const AP = PP.toLowerCase();
+         if (xJ.has(AP)) return null;
+         if (zJ.has(AP)) return function(PP, JP) {
+           return PP.split(",").every((PP => {
+             const RP = PP.trim().split(/\s+/)[0];
+             return void 0 === RP || "" === RP || aJ(RP, JP)
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L53-L54` → after: `L1987-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1987-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L1987-L2076) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L53-L54)

```diff
-         apiVersion: bx,
-         keepCircleShadows: fx
+         bits: AP,
+         presses: fP
+       } = LR(JP), sP = PP => function(PP, JP) {
+         return 0 !== (PP & 1 << SP.indexOf(JP))
+       }(AP, PP);
+       return (0, pP.jsxs)("div", {
+         className: "brv-input",
+         "aria-hidden": !0,
+         children: [(0, pP.jsx)("div", {
+           className: "brv-input-slot",
+           children: fP.map((PP => {
+             const JP = vP(PP.code);
+             return (0, pP.jsx)("span", {
+               className: PP.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
+               children: PP.unbound ? RP.unboundKey(JP) : JP
+             }, IP(PP))
+ ... (74 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L56-L63` → after: `L2078-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2078-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L2078-L2133) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L56-L63)

```diff
-       if (!(0, Fx.l)(bx)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const sx = (0, Px.s)(gx.files);
-       if ("string" === typeof sx) return console.error(`A listed shader pack breaks the pack rules: ${sx}`), {
-         kind: "failed",
-         reason: "invalid"
+       return (0, pP.jsx)("svg", {
+         viewBox: "0 0 24 24",
+         "aria-hidden": !0,
+         children: (0, pP.jsx)("path", {
+           d: JP
+         })
+       })
+     }
+     const DR = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
+ 
+     function TR(PP) {
+       let {
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L65-L68` → after: `L2135-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2135-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L2135-L2502) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L65-L68)

```diff
-       const ax = await (0, kx.g)(px, sx, !1);
-       if (!1 === (null === ax || void 0 === ax ? void 0 : ax.ok)) return {
-         kind: "failed",
-         reason: "errors"
+       (0, AP.useEffect)((() => {
+         var PP;
+         ! function(PP) {
+           if (null !== PP.getElementById(MJ)) return;
+           const JP = PP.createElement("style");
+           JP.id = MJ, JP.textContent = tJ, PP.head.appendChild(JP)
+         }(document);
+         const RP = new vR(lP.current, JP, IP.current),
+           AP = RP.subscribe(xP);
+         return yP(RP), null === (PP = jP.current) || void 0 === PP || PP.call(jP, RP), gP.current && RP.play(), wP.current.focus({
+           preventScroll: !0
+         }), () => {
+           var PP;
+           AP(), RP.destroy(), null === (PP = jP.current) || void 0 === PP || PP.call(jP, null)
+         }
+       }), [JP]);
+ ... (352 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L70-L73` → after: `L2504-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2504-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L2504-L2517) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L70-L73)

```diff
-       const wx = {
-         manifest: (0, Zx.q)(xx, {
-           apiVersion: bx,
-           keepCircleShadows: fx
+ 
+     function cR(PP) {
+       let {
+         item: JP,
+         selected: RP,
+         onSelect: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, hP.A)(), SP = (0, mP.l)(JP);
+       return (0, pP.jsxs)("button", {
+         type: "button",
+         className: sP()("StudioReplayListItem", {
+           StudioReplayListItemSelected: RP
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L82` → after: `L2519-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2519-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/335.js#L2519-L2605) · [Before (L75-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/335.js#L75-L82)

```diff
-         files: sx
-       };
-       return {
-         kind: "loaded",
-         stored: (0, zx.toStoredShaderPack)(wx, ax, {
-           packId: xx.packId,
-           sourceHash: xx.sourceHash
-         })
+         onClick: AP,
+         children: [(0, pP.jsxs)("div", {
+           className: "StudioReplayListItemTop",
+           children: [(0, pP.jsx)("span", {
+             children: (0, mP.j)(JP.startedAtMs)
+           }), (0, pP.jsx)("span", {
+             className: "StudioReplayListItemDuration",
+             children: LP(JP.inGameDurationMs)
+           })]
+         }), SP.length > 0 && (0, pP.jsx)("div", {
+           className: "StudioReplayListItemTags",
+           children: SP.map((PP => (0, pP.jsx)("span", {
+             className: sP()("StudioReplayTag", `StudioReplayTag-${PP}`),
+             children: fP(NR[PP])
+           }, PP)))
+         })]
+ ... (71 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/336.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/336.js#L1)

```diff
- /*! For license information please see 0b7cto.336.aa4fe566.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.336.29801ab0.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/336.js#L5-L10) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/336.js#L5-L24)

```diff
-   44595: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       FirebaseError: () => Zx.b,
-       SDK_VERSION: () => Zx.e,
-       _DEFAULT_ENTRY_NAME: () => Zx.f,
-       iUx: () => Zx.h,
-       _addOrOverwriteComponent: () => Zx.j,
-       _apps: () => Zx.m,
-       _clearComponents: () => Zx.q,
-       _components: () => Zx.s,
-       _getProvider: () => Zx.u,
-       _registerComponent: () => Zx.v,
-       _removeServiceInstance: () => Zx.z,
-       deleteApp: () => Zx.B,
-       getApp: () => Zx.H,
-       getApps: () => Zx.D,
- ... (4 more removed lines; see GitHub link above)
+   45034: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => rS,
+       g: () => XS,
+       i: () => oS,
+       m: () => gl
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L26-L27` → after: `L12-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L12-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/336.js#L12-L11249) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/336.js#L26-L27)

```diff
-     var Zx = gx(44601);
-     (0, Zx.O)("firebase", "9.23.0", "app")
+     var AP, fP = Object.defineProperty,
+       sP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? fP(PP, JP, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: RP
+       }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
+       SP = Object.defineProperty,
+       GP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? SP(PP, JP, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: RP
+       }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
+       lP = (PP => (PP[PP.Document = 0] = "Document", PP[PP.DocumentType = 1] = "DocumentType", PP[PP.Element = 2] = "Element", PP[PP.Text = 3] = "Text", PP[PP.CDATA = 4] = "CDATA", PP[PP.Comment = 5] = "Comment", PP))(lP || {});
+     const wP = {
+ ... (11222 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L5)

```diff
-   44612: (xx, px, gx) => {
+   45042: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L7-L30` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L6-L7) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L7-L30)

```diff
-       $: () => Hx,
-       D: () => kx,
-       E: () => ax,
-       H: () => Ox,
-       K: () => Nx,
-       M: () => Ix,
-       O: () => Lx,
-       P: () => vx,
-       T: () => dx,
-       W: () => lx,
-       X: () => cx,
-       _: () => Bx,
-       ab: () => Yx,
-       c: () => wx,
-       e: () => nx,
-       f: () => hx,
- ... (8 more removed lines; see GitHub link above)
+       d: () => jP,
+       installListedShaderPack: () => gP
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L32-L127` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L9-L21) · [Before (L32-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L32-L127)

```diff
-     const Zx = function(xx) {
-         const px = [];
-         let gx = 0;
-         for (let Zx = 0; Zx < xx.length; Zx++) {
-           let Px = xx.charCodeAt(Zx);
-           Px < 128 ? px[gx++] = Px : Px < 2048 ? (px[gx++] = Px >> 6 | 192, px[gx++] = 63 & Px | 128) : 55296 === (64512 & Px) && Zx + 1 < xx.length && 56320 === (64512 & xx.charCodeAt(Zx + 1)) ? (Px = 65536 + ((1023 & Px) << 10) + (1023 & xx.charCodeAt(++Zx)), px[gx++] = Px >> 1 … [truncated]
-         }
-         return px
-       },
-       Px = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (80 more removed lines; see GitHub link above)
+     var AP = RP(8653),
+       fP = RP(5006),
+       sP = RP(1453),
+       SP = RP(8718),
+       GP = RP(5002),
+       lP = RP(4997),
+       wP = RP(8754),
+       IP = RP(8746);
+     async function gP(PP) {
+       const JP = await (0, SP.loadPageShaderPackCompiler)();
+       if (null === JP) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L129-L131` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L23-L26) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L129-L131)

```diff
-     class Ux extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
+       const RP = await jP(PP, JP);
+       return "failed" === RP.kind ? RP : await (0, wP.saveShaderPack)(RP.stored, JP) ? ((0, lP.d)(), RP) : {
+         kind: "failed",
+         reason: "save"
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L134-L154` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L29-L34) · [Before (L134-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L134-L154)

```diff
-     const bx = function(xx) {
-         return function(xx) {
-           const px = Zx(xx);
-           return Px.encodeByteArray(px, !0)
-         }(xx).replace(/\./g, "")
-       },
-       Fx = function(xx) {
-         try {
-           return Px.decodeString(xx, !0)
-         } catch (px) {
-           console.error("base64Decode failed: ", px)
-         }
-         return null
-       };
-     const fx = () => function() {
-         if ("undefined" !== typeof self) return self;
- ... (5 more removed lines; see GitHub link above)
+     async function jP(PP, JP) {
+       const RP = await async function(PP) {
+         let {
+           packId: JP,
+           sourceHash: RP
+         } = PP;
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L156-L164` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L36-L38) · [Before (L156-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L156-L164)

```diff
-           return fx() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let xx;
-             try {
-               xx = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
-             } catch (gx) {
-               return
+           const PP = await fetch(`${sP.clientSideServerUrls.s3Url}/${(0,AP.U)(JP,RP)}`, {
+             headers: {
+               Accept: "application/json"
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L166-L241` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L40-L43) · [Before (L166-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L166-L241)

```diff
-             const px = xx && Fx(xx[1]);
-             return px && JSON.parse(px)
-           })()
-         } catch (xx) {
-           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${xx}`)
-         }
-       },
-       kx = xx => {
-         var px, gx;
-         return null === (gx = null === (px = zx()) || void 0 === px ? void 0 : px.emulatorHosts) || void 0 === gx ? void 0 : gx[xx]
-       },
-       sx = () => {
-         var xx;
-         return null === (xx = zx()) || void 0 === xx ? void 0 : xx.config
-       },
-       ax = xx => {
- ... (60 more removed lines; see GitHub link above)
+           });
+           if (!PP.ok) return console.error(`Failed to download shader pack ${JP} (${PP.status})`), null;
+           const fP = await PP.json();
+           return "object" !== typeof fP || null === fP ? (console.error(`Shader pack ${JP}'s source isn't an object`), null) : fP
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L243-L316` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L45) · [Before (L243-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L243-L316)

```diff
-           px(gx)
-         }
-       }))
-     }
- 
-     function qx() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class hx extends Error {
-       constructor(xx, px, gx) {
-         super(px), this.code = xx, this.customData = gx, this.name = "FirebaseError", Object.setPrototypeOf(this, hx.prototype), Error.captureStackTrace && Error.captureStackTrace(this, nx.prototype.create)
-       }
-     }
-     class nx {
-       constructor(xx, px, gx) {
-         this.service = xx, this.serviceName = px, this.errors = gx
- ... (58 more removed lines; see GitHub link above)
+           return console.error(`Failed to download shader pack ${JP}`, fP), null
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L510-L530` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L48-L50) · [Before (L510-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L510-L530)

```diff
-       if (sx.has(xx)) return sx.get(xx);
-       const px = lx(xx);
-       return px !== xx && (sx.set(xx, px), ax.set(px, xx)), px
-     }
-     const cx = xx => ax.get(xx);
-     const vx = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       dx = ["put", "add", "delete", "clear"],
-       Yx = new Map;
- 
-     function qx(xx, px) {
-       if (!(xx instanceof IDBDatabase) || px in xx || "string" !== typeof px) return;
-       if (Yx.get(px)) return Yx.get(px);
-       const gx = px.replace(/FromIndex$/, ""),
-         Zx = px !== gx,
-         Px = dx.includes(gx);
-       if (!(gx in (Zx ? IDBIndex : IDBObjectStore).prototype) || !Px && !vx.includes(gx)) return;
- ... (5 more removed lines; see GitHub link above)
+       if (null === RP) return {
+         kind: "failed",
+         reason: "download"
```

#### 10. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L532-L1152` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L52-L58) · [Before (L532-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L532-L1152)

```diff
-       return Yx.set(px, Ux), Ux
-     }
-     wx = (xx => ({
-       ...xx,
-       get: (px, gx, Zx) => qx(px, gx) || xx.get(px, gx, Zx),
-       has: (px, gx) => !!qx(px, gx) || xx.has(px, gx)
-     }))(wx);
-     class hx {
-       constructor(xx) {
-         this.container = xx
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((xx => {
-           if (function(xx) {
-               const px = xx.getComponent();
-               return "VERSION" === (null === px || void 0 === px ? void 0 : px.type)
- ... (605 more removed lines; see GitHub link above)
+       const {
+         apiVersion: SP,
+         keepCircleShadows: lP
+       } = RP;
+       if (!(0, GP.h)(SP)) return {
+         kind: "failed",
+         reason: "apiVersion"
```

#### 11. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L1154-L1231` → after: `L60-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L60-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/337.js#L60-L82) · [Before (L1154-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/337.js#L1154-L1231)

```diff
-     class zx {
-       constructor(xx) {
-         this.name = xx, this._logLevel = bx, this._logHandler = fx, this._userLogHandler = null, Zx.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(xx) {
-         if (!(xx in Px)) throw new TypeError(`Invalid value "${xx}" assigned to \`logLevel\``);
-         this._logLevel = xx
-       }
-       setLogLevel(xx) {
-         this._logLevel = "string" === typeof xx ? Ux[xx] : xx
-       }
-       get logHandler() {
-         return this._logHandler
- ... (62 more removed lines; see GitHub link above)
+       const gP = (0, fP.u)(RP.files);
+       if ("string" === typeof gP) return console.error(`A listed shader pack breaks the pack rules: ${gP}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const jP = await (0, IP.f)(JP, gP, !1);
+       if (!1 === (null === jP || void 0 === jP ? void 0 : jP.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const vP = {
+         manifest: (0, AP.o)(PP, {
+           apiVersion: SP,
+           keepCircleShadows: lP
+         }),
+         files: gP
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/338.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/338.js#L1)

```diff
- /*! For license information please see 0b7cto.338.40bc40e2.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.338.edfb9588.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/338.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/338.js#L5)

```diff
-   44616: (xx, px, gx) => {
+   45046: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/338.js#L7-L24) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/338.js#L7-L18)

```diff
-       getAnalytics: () => rp,
-       getGoogleAnalyticsClientId: () => Rp,
-       initializeAnalytics: () => mp,
-       isSupported: () => Ep,
-       logEvent: () => Zg,
-       setAnalyticsCollectionEnabled: () => pg,
-       setConsent: () => Pg,
-       setCurrentScreen: () => jp,
-       setDefaultEventParameters: () => gg,
-       setUserId: () => Ap,
-       setUserProperties: () => xg,
-       settings: () => Sp
+       FirebaseError: () => AP.c,
+       SDK_VERSION: () => AP.g,
+       _DEFAULT_ENTRY_NAME: () => AP.i,
+       mSP: () => AP.m,
+       _addOrOverwriteComponent: () => AP.n,
+       _apps: () => AP.o,
+       _clearComponents: () => AP.s,
+       _components: () => AP.t,
+       _getProvider: () => AP.u,
+       _registerComponent: () => AP.w,
+       _removeServiceInstance: () => AP.z,
+       deleteApp: () => AP.D,
+       getApp: () => AP.I,
+       getApps: () => AP.E,
+       initializeApp: () => AP.J,
+       onLog: () => AP.M,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/338.js#L26-L27) · [Before (L20-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/338.js#L20-L1039)

```diff
-     var Zx = gx(44601),
-       Px = gx(44614),
-       Ux = gx(44612),
-       bx = gx(44603);
-     let Fx, fx;
-     const zx = new WeakMap,
-       kx = new WeakMap,
-       sx = new WeakMap,
-       ax = new WeakMap,
-       wx = new WeakMap;
-     let Nx = {
-       get(xx, px, gx) {
-         if (xx instanceof IDBTransaction) {
-           if ("done" === px) return kx.get(xx);
-           if ("objectStoreNames" === px) return xx.objectStoreNames || sx.get(xx);
-           if ("store" === px) return gx.objectStoreNames[1] ? void 0 : gx.objectStore(gx.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var AP = RP(45053);
+     (0, AP.Q)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see 0b7cto.339.4b621443.chunk.js.LICENSE.txt */
+ /*! For license information please see i61msn.339.9312901d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L3059` → after: `L5-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L5-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L5-L93) · [Before (L5-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L5-L3059)

```diff
-     44625: (xx, px, gx) => {
-         gx.r(px), gx.d(px, {
-           ActionCodeOperation: () => ax,
-           ActionCodeURL: () => Rp,
-           AuthCredential: () => Wp,
-           AuthErrorCodes: () => cx,
-           EmailAuthCredential: () => ip,
-           EmailAuthProvider: () => xg,
-           FacebookAuthProvider: () => Pg,
-           FactorId: () => fx,
-           GithubAuthProvider: () => bg,
-           GoogleAuthProvider: () => Ug,
-           OAuthCredential: () => mp,
-           OAuthProvider: () => Zg,
-           OperationType: () => sx,
-           PhoneAuthCredential: () => jp,
- ... (3039 more removed lines; see GitHub link above)
+   45064: (PP, JP, RP) => {
+     RP.d(JP, {
+       $: () => zP,
+       A: () => gP,
+       D: () => IP,
+       H: () => jP,
+       L: () => eP,
+       M: () => yP,
+       O: () => pP,
+       Q: () => aP,
+       T: () => LP,
+       X: () => HP,
+       ab: () => xP,
+       bb: () => mP,
+       c: () => vP,
+       cb: () => WP,
+ ... (73 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3147-L3173` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L96-L116) · [Before (L3147-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3147-L3173)

```diff
-           }
-           async _set(xx, px) {
-             return this._withPendingWrite((async () => (await this._withRetries((gx => JZ(gx, xx, px))), this.localCache[xx] = px, this.notifyServiceWorker(xx))))
-           }
-           async _get(xx) {
-             const px = await this._withRetries((px => async function(xx, px) {
-               const gx = yZ(xx, !1).get(px),
-                 Zx = await new XZ(gx).toPromise();
-               return void 0 === Zx ? null : Zx.value
-             }(px, xx)));
-             return this.localCache[xx] = px, px
-           }
-           async _remove(xx) {
-             return this._withPendingWrite((async () => (await this._withRetries((px => QZ(px, xx))), delete this.localCache[xx], this.notifyServiceWorker(xx))))
-           }
-           async _poll() {
- ... (11 more removed lines; see GitHub link above)
+             return JP.join("")
+           }(this.decodeStringToByteArray(PP, JP))
+         },
+         decodeStringToByteArray(PP, JP) {
+           this.init_();
+           const RP = JP ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             AP = [];
+           for (let fP = 0; fP < PP.length;) {
+             const JP = RP[PP.charAt(fP++)],
+               SP = fP < PP.length ? RP[PP.charAt(fP)] : 0;
+             ++fP;
+             const GP = fP < PP.length ? RP[PP.charAt(fP)] : 64;
+             ++fP;
+             const lP = fP < PP.length ? RP[PP.charAt(fP)] : 64;
+             if (++fP, null == JP || null == SP || null == GP || null == lP) throw new sP;
+             const wP = JP << 2 | SP >> 4;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3175-L3335` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L118) · [Before (L3175-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3175-L3335)

```diff
-               of xx) gx.add(Zx), JSON.stringify(this.localCache[Zx]) !== JSON.stringify(Px) && (this.notifyListeners(Zx, Px), px.push(Zx));
-             for (const Zx of Object.keys(this.localCache)) this.localCache[Zx] && !gx.has(Zx) && (this.notifyListeners(Zx, null), px.push(Zx));
-             return px
-           }
-           notifyListeners(xx, px) {
-             this.localCache[xx] = px;
-             const gx = this.listeners[xx];
-             if (gx)
-               for (const Zx of Array.from(gx)) Zx(px)
-           }
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
-           }
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
-           }
- ... (145 more removed lines; see GitHub link above)
+             }
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3337` → after: `L120-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L120-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L120-L160) · [Before (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3337)

```diff
-           render() {
+           return AP
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let PP = 0; PP < this.ENCODED_VALS.length; PP++) this.byteToCharMap_[PP] = this.ENCODED_VALS.charAt(PP), this.charToByteMap_[this.byteToCharMap_[PP]] = PP, this.byteToCharMapWebSafe_[PP] = this.ENCODED_VALS_WEBSAFE.charAt(PP), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class sP extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const SP = function(PP) {
+         return function(PP) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3339` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L162) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3339)

```diff
-               this.assertNotDestroyed()
+               PP = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3341` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L164) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3341)

```diff
-               return Promise.reject(xx)
+               return
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3343-L3352` → after: `L166-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L166-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L166-L267) · [Before (L3343-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3343-L3352)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((xx => {
-               throw this.renderPromise = null, xx
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((xx => {
-               this.container.removeChild(xx)
+             const JP = PP && GP(PP[1]);
+             return JP && JSON.parse(JP)
+           })()
+         } catch (PP) {
+           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${PP}`)
+         }
+       },
+       IP = PP => {
+         var JP, RP;
+         return null === (RP = null === (JP = wP()) || void 0 === JP ? void 0 : JP.emulatorHosts) || void 0 === RP ? void 0 : RP[PP]
+       },
+       gP = () => {
+         var PP;
+         return null === (PP = wP()) || void 0 === PP ? void 0 : PP.config
+       },
+       jP = PP => {
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3354-L3427` → after: `L269-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L269-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L269-L369) · [Before (L3354-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3354-L3427)

```diff
-           }
-           validateStartingState() {
-             Lx(!this.parameters.sitekey, this.auth, "argument-error"), Lx(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Lx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(xx) {
-             return px => {
-               if (this.tokenChangeListeners.forEach((xx => xx(px))), "function" === typeof xx) xx(px);
-               else if ("string" === typeof xx) {
-                 const gx = TZ()[xx];
-                 "function" === typeof gx && gx(px)
-               }
-             }
-           }
-           assertNotDestroyed() {
-             Lx(!this.destroyed, this.auth, "internal-error")
-           }
- ... (58 more removed lines; see GitHub link above)
+           }(AP, JP) : "Error",
+           sP = `${this.serviceName}: ${fP} (${RP}).`;
+         return new DP(RP, sP, JP)
+       }
+     }
+     const hP = /\{\$([^}]+)}/g;
+ 
+     function aP(PP) {
+       for (const JP in PP)
+         if (Object.prototype.hasOwnProperty.call(PP, JP)) return !1;
+       return !0
+     }
+ 
+     function YP(PP, JP) {
+       if (PP === JP) return !0;
+       const RP = Object.keys(PP),
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3429-L3536` → after: `L371-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L371-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L371-L483) · [Before (L3429-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3429-L3536)

```diff
-             let Ux;
-             if (Lx("string" === typeof Px, xx, "argument-error"), Lx(gx.type === iZ, xx, "argument-error"), Ux = "string" === typeof px ? {
-                 phoneNumber: px
-               } : px, "session" in Ux) {
-               const px = Ux.session;
-               if ("phoneNumber" in Ux) {
-                 Lx("enroll" === px.type, xx, "internal-error");
-                 const gx = await
-                 function(xx, px) {
-                   return Wx(xx, "POST", "/v2/accounts/mfaEnrollment:start", Kx(xx, px))
-                 }(xx, {
-                   idToken: px.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: Ux.phoneNumber,
-                     recaptchaToken: Px
-                   }
- ... (92 more removed lines; see GitHub link above)
+             this.finalError ? AP.error(this.finalError) : AP.complete()
+           } catch (PP) {}
+         })), this.observers.push(AP), fP
+       }
+       unsubscribeOne(PP) {
+         void 0 !== this.observers && void 0 !== this.observers[PP] && (delete this.observers[PP], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(PP) {
+         if (!this.finalized)
+           for (let JP = 0; JP < this.observers.length; JP++) this.sendOne(JP, PP)
+       }
+       sendOne(PP, JP) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[PP]) try {
+             JP(this.observers[PP])
+           } catch (RP) {
+ ... (97 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3538-L3595` → after: `L485-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L485-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L485-L502) · [Before (L3538-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3538-L3595)

```diff
-             return xx && (px.idToken = xx), px
-           }
-         }
- 
-         function UP(xx) {
-           return qg(xx.auth, new PP(xx), xx.bypassAuthState)
-         }
- 
-         function bP(xx) {
-           const {
-             auth: px,
-             user: gx
-           } = xx;
-           return Lx(gx, px, "internal-error"), Yg(gx, new PP(xx), xx.bypassAuthState)
-         }
-         async function FP(xx) {
- ... (42 more removed lines; see GitHub link above)
+           PP.addEventListener("complete", fP), PP.addEventListener("error", sP), PP.addEventListener("abort", sP)
+         }));
+         wP.set(PP, JP)
+       }(PP), JP = PP, (SP || (SP = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((PP => JP instanceof PP)) ? new Proxy(PP, vP) : PP);
+       var JP
+     }
+ 
+     function pP(PP) {
+       if (PP instanceof IDBRequest) return function(PP) {
+         const JP = new Promise(((JP, RP) => {
+           const AP = () => {
+               PP.removeEventListener("success", fP), PP.removeEventListener("error", sP)
+             },
+             fP = () => {
+               JP(pP(PP.result)), AP()
+             },
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3597-L3600` → after: `L504-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L504-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L504-L860) · [Before (L3597-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3597-L3600)

```diff
-             try {
-               this.resolve(await this.getIdpTask(bx)(Fx))
-             } catch (fx) {
-               this.reject(fx)
+           PP.addEventListener("success", fP), PP.addEventListener("error", sP)
+         }));
+         return JP.then((JP => {
+           JP instanceof IDBCursor && lP.set(JP, PP)
+         })).catch((() => {})), jP.set(JP, PP), JP
+       }(PP);
+       if (gP.has(PP)) return gP.get(PP);
+       const JP = zP(PP);
+       return JP !== PP && (gP.set(PP, JP), jP.set(JP, PP)), JP
+     }
+     const xP = PP => jP.get(PP);
+     const LP = ["get", "getKey", "getAll", "getAllKeys", "count"],
+       HP = ["put", "add", "delete", "clear"],
+       ZP = new Map;
+ 
+     function nP(PP, JP) {
+ ... (341 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3602-L3618` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L862-L864) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3602-L3618)

```diff
-           }
-           onError(xx) {
-             this.reject(xx)
-           }
-           getIdpTask(xx) {
-             switch (xx) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return UP;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return FP;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return bP;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             return {
+               heartbeatsToSend: RP,
+               unsentEntries: AP
```

#### 14. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3620-L3707` → after: `L866-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L866-L897) · [Before (L3620-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3620-L3707)

```diff
-           }
-           resolve(xx) {
-             Cx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(xx), this.unregisterAndCleanUp()
-           }
-           reject(xx) {
-             Cx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(xx), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const zP = new Xx(2e3, 1e4);
-         async function kP(xx, px, gx) {
-           const Zx = Xp(xx);
-           nx(xx, px, pg);
-           const Px = ZP(Zx, gx);
- ... (72 more removed lines; see GitHub link above)
+           }(this._heartbeatsCache.heartbeats),
+           AP = (0, sP.s)(JSON.stringify({
+             version: 2,
+             heartbeats: JP
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = PP, RP.length > 0 ? (this._heartbeatsCache.heartbeats = RP, await this.Oz.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Oz.overwrite(this._heartbeatsCache)), AP
+       }
+     }
+ 
+     function aJ() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class YJ {
+       constructor(PP) {
+         this.app = PP, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3711` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L900-L901) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3711)

```diff
-             return this.bypassAuthState || lP.set(this.auth._key(), (() => Promise.resolve(null))), xx()
+           }(this.app) || {
+             heartbeats: []
```

#### 16. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3775-L3831` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L904-L905) · [Before (L3775-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3775-L3831)

```diff
-         async function LP(xx, px) {
-           let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const Zx = Xp(xx),
-             Px = ZP(Zx, px),
-             Ux = new IP(Zx, Px, gx),
-             bx = await Ux.execute();
-           return bx && !gx && (delete bx.user._redirectEventId, await Zx._persistUserIfCurrent(bx.user), await Zx._setRedirectUser(null, px)), bx
-         }
-         async function TP(xx) {
-           const px = oZ(`${xx.uid}:::`);
-           return xx._redirectEventId = px, await xx.auth._setRedirectUser(xx), await xx.auth._persistUserIfCurrent(xx), px
-         }
-         class CP {
-           constructor(xx) {
-             this.auth = xx, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
-           }
- ... (41 more removed lines; see GitHub link above)
+         return {
+           heartbeats: []
```

#### 17. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3833-L3835` → after: `L907-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L907-L915) · [Before (L3833-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3833-L3835)

```diff
- 
-         function HP(xx) {
-           return [xx.type, xx.eventId, xx.sessionId, xx.tenantId].filter((xx => xx)).join("-")
+       }
+       async overwrite(PP) {
+         var JP;
+         if (await this._canUseIndexedDBPromise) {
+           const RP = await this.read();
+           return DJ(this.app, {
+             lastSentHeartbeatDate: null !== (JP = PP.lastSentHeartbeatDate) && void 0 !== JP ? JP : RP.lastSentHeartbeatDate,
+             heartbeats: PP.heartbeats
+           })
```

#### 18. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3837-L3843` → after: `L917-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L917-L925) · [Before (L3837-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3837-L3843)

```diff
- 
-         function BP(xx) {
-           let {
-             type: px,
-             error: gx
-           } = xx;
-           return "unknown" === px && "auth/no-auth-event" === (null === gx || void 0 === gx ? void 0 : gx.code)
+       }
+       async add(PP) {
+         var JP;
+         if (await this._canUseIndexedDBPromise) {
+           const RP = await this.read();
+           return DJ(this.app, {
+             lastSentHeartbeatDate: null !== (JP = PP.lastSentHeartbeatDate) && void 0 !== JP ? JP : RP.lastSentHeartbeatDate,
+             heartbeats: [...RP.heartbeats, ...PP.heartbeats]
+           })
```

#### 19. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3845-L3855` → after: `L927-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L927-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L927-L975) · [Before (L3845-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3845-L3855)

```diff
-         const eP = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           XP = /^https?/;
-         async function yP(xx) {
-           if (xx.config.emulator) return;
-           const {
-             authorizedDomains: px
-           } = await async function(xx) {
-             return Wx(xx, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(xx);
-           for (const Zx of px) try {
-             if (DP(Zx)) return
+       }
+     }
+ 
+     function iJ(PP) {
+       return (0, sP.s)(JSON.stringify({
+         version: 2,
+         heartbeats: PP
+       })).length
+     }
+     var WJ;
+     WJ = "", fJ(new AP.h("platform-logger", (PP => new DP(PP)), "PRIVATE")), fJ(new AP.h("heartbeat", (PP => new hJ(PP)), "PRIVATE")), pJ(TP, hP, WJ), pJ(TP, hP, "esm2017"), pJ("fire-js", "")
+   },
+   45062: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       h: () => fP
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3917-L3960` → after: `L978-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L978-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L978-L1017) · [Before (L3917-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3917-L3960)

```diff
-         const tP = new Xx(5e3, 15e3),
-           OP = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           VP = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- ... (28 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(JP).promise
+       }
+       getImmediate(PP) {
+         var JP;
+         const RP = this.normalizeInstanceIdentifier(null === PP || void 0 === PP ? void 0 : PP.identifier),
+           AP = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.optional) && void 0 !== JP && JP;
+         if (!this.isInitialized(RP) && !this.shouldAutoInitialize()) {
+           if (AP) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: RP
+           })
+         } catch (fP) {
+           if (AP) return null;
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3964-L3995` → after: `L1021-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1021-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L1021-L1071) · [Before (L3964-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3964-L3995)

```diff
- 
-         function uP(xx, px, gx) {
-           let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const bx = Math.max((window.screen.availHeight - Ux) / 2, 0).toString(),
-             Fx = Math.max((window.screen.availWidth - Px) / 2, 0).toString();
-           let fx = "";
-           const zx = Object.assign(Object.assign({}, GP), {
-               width: Px.toString(),
-               height: Ux.toString(),
-               top: bx,
-               left: Fx
-             }),
-             kx = (0, Zx.K)().toLowerCase();
-           gx && (fx = wp(kx) ? "_blank" : gx), sp(kx) && (px = px || "http://localhost", zx.scrollbars = "yes");
-           const sx = Object.entries(zx).reduce(((xx, px) => {
- ... (16 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
+         this.instancesDeferred.delete(PP), this.instancesOptions.delete(PP), this.instances.delete(PP)
+       }
+       async delete() {
+         const PP = Array.from(this.instances.values());
+         await Promise.all([...PP.filter((PP => "INTERNAL" in PP)).map((PP => PP.INTERNAL.delete())), ...PP.filter((PP => "_delete" in PP)).map((PP => PP._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
+         return this.instances.has(PP)
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L3997-L4018` → after: `L1073-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1073-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L1073-L1222) · [Before (L3997-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L3997-L4018)

```diff
-           return new SP(ax)
-         }
-         const iP = "__/auth/handler",
-           rP = "emulator/auth/handler",
-           mP = encodeURIComponent("fac");
-         async function EP(xx, px, gx, Ux, bx, Fx) {
-             Lx(xx.config.authDomain, xx, "auth-domain-config-required"), Lx(xx.config.apiKey, xx, "invalid-api-key");
-             const fx = {
-               apiKey: xx.config.apiKey,
-               appName: xx.name,
-               authType: gx,
-               redirectUrl: Ux,
-               v: Px.e,
-               eventId: bx
-             };
-             if (px instanceof pg) {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getOrInitializeService(PP) {
+         let {
+           instanceIdentifier: JP,
+           options: RP = {}
+         } = PP, AP = this.instances.get(JP);
+         if (!AP && this.component && (AP = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (fP = JP, fP === sP ? void 0 : fP),
+             options: RP
+           }), this.instances.set(JP, AP), this.instancesOptions.set(JP, RP), this.invokeOnInitCallbacks(AP, JP), this.component.onInstanceCreated)) try {
+           this.component.onInstanceCreated(this.container, JP, AP)
+         } catch (SP) {}
+         var fP;
+         return AP || null
+       }
+       normalizeInstanceIdentifier() {
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4020-L4026` → after: `L1224-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1224-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/339.js#L1224-L1237) · [Before (L4020-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/339.js#L4020-L4026)

```diff
-             xx.tenantId && (fx.tid = xx.tenantId);
-             const zx = fx;
-             for (const Zx of Object.keys(zx)) void 0 === zx[Zx] && delete zx[Zx];
-             const kx = await xx._getAppCheckToken(),
-               sx = kx ? `#${mP}=${encodeURIComponent(kx)}` : "";
-             return `${function(xx){let{config:px}=xx;if(!px.emulator)return`
-             https: //${px.authDomain}/${iP}`;return yx(px,rP)}(xx)}?${(0,Zx.$)(zx).slice(1)}${sx}`}const jP="webStorageSupport";const RP=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=hZ,this._completeRedirectF … [truncated]
+           })).filter((PP => PP)).join(" ");
+           RP >= (null !== AP && void 0 !== AP ? AP : JP.logLevel) && PP({
+             level: fP[RP].toLowerCase(),
+             message: lP,
+             args: SP,
+             type: JP.name
+           })
+         }
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const PP in modules) Object.freeze(modules[PP]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4-L143` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L5-L18) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L4-L143)

```diff
-   44670: (xx, px, gx) => {
-     gx.d(px, {
-       $c: () => hx,
-       $e: () => eg,
-       A: () => rp,
-       Ac: () => Yx,
-       Ad: () => ap,
-       Af: () => jg,
-       Be: () => yg,
-       Cb: () => vp,
-       Cd: () => Ep,
-       Dc: () => Zx,
-       De: () => Og,
-       E: () => ax,
-       Ed: () => Op,
-       Ef: () => Wg,
- ... (124 more removed lines; see GitHub link above)
+   45075: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       getAnalytics: () => MJ,
+       getGoogleAnalyticsClientId: () => VJ,
+       initializeAnalytics: () => UJ,
+       isSupported: () => tJ,
+       logEvent: () => RR,
+       setAnalyticsCollectionEnabled: () => PR,
+       setConsent: () => AR,
+       setCurrentScreen: () => bJ,
+       setDefaultEventParameters: () => JR,
+       setUserId: () => EJ,
+       setUserProperties: () => uJ,
+       settings: () => QJ
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L145-L800` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L20-L41) · [Before (L145-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L145-L800)

```diff
-     const Zx = -2147483648,
-       Px = 12,
-       Ux = 12,
-       bx = 4095,
-       Fx = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       fx = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (640 more removed lines; see GitHub link above)
+     var AP = RP(45053),
+       fP = RP(45071),
+       sP = RP(45064),
+       SP = RP(45062);
+     let GP, lP;
+     const wP = new WeakMap,
+       IP = new WeakMap,
+       gP = new WeakMap,
+       jP = new WeakMap,
+       vP = new WeakMap;
+     let yP = {
+       get(PP, JP, RP) {
+         if (PP instanceof IDBTransaction) {
+           if ("done" === JP) return IP.get(PP);
+           if ("objectStoreNames" === JP) return PP.objectStoreNames || gP.get(PP);
+           if ("store" === JP) return RP.objectStoreNames[1] ? void 0 : RP.objectStore(RP.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L802-L856` → after: `L43-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L43-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L43-L53) · [Before (L802-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L802-L856)

```diff
-     function zg(xx, px, gx, Zx, Px) {
-       var Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx;
-       switch (xx) {
-         case 32:
-           return 4 === Zx && (null === (Ux = Px.tickEnd) || void 0 === Ux || Ux.call(Px, cp.Hs(px, gx)), !0);
-         case 33:
-           return 12 === Zx && (null === (bx = Px.entitySpawned) || void 0 === bx || bx.call(Px, vp.serverId(px, gx), vp.index(px, gx), vp.kind(px, gx)), !0);
-         case 34:
-           return 12 === Zx && (null === (Fx = Px.entityDespawned) || void 0 === Fx || Fx.call(Px, vp.serverId(px, gx), vp.index(px, gx), vp.kind(px, gx)), !0);
-         case 39:
-           return !(Zx < 20) && (null === (fx = Px.changeBlockFail) || void 0 === fx || fx.call(Px, dp.pos(px, gx, 0), dp.pos(px, gx, 1), dp.pos(px, gx, 2), dp.actual(px, gx), dp.dataLen(px, gx), gx + 20, Zx - 20), !0);
-         case 46:
-           return 0 === Zx && (null === (zx = Px.changeBlockFailEnd) || void 0 === zx || zx.call(Px), !0);
-         case 48:
-           return 20 === Zx && (null === (kx = Px.inventoryEvent) || void 0 === kx || kx.call(Px, Yp.what(px, gx), Yp.value(px, gx), Yp.pos(px, gx, 0), Yp.pos(px, gx, 1), Yp.pos(px, gx, 2), Yp.block(px, gx)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function zP(PP) {
+       return PP !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (lP || (lP = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(PP) ? function() {
+         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
+         return PP.apply(LP(this), RP), xP(wP.get(this))
+       } : function() {
+         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
+         return xP(PP.apply(LP(this), RP))
+       } : function(JP) {
+         for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
+         const sP = PP.call(LP(this), JP, ...AP);
+         return gP.set(sP, JP.sort ? JP.sort() : [JP]), xP(sP)
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L916` → after: `L58-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L58-L74) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L916)

```diff
-       return sg.buffer !== xx.buffer && (sg = new Uint8Array(xx.buffer)), sg
+       return "function" === typeof PP ? zP(PP) : (PP instanceof IDBTransaction && function(PP) {
+         if (IP.has(PP)) return;
+         const JP = new Promise(((JP, RP) => {
+           const AP = () => {
+               PP.removeEventListener("complete", fP), PP.removeEventListener("error", sP), PP.removeEventListener("abort", sP)
+             },
+             fP = () => {
+               JP(), AP()
+             },
+             sP = () => {
+               RP(PP.error || new DOMException("AbortError", "AbortError")), AP()
+             };
+           PP.addEventListener("complete", fP), PP.addEventListener("error", sP), PP.addEventListener("abort", sP)
+         }));
+         IP.set(PP, JP)
+       }(PP), JP = PP, (GP || (GP = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((PP => JP instanceof PP)) ? new Proxy(PP, yP) : PP);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L919-L922` → after: `L77-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L77-L97) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L919-L922)

```diff
-     function wg(xx, px, gx) {
-       const Zx = xx.vs(66, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint8(Zx + 0, gx), !0
+     function xP(PP) {
+       if (PP instanceof IDBRequest) return function(PP) {
+         const JP = new Promise(((JP, RP) => {
+           const AP = () => {
+               PP.removeEventListener("success", fP), PP.removeEventListener("error", sP)
+             },
+             fP = () => {
+               JP(xP(PP.result)), AP()
+             },
+             sP = () => {
+               RP(PP.error), AP()
+             };
+           PP.addEventListener("success", fP), PP.addEventListener("error", sP)
+         }));
+         return JP.then((JP => {
+           JP instanceof IDBCursor && wP.set(JP, PP)
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L925-L928` → after: `L104-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L104-L117) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L925-L928)

```diff
-     function Ng(xx, px, gx) {
-       const Zx = xx.vs(67, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint32(Zx + 0, gx, !0), !0
+     function DP(PP, JP) {
+       if (!(PP instanceof IDBDatabase) || JP in PP || "string" !== typeof JP) return;
+       if (nP.get(JP)) return nP.get(JP);
+       const RP = JP.replace(/FromIndex$/, ""),
+         AP = JP !== RP,
+         fP = ZP.includes(RP);
+       if (!(RP in (AP ? IDBIndex : IDBObjectStore).prototype) || !fP && !HP.includes(RP)) return;
+       const sP = async function(PP) {
+         const JP = this.transaction(PP, fP ? "readwrite" : "readonly");
+         let sP = JP.store;
+         for (var SP = arguments.length, GP = new Array(SP > 1 ? SP - 1 : 0), lP = 1; lP < SP; lP++) GP[lP - 1] = arguments[lP];
+         return AP && (sP = sP.index(GP.shift())), (await Promise.all([sP[RP](...GP), fP && JP.done]))[0]
+       };
+       return nP.set(JP, sP), sP
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L931-L934` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L140-L141) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L931-L934)

```diff
-     function lg(xx, px, gx) {
-       const Zx = xx.vs(68, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint8(Zx + 0, gx), !0
+     function rP(PP) {
+       return PP instanceof sP.j && PP.code.includes("request-failed")
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L937-L941` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L144-L148) · [Before (L937-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L937-L941)

```diff
-     function Ig(xx, px, gx, Zx) {
-       const Px = xx.vs(69, px, 4 + Zx.length);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setUint8(Px + 0, gx), ag(Ux).set(Zx, Ux.byteOffset + Px + 4), !0
+     function XP(PP) {
+       let {
+         projectId: JP
+       } = PP;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${JP}/installations`
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L944-L948` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L151-L158) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L944-L948)

```diff
-     function cg(xx, px, gx, Zx, Px) {
-       const Ux = xx.vs(128, px, 4 + Px.length);
-       if (Ux < 0) return !1;
-       const bx = xx.view;
-       return bx.setUint8(Ux + 0, gx), bx.setUint16(Ux + 2, Zx, !0), ag(bx).set(Px, bx.byteOffset + Ux + 4), !0
+     function oP(PP) {
+       return {
+         token: PP.token,
+         requestStatus: 2,
+         expiresIn: (JP = PP.expiresIn, Number(JP.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var JP
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L950-L954` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L160-L167) · [Before (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L950-L954)

```diff
- 
-     function vg(xx, px, gx) {
-       const Zx = xx.vs(131, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setInt32(Zx + 0, gx, !0), !0
+     async function NP(PP, JP) {
+       const RP = (await JP.json()).error;
+       return OP.create("request-failed", {
+         requestName: PP,
+         serverCode: RP.code,
+         serverMessage: RP.message,
+         serverStatus: RP.status
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L957-L960` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L170-L178) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L957-L960)

```diff
-     function dg(xx, px, gx) {
-       const Zx = xx.vs(132, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint32(Zx + 0, gx, !0), !0
+     function cP(PP) {
+       let {
+         apiKey: JP
+       } = PP;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": JP
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L963-L966` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L181-L188) · [Before (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L963-L966)

```diff
-     function Yg(xx, px, gx) {
-       const Zx = xx.vs(133, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint32(Zx + 0, gx, !0), !0
+     function FP(PP, JP) {
+       let {
+         refreshToken: RP
+       } = JP;
+       const AP = cP(PP);
+       return AP.append("Authorization", function(PP) {
+         return `${iP} ${PP}`
+       }(RP)), AP
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L968-L972` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L190-L192) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L968-L972)

```diff
- 
-     function qg(xx, px, gx) {
-       const Zx = xx.vs(144, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint8(Zx + 0, gx), !0
+     async function kP(PP) {
+       const JP = await PP();
+       return JP.status >= 500 && JP.status < 600 ? PP() : JP
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L975-L979` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L195-L198) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L975-L979)

```diff
-     function hg(xx, px, gx, Zx, Px) {
-       const Ux = xx.vs(145, px, 12);
-       if (Ux < 0) return !1;
-       const bx = xx.view;
-       return bx.setInt32(Ux + 0, gx, !0), bx.setInt32(Ux + 4, Zx, !0), bx.setInt32(Ux + 8, Px, !0), !0
+     function qP(PP) {
+       return new Promise((JP => {
+         setTimeout(JP, PP)
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L982-L986` → after: `L202-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L202-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L202-L214) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L982-L986)

```diff
-     function ng(xx, px, gx, Zx) {
-       const Px = xx.vs(256, px, 4 + Zx.length);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setUint16(Px + 0, gx, !0), ag(Ux).set(Zx, Ux.byteOffset + Px + 4), !0
+     function dP() {
+       try {
+         const PP = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(PP), PP[0] = 112 + PP[0] % 16;
+         const JP = function(PP) {
+           const JP = (RP = PP, btoa(String.fromCharCode(...RP)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var RP;
+           return JP.substr(0, 22)
+         }(PP);
+         return eP.test(JP) ? JP : ""
+       } catch (PP) {
+         return ""
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L989-L992` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L217-L218) · [Before (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L989-L992)

```diff
-     function og(xx, px, gx) {
-       const Zx = xx.vs(258, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint8(Zx + 0, gx), !0
+     function KP(PP) {
+       return `${PP.appName}!${PP.appId}`
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L995-L1002` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L222-L232) · [Before (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L995-L1002)

```diff
-     function Lg(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-       const zx = xx.vs(320, px, 48 + fx.length);
-       if (zx < 0) return !1;
-       const kx = xx.view;
-       kx.setUint32(zx + 0, gx, !0), kx.setUint16(zx + 4, Zx, !0), kx.setUint16(zx + 6, Px, !0), kx.setUint32(zx + 8, Ux, !0);
-       for (let sx = 0; sx < 3; sx++) kx.setFloat64(zx + 12 + 8 * sx, bx[sx], !0);
-       for (let sx = 0; sx < 3; sx++) kx.setFloat32(zx + 36 + 4 * sx, Fx[sx], !0);
-       return ag(kx).set(fx, kx.byteOffset + zx + 48), !0
+     function QP(PP, JP) {
+       const RP = KP(PP);
+       CP(RP, JP),
+         function(PP, JP) {
+           const RP = UP();
+           RP && RP.postMessage({
+             key: PP,
+             fid: JP
+           });
+           tP()
+         }(RP, JP)
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1005-L1012` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L235-L238) · [Before (L1005-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1005-L1012)

```diff
-     function Tg(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-       const zx = xx.vs(321, px, 48 + fx.length);
-       if (zx < 0) return !1;
-       const kx = xx.view;
-       kx.setUint32(zx + 0, gx, !0), kx.setInt32(zx + 4, Zx, !0), kx.setUint16(zx + 8, Px, !0), kx.setUint16(zx + 10, Ux, !0);
-       for (let sx = 0; sx < 3; sx++) kx.setFloat64(zx + 12 + 8 * sx, bx[sx], !0);
-       for (let sx = 0; sx < 3; sx++) kx.setFloat32(zx + 36 + 4 * sx, Fx[sx], !0);
-       return ag(kx).set(fx, kx.byteOffset + zx + 48), !0
+     function CP(PP, JP) {
+       const RP = BP.get(PP);
+       if (RP)
+         for (const AP of RP) AP(JP)
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1015-L1022` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L242-L245) · [Before (L1015-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1015-L1022)

```diff
-     function Cg(xx, px, gx, Zx, Px, Ux, bx) {
-       const Fx = xx.vs(322, px, 44 + bx.length);
-       if (Fx < 0) return !1;
-       const fx = xx.view;
-       fx.setUint32(Fx + 0, gx, !0), fx.setUint32(Fx + 4, Zx, !0);
-       for (let zx = 0; zx < 3; zx++) fx.setFloat64(Fx + 8 + 8 * zx, Px[zx], !0);
-       for (let zx = 0; zx < 3; zx++) fx.setFloat32(Fx + 32 + 4 * zx, Ux[zx], !0);
-       return ag(fx).set(bx, fx.byteOffset + Fx + 44), !0
+     function UP() {
+       return !MP && "BroadcastChannel" in self && (MP = new BroadcastChannel("[Firebase] FID Change"), MP.onmessage = PP => {
+         CP(PP.data.key, PP.data.fid)
+       }), MP
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1025-L1028` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L248-L249) · [Before (L1025-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1025-L1028)

```diff
-     function Hg(xx, px, gx) {
-       const Zx = xx.vs(323, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint32(Zx + 0, gx, !0), !0
+     function tP() {
+       0 === BP.size && MP && (MP.close(), MP = null)
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1031-L1037` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L254-L273) · [Before (L1031-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1031-L1037)

```diff
-     function Bg(xx, px, gx, Zx, Px, Ux) {
-       const bx = xx.vs(324, px, 32 + Ux.length);
-       if (bx < 0) return !1;
-       const Fx = xx.view;
-       Fx.setUint32(bx + 0, gx, !0), Fx.setUint32(bx + 4, Zx, !0);
-       for (let fx = 0; fx < 3; fx++) Fx.setFloat64(bx + 8 + 8 * fx, Px[fx], !0);
-       return ag(Fx).set(Ux, Fx.byteOffset + bx + 32), !0
+     function EP() {
+       return VP || (VP = function(PP, JP) {
+         let {
+           blocked: RP,
+           upgrade: AP,
+           blocking: fP,
+           terminated: sP
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const SP = indexedDB.open(PP, JP),
+           GP = xP(SP);
+         return AP && SP.addEventListener("upgradeneeded", (PP => {
+           AP(xP(SP.result), PP.oldVersion, PP.newVersion, xP(SP.transaction))
+         })), RP && SP.addEventListener("blocked", (() => RP())), GP.then((PP => {
+           sP && PP.addEventListener("close", (() => sP())), fP && PP.addEventListener("versionchange", (() => fP()))
+         })).catch((() => {})), GP
+       }("firebase-installations-database", 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1039-L1041` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L275-L280) · [Before (L1039-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1039-L1041)

```diff
- 
-     function eg(xx, px) {
-       return !(xx.vs(325, px, 0) < 0)
+     async function uP(PP, JP) {
+       const RP = KP(PP),
+         AP = (await EP()).transaction(bP, "readwrite"),
+         fP = AP.objectStore(bP),
+         sP = await fP.get(RP);
+       return await fP.put(JP, RP), await AP.done, sP && sP.fid === JP.fid || QP(PP, JP.fid), JP
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1043-L1048` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L282-L285) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1043-L1048)

```diff
- 
-     function Xg(xx, px, gx, Zx, Px, Ux) {
-       const bx = xx.vs(384, px, 16);
-       if (bx < 0) return !1;
-       const Fx = xx.view;
-       return Fx.setUint32(bx + 0, gx, !0), Fx.setUint32(bx + 4, Zx, !0), Fx.setFloat32(bx + 8, Px, !0), Fx.setFloat32(bx + 12, Ux, !0), !0
+     async function PJ(PP) {
+       const JP = KP(PP),
+         RP = (await EP()).transaction(bP, "readwrite");
+       await RP.objectStore(bP).delete(JP), await RP.done
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1050-L1057` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L287-L293) · [Before (L1050-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1050-L1057)

```diff
- 
-     function yg(xx, px, gx, Zx, Px, Ux, bx) {
-       const Fx = xx.vs(385, px, 36 + bx.length);
-       if (Fx < 0) return !1;
-       const fx = xx.view;
-       fx.setUint32(Fx + 0, gx, !0), fx.setUint32(Fx + 4, Zx, !0);
-       for (let zx = 0; zx < 3; zx++) fx.setFloat64(Fx + 8 + 8 * zx, Px[zx], !0);
-       return fx.setUint32(Fx + 32, Ux, !0), ag(fx).set(bx, fx.byteOffset + Fx + 36), !0
+     async function JJ(PP, JP) {
+       const RP = KP(PP),
+         AP = (await EP()).transaction(bP, "readwrite"),
+         fP = AP.objectStore(bP),
+         sP = await fP.get(RP),
+         SP = JP(sP);
+       return void 0 === SP ? await fP.delete(RP) : await fP.put(SP, RP), await AP.done, !SP || sP && sP.fid === SP.fid || QP(PP, SP.fid), SP
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1059-L1067` → after: `L295-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L295-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L295-L386) · [Before (L1059-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1059-L1067)

```diff
- 
-     function Dg(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-       const zx = xx.vs(386, px, 56 + fx.length);
-       if (zx < 0) return !1;
-       const kx = xx.view;
-       kx.setUint32(zx + 0, gx, !0), kx.setUint8(zx + 4, Zx);
-       for (let sx = 0; sx < 4; sx++) kx.setFloat32(zx + 8 + 4 * sx, Px[sx], !0);
-       for (let sx = 0; sx < 3; sx++) kx.setFloat64(zx + 24 + 8 * sx, Ux[sx], !0);
-       return kx.setUint32(zx + 48, bx, !0), kx.setUint32(zx + 52, Fx, !0), ag(kx).set(fx, kx.byteOffset + zx + 56), !0
+     async function RJ(PP) {
+       let JP;
+       const RP = await JJ(PP.appConfig, (RP => {
+         const AP = function(PP) {
+             const JP = PP || {
+               fid: dP(),
+               registrationStatus: 0
+             };
+             return sJ(JP)
+           }(RP),
+           fP = function(PP, JP) {
+             if (0 === JP.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: JP,
+                   registrationPromise: Promise.reject(OP.create("app-offline"))
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1069-L1079` → after: `L388-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L388-L398) · [Before (L1069-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1069-L1079)

```diff
- 
-     function Jg(xx, px, gx, Zx, Px, Ux, bx, Fx, fx) {
-       const zx = xx.vs(387, px, 56);
-       if (zx < 0) return !1;
-       const kx = xx.view;
-       kx.setUint32(zx + 0, gx, !0), kx.setUint16(zx + 4, Zx, !0), kx.setUint8(zx + 6, Px);
-       for (let sx = 0; sx < 3; sx++) kx.setFloat64(zx + 8 + 8 * sx, Ux[sx], !0);
-       for (let sx = 0; sx < 2; sx++) kx.setFloat32(zx + 32 + 4 * sx, bx[sx], !0);
-       kx.setFloat32(zx + 40, Fx, !0);
-       for (let sx = 0; sx < 3; sx++) kx.setFloat32(zx + 44 + 4 * sx, fx[sx], !0);
-       return !0
+     async function AJ(PP) {
+       let JP = await fJ(PP.appConfig);
+       for (; 1 === JP.registrationStatus;) await qP(100), JP = await fJ(PP.appConfig);
+       if (0 === JP.registrationStatus) {
+         const {
+           installationEntry: JP,
+           registrationPromise: RP
+         } = await RJ(PP);
+         return RP || JP
+       }
+       return JP
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1082-L1085` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L401-L405) · [Before (L1082-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1082-L1085)

```diff
-     function Qg(xx, px, gx) {
-       const Zx = xx.vs(388, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint32(Zx + 0, gx, !0), !0
+     function fJ(PP) {
+       return JJ(PP, (PP => {
+         if (!PP) throw OP.create("installation-not-found");
+         return sJ(PP)
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1088-L1092` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L408-L413) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1088-L1092)

```diff
-     function Kg(xx, px, gx, Zx) {
-       const Px = xx.vs(389, px, 8);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setInt32(Px + 0, gx, !0), Ux.setFloat32(Px + 4, Zx, !0), !0
+     function sJ(PP) {
+       return 1 === (JP = PP).registrationStatus && JP.registrationTime + aP < Date.now() ? {
+         fid: PP.fid,
+         registrationStatus: 0
+       } : PP;
+       var JP
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1094-L1099` → after: `L415-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L415-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L415-L449) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1094-L1099)

```diff
- 
-     function Wg(xx, px, gx, Zx) {
-       const Px = xx.vs(390, px, 8);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setInt32(Px + 0, gx, !0), Ux.setFloat32(Px + 4, Zx, !0), !0
+     async function SJ(PP, JP) {
+       let {
+         appConfig: RP,
+         heartbeatServiceProvider: AP
+       } = PP;
+       const fP = function(PP, JP) {
+           let {
+             fid: RP
+           } = JP;
+           return `${XP(PP)}/${RP}/authTokens:generate`
+         }(RP, JP),
+         sP = FP(RP, JP),
+         SP = AP.getImmediate({
+           optional: !0
+         });
+       if (SP) {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1101-L1106` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L451-L500) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1101-L1106)

```diff
- 
-     function tg(xx, px, gx, Zx, Px, Ux) {
-       const bx = xx.vs(391, px, 12);
-       if (bx < 0) return !1;
-       const Fx = xx.view;
-       return Fx.setFloat32(bx + 0, gx, !0), Fx.setFloat32(bx + 4, Zx, !0), Fx.setUint8(bx + 8, Px), Fx.setUint8(bx + 9, Ux), !0
+     async function GJ(PP) {
+       let JP, RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const AP = await JJ(PP.appConfig, (AP => {
+         if (!wJ(AP)) throw OP.create("not-registered");
+         const fP = AP.authToken;
+         if (!RP && function(PP) {
+             return 2 === PP.requestStatus && ! function(PP) {
+               const JP = Date.now();
+               return JP < PP.creationTime || PP.creationTime + PP.expiresIn < JP + WP
+             }(PP)
+           }(fP)) return AP;
+         if (1 === fP.requestStatus) return JP = async function(PP, JP) {
+           let RP = await lJ(PP.appConfig);
+           for (; 1 === RP.authToken.requestStatus;) await qP(100), RP = await lJ(PP.appConfig);
+           const AP = RP.authToken;
+           return 0 === AP.requestStatus ? GJ(PP, JP) : AP
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1109-L1112` → after: `L503-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L503-L513) · [Before (L1109-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1109-L1112)

```diff
-     function Og(xx, px, gx) {
-       const Zx = xx.vs(392, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint32(Zx + 0, gx, !0), !0
+     function lJ(PP) {
+       return JJ(PP, (PP => {
+         if (!wJ(PP)) throw OP.create("not-registered");
+         const JP = PP.authToken;
+         return 1 === (RP = JP).requestStatus && RP.requestTime + aP < Date.now() ? Object.assign(Object.assign({}, PP), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : PP;
+         var RP
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1115-L1119` → after: `L516-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L516-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L516-L528) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1115-L1119)

```diff
-     function Vg(xx, px, gx, Zx, Px) {
-       const Ux = xx.vs(393, px, 12);
-       if (Ux < 0) return !1;
-       const bx = xx.view;
-       return bx.setUint32(Ux + 0, gx, !0), bx.setUint16(Ux + 4, Zx, !0), bx.setFloat32(Ux + 8, Px, !0), !0
+     function wJ(PP) {
+       return void 0 !== PP && 2 === PP.registrationStatus
+     }
+     async function IJ(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const RP = PP;
+       await async function(PP) {
+         const {
+           registrationPromise: JP
+         } = await RJ(PP);
+         JP && await JP
+       }(RP);
+       return (await GJ(RP, JP)).token
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1122-L1130` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L531-L534) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1122-L1130)

```diff
-     function Mg(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx) {
-       const ax = xx.vs(394, px, 56 + sx.length);
-       if (ax < 0) return !1;
-       const wx = xx.view;
-       wx.setUint32(ax + 0, gx, !0), wx.setUint16(ax + 4, Zx, !0), wx.setUint8(ax + 6, Px), wx.setUint8(ax + 7, Ux);
-       for (let Nx = 0; Nx < 3; Nx++) wx.setFloat64(ax + 8 + 8 * Nx, bx[Nx], !0);
-       wx.setFloat32(ax + 32, Fx, !0), wx.setInt32(ax + 36, fx, !0);
-       for (let Nx = 0; Nx < 3; Nx++) wx.setFloat32(ax + 40 + 4 * Nx, zx[Nx], !0);
-       return wx.setFloat32(ax + 52, kx, !0), ag(wx).set(sx, wx.byteOffset + ax + 56), !0
+     function gJ(PP) {
+       return OP.create("missing-app-config-values", {
+         valueName: PP
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1133-L1136` → after: `L594-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L594-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L594-L601) · [Before (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1133-L1136)

```diff
-     function Gg(xx, px, gx) {
-       const Zx = xx.vs(398, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setUint32(Zx + 0, gx, !0), !0
+     function ZJ(PP) {
+       if (!PP.startsWith(pJ)) {
+         const JP = HJ.create("invalid-gtag-resource", {
+           gtagURL: PP
+         });
+         return xJ.warn(JP.message), ""
+       }
+       return PP
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1139-L1143` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L604-L605) · [Before (L1139-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1139-L1143)

```diff
-     function Sg(xx, px, gx, Zx, Px) {
-       const Ux = xx.vs(399, px, 12);
-       if (Ux < 0) return !1;
-       const bx = xx.view;
-       return bx.setUint32(Ux + 0, gx, !0), bx.setUint32(Ux + 4, Zx, !0), bx.setFloat32(Ux + 8, Px, !0), !0
+     function nJ(PP) {
+       return Promise.all(PP.map((PP => PP.catch((PP => PP)))))
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1146-L1149` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L608-L617) · [Before (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1146-L1149)

```diff
-     function ug(xx, px, gx) {
-       const Zx = xx.vs(448, px, 4);
-       if (Zx < 0) return !1;
-       return xx.view.setFloat32(Zx + 0, gx, !0), !0
+     function DJ(PP, JP) {
+       const RP = function(PP, JP) {
+           let RP;
+           return window.trustedTypes && (RP = window.trustedTypes.createPolicy(PP, JP)), RP
+         }("firebase-js-sdk-policy", {
+           createScriptURL: ZJ
+         }),
+         AP = document.createElement("script"),
+         fP = `${pJ}?l=${PP}&id=${JP}`;
+       AP.src = RP ? null === RP || void 0 === RP ? void 0 : RP.createScriptURL(fP) : fP, AP.async = !0, document.head.appendChild(AP)
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1153-L1157` → after: `L621-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L621-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L621-L676) · [Before (L1153-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1153-L1157)

```diff
-       const Px = xx.vs(450, px, 12);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       for (let bx = 0; bx < 2; bx++) Ux.setFloat32(Px + 0 + 4 * bx, gx[bx], !0);
-       return Ux.setUint8(Px + 8, Zx), !0
+       return async function(fP) {
+         try {
+           for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
+           if ("event" === fP) {
+             const [AP, fP] = SP;
+             await async function(PP, JP, RP, AP, fP) {
+               try {
+                 let sP = [];
+                 if (fP && fP.send_to) {
+                   let PP = fP.send_to;
+                   Array.isArray(PP) || (PP = [PP]);
+                   const AP = await nJ(RP);
+                   for (const RP of PP) {
+                     const PP = AP.find((PP => PP.measurementId === RP)),
+                       fP = PP && JP[PP.appId];
+                     if (!fP) {
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1160-L1164` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L695-L699) · [Before (L1160-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1160-L1164)

```diff
-     function rg(xx, px, gx, Zx) {
-       const Px = xx.vs(452, px, 8);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setFloat32(Px + 0, gx, !0), Ux.setUint8(Px + 4, Zx), !0
+     function aJ(PP) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": PP
+       })
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1167-L1171` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L818-L819) · [Before (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1167-L1171)

```diff
-     function mg(xx, px, gx, Zx, Px) {
-       const Ux = xx.vs(454, px, 4);
-       if (Ux < 0) return !1;
-       const bx = xx.view;
-       return bx.setUint8(Ux + 0, gx), bx.setUint8(Ux + 1, Zx), bx.setUint8(Ux + 2, Px), !0
+     function rJ(PP) {
+       OJ = PP
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1174-L1179` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L822-L823) · [Before (L1174-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1174-L1179)

```diff
-     function Eg(xx, px, gx, Zx) {
-       const Px = xx.vs(455, px, 40);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       for (let bx = 0; bx < 9; bx++) Ux.setInt32(Px + 0 + 4 * bx, gx[bx], !0);
-       return Ux.setUint32(Px + 36, Zx, !0), !0
+     function XJ(PP) {
+       mJ = PP
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1182-L1186` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L868-L870) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1182-L1186)

```diff
-     function jg(xx, px, gx, Zx) {
-       const Px = xx.vs(456, px, 8);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setFloat32(Px + 0, gx, !0), Ux.setUint8(Px + 4, Zx), !0
+     function QJ(PP) {
+       if (BJ) throw HJ.create("already-initialized");
+       PP.dataLayerName && (dJ = PP.dataLayerName), PP.gtagName && (KJ = PP.gtagName)
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1189-L1195` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L873-L914) · [Before (L1189-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1189-L1195)

```diff
-     function Rg(xx, px, gx, Zx, Px) {
-       const Ux = xx.vs(457, px, 16);
-       if (Ux < 0) return !1;
-       const bx = xx.view;
-       for (let Fx = 0; Fx < 3; Fx++) bx.setInt32(Ux + 0 + 4 * Fx, gx[Fx], !0);
-       for (let Fx = 0; Fx < 3; Fx++) bx.setInt8(Ux + 12 + 1 * Fx, Zx[Fx]);
-       return bx.setUint8(Ux + 15, Px), !0
+     function CJ(PP, JP, RP) {
+       ! function() {
+         const PP = [];
+         if ((0, sP.O)() && PP.push("This is a browser extension environment."), (0, sP.n)() || PP.push("Cookies are not available."), PP.length > 0) {
+           const JP = PP.map(((PP, JP) => `(${JP+1}) ${PP}`)).join(" "),
+             RP = HJ.create("invalid-analytics-context", {
+               errorInfo: JP
+             });
+           xJ.warn(RP.message)
+         }
+       }();
+       const AP = PP.options.appId;
+       if (!AP) throw HJ.create("no-app-id");
+       if (!PP.options.apiKey) {
+         if (!PP.options.measurementId) throw HJ.create("no-api-key");
+         xJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${PP.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1198-L1203` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L917-L921) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1198-L1203)

```diff
-     function Ag(xx, px, gx, Zx) {
-       const Px = xx.vs(458, px, 16);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       for (let bx = 0; bx < 3; bx++) Ux.setFloat32(Px + 0 + 4 * bx, gx[bx], !0);
-       return Ux.setFloat32(Px + 12, Zx, !0), !0
+     function MJ() {
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.I)();
+       PP = (0, sP.L)(PP);
+       const JP = (0, AP.u)(PP, zJ);
+       return JP.isInitialized() ? JP.getImmediate() : UJ(PP)
```

#### 44. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1206-L1210` → after: `L924-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L924-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L924-L944) · [Before (L1206-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1206-L1210)

```diff
-     function xZ(xx, px, gx, Zx) {
-       const Px = xx.vs(530, px, 4 + Zx.length);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setUint8(Px + 0, gx), ag(Ux).set(Zx, Ux.byteOffset + Px + 4), !0
+     function UJ(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const RP = (0, AP.u)(PP, zJ);
+       if (RP.isInitialized()) {
+         const PP = RP.getImmediate();
+         if ((0, sP.y)(JP, RP.getOptions())) return PP;
+         throw HJ.create("already-initialized")
+       }
+       return RP.initialize({
+         options: JP
+       })
+     }
+     async function tJ() {
+       if ((0, sP.O)()) return !1;
+       if (!(0, sP.n)()) return !1;
+       if (!(0, sP.X)()) return !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1213-L1217` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L947-L966) · [Before (L1213-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1213-L1217)

```diff
-     function pZ(xx, px, gx, Zx, Px, Ux) {
-       const bx = xx.vs(531, px, 12 + Ux.length);
-       if (bx < 0) return !1;
-       const Fx = xx.view;
-       return Fx.setFloat32(bx + 0, gx, !0), Fx.setFloat32(bx + 4, Zx, !0), Fx.setUint32(bx + 8, Px, !0), ag(Fx).set(Ux, Fx.byteOffset + bx + 12), !0
+     function bJ(PP, JP, RP) {
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
+         if (AP && AP.global) return PP("set", {
+           screen_name: RP
+         }), Promise.resolve();
+         PP("config", await JP, {
+           update: !0,
+           screen_name: RP
+         })
+       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
+     }
+     async function VJ(PP) {
+       return PP = (0, sP.L)(PP), async function(PP, JP) {
+         const RP = await JP;
+         return new Promise(((JP, AP) => {
+           PP("get", RP, "client_id", (PP => {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1220-L1224` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L969-L978) · [Before (L1220-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1220-L1224)

```diff
-     function gZ(xx, px, gx, Zx, Px, Ux) {
-       const bx = xx.vs(532, px, 12 + Ux.length);
-       if (bx < 0) return !1;
-       const Fx = xx.view;
-       return Fx.setInt32(bx + 0, gx, !0), Fx.setInt32(bx + 4, Zx, !0), Fx.setUint32(bx + 8, Px, !0), ag(Fx).set(Ux, Fx.byteOffset + bx + 12), !0
+     function EJ(PP, JP, RP) {
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
+         if (AP && AP.global) return PP("set", {
+           user_id: RP
+         }), Promise.resolve();
+         PP("config", await JP, {
+           update: !0,
+           user_id: RP
+         })
+       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
```

#### 47. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1227-L1231` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L981-L992) · [Before (L1227-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1227-L1231)

```diff
-     function ZZ(xx, px, gx, Zx, Px) {
-       const Ux = xx.vs(533, px, 8 + Px.length);
-       if (Ux < 0) return !1;
-       const bx = xx.view;
-       return bx.setInt32(Ux + 0, gx, !0), bx.setInt32(Ux + 4, Zx, !0), ag(bx).set(Px, bx.byteOffset + Ux + 8), !0
+     function uJ(PP, JP, RP) {
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
+         if (AP && AP.global) {
+           const JP = {};
+           for (const PP of Object.keys(RP)) JP[`user_properties.${PP}`] = RP[PP];
+           return PP("set", JP), Promise.resolve()
+         }
+         PP("config", await JP, {
+           update: !0,
+           user_properties: RP
+         })
+       }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
```

#### 48. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1235` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L996-L999) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1235)

```diff
-       return !(xx.vs(576, px, 0) < 0)
+       PP = (0, sP.L)(PP), async function(PP, JP) {
+         const RP = await PP;
+         window[`ga-disable-${RP}`] = !JP
+       }(cJ[PP.app.options.appId], JP).catch((PP => xJ.error(PP)))
```

#### 49. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1238-L1245` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L1002-L1003) · [Before (L1238-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1238-L1245)

```diff
-     function UZ(xx, px, gx, Zx, Px, Ux) {
-       const bx = xx.vs(577, px, 36 + Ux.length);
-       if (bx < 0) return !1;
-       const Fx = xx.view;
-       Fx.setUint8(bx + 0, gx);
-       for (let fx = 0; fx < 16; fx++) Fx.setUint8(bx + 4 + 1 * fx, Zx[fx]);
-       for (let fx = 0; fx < 16; fx++) Fx.setUint8(bx + 20 + 1 * fx, Px[fx]);
-       return ag(Fx).set(Ux, Fx.byteOffset + bx + 36), !0
+     function JR(PP) {
+       eJ ? eJ("set", PP) : XJ(PP)
```

#### 50. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1249-L1252` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L1007-L1015) · [Before (L1249-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1249-L1252)

```diff
-       const Px = xx.vs(578, px, 4 + Zx.length);
-       if (Px < 0) return !1;
-       const Ux = xx.view;
-       return Ux.setUint8(Px + 0, gx), ag(Ux).set(Zx, Ux.byteOffset + Px + 4), !0
+       PP = (0, sP.L)(PP), async function(PP, JP, RP, AP, fP) {
+         if (fP && fP.global) PP("event", RP, AP);
+         else {
+           const fP = await JP;
+           PP("event", RP, Object.assign(Object.assign({}, AP), {
+             send_to: fP
+           }))
+         }
+       }(eJ, cJ[PP.app.options.appId], JP, RP, AP).catch((PP => xJ.error(PP)))
```

#### 51. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1255-L1259` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L1018-L1019) · [Before (L1255-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1255-L1259)

```diff
-     function FZ(xx, px, gx, Zx, Px, Ux, bx, Fx) {
-       const fx = xx.vs(579, px, 36);
-       if (fx < 0) return !1;
-       const zx = xx.view;
-       return zx.setFloat64(fx + 0, gx, !0), zx.setFloat64(fx + 8, Zx, !0), zx.setFloat64(fx + 16, Px, !0), zx.setFloat64(fx + 24, Ux, !0), zx.setUint16(fx + 32, bx, !0), zx.setUint8(fx + 34, Fx), !0
+     function AR(PP) {
+       eJ ? eJ("consent", "update", PP) : rJ(PP)
```

#### 52. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1261-L1267` → after: `L1021-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1021-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L1021-L1037) · [Before (L1261-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1261-L1267)

```diff
-     class fZ {
-       constructor(xx, px) {
-         this.core = xx, this.afterCall = px
-       }
-       canModify(xx, px, gx) {
-         const Zx = this.core.Kbx(xx, px, gx);
-         return this.afterCall(), Zx
+     const fR = "@firebase/analytics",
+       sR = "0.10.0";
+     (0, AP.w)(new SP.h(zJ, ((PP, JP) => {
+       let {
+         options: RP
+       } = JP;
+       return CJ(PP.getProvider("app").getImmediate(), PP.getProvider("installations-internal").getImmediate(), RP)
+     }), "PUBLIC")), (0, AP.w)(new SP.h("analytics-internal", (function(PP) {
+       try {
+         const JP = PP.getProvider(zJ).getImmediate();
+         return {
+           logEvent: (PP, RP, AP) => RR(JP, PP, RP, AP)
+         }
+       } catch (JP) {
+         throw HJ.create("interop-component-reg-failed", {
+           reason: JP
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1269-L1409` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/340.js#L1039) · [Before (L1269-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/340.js#L1269-L1409)

```diff
-       terrainBlocked(xx, px, gx, Zx, Px) {
-         const Ux = this.core.xfx(xx, px, gx, Zx, Px);
-         return this.afterCall(), Ux
-       }
-       Zc(xx, px, gx, Zx) {
-         const Px = this.core.yw(xx, px, gx, Zx);
-         return this.afterCall(), Px
-       }
-       blockData(xx, px, gx) {
-         const Zx = this.core.EUx(xx, px, gx);
-         return this.afterCall(), Zx
-       }
-       cameraSweep(xx, px, gx, Zx, Px, Ux, bx) {
-         const Fx = this.core.Qbx(xx, px, gx, Zx, Px, Ux, bx);
-         return this.afterCall(), Fx
-       }
- ... (125 more removed lines; see GitHub link above)
+     }), "PRIVATE")), (0, AP.Q)(fR, sR), (0, AP.Q)(fR, sR, "esm2017")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L211` → after: `L5-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L5-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L5-L98) · [Before (L4-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L4-L211)

```diff
-   44695: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => fx,
-       e: () => Fx,
-       i: () => bx
-     });
-     var Zx = gx(44701),
-       Px = gx(6824),
-       Ux = gx(44706);
- 
-     function bx(xx) {
-       return xx.payloadKind === Px.yc.Msgpack ? (0, Zx.c)(xx.payload) : void 0
-     }
- 
-     function Fx(xx, px) {
-       if (px.payloadKind === Px.yc.Bytes || px.payloadKind === Px.yc.MsgpackBin) return (0, Ux.d)(xx, px.payload)
- ... (192 more removed lines; see GitHub link above)
+     45080: (PP, JP, RP) => {
+         RP.r(JP), RP.d(JP, {
+           ActionCodeOperation: () => jP,
+           ActionCodeURL: () => VJ,
+           AuthCredential: () => kJ,
+           AuthErrorCodes: () => xP,
+           EmailAuthCredential: () => CJ,
+           EmailAuthProvider: () => uJ,
+           FacebookAuthProvider: () => AR,
+           FactorId: () => lP,
+           GithubAuthProvider: () => sR,
+           GoogleAuthProvider: () => fR,
+           OAuthCredential: () => UJ,
+           OAuthProvider: () => RR,
+           OperationType: () => gP,
+           PhoneAuthCredential: () => bJ,
+ ... (78 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L215-L387` → after: `L102-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L102-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L102-L144) · [Before (L215-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L215-L387)

```diff
-         return Zx.decode(gx.subarray(px, px + xx))
-       }
-       bin(xx) {
-         const px = this.take(xx);
-         return this.bytes.subarray(px, px + xx)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(xx) {
-         this.enter();
-         const px = [];
-         for (let gx = 0; gx < xx; gx++) px.push(this.value());
-         return this.depth--, px
-       }
-       map(xx) {
- ... (157 more removed lines; see GitHub link above)
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var SP = RP(45071),
+           GP = RP(45062);
+         const lP = {
+             PHONE: "phone",
+             TOTP: "totp"
+           },
+           wP = {
+             FACEBOOK: "facebook.com",
+             GITHUB: "github.com",
+             GOOGLE: "google.com",
+             PASSWORD: "password",
+             PHONE: "phone",
+             TWITTER: "twitter.com"
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L391-L515` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L147) · [Before (L391-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L391-L515)

```diff
-         return Px.decode(this.buf.subarray(px, gx))
-       }
-       bytes() {
-         return this.fixed(this.size())
-       }
-       fixed(xx) {
-         const px = this.take(xx);
-         return this.buf.slice(px, px + xx)
-       }
-       index(xx) {
-         const px = this.long();
-         if (!(px >= 0 && px < xx)) throw new RangeError(`avro: index ${px} of ${xx}`);
-         return px
-       }
-       Us(xx) {
-         const px = [];
- ... (109 more removed lines; see GitHub link above)
+         const yP = function() {
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L517-L519` → after: `L149-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L149-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L149-L253) · [Before (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L517-L519)

```diff
-               jZ: mx(xx),
-               RZ: xx.float(),
-               AZ: xx.long()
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

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L521-L526` → after: `L255-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L255-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L255-L557) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L521-L526)

```diff
-           }(px);
-         case Px:
-           return function(xx) {
-             return {
-               WU: Dx(xx),
-               tU: Dx(xx)
+           },
+           zP = vP,
+           pP = new AP.f("auth", "Firebase", {
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }),
+           xP = {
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

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L528-L533` → after: `L559-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L559-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L559-L673) · [Before (L528-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L528-L533)

```diff
-           }(px);
-         case Ux:
-           return function(xx) {
-             return {
-               GU: xx.bool(),
-               SU: Dx(xx)
+           } catch (sP) {
+             if (sP instanceof AP.j) throw sP;
+             ZP(PP, "network-request-failed", {
+               message: String(sP)
+             })
+           }
+         }
+         async function eP(PP, JP, RP, AP) {
+           let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+           const sP = await kP(PP, JP, RP, AP, fP);
+           return "mfaPendingCredential" in sP && ZP(PP, "multi-factor-auth-required", {
+             _serverResponse: sP
+           }), sP
+         }
+ 
+         function dP(PP, JP, RP, AP) {
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L535-L542` → after: `L675-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L675-L688) · [Before (L535-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L535-L542)

```diff
-           }(px);
-         case bx:
-           return px.str();
-         case Fx:
-           return function(xx) {
-             return {
-               id: xx.long(),
-               zg: bp(xx)
+           }
+           schedule() {
+             let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             if (!this.isRunning) return;
+             const JP = this.getInterval(PP);
+             this.timerId = setTimeout((async () => {
+               await this.iteration()
+             }), JP)
+           }
+           async iteration() {
+             try {
+               await this.user.getIdToken(!0)
+             } catch (PP) {
+               return void("auth/network-request-failed" === (null === PP || void 0 === PP ? void 0 : PP.code) && this.schedule(!0))
```

#### 8. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L544-L546` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L690-L703) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L544-L546)

```diff
-           }(px);
-         case fx:
-           return function(xx) {
+             this.schedule()
+           }
+         }
+         class EP {
+           constructor(PP, JP) {
+             this.createdAt = PP, this.lastLoginAt = JP, this._initializeTime()
+           }
+           _initializeTime() {
+             this.lastSignInTime = QP(this.lastLoginAt), this.creationTime = QP(this.createdAt)
+           }
+           _copy(PP) {
+             this.createdAt = PP.createdAt, this.lastLoginAt = PP.lastLoginAt, this._initializeTime()
+           }
+           toJSON() {
```

#### 9. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L548-L549` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L705-L706) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L548-L549)

```diff
-               OU: Dx(xx),
-               VU: fp(xx)
+               createdAt: this.createdAt,
+               lastLoginAt: this.lastLoginAt
```

#### 10. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L551-L558` → after: `L708-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L708-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L708-L725) · [Before (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L551-L558)

```diff
-           }(px);
-         case zx:
-           return px.str();
-         case kx:
-         case sx:
-           return px.long();
-         case ax:
-           return function(xx) {
+           }
+         }
+         async function uP(PP) {
+           var JP;
+           const RP = PP.auth,
+             AP = await PP.getIdToken(),
+             fP = await bP(PP, async function(PP, JP) {
+               return kP(PP, "POST", "/v1/accounts:lookup", JP)
+             }(RP, {
+               idToken: AP
+             }));
+           aP(null === fP || void 0 === fP ? void 0 : fP.users.length, RP, "internal-error");
+           const SP = fP.users[0];
+           PP._notifyReloadListener(SP);
+           const GP = (null === (JP = SP.providerUserInfo) || void 0 === JP ? void 0 : JP.length) ? SP.providerUserInfo.map((PP => {
+             var {
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L560-L562` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L727-L732) · [Before (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L560-L562)

```diff
-               XP: xx.long(),
-               yP: xx.bool(),
-               DP: xx.float()
+               providerId: JP,
+               uid: RP.rawId || "",
+               displayName: RP.displayName || null,
+               email: RP.email || null,
+               phoneNumber: RP.phoneNumber || null,
+               photoURL: RP.photoUrl || null
```

#### 12. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L564-L568` → after: `L734-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L734-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L734-L828) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L564-L568)

```diff
-           }(px);
-         case wx:
-           return px.long();
-         case Nx:
-           return function(xx) {
+           })) : [];
+           const lP = (wP = PP.providerData, IP = GP, [...wP.filter((PP => !IP.some((JP => JP.providerId === PP.providerId)))), ...IP]);
+           var wP, IP;
+           const gP = PP.isAnonymous,
+             jP = !(PP.email && SP.passwordHash) && !(null === lP || void 0 === lP ? void 0 : lP.length),
+             vP = !!gP && jP,
+             yP = {
+               uid: SP.localId,
+               displayName: SP.displayName || null,
+               photoURL: SP.photoUrl || null,
+               email: SP.email || null,
+               emailVerified: SP.emailVerified || !1,
+               phoneNumber: SP.phoneNumber || null,
+               tenantId: SP.tenantId || null,
+               providerData: lP,
+               metadata: new EP(SP.createdAt, SP.lastLoginAt),
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L570-L571` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L830-L832) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L570-L571)

```diff
-               dp: xx.bool(),
-               Mx: sp(xx)
+               refreshToken: this.refreshToken,
+               accessToken: this.accessToken,
+               expirationTime: this.expirationTime
```

#### 14. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L573-L581` → after: `L834-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L834-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L834-L1198) · [Before (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L573-L581)

```diff
-           }(px);
-         case lx:
-           return function(xx) {
-             return {
-               id: xx.str(),
-               position: kp(xx),
-               xp: ap(xx),
-               style: Ox(xx),
-               Pp: xx.bool()
+           }
+           _assign(PP) {
+             this.accessToken = PP.accessToken, this.refreshToken = PP.refreshToken, this.expirationTime = PP.expirationTime
+           }
+           _clone() {
+             return Object.assign(new JJ, this.toJSON())
+           }
+           _performRefresh() {
+             return YP("not implemented")
+           }
+         }
+ 
+         function RJ(PP, JP) {
+           aP("string" === typeof PP || "undefined" === typeof PP, "internal-error", {
+             appName: JP
+           })
+ ... (349 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L583-L587` → after: `L1200-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1200-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L1200-L1271) · [Before (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L583-L587)

```diff
-           }(px);
-         case Ix:
-           return function(xx) {
-             return {
-               id: Dx(xx)
+             return new Promise(((PP, AP) => {
+               (async function(PP) {
+                 if (!JP) {
+                   if (null == PP.tenantId && null != PP._agentRecaptchaConfig) return PP._agentRecaptchaConfig.siteKey;
+                   if (null != PP.tenantId && void 0 !== PP._tenantRecaptchaConfigs[PP.tenantId]) return PP._tenantRecaptchaConfigs[PP.tenantId].siteKey
+                 }
+                 return new Promise((async (JP, RP) => {
+                   nJ(PP, {
+                     clientType: "CLIENT_TYPE_WEB",
+                     version: "RECAPTCHA_ENTERPRISE"
+                   }).then((AP => {
+                     if (void 0 !== AP.recaptchaKey) {
+                       const RP = new hJ(AP);
+                       return null == PP.tenantId ? PP._agentRecaptchaConfig = RP : PP._tenantRecaptchaConfigs[PP.tenantId] = RP, JP(RP.siteKey)
+                     }
+                     RP(new Error("recaptcha Enterprise site key undefined"))
+ ... (56 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L589-L606` → after: `L1273-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1273-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L1273-L1286) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L589-L606)

```diff
-           }(px);
-         case cx:
-           return function(xx) {
-             return {
-               Yp: xx.long(),
-               qp: xx.str(),
-               hp: Pp(xx),
-               np: Pp(xx),
-               Lp: Dx(xx),
-               Tp: Dx(xx),
-               Cp: Dx(xx),
-               Hp: Dx(xx),
-               Bp: Dx(xx),
-               ep: Pp(xx),
-               Xp: Pp(xx),
-               yp: Dx(xx),
- ... (2 more removed lines; see GitHub link above)
+           }
+           async runMiddleware(PP) {
+             if (this.auth.currentUser === PP) return;
+             const JP = [];
+             try {
+               for (const RP of this.queue) await RP(PP), RP.onAbort && JP.push(RP.onAbort)
+             } catch (RP) {
+               JP.reverse();
+               for (const PP of JP) try {
+                 PP()
+               } catch (AP) {}
+               throw this.auth._errorFactory.create("login-blocked", {
+                 originalMessage: null === RP || void 0 === RP ? void 0 : RP.message
+               })
```

#### 17. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L608-L618` → after: `L1288-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1288-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L1288-L1322) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L608-L618)

```diff
-           }(px);
-         case vx:
-           return px.str();
-         case dx:
-           return px.long();
-         case Yx:
-           return function(xx) {
-             return {
-               tg: xx.long(),
-               Og: xx.str(),
-               Vg: xx.float()
+           }
+         }
+         class OJ {
+           constructor(PP, JP, RP, AP) {
+             this.app = PP, this.heartbeatServiceProvider = JP, this.appCheckServiceProvider = RP, this.config = AP, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new XJ(this), this.idTokenSubscription = new  … [truncated]
+               appVerificationDisabledForTesting: !1
+             }, this.frameworks = [], this.name = PP.name, this.clientVersion = AP.sdkClientVersion
+           }
+           _initializeWithPersistence(PP, JP) {
+             return JP && (this._popupRedirectResolver = sJ(JP)), this._initializationPromise = this.queue((async () => {
+               var RP, AP;
+               if (!this._deleted && (this.persistenceManager = await wJ.create(this, PP), !this._deleted)) {
+                 if (null === (RP = this._popupRedirectResolver) || void 0 === RP ? void 0 : RP._shouldInitProactively) try {
+                   await this._popupRedirectResolver._initialize(this)
+                 } catch (fP) {}
+                 await this.initializeCurrentUser(JP), this.lastNotifiedUid = (null === (AP = this.currentUser) || void 0 === AP ? void 0 : AP.uid) || null, this._deleted || (this._isInitialized = !0)
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L620-L631` → after: `L1324-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L1324-L1331) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L620-L631)

```diff
-           }(px);
-         case qx:
-           return function(xx) {
-             return {
-               Fp: xx.bool(),
-               fp: Dx(xx),
-               zp: xx.str(),
-               kp: Np(xx),
-               sp: Np(xx),
-               ap: xx.bool(),
-               wp: xx.long(),
-               Np: lp(xx)
+             if (!AP) return this.directlySetCurrentUser(null);
+             if (!AP._redirectEventId) {
+               if (fP) try {
+                 await this.beforeStateQueue.runMiddleware(AP)
+               } catch (sP) {
+                 AP = RP, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(sP)))
+               }
+               return AP ? this.reloadAndSetCurrentUserOrClear(AP) : this.directlySetCurrentUser(null)
```

#### 19. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L633-L637` → after: `L1333-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L1333-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/341.js#L1333-L1340) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/341.js#L633-L637)

```diff
-           }(px);
-         case hx:
-           return function(xx) {
-             return {
-               OP: Dx(xx)
+             return aP(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === AP._redirectEventId ? this.directlySetCurrentUser(AP) : this.reloadAndSetCurrentUserOrClear(AP … [truncated]
+           }
+           async tryRedirectSignIn(PP) {
+             let JP = null;
+             try {
+               JP = await this._popupRedirectResolver._completeRedirectFn(this, PP, !0)
+             } catch (RP) {
+               await this._setRedirectUser(null)
```
