export const id = 234;
export const ids = [234];
export const modules = {
  36423: (ss, ds, xs) => {
    xs.d(ds, {
      parseShaderPack: () => fs
    });

    function fs(ss) {
      var ds, xs;
      const fs = ss.get("shaderPackUrl"),
        Bs = null !== (ds = ss.get("shaderPackMode")) && void 0 !== ds ? ds : "strict";
      if (null === fs) {
        if (ss.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ss.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ss) {
          return "strict" === ss || "allow" === ss
        }(Bs)) throw new Error(`Unknown shaderPackMode "${Bs}" - use strict or allow`);
      const Gs = (null !== (xs = ss.get("variants")) && void 0 !== xs ? xs : "").split(",").find((ss => ss.trim().startsWith("liteShaderPack")));
      if (void 0 !== Gs) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Gs.trim()}`);
      return {
        url: fs,
        mode: Bs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);