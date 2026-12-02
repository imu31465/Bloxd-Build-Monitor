export const id = 72;
export const ids = [72];
export const modules = {
  36631: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      announceStoredTexturePack: () => pV.e,
      takeOneShotTexturePack: () => tV.f
    });
    var tV = PV(36638),
      pV = PV(36645)
  },
  36645: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    var tV = PV(5070);

    function pV() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const XV = new BroadcastChannel(tV.k);
        XV.postMessage({
          stored: VV
        }), XV.close()
      } catch {
        return null
      }
      return VV
    }

    function fV(VV) {
      const XV = "object" === typeof VV && null !== VV ? VV.stored : null;
      return "string" === typeof XV ? XV : null
    }
  },
  36638: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => pV,
      f: () => fV
    });
    var tV = PV(5070);
    async function pV(VV, XV, PV) {
      let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const fV = IV(await VV.getItem(tV.h, XV));
      if (null === fV || pV()) return null;
      const SV = await VV.getItem(tV.i, XV);
      return pV() ? null : (await async function(VV) {
        await Promise.all([VV.removeItem(tV.h), VV.removeItem(tV.i)])
      }(VV).catch(PV), {
        pack: fV,
        source: "string" === typeof SV ? SV : null
      })
    }

    function fV(VV) {
      return (0, tV.r)() ? Promise.resolve(null) : pV(VV, !1, (VV => {
        console.error("Error removing temporary texture pack: ", VV)
      }), tV.r)
    }

    function IV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const XV = VV.metaData;
      return "object" !== typeof XV || null === XV || "string" !== typeof XV.id ? null : VV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);