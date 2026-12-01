export const id = 629;
export const ids = [629];
export const modules = {
  55119: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      parseShaderPack: () => rx
    });

    function rx(xx) {
      var Hx, Ox;
      const rx = xx.get("shaderPackUrl"),
        Kx = null !== (Hx = xx.get("shaderPackMode")) && void 0 !== Hx ? Hx : "strict";
      if (null === rx) {
        if (xx.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== xx.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(xx) {
          return "strict" === xx || "allow" === xx
        }(Kx)) throw new Error(`Unknown shaderPackMode "${Kx}" - use strict or allow`);
      const hx = (null !== (Ox = xx.get("variants")) && void 0 !== Ox ? Ox : "").split(",").find((xx => xx.trim().startsWith("liteShaderPack")));
      if (void 0 !== hx) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${hx.trim()}`);
      return {
        url: rx,
        mode: Kx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);