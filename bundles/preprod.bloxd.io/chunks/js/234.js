export const id = 234;
export const ids = [234];
export const modules = {
  36207: (FF, cF, IF) => {
    IF.d(cF, {
      parseShaderPack: () => KF
    });

    function KF(FF) {
      var cF, IF;
      const KF = FF.get("shaderPackUrl"),
        sF = null !== (cF = FF.get("shaderPackMode")) && void 0 !== cF ? cF : "strict";
      if (null === KF) {
        if (FF.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== FF.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(FF) {
          return "strict" === FF || "allow" === FF
        }(sF)) throw new Error(`Unknown shaderPackMode "${sF}" - use strict or allow`);
      const AF = (null !== (IF = FF.get("variants")) && void 0 !== IF ? IF : "").split(",").find((FF => FF.trim().startsWith("liteShaderPack")));
      if (void 0 !== AF) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${AF.trim()}`);
      return {
        url: KF,
        mode: sF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);