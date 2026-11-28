export const id = 624;
export const ids = [624];
export const modules = {
  54119: (tt, jt, bt) => {
    bt.d(jt, {
      parseShaderPack: () => dt
    });

    function dt(tt) {
      var jt, bt;
      const dt = tt.get("shaderPackUrl"),
        qt = null !== (jt = tt.get("shaderPackMode")) && void 0 !== jt ? jt : "strict";
      if (null === dt) {
        if (tt.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== tt.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(tt) {
          return "strict" === tt || "allow" === tt
        }(qt)) throw new Error(`Unknown shaderPackMode "${qt}" - use strict or allow`);
      const Kt = (null !== (bt = tt.get("variants")) && void 0 !== bt ? bt : "").split(",").find((tt => tt.trim().startsWith("liteShaderPack")));
      if (void 0 !== Kt) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Kt.trim()}`);
      return {
        url: dt,
        mode: qt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);