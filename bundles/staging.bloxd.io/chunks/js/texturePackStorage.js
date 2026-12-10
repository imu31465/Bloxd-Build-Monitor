export const id = 76;
export const ids = [76];
export const modules = {
  37617: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      announceStoredTexturePack: () => ON.c,
      takeOneShotTexturePack: () => tN.h
    });
    var tN = eN(37620),
      ON = eN(37625)
  },
  37625: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      d: () => VN
    });
    var tN = eN(5726);

    function ON() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const NN = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const nN = new BroadcastChannel(tN.l);
        nN.postMessage({
          stored: NN
        }), nN.close()
      } catch {
        return null
      }
      return NN
    }

    function VN(NN) {
      const nN = "object" === typeof NN && null !== NN ? NN.stored : null;
      return "string" === typeof nN ? nN : null
    }
  },
  37620: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => ON,
      h: () => VN
    });
    var tN = eN(5726);
    async function ON(NN, nN, eN) {
      let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const VN = uN(await NN.getItem(tN.f, nN));
      if (null === VN || ON()) return null;
      const KN = await NN.getItem(tN.h, nN);
      return ON() ? null : (await async function(NN) {
        await Promise.all([NN.removeItem(tN.f), NN.removeItem(tN.h)])
      }(NN).catch(eN), {
        pack: VN,
        source: "string" === typeof KN ? KN : null
      })
    }

    function VN(NN) {
      return (0, tN.v)() ? Promise.resolve(null) : ON(NN, !1, (NN => {
        console.error("Error removing temporary texture pack: ", NN)
      }), tN.v)
    }

    function uN(NN) {
      if ("object" !== typeof NN || null === NN) return null;
      const nN = NN.metaData;
      return "object" !== typeof nN || null === nN || "string" !== typeof nN.id ? null : NN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);