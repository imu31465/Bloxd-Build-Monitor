export const id = 245;
export const ids = [245];
export const modules = {
  37133: (ff, tf, If) => {
    If.d(tf, {
      parseShaderPack: () => bf
    });

    function bf(ff) {
      var tf, If;
      const bf = ff.get("shaderPackUrl"),
        ef = null !== (tf = ff.get("shaderPackMode")) && void 0 !== tf ? tf : "strict";
      if (null === bf) {
        if (ff.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ff.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ff) {
          return "strict" === ff || "allow" === ff
        }(ef)) throw new Error(`Unknown shaderPackMode "${ef}" - use strict or allow`);
      const Lf = (null !== (If = ff.get("variants")) && void 0 !== If ? If : "").split(",").find((ff => ff.trim().startsWith("liteShaderPack")));
      if (void 0 !== Lf) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Lf.trim()}`);
      return {
        url: bf,
        mode: ef
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);