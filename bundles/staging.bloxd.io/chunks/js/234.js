export const id = 234;
export const ids = [234];
export const modules = {
  36216: (ss, Ms, qs) => {
    qs.d(Ms, {
      parseShaderPack: () => Ps
    });

    function Ps(ss) {
      var Ms, qs;
      const Ps = ss.get("shaderPackUrl"),
        as = null !== (Ms = ss.get("shaderPackMode")) && void 0 !== Ms ? Ms : "strict";
      if (null === Ps) {
        if (ss.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ss.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ss) {
          return "strict" === ss || "allow" === ss
        }(as)) throw new Error(`Unknown shaderPackMode "${as}" - use strict or allow`);
      const Ys = (null !== (qs = ss.get("variants")) && void 0 !== qs ? qs : "").split(",").find((ss => ss.trim().startsWith("liteShaderPack")));
      if (void 0 !== Ys) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Ys.trim()}`);
      return {
        url: Ps,
        mode: as
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);