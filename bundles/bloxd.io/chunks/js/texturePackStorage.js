export const id = 76;
export const ids = [76];
export const modules = {
  37127: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      announceStoredTexturePack: () => Px.b,
      takeOneShotTexturePack: () => Zx.k
    });
    var Zx = gx(37132),
      Px = gx(37138)
  },
  37138: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => Ux
    });
    var Zx = gx(5294);

    function Px() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const px = new BroadcastChannel(Zx.l);
        px.postMessage({
          stored: xx
        }), px.close()
      } catch {
        return null
      }
      return xx
    }

    function Ux(xx) {
      const px = "object" === typeof xx && null !== xx ? xx.stored : null;
      return "string" === typeof px ? px : null
    }
  },
  37132: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Px,
      k: () => Ux
    });
    var Zx = gx(5294);
    async function Px(xx, px, gx) {
      let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ux = bx(await xx.getItem(Zx.f, px));
      if (null === Ux || Px()) return null;
      const Fx = await xx.getItem(Zx.h, px);
      return Px() ? null : (await async function(xx) {
        await Promise.all([xx.removeItem(Zx.f), xx.removeItem(Zx.h)])
      }(xx).catch(gx), {
        pack: Ux,
        source: "string" === typeof Fx ? Fx : null
      })
    }

    function Ux(xx) {
      return (0, Zx.u)() ? Promise.resolve(null) : Px(xx, !1, (xx => {
        console.error("Error removing temporary texture pack: ", xx)
      }), Zx.u)
    }

    function bx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const px = xx.metaData;
      return "object" !== typeof px || null === px || "string" !== typeof px.id ? null : xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);