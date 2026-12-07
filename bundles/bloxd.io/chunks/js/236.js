export const id = 236;
export const ids = [236];
export const modules = {
  36711: (xx, px, gx) => {
    gx.d(px, {
      parseShaderPack: () => Zx
    });

    function Zx(xx) {
      var px, gx;
      const Zx = xx.get("shaderPackUrl"),
        Px = null !== (px = xx.get("shaderPackMode")) && void 0 !== px ? px : "strict";
      if (null === Zx) {
        if (xx.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== xx.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(xx) {
          return "strict" === xx || "allow" === xx
        }(Px)) throw new Error(`Unknown shaderPackMode "${Px}" - use strict or allow`);
      const Ux = (null !== (gx = xx.get("variants")) && void 0 !== gx ? gx : "").split(",").find((xx => xx.trim().startsWith("liteShaderPack")));
      if (void 0 !== Ux) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Ux.trim()}`);
      return {
        url: Zx,
        mode: Px
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);