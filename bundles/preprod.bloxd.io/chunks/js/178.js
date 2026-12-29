export const id = 178;
export const ids = [178];
export const modules = {
  44566: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      FORMER_BLOCK_IMAGE_NAMES: () => Xk,
      textureAnimationData: () => Sk.r,
      textureNameToIndex: () => Sk.s
    });
    const Xk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
    var Sk = Ck(10567)
  },
  10682: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(10602);
    const Sk = "Air",
      Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);