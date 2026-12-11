export const id = 77;
export const ids = [77];
export const modules = {
  37687: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      announceStoredTexturePack: () => rx.b,
      takeOneShotTexturePack: () => Kx.g
    });
    var Kx = Hx(37690),
      rx = Hx(37696)
  },
  37696: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx,
      c: () => vx
    });
    var Kx = Hx(5694);

    function rx() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Ex = new BroadcastChannel(Kx.h);
        Ex.postMessage({
          stored: xx
        }), Ex.close()
      } catch {
        return null
      }
      return xx
    }

    function vx(xx) {
      const Ex = "object" === typeof xx && null !== xx ? xx.stored : null;
      return "string" === typeof Ex ? Ex : null
    }
  },
  37690: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      e: () => rx,
      g: () => vx
    });
    var Kx = Hx(5694);
    async function rx(xx, Ex, Hx) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const vx = Bx(await xx.getItem(Kx.e, Ex));
      if (null === vx || rx()) return null;
      const ox = await xx.getItem(Kx.g, Ex);
      return rx() ? null : (await async function(xx) {
        await Promise.all([xx.removeItem(Kx.e), xx.removeItem(Kx.g)])
      }(xx).catch(Hx), {
        pack: vx,
        source: "string" === typeof ox ? ox : null
      })
    }

    function vx(xx) {
      return (0, Kx.l)() ? Promise.resolve(null) : rx(xx, !1, (xx => {
        console.error("Error removing temporary texture pack: ", xx)
      }), Kx.l)
    }

    function Bx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const Ex = xx.metaData;
      return "object" !== typeof Ex || null === Ex || "string" !== typeof Ex.id ? null : xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);