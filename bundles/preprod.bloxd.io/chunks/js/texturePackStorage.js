export const id = 77;
export const ids = [77];
export const modules = {
  37601: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      announceStoredTexturePack: () => yT.b,
      takeOneShotTexturePack: () => dT.i
    });
    var dT = NT(37605),
      yT = NT(37614)
  },
  37614: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => rT
    });
    var dT = NT(5802);

    function yT() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const TT = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const wT = new BroadcastChannel(dT.k);
        wT.postMessage({
          stored: TT
        }), wT.close()
      } catch {
        return null
      }
      return TT
    }

    function rT(TT) {
      const wT = "object" === typeof TT && null !== TT ? TT.stored : null;
      return "string" === typeof wT ? wT : null
    }
  },
  37605: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      f: () => yT,
      i: () => rT
    });
    var dT = NT(5802);
    async function yT(TT, wT, NT) {
      let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const rT = xT(await TT.getItem(dT.e, wT));
      if (null === rT || yT()) return null;
      const YT = await TT.getItem(dT.i, wT);
      return yT() ? null : (await async function(TT) {
        await Promise.all([TT.removeItem(dT.e), TT.removeItem(dT.i)])
      }(TT).catch(NT), {
        pack: rT,
        source: "string" === typeof YT ? YT : null
      })
    }

    function rT(TT) {
      return (0, dT.q)() ? Promise.resolve(null) : yT(TT, !1, (TT => {
        console.error("Error removing temporary texture pack: ", TT)
      }), dT.q)
    }

    function xT(TT) {
      if ("object" !== typeof TT || null === TT) return null;
      const wT = TT.metaData;
      return "object" !== typeof wT || null === wT || "string" !== typeof wT.id ? null : TT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);