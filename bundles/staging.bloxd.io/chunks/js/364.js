export const id = 364;
export const ids = [364];
export const modules = {
  45347: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => gw,
      i: () => Qw,
      l: () => tw,
      o: () => pw,
      r: () => nw,
      t: () => ow,
      v: () => ew
    });
    var Fw = Uw(12903),
      Dw = Uw(12813);
    const uw = Fw.n.map((ww => {
        const Pw = (0, Fw.g)(ww.source, ww.reach).map((ww => Dw.h[ww].id)),
          Uw = "water" === ww.family;
        return Object.freeze({
          name: ww.kind,
          family: ww.family,
          reach: ww.reach,
          stepTicks: Uw ? 5 : 10,
          slopeDistance: Uw ? 4 : 2,
          sourceId: Dw.h[ww.source].id,
          fallingId: Dw.h[(0, Fw.f)(ww.source)].id,
          flowingIds: Object.freeze(Pw),
          makesSources: "placedWater" === ww.kind,
          stillId: Dw.h[ww.still].id
        })
      })),
      jw = new Map;
    for (const aw of uw) jw.set(aw.sourceId, Object.freeze({
      kind: aw,
      state: "source",
      distance: 0
    })), jw.set(aw.fallingId, Object.freeze({
      kind: aw,
      state: "falling",
      distance: 0
    })), aw.flowingIds.forEach(((ww, Pw) => {
      jw.set(ww, Object.freeze({
        kind: aw,
        state: "flowing",
        distance: Pw + 1
      }))
    }));

    function pw(ww) {
      return uw.find((Pw => Pw.name === ww))
    }

    function ow(ww) {
      return null === ww ? void 0 : jw.get(ww)
    }
    const Lw = new Uint8Array(65536);
    for (const [aw, Aw] of jw) Lw[aw] = "source" === Aw.state ? 1 : 2;
    const Kw = new Map;
    for (const aw of uw) Kw.set(aw.stillId, aw.family);

    function tw(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = ow(ww)) || void 0 === Uw ? void 0 : Uw.kind.family) && void 0 !== Pw ? Pw : ew(ww)
    }

    function ew(ww) {
      var Pw;
      return null === ww ? null : null !== (Pw = Kw.get(ww)) && void 0 !== Pw ? Pw : null
    }
    Dw.h.Obsidian.id, Dw.h["Messy Stone"].id;

    function Qw(ww) {
      return uw.filter((Pw => Pw.family === ww)).flatMap((ww => [ww.stillId, ww.sourceId, ww.fallingId, ...ww.flowingIds]))
    }
    const hw = 2;

    function Ew(ww, Pw) {
      return Pw && "water" === ww ? hw : 0
    }
    const Zw = 64,
      gw = 15,
      Ww = 128;

    function nw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sw() + 1,
        Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fw.d,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.c;
      const Dw = new Uint8Array(ww);
      for (const Fw of uw) {
        const uw = ("water" === Fw.family ? 1 : 2) << 4,
          ow = Pw && "water" === Fw.family ? Ww : 0,
          Lw = uw | ow | Ew(Fw.family, Pw);
        for (const Pw of [Fw.stillId, Fw.sourceId]) Pw < ww && (Dw[Pw] = Lw);
        for (const Pw of [Fw.fallingId, ...Fw.flowingIds]) Pw < ww && (Dw[Pw] = Uw ? uw | ow | Zw | ("flowing" !== (pw = jw.get(Pw)).state ? 0 : 2 + Math.round(12 * pw.distance / pw.kind.reach)) : Lw)
      }
      var pw;
      return Dw
    }

    function sw() {
      let ww = 0;
      for (const Pw of uw) ww = Math.max(ww, Pw.stillId, Pw.sourceId, Pw.fallingId, ...Pw.flowingIds);
      return ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);