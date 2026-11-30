export const id = 155;
export const ids = [155];
export const modules = {
  7797: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      loadShaderPackTextures: () => Ks,
      shaderPackTextures: () => ls
    });
    var Ts = fs(6175);
    let ws = null,
      Ds = null;

    function Ks() {
      return Ds ??= Promise.all([fs.e(86), fs.e(215)]).then((() => fs(42886))).then((ss => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: Qs,
          textureNameToIndex: fs,
          textureAnimationData: Ds
        } = ss;
        return ws ??= (0, Ts.m)(fs, Ds, Qs), ws
      })), Ds
    }

    function ls() {
      if (null === ws) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return ws
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);