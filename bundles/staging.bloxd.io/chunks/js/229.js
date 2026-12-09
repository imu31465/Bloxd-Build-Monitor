export const id = 229;
export const ids = [229];
export const modules = {
  36881: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      FORMER_BLOCK_IMAGE_NAMES: () => le.b,
      textureAnimationData: () => Me.w,
      textureNameToIndex: () => Me.y
    });
    var le = je(36885),
      Me = je(11649)
  },
  11753: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => ae
    });
    var le = je(11682);
    const Me = "Air",
      ae = Object.freeze(new le.d(Me, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36885: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      d: () => Me
    });
    const le = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ee => [ee, `${ee}_block`])));

    function Me(ee) {
      var Qe;
      return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);