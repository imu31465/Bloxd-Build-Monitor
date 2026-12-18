export const id = 365;
export const ids = [365];
export const modules = {
  45225: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => He,
      d: () => Le,
      h: () => xe,
      j: () => te,
      m: () => de,
      n: () => le,
      p: () => Re
    });
    var Me = Ne(9840),
      qe = Ne(9736);
    const ye = Me.r.map((ee => {
        const Pe = (0, Me.l)(ee.source, ee.reach).map((ee => qe.e[ee].id)),
          Ne = "water" === ee.family;
        return Object.freeze({
          name: ee.kind,
          family: ee.family,
          reach: ee.reach,
          stepTicks: Ne ? 5 : 10,
          slopeDistance: Ne ? 4 : 2,
          sourceId: qe.e[ee.source].id,
          fallingId: qe.e[(0, Me.h)(ee.source)].id,
          flowingIds: Object.freeze(Pe),
          makesSources: "placedWater" === ee.kind,
          stillId: qe.e[ee.still].id
        })
      })),
      Ye = new Map;
    for (const Fe of ye) Ye.set(Fe.sourceId, Object.freeze({
      kind: Fe,
      state: "source",
      distance: 0
    })), Ye.set(Fe.fallingId, Object.freeze({
      kind: Fe,
      state: "falling",
      distance: 0
    })), Fe.flowingIds.forEach(((ee, Pe) => {
      Ye.set(ee, Object.freeze({
        kind: Fe,
        state: "flowing",
        distance: Pe + 1
      }))
    }));

    function te(ee) {
      return ye.find((Pe => Pe.name === ee))
    }

    function le(ee) {
      return null === ee ? void 0 : Ye.get(ee)
    }
    const se = new Uint8Array(65536);
    for (const [Fe, Se] of Ye) se[Fe] = "source" === Se.state ? 1 : 2;
    const Qe = new Map;
    for (const Fe of ye) Qe.set(Fe.stillId, Fe.family);

    function xe(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = le(ee)) || void 0 === Ne ? void 0 : Ne.kind.family) && void 0 !== Pe ? Pe : Re(ee)
    }

    function Re(ee) {
      var Pe;
      return null === ee ? null : null !== (Pe = Qe.get(ee)) && void 0 !== Pe ? Pe : null
    }
    qe.e.Obsidian.id, qe.e["Messy Stone"].id;

    function Le(ee) {
      return ye.filter((Pe => Pe.family === ee)).flatMap((ee => [ee.stillId, ee.sourceId, ee.fallingId, ...ee.flowingIds]))
    }
    const me = 2;

    function he(ee, Pe) {
      return Pe && "water" === ee ? me : 0
    }
    const ue = 64,
      He = 15,
      Xe = 128;

    function de() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ve() + 1,
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.g,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.e;
      const qe = new Uint8Array(ee);
      for (const Me of ye) {
        const ye = ("water" === Me.family ? 1 : 2) << 4,
          le = Pe && "water" === Me.family ? Xe : 0,
          se = ye | le | he(Me.family, Pe);
        for (const Pe of [Me.stillId, Me.sourceId]) Pe < ee && (qe[Pe] = se);
        for (const Pe of [Me.fallingId, ...Me.flowingIds]) Pe < ee && (qe[Pe] = Ne ? ye | le | ue | ("flowing" !== (te = Ye.get(Pe)).state ? 0 : 2 + Math.round(12 * te.distance / te.kind.reach)) : se)
      }
      var te;
      return qe
    }

    function Ve() {
      let ee = 0;
      for (const Pe of ye) ee = Math.max(ee, Pe.stillId, Pe.sourceId, Pe.fallingId, ...Pe.flowingIds);
      return ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);