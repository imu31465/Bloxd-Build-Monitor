export const id = 82;
export const ids = [82];
export const modules = {
  39093: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      announceStoredTexturePack: () => Dw.e,
      takeOneShotTexturePack: () => Fw.h
    });
    var Fw = Uw(39102),
      Dw = Uw(39107)
  },
  39107: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      g: () => uw
    });
    var Fw = Uw(6167);

    function Dw() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ww = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Pw = new BroadcastChannel(Fw.l);
        Pw.postMessage({
          stored: ww
        }), Pw.close()
      } catch {
        return null
      }
      return ww
    }

    function uw(ww) {
      const Pw = "object" === typeof ww && null !== ww ? ww.stored : null;
      return "string" === typeof Pw ? Pw : null
    }
  },
  39102: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => Dw,
      h: () => uw
    });
    var Fw = Uw(6167);
    async function Dw(ww, Pw, Uw) {
      let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const uw = jw(await ww.getItem(Fw.h, Pw));
      if (null === uw || Dw()) return null;
      const pw = await ww.getItem(Fw.j, Pw);
      return Dw() ? null : (await async function(ww) {
        await Promise.all([ww.removeItem(Fw.h), ww.removeItem(Fw.j)])
      }(ww).catch(Uw), {
        pack: uw,
        source: "string" === typeof pw ? pw : null
      })
    }

    function uw(ww) {
      return (0, Fw.r)() ? Promise.resolve(null) : Dw(ww, !1, (ww => {
        console.error("Error removing temporary texture pack: ", ww)
      }), Fw.r)
    }

    function jw(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const Pw = ww.metaData;
      return "object" !== typeof Pw || null === Pw || "string" !== typeof Pw.id ? null : ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);