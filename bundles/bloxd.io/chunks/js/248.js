export const id = 248;
export const ids = [248];
export const modules = {
  37929: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      FORMER_BLOCK_IMAGE_NAMES: () => lY,
      textureAnimationData: () => HY.p,
      textureNameToIndex: () => HY.q
    });
    const lY = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((YY => [YY, `${YY}_block`])));
    var HY = bY(12541)
  },
  12684: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => vY
    });
    var lY = bY(12597);
    const HY = "Air",
      vY = Object.freeze(new lY.g(HY, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);