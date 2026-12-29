export const id = 206;
export const ids = [206];
export const modules = {
  11176: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      shaderPackTextures: () => ik
    });
    var Xk = Ck(8863);
    let Sk = null,
      Tk = null;

    function wk() {
      return Tk ??= Promise.all([Ck.e(102), Ck.e(178)]).then((() => Ck(44566))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ek,
          textureNameToIndex: Ck,
          textureAnimationData: Tk
        } = kk;
        return Sk ??= (0, Xk.m)(Ck, Tk, ek), Sk
      })), Tk
    }

    function ik() {
      if (null === Sk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Sk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);