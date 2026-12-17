export const id = 363;
export const ids = [363];
export const modules = {
  45712: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => zU,
      d: () => lU,
      g: () => uU,
      k: () => KU,
      n: () => tU,
      p: () => TU,
      t: () => AU
    });
    var nU = eU(10036),
      FU = eU(9945);
    const OU = nU.n.map((UU => {
        const jU = (0, nU.h)(UU.source, UU.reach).map((UU => FU.j[UU].id)),
          eU = "water" === UU.family;
        return Object.freeze({
          name: UU.kind,
          family: UU.family,
          reach: UU.reach,
          stepTicks: eU ? 5 : 10,
          slopeDistance: eU ? 4 : 2,
          sourceId: FU.j[UU.source].id,
          fallingId: FU.j[(0, nU.g)(UU.source)].id,
          flowingIds: Object.freeze(jU),
          makesSources: "placedWater" === UU.kind,
          stillId: FU.j[UU.still].id
        })
      })),
      pU = new Map;
    for (const DU of OU) pU.set(DU.sourceId, Object.freeze({
      kind: DU,
      state: "source",
      distance: 0
    })), pU.set(DU.fallingId, Object.freeze({
      kind: DU,
      state: "falling",
      distance: 0
    })), DU.flowingIds.forEach(((UU, jU) => {
      pU.set(UU, Object.freeze({
        kind: DU,
        state: "flowing",
        distance: jU + 1
      }))
    }));

    function KU(UU) {
      return OU.find((jU => jU.name === UU))
    }

    function TU(UU) {
      return null === UU ? void 0 : pU.get(UU)
    }
    const wU = new Uint8Array(65536);
    for (const [DU, RU] of pU) wU[DU] = "source" === RU.state ? 1 : 2;
    const qU = new Map;
    for (const DU of OU) qU.set(DU.stillId, DU.family);

    function uU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = TU(UU)) || void 0 === eU ? void 0 : eU.kind.family) && void 0 !== jU ? jU : AU(UU)
    }

    function AU(UU) {
      var jU;
      return null === UU ? null : null !== (jU = qU.get(UU)) && void 0 !== jU ? jU : null
    }
    FU.j.Obsidian.id, FU.j["Messy Stone"].id;

    function lU(UU) {
      return OU.filter((jU => jU.family === UU)).flatMap((UU => [UU.stillId, UU.sourceId, UU.fallingId, ...UU.flowingIds]))
    }
    const JU = 2;

    function WU(UU, jU) {
      return jU && "water" === UU ? JU : 0
    }
    const aU = 64,
      zU = 15,
      fU = 128;

    function tU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HU() + 1,
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU.d,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.b;
      const FU = new Uint8Array(UU);
      for (const nU of OU) {
        const OU = ("water" === nU.family ? 1 : 2) << 4,
          TU = jU && "water" === nU.family ? fU : 0,
          wU = OU | TU | WU(nU.family, jU);
        for (const jU of [nU.stillId, nU.sourceId]) jU < UU && (FU[jU] = wU);
        for (const jU of [nU.fallingId, ...nU.flowingIds]) jU < UU && (FU[jU] = eU ? OU | TU | aU | ("flowing" !== (KU = pU.get(jU)).state ? 0 : 2 + Math.round(12 * KU.distance / KU.kind.reach)) : wU)
      }
      var KU;
      return FU
    }

    function HU() {
      let UU = 0;
      for (const jU of OU) UU = Math.max(UU, jU.stillId, jU.sourceId, jU.fallingId, ...jU.flowingIds);
      return UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);