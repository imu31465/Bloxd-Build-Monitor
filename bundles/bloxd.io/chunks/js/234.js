export const id = 234;
export const ids = [234];
export const modules = {
  36288: (ss, Cs, ts) => {
    ts.d(Cs, {
      parseShaderPack: () => ks
    });

    function ks(ss) {
      var Cs, ts;
      const ks = ss.get("shaderPackUrl"),
        os = null !== (Cs = ss.get("shaderPackMode")) && void 0 !== Cs ? Cs : "strict";
      if (null === ks) {
        if (ss.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ss.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ss) {
          return "strict" === ss || "allow" === ss
        }(os)) throw new Error(`Unknown shaderPackMode "${os}" - use strict or allow`);
      const Es = (null !== (ts = ss.get("variants")) && void 0 !== ts ? ts : "").split(",").find((ss => ss.trim().startsWith("liteShaderPack")));
      if (void 0 !== Es) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Es.trim()}`);
      return {
        url: ks,
        mode: os
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);