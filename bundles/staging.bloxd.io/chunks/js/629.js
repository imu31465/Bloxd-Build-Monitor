export const id = 629;
export const ids = [629];
export const modules = {
  54612: (CC, DC, lC) => {
    lC.d(DC, {
      parseShaderPack: () => oC
    });

    function oC(CC) {
      var DC, lC;
      const oC = CC.get("shaderPackUrl"),
        aC = null !== (DC = CC.get("shaderPackMode")) && void 0 !== DC ? DC : "strict";
      if (null === oC) {
        if (CC.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== CC.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(CC) {
          return "strict" === CC || "allow" === CC
        }(aC)) throw new Error(`Unknown shaderPackMode "${aC}" - use strict or allow`);
      const PC = (null !== (lC = CC.get("variants")) && void 0 !== lC ? lC : "").split(",").find((CC => CC.trim().startsWith("liteShaderPack")));
      if (void 0 !== PC) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${PC.trim()}`);
      return {
        url: oC,
        mode: aC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);