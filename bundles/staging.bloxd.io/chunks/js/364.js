export const id = 364;
export const ids = [364];
export const modules = {
  45935: (II, JI, iI) => {
    iI.d(JI, {
      c: () => XI,
      e: () => eI,
      g: () => xI,
      k: () => gI,
      m: () => qI,
      p: () => wI,
      q: () => kI
    });
    var pI = iI(13081),
      rI = iI(12989);
    const mI = pI.r.map((II => {
        const JI = (0, pI.m)(II.source, II.reach).map((II => rI.e[II].id)),
          iI = "water" === II.family;
        return Object.freeze({
          name: II.kind,
          family: II.family,
          reach: II.reach,
          stepTicks: iI ? 5 : 10,
          slopeDistance: iI ? 4 : 2,
          sourceId: rI.e[II.source].id,
          fallingId: rI.e[(0, pI.k)(II.source)].id,
          flowingIds: Object.freeze(JI),
          makesSources: "placedWater" === II.kind,
          stillId: rI.e[II.still].id
        })
      })),
      EI = new Map;
    for (const ZI of mI) EI.set(ZI.sourceId, Object.freeze({
      kind: ZI,
      state: "source",
      distance: 0
    })), EI.set(ZI.fallingId, Object.freeze({
      kind: ZI,
      state: "falling",
      distance: 0
    })), ZI.flowingIds.forEach(((II, JI) => {
      EI.set(II, Object.freeze({
        kind: ZI,
        state: "flowing",
        distance: JI + 1
      }))
    }));

    function gI(II) {
      return mI.find((JI => JI.name === II))
    }

    function wI(II) {
      return null === II ? void 0 : EI.get(II)
    }
    const MI = new Uint8Array(65536);
    for (const [ZI, KI] of EI) MI[ZI] = "source" === KI.state ? 1 : 2;
    const uI = new Map;
    for (const ZI of mI) uI.set(ZI.stillId, ZI.family);

    function xI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.kind.family) && void 0 !== JI ? JI : kI(II)
    }

    function kI(II) {
      var JI;
      return null === II ? null : null !== (JI = uI.get(II)) && void 0 !== JI ? JI : null
    }
    rI.e.Obsidian.id, rI.e["Messy Stone"].id;

    function eI(II) {
      return mI.filter((JI => JI.family === II)).flatMap((II => [II.stillId, II.sourceId, II.fallingId, ...II.flowingIds]))
    }
    const PI = 2;

    function DI(II, JI) {
      return JI && "water" === II ? PI : 0
    }
    const LI = 64,
      XI = 15,
      HI = 128;

    function qI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hI() + 1,
        JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.g,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
      const rI = new Uint8Array(II);
      for (const pI of mI) {
        const mI = ("water" === pI.family ? 1 : 2) << 4,
          wI = JI && "water" === pI.family ? HI : 0,
          MI = mI | wI | DI(pI.family, JI);
        for (const JI of [pI.stillId, pI.sourceId]) JI < II && (rI[JI] = MI);
        for (const JI of [pI.fallingId, ...pI.flowingIds]) JI < II && (rI[JI] = iI ? mI | wI | LI | ("flowing" !== (gI = EI.get(JI)).state ? 0 : 2 + Math.round(12 * gI.distance / gI.kind.reach)) : MI)
      }
      var gI;
      return rI
    }

    function hI() {
      let II = 0;
      for (const JI of mI) II = Math.max(II, JI.stillId, JI.sourceId, JI.fallingId, ...JI.flowingIds);
      return II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);