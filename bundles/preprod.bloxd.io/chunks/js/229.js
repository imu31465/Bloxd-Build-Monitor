export const id = 229;
export const ids = [229];
export const modules = {
  36869: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      FORMER_BLOCK_IMAGE_NAMES: () => AP.c,
      textureAnimationData: () => fP.s,
      textureNameToIndex: () => fP.v
    });
    var AP = RP(36872),
      fP = RP(11649)
  },
  11763: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => sP
    });
    var AP = RP(11693);
    const fP = "Air",
      sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36872: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      f: () => fP
    });
    const AP = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((PP => [PP, `${PP}_block`])));

    function fP(PP) {
      var JP;
      return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : PP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);