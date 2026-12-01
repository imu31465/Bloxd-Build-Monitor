export const id = 228;
export const ids = [228];
export const modules = {
  35894: (ee, Me, Pe) => {
    Pe.d(Me, {
      parseShaderPack: () => Be
    });

    function Be(ee) {
      var Me, Pe;
      const Be = ee.get("shaderPackUrl"),
        fe = null !== (Me = ee.get("shaderPackMode")) && void 0 !== Me ? Me : "strict";
      if (null === Be) {
        if (ee.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ee.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ee) {
          return "strict" === ee || "allow" === ee
        }(fe)) throw new Error(`Unknown shaderPackMode "${fe}" - use strict or allow`);
      const Ee = (null !== (Pe = ee.get("variants")) && void 0 !== Pe ? Pe : "").split(",").find((ee => ee.trim().startsWith("liteShaderPack")));
      if (void 0 !== Ee) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Ee.trim()}`);
      return {
        url: Be,
        mode: fe
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);