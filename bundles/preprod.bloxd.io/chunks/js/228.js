export const id = 228;
export const ids = [228];
export const modules = {
  35818: (FF, jF, pF) => {
    pF.d(jF, {
      parseShaderPack: () => HF
    });

    function HF(FF) {
      var jF, pF;
      const HF = FF.get("shaderPackUrl"),
        oF = null !== (jF = FF.get("shaderPackMode")) && void 0 !== jF ? jF : "strict";
      if (null === HF) {
        if (FF.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== FF.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(FF) {
          return "strict" === FF || "allow" === FF
        }(oF)) throw new Error(`Unknown shaderPackMode "${oF}" - use strict or allow`);
      const vF = (null !== (pF = FF.get("variants")) && void 0 !== pF ? pF : "").split(",").find((FF => FF.trim().startsWith("liteShaderPack")));
      if (void 0 !== vF) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${vF.trim()}`);
      return {
        url: HF,
        mode: oF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);