export const id = 228;
export const ids = [228];
export const modules = {
  36219: (VV, XV, PV) => {
    PV.d(XV, {
      parseShaderPack: () => tV
    });

    function tV(VV) {
      var XV, PV;
      const tV = VV.get("shaderPackUrl"),
        pV = null !== (XV = VV.get("shaderPackMode")) && void 0 !== XV ? XV : "strict";
      if (null === tV) {
        if (VV.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== VV.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(VV) {
          return "strict" === VV || "allow" === VV
        }(pV)) throw new Error(`Unknown shaderPackMode "${pV}" - use strict or allow`);
      const fV = (null !== (PV = VV.get("variants")) && void 0 !== PV ? PV : "").split(",").find((VV => VV.trim().startsWith("liteShaderPack")));
      if (void 0 !== fV) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${fV.trim()}`);
      return {
        url: tV,
        mode: pV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);