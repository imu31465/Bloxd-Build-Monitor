export const id = 243;
export const ids = [243];
export const modules = {
  37178: (tt, pt, ht) => {
    ht.d(pt, {
      parseShaderPack: () => Lt
    });

    function Lt(tt) {
      var pt, ht;
      const Lt = tt.get("shaderPackUrl"),
        Rt = null !== (pt = tt.get("shaderPackMode")) && void 0 !== pt ? pt : "strict";
      if (null === Lt) {
        if (tt.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== tt.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(tt) {
          return "strict" === tt || "allow" === tt
        }(Rt)) throw new Error(`Unknown shaderPackMode "${Rt}" - use strict or allow`);
      const At = (null !== (ht = tt.get("variants")) && void 0 !== ht ? ht : "").split(",").find((tt => tt.trim().startsWith("liteShaderPack")));
      if (void 0 !== At) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${At.trim()}`);
      return {
        url: Lt,
        mode: Rt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);