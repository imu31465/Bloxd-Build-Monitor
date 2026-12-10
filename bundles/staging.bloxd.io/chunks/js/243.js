export const id = 243;
export const ids = [243];
export const modules = {
  37065: (ss, ws, Gs) => {
    Gs.d(ws, {
      parseShaderPack: () => us
    });

    function us(ss) {
      var ws, Gs;
      const us = ss.get("shaderPackUrl"),
        ns = null !== (ws = ss.get("shaderPackMode")) && void 0 !== ws ? ws : "strict";
      if (null === us) {
        if (ss.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ss.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ss) {
          return "strict" === ss || "allow" === ss
        }(ns)) throw new Error(`Unknown shaderPackMode "${ns}" - use strict or allow`);
      const cs = (null !== (Gs = ss.get("variants")) && void 0 !== Gs ? Gs : "").split(",").find((ss => ss.trim().startsWith("liteShaderPack")));
      if (void 0 !== cs) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${cs.trim()}`);
      return {
        url: us,
        mode: ns
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);