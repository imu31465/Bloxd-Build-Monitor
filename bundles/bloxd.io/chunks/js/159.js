export const id = 159;
export const ids = [159];
export const modules = {
  7588: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      loadShaderPackTextures: () => Wt,
      shaderPackTextures: () => Dt
    });
    var dt = bt(5970);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= Promise.all([bt.e(85), bt.e(126)]).then((() => bt(42323))).then((tt => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: jt,
          textureNameToIndex: bt,
          textureAnimationData: Kt
        } = tt;
        return qt ??= (0, dt.i)(bt, Kt, jt), qt
      })), Kt
    }

    function Dt() {
      if (null === qt) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return qt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);