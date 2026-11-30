export const id = 215;
export const ids = [215];
export const modules = {
  42886: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      FORMER_BLOCK_IMAGE_NAMES: () => Ts.d,
      textureAnimationData: () => ws.w,
      textureNameToIndex: () => ws.y
    });
    var Ts = fs(40800),
      ws = fs(10664)
  },
  10767: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    var Ts = fs(10712);
    const ws = "Air",
      Ds = Object.freeze(new Ts.h(ws, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40800: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts,
      g: () => ws
    });
    const Ts = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ss => [ss, `${ss}_block`])));

    function ws(ss) {
      var Qs;
      return null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);