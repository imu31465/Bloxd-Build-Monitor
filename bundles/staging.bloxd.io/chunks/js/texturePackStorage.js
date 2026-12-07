export const id = 76;
export const ids = [76];
export const modules = {
  37019: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      announceStoredTexturePack: () => Vb.d,
      takeOneShotTexturePack: () => Yb.h
    });
    var Yb = Qb(37027),
      Vb = Qb(37036)
  },
  37036: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(5331);

    function Vb() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const bb = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Lb = new BroadcastChannel(Yb.n);
        Lb.postMessage({
          stored: bb
        }), Lb.close()
      } catch {
        return null
      }
      return bb
    }

    function Hb(bb) {
      const Lb = "object" === typeof bb && null !== bb ? bb.stored : null;
      return "string" === typeof Lb ? Lb : null
    }
  },
  37027: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      g: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(5331);
    async function Vb(bb, Lb, Qb) {
      let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Hb = Sb(await bb.getItem(Yb.f, Lb));
      if (null === Hb || Vb()) return null;
      const rb = await bb.getItem(Yb.j, Lb);
      return Vb() ? null : (await async function(bb) {
        await Promise.all([bb.removeItem(Yb.f), bb.removeItem(Yb.j)])
      }(bb).catch(Qb), {
        pack: Hb,
        source: "string" === typeof rb ? rb : null
      })
    }

    function Hb(bb) {
      return (0, Yb.u)() ? Promise.resolve(null) : Vb(bb, !1, (bb => {
        console.error("Error removing temporary texture pack: ", bb)
      }), Yb.u)
    }

    function Sb(bb) {
      if ("object" !== typeof bb || null === bb) return null;
      const Lb = bb.metaData;
      return "object" !== typeof Lb || null === Lb || "string" !== typeof Lb.id ? null : bb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);