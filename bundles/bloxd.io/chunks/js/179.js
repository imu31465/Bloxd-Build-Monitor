export const id = 179;
export const ids = [179];
export const modules = {
  38806: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      FORMER_BLOCK_IMAGE_NAMES: () => rk,
      textureAnimationData: () => Yk.r,
      textureNameToIndex: () => Yk.u
    });
    const rk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
    var Yk = jk(9674)
  },
  9791: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      d: () => Qk
    });
    var rk = jk(9713);
    const Yk = "Air",
      Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);