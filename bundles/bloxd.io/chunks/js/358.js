export const id = 358;
export const ids = [358];
export const modules = {
  45406: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD,
      d: () => eD,
      h: () => jD,
      l: () => dD,
      n: () => LD,
      q: () => uD,
      r: () => tD
    });
    var kD = FD(12773),
      sD = FD(12684);
    const UD = kD.m.map((DD => {
        const JD = (0, kD.h)(DD.source, DD.reach).map((DD => sD.h[DD].id)),
          FD = "water" === DD.family;
        return Object.freeze({
          name: DD.kind,
          family: DD.family,
          reach: DD.reach,
          stepTicks: FD ? 5 : 10,
          slopeDistance: FD ? 4 : 2,
          sourceId: sD.h[DD.source].id,
          fallingId: sD.h[(0, kD.d)(DD.source)].id,
          flowingIds: Object.freeze(JD),
          makesSources: "placedWater" === DD.kind,
          stillId: sD.h[DD.still].id
        })
      })),
      xD = new Map;
    for (const fD of UD) xD.set(fD.sourceId, Object.freeze({
      kind: fD,
      state: "source",
      distance: 0
    })), xD.set(fD.fallingId, Object.freeze({
      kind: fD,
      state: "falling",
      distance: 0
    })), fD.flowingIds.forEach(((DD, JD) => {
      xD.set(DD, Object.freeze({
        kind: fD,
        state: "flowing",
        distance: JD + 1
      }))
    }));

    function dD(DD) {
      return UD.find((JD => JD.name === DD))
    }

    function uD(DD) {
      return null === DD ? void 0 : xD.get(DD)
    }
    const pD = new Uint8Array(65536);
    for (const [fD, nD] of xD) pD[fD] = "source" === nD.state ? 1 : 2;
    const zD = new Map;
    for (const fD of UD) zD.set(fD.stillId, fD.family);

    function jD(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = uD(DD)) || void 0 === FD ? void 0 : FD.kind.family) && void 0 !== JD ? JD : tD(DD)
    }

    function tD(DD) {
      var JD;
      return null === DD ? null : null !== (JD = zD.get(DD)) && void 0 !== JD ? JD : null
    }
    sD.h.Obsidian.id, sD.h["Messy Stone"].id;

    function eD(DD) {
      return UD.filter((JD => JD.family === DD)).flatMap((DD => [DD.stillId, DD.sourceId, DD.fallingId, ...DD.flowingIds]))
    }
    const yD = 2;

    function hD(DD, JD) {
      return JD && "water" === DD ? yD : 0
    }
    const rD = 64,
      GD = 15,
      BD = 128;

    function LD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SD() + 1,
        JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.c,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.b;
      const sD = new Uint8Array(DD);
      for (const kD of UD) {
        const UD = ("water" === kD.family ? 1 : 2) << 4,
          uD = JD && "water" === kD.family ? BD : 0,
          pD = UD | uD | hD(kD.family, JD);
        for (const JD of [kD.stillId, kD.sourceId]) JD < DD && (sD[JD] = pD);
        for (const JD of [kD.fallingId, ...kD.flowingIds]) JD < DD && (sD[JD] = FD ? UD | uD | rD | ("flowing" !== (dD = xD.get(JD)).state ? 0 : 2 + Math.round(12 * dD.distance / dD.kind.reach)) : pD)
      }
      var dD;
      return sD
    }

    function SD() {
      let DD = 0;
      for (const JD of UD) DD = Math.max(DD, JD.stillId, JD.sourceId, JD.fallingId, ...JD.flowingIds);
      return DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);