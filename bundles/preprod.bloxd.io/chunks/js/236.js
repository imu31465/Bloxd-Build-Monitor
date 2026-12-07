export const id = 236;
export const ids = [236];
export const modules = {
  36561: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      parseShaderPack: () => Yb
    });

    function Yb(bb) {
      var Lb, Qb;
      const Yb = bb.get("shaderPackUrl"),
        Vb = null !== (Lb = bb.get("shaderPackMode")) && void 0 !== Lb ? Lb : "strict";
      if (null === Yb) {
        if (bb.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== bb.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(bb) {
          return "strict" === bb || "allow" === bb
        }(Vb)) throw new Error(`Unknown shaderPackMode "${Vb}" - use strict or allow`);
      const Hb = (null !== (Qb = bb.get("variants")) && void 0 !== Qb ? Qb : "").split(",").find((bb => bb.trim().startsWith("liteShaderPack")));
      if (void 0 !== Hb) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Hb.trim()}`);
      return {
        url: Yb,
        mode: Vb
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);