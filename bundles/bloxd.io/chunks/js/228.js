export const id = 228;
export const ids = [228];
export const modules = {
  35747: (rr, Lr, tr) => {
    tr.d(Lr, {
      parseShaderPack: () => pr
    });

    function pr(rr) {
      var Lr, tr;
      const pr = rr.get("shaderPackUrl"),
        sr = null !== (Lr = rr.get("shaderPackMode")) && void 0 !== Lr ? Lr : "strict";
      if (null === pr) {
        if (rr.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== rr.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(rr) {
          return "strict" === rr || "allow" === rr
        }(sr)) throw new Error(`Unknown shaderPackMode "${sr}" - use strict or allow`);
      const Kr = (null !== (tr = rr.get("variants")) && void 0 !== tr ? tr : "").split(",").find((rr => rr.trim().startsWith("liteShaderPack")));
      if (void 0 !== Kr) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Kr.trim()}`);
      return {
        url: pr,
        mode: sr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);