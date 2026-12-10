export const id = 243;
export const ids = [243];
export const modules = {
  37204: (NN, nN, eN) => {
    eN.d(nN, {
      parseShaderPack: () => tN
    });

    function tN(NN) {
      var nN, eN;
      const tN = NN.get("shaderPackUrl"),
        ON = null !== (nN = NN.get("shaderPackMode")) && void 0 !== nN ? nN : "strict";
      if (null === tN) {
        if (NN.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== NN.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(NN) {
          return "strict" === NN || "allow" === NN
        }(ON)) throw new Error(`Unknown shaderPackMode "${ON}" - use strict or allow`);
      const VN = (null !== (eN = NN.get("variants")) && void 0 !== eN ? eN : "").split(",").find((NN => NN.trim().startsWith("liteShaderPack")));
      if (void 0 !== VN) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${VN.trim()}`);
      return {
        url: tN,
        mode: ON
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);