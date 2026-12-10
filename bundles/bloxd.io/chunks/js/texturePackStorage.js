export const id = 76;
export const ids = [76];
export const modules = {
  37537: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      announceStoredTexturePack: () => ns.e,
      takeOneShotTexturePack: () => us.h
    });
    var us = Gs(37543),
      ns = Gs(37549)
  },
  37549: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(5600);

    function ns() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ws = new BroadcastChannel(us.i);
        ws.postMessage({
          stored: ss
        }), ws.close()
      } catch {
        return null
      }
      return ss
    }

    function cs(ss) {
      const ws = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof ws ? ws : null
    }
  },
  37543: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      f: () => ns,
      h: () => cs
    });
    var us = Gs(5600);
    async function ns(ss, ws, Gs) {
      let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const cs = Es(await ss.getItem(us.d, ws));
      if (null === cs || ns()) return null;
      const Ks = await ss.getItem(us.e, ws);
      return ns() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(us.d), ss.removeItem(us.e)])
      }(ss).catch(Gs), {
        pack: cs,
        source: "string" === typeof Ks ? Ks : null
      })
    }

    function cs(ss) {
      return (0, us.r)() ? Promise.resolve(null) : ns(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), us.r)
    }

    function Es(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const ws = ss.metaData;
      return "object" !== typeof ws || null === ws || "string" !== typeof ws.id ? null : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);