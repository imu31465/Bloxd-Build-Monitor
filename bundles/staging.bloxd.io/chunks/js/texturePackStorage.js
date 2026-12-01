export const id = 72;
export const ids = [72];
export const modules = {
  36105: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      announceStoredTexturePack: () => sr.d,
      takeOneShotTexturePack: () => pr.i
    });
    var pr = tr(36113),
      sr = tr(36115)
  },
  36115: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      f: () => Kr
    });
    var pr = tr(4815);

    function sr() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const rr = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Lr = new BroadcastChannel(pr.n);
        Lr.postMessage({
          stored: rr
        }), Lr.close()
      } catch {
        return null
      }
      return rr
    }

    function Kr(rr) {
      const Lr = "object" === typeof rr && null !== rr ? rr.stored : null;
      return "string" === typeof Lr ? Lr : null
    }
  },
  36113: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      h: () => sr,
      i: () => Kr
    });
    var pr = tr(4815);
    async function sr(rr, Lr, tr) {
      let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Kr = Cr(await rr.getItem(pr.h, Lr));
      if (null === Kr || sr()) return null;
      const br = await rr.getItem(pr.j, Lr);
      return sr() ? null : (await async function(rr) {
        await Promise.all([rr.removeItem(pr.h), rr.removeItem(pr.j)])
      }(rr).catch(tr), {
        pack: Kr,
        source: "string" === typeof br ? br : null
      })
    }

    function Kr(rr) {
      return (0, pr.s)() ? Promise.resolve(null) : sr(rr, !1, (rr => {
        console.error("Error removing temporary texture pack: ", rr)
      }), pr.s)
    }

    function Cr(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const Lr = rr.metaData;
      return "object" !== typeof Lr || null === Lr || "string" !== typeof Lr.id ? null : rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);