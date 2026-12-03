export const id = 225;
export const ids = [225];
export const modules = {
  36382: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      FORMER_BLOCK_IMAGE_NAMES: () => WI.c,
      textureAnimationData: () => QI.B,
      textureNameToIndex: () => QI.E
    });
    var WI = sI(36385),
      QI = sI(11309)
  },
  11395: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => TI
    });
    var WI = sI(11354);
    const QI = "Air",
      TI = Object.freeze(new WI.e(QI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36385: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => QI
    });
    const WI = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((II => [II, `${II}_block`])));

    function QI(II) {
      var RI;
      return null !== (RI = WI.get(II)) && void 0 !== RI ? RI : II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);