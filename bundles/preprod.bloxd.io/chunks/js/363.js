export const id = 363;
export const ids = [363];
export const modules = {
  45415: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => XO,
      h: () => zO,
      j: () => LO,
      l: () => uO,
      o: () => wO,
      r: () => kO,
      v: () => gO
    });
    var TO = MO(9680),
      SO = MO(9579);
    const HO = TO.n.map((OO => {
        const DO = (0, TO.l)(OO.source, OO.reach).map((OO => SO.j[OO].id)),
          MO = "water" === OO.family;
        return Object.freeze({
          name: OO.kind,
          family: OO.family,
          reach: OO.reach,
          stepTicks: MO ? 5 : 10,
          slopeDistance: MO ? 4 : 2,
          sourceId: SO.j[OO.source].id,
          fallingId: SO.j[(0, TO.i)(OO.source)].id,
          flowingIds: Object.freeze(DO),
          makesSources: "placedWater" === OO.kind,
          stillId: SO.j[OO.still].id
        })
      })),
      IO = new Map;
    for (const ZO of HO) IO.set(ZO.sourceId, Object.freeze({
      kind: ZO,
      state: "source",
      distance: 0
    })), IO.set(ZO.fallingId, Object.freeze({
      kind: ZO,
      state: "falling",
      distance: 0
    })), ZO.flowingIds.forEach(((OO, DO) => {
      IO.set(OO, Object.freeze({
        kind: ZO,
        state: "flowing",
        distance: DO + 1
      }))
    }));

    function uO(OO) {
      return HO.find((DO => DO.name === OO))
    }

    function kO(OO) {
      return null === OO ? void 0 : IO.get(OO)
    }
    const aO = new Uint8Array(65536);
    for (const [ZO, KO] of IO) aO[ZO] = "source" === KO.state ? 1 : 2;
    const QO = new Map;
    for (const ZO of HO) QO.set(ZO.stillId, ZO.family);

    function LO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.kind.family) && void 0 !== DO ? DO : gO(OO)
    }

    function gO(OO) {
      var DO;
      return null === OO ? null : null !== (DO = QO.get(OO)) && void 0 !== DO ? DO : null
    }
    SO.j.Obsidian.id, SO.j["Messy Stone"].id;

    function zO(OO) {
      return HO.filter((DO => DO.family === OO)).flatMap((OO => [OO.stillId, OO.sourceId, OO.fallingId, ...OO.flowingIds]))
    }
    const EO = 2;

    function PO(OO, DO) {
      return DO && "water" === OO ? EO : 0
    }
    const xO = 64,
      XO = 15,
      pO = 128;

    function wO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CO() + 1,
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TO.e,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.b;
      const SO = new Uint8Array(OO);
      for (const TO of HO) {
        const HO = ("water" === TO.family ? 1 : 2) << 4,
          kO = DO && "water" === TO.family ? pO : 0,
          aO = HO | kO | PO(TO.family, DO);
        for (const DO of [TO.stillId, TO.sourceId]) DO < OO && (SO[DO] = aO);
        for (const DO of [TO.fallingId, ...TO.flowingIds]) DO < OO && (SO[DO] = MO ? HO | kO | xO | ("flowing" !== (uO = IO.get(DO)).state ? 0 : 2 + Math.round(12 * uO.distance / uO.kind.reach)) : aO)
      }
      var uO;
      return SO
    }

    function CO() {
      let OO = 0;
      for (const DO of HO) OO = Math.max(OO, DO.stillId, DO.sourceId, DO.fallingId, ...DO.flowingIds);
      return OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);