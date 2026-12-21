export const id = 365;
export const ids = [365];
export const modules = {
  45382: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => bk,
      e: () => Ek,
      i: () => Ak,
      l: () => Tk,
      m: () => Ik,
      p: () => ck,
      s: () => Ck
    });
    var rk = jk(9760),
      Yk = jk(9674);
    const Qk = rk.o.map((kk => {
        const Rk = (0, rk.j)(kk.source, kk.reach).map((kk => Yk.h[kk].id)),
          jk = "water" === kk.family;
        return Object.freeze({
          name: kk.kind,
          family: kk.family,
          reach: kk.reach,
          stepTicks: jk ? 5 : 10,
          slopeDistance: jk ? 4 : 2,
          sourceId: Yk.h[kk.source].id,
          fallingId: Yk.h[(0, rk.g)(kk.source)].id,
          flowingIds: Object.freeze(Rk),
          makesSources: "placedWater" === kk.kind,
          stillId: Yk.h[kk.still].id
        })
      })),
      wk = new Map;
    for (const lk of Qk) wk.set(lk.sourceId, Object.freeze({
      kind: lk,
      state: "source",
      distance: 0
    })), wk.set(lk.fallingId, Object.freeze({
      kind: lk,
      state: "falling",
      distance: 0
    })), lk.flowingIds.forEach(((kk, Rk) => {
      wk.set(kk, Object.freeze({
        kind: lk,
        state: "flowing",
        distance: Rk + 1
      }))
    }));

    function Tk(kk) {
      return Qk.find((Rk => Rk.name === kk))
    }

    function ck(kk) {
      return null === kk ? void 0 : wk.get(kk)
    }
    const yk = new Uint8Array(65536);
    for (const [lk, Sk] of wk) yk[lk] = "source" === Sk.state ? 1 : 2;
    const Uk = new Map;
    for (const lk of Qk) Uk.set(lk.stillId, lk.family);

    function Ak(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = ck(kk)) || void 0 === jk ? void 0 : jk.kind.family) && void 0 !== Rk ? Rk : Ck(kk)
    }

    function Ck(kk) {
      var Rk;
      return null === kk ? null : null !== (Rk = Uk.get(kk)) && void 0 !== Rk ? Rk : null
    }
    Yk.h.Obsidian.id, Yk.h["Messy Stone"].id;

    function Ek(kk) {
      return Qk.filter((Rk => Rk.family === kk)).flatMap((kk => [kk.stillId, kk.sourceId, kk.fallingId, ...kk.flowingIds]))
    }
    const Gk = 2;

    function Lk(kk, Rk) {
      return Rk && "water" === kk ? Gk : 0
    }
    const Dk = 64,
      bk = 15,
      Bk = 128;

    function Ik() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dk() + 1,
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rk.f,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rk.b;
      const Yk = new Uint8Array(kk);
      for (const rk of Qk) {
        const Qk = ("water" === rk.family ? 1 : 2) << 4,
          ck = Rk && "water" === rk.family ? Bk : 0,
          yk = Qk | ck | Lk(rk.family, Rk);
        for (const Rk of [rk.stillId, rk.sourceId]) Rk < kk && (Yk[Rk] = yk);
        for (const Rk of [rk.fallingId, ...rk.flowingIds]) Rk < kk && (Yk[Rk] = jk ? Qk | ck | Dk | ("flowing" !== (Tk = wk.get(Rk)).state ? 0 : 2 + Math.round(12 * Tk.distance / Tk.kind.reach)) : yk)
      }
      var Tk;
      return Yk
    }

    function dk() {
      let kk = 0;
      for (const Rk of Qk) kk = Math.max(kk, Rk.stillId, Rk.sourceId, Rk.fallingId, ...Rk.flowingIds);
      return kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);