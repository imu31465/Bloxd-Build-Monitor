export const id = 245;
export const ids = [245];
export const modules = {
  37138: (rr, Wr, or) => {
    or.d(Wr, {
      parseShaderPack: () => mr
    });

    function mr(rr) {
      var Wr, or;
      const mr = rr.get("shaderPackUrl"),
        xr = null !== (Wr = rr.get("shaderPackMode")) && void 0 !== Wr ? Wr : "strict";
      if (null === mr) {
        if (rr.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== rr.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(rr) {
          return "strict" === rr || "allow" === rr
        }(xr)) throw new Error(`Unknown shaderPackMode "${xr}" - use strict or allow`);
      const Vr = (null !== (or = rr.get("variants")) && void 0 !== or ? or : "").split(",").find((rr => rr.trim().startsWith("liteShaderPack")));
      if (void 0 !== Vr) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Vr.trim()}`);
      return {
        url: mr,
        mode: xr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);