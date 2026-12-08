export const id = 237;
export const ids = [237];
export const modules = {
  36863: (PP, JP, RP) => {
    RP.d(JP, {
      parseShaderPack: () => AP
    });

    function AP(PP) {
      var JP, RP;
      const AP = PP.get("shaderPackUrl"),
        fP = null !== (JP = PP.get("shaderPackMode")) && void 0 !== JP ? JP : "strict";
      if (null === AP) {
        if (PP.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== PP.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(PP) {
          return "strict" === PP || "allow" === PP
        }(fP)) throw new Error(`Unknown shaderPackMode "${fP}" - use strict or allow`);
      const sP = (null !== (RP = PP.get("variants")) && void 0 !== RP ? RP : "").split(",").find((PP => PP.trim().startsWith("liteShaderPack")));
      if (void 0 !== sP) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${sP.trim()}`);
      return {
        url: AP,
        mode: fP
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);