export const id = 179;
export const ids = [179];
export const modules = {
  39050: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      FORMER_BLOCK_IMAGE_NAMES: () => nU,
      textureAnimationData: () => FU.t,
      textureNameToIndex: () => FU.w
    });
    const nU = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((UU => [UU, `${UU}_block`])));
    var FU = eU(9945)
  },
  10072: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    var nU = eU(9986);
    const FU = "Air",
      OU = Object.freeze(new nU.f(FU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);