export const id = 234;
export const ids = [234];
export const modules = {
  36515: (UU, uU, FU) => {
    FU.d(uU, {
      parseShaderPack: () => tU
    });

    function tU(UU) {
      var uU, FU;
      const tU = UU.get("shaderPackUrl"),
        aU = null !== (uU = UU.get("shaderPackMode")) && void 0 !== uU ? uU : "strict";
      if (null === tU) {
        if (UU.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== UU.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(UU) {
          return "strict" === UU || "allow" === UU
        }(aU)) throw new Error(`Unknown shaderPackMode "${aU}" - use strict or allow`);
      const gU = (null !== (FU = UU.get("variants")) && void 0 !== FU ? FU : "").split(",").find((UU => UU.trim().startsWith("liteShaderPack")));
      if (void 0 !== gU) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${gU.trim()}`);
      return {
        url: tU,
        mode: aU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);