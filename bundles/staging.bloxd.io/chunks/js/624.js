export const id = 624;
export const ids = [624];
export const modules = {
  54337: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      parseShaderPack: () => eJ
    });

    function eJ(JJ) {
      var ZJ, cJ;
      const eJ = JJ.get("shaderPackUrl"),
        sJ = null !== (ZJ = JJ.get("shaderPackMode")) && void 0 !== ZJ ? ZJ : "strict";
      if (null === eJ) {
        if (JJ.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== JJ.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(JJ) {
          return "strict" === JJ || "allow" === JJ
        }(sJ)) throw new Error(`Unknown shaderPackMode "${sJ}" - use strict or allow`);
      const nJ = (null !== (cJ = JJ.get("variants")) && void 0 !== cJ ? cJ : "").split(",").find((JJ => JJ.trim().startsWith("liteShaderPack")));
      if (void 0 !== nJ) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${nJ.trim()}`);
      return {
        url: eJ,
        mode: sJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);