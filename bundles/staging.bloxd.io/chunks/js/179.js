export const id = 179;
export const ids = [179];
export const modules = {
  38575: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      FORMER_BLOCK_IMAGE_NAMES: () => Me,
      textureAnimationData: () => qe.p,
      textureNameToIndex: () => qe.s
    });
    const Me = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ee => [ee, `${ee}_block`])));
    var qe = Ne(9736)
  },
  9878: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      g: () => ye
    });
    var Me = Ne(9787);
    const qe = "Air",
      ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);