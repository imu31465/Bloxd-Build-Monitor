export const id = 220;
export const ids = [220];
export const modules = {
  35905: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      FORMER_BLOCK_IMAGE_NAMES: () => Be.d,
      textureAnimationData: () => fe.t,
      textureNameToIndex: () => fe.u
    });
    var Be = Pe(35912),
      fe = Pe(10699)
  },
  10812: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ee
    });
    var Be = Pe(10752);
    const fe = "Air",
      Ee = Object.freeze(new Be.f(fe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  35912: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      h: () => fe
    });
    const Be = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ee => [ee, `${ee}_block`])));

    function fe(ee) {
      var Me;
      return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);