export const id = 629;
export const ids = [629];
export const modules = {
  54599: (ss, Qs, fs) => {
    fs.d(Qs, {
      parseShaderPack: () => Ts
    });

    function Ts(ss) {
      var Qs, fs;
      const Ts = ss.get("shaderPackUrl"),
        ws = null !== (Qs = ss.get("shaderPackMode")) && void 0 !== Qs ? Qs : "strict";
      if (null === Ts) {
        if (ss.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ss.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ss) {
          return "strict" === ss || "allow" === ss
        }(ws)) throw new Error(`Unknown shaderPackMode "${ws}" - use strict or allow`);
      const Ds = (null !== (fs = ss.get("variants")) && void 0 !== fs ? fs : "").split(",").find((ss => ss.trim().startsWith("liteShaderPack")));
      if (void 0 !== Ds) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Ds.trim()}`);
      return {
        url: Ts,
        mode: ws
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);