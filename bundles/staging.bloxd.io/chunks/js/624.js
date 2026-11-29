export const id = 624;
export const ids = [624];
export const modules = {
  54137: (XX, RX, CX) => {
    CX.d(RX, {
      parseShaderPack: () => fX
    });

    function fX(XX) {
      var RX, CX;
      const fX = XX.get("shaderPackUrl"),
        aX = null !== (RX = XX.get("shaderPackMode")) && void 0 !== RX ? RX : "strict";
      if (null === fX) {
        if (XX.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== XX.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(XX) {
          return "strict" === XX || "allow" === XX
        }(aX)) throw new Error(`Unknown shaderPackMode "${aX}" - use strict or allow`);
      const nX = (null !== (CX = XX.get("variants")) && void 0 !== CX ? CX : "").split(",").find((XX => XX.trim().startsWith("liteShaderPack")));
      if (void 0 !== nX) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${nX.trim()}`);
      return {
        url: fX,
        mode: aX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);