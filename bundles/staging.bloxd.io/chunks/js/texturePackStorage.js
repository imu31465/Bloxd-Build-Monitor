export const id = 69;
export const ids = [69];
export const modules = {
  36135: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      announceStoredTexturePack: () => Kx.c,
      takeOneShotTexturePack: () => rx.i
    });
    var rx = Ox(36141),
      Kx = Ox(36148)
  },
  36148: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      e: () => hx
    });
    var rx = Ox(4764);

    function Kx() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Hx = new BroadcastChannel(rx.o);
        Hx.postMessage({
          stored: xx
        }), Hx.close()
      } catch {
        return null
      }
      return xx
    }

    function hx(xx) {
      const Hx = "object" === typeof xx && null !== xx ? xx.stored : null;
      return "string" === typeof Hx ? Hx : null
    }
  },
  36141: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => Kx,
      i: () => hx
    });
    var rx = Ox(4764);
    async function Kx(xx, Hx, Ox) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const hx = cx(await xx.getItem(rx.i, Hx));
      if (null === hx || Kx()) return null;
      const Jx = await xx.getItem(rx.m, Hx);
      return Kx() ? null : (await async function(xx) {
        await Promise.all([xx.removeItem(rx.i), xx.removeItem(rx.m)])
      }(xx).catch(Ox), {
        pack: hx,
        source: "string" === typeof Jx ? Jx : null
      })
    }

    function hx(xx) {
      return (0, rx.v)() ? Promise.resolve(null) : Kx(xx, !1, (xx => {
        console.error("Error removing temporary texture pack: ", xx)
      }), rx.v)
    }

    function cx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const Hx = xx.metaData;
      return "object" !== typeof Hx || null === Hx || "string" !== typeof Hx.id ? null : xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);