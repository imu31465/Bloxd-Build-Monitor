export const id = 77;
export const ids = [77];
export const modules = {
  37604: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      announceStoredTexturePack: () => xr.b,
      takeOneShotTexturePack: () => mr.g
    });
    var mr = or(37607),
      xr = or(37609)
  },
  37609: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      e: () => Vr
    });
    var mr = or(5606);

    function xr() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const rr = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Wr = new BroadcastChannel(mr.j);
        Wr.postMessage({
          stored: rr
        }), Wr.close()
      } catch {
        return null
      }
      return rr
    }

    function Vr(rr) {
      const Wr = "object" === typeof rr && null !== rr ? rr.stored : null;
      return "string" === typeof Wr ? Wr : null
    }
  },
  37607: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      f: () => xr,
      g: () => Vr
    });
    var mr = or(5606);
    async function xr(rr, Wr, or) {
      let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Vr = Zr(await rr.getItem(mr.c, Wr));
      if (null === Vr || xr()) return null;
      const dr = await rr.getItem(mr.g, Wr);
      return xr() ? null : (await async function(rr) {
        await Promise.all([rr.removeItem(mr.c), rr.removeItem(mr.g)])
      }(rr).catch(or), {
        pack: Vr,
        source: "string" === typeof dr ? dr : null
      })
    }

    function Vr(rr) {
      return (0, mr.q)() ? Promise.resolve(null) : xr(rr, !1, (rr => {
        console.error("Error removing temporary texture pack: ", rr)
      }), mr.q)
    }

    function Zr(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const Wr = rr.metaData;
      return "object" !== typeof Wr || null === Wr || "string" !== typeof Wr.id ? null : rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);