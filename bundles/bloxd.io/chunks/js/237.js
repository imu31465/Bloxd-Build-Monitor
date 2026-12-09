export const id = 237;
export const ids = [237];
export const modules = {
  36864: (ee, Qe, je) => {
    je.d(Qe, {
      parseShaderPack: () => le
    });

    function le(ee) {
      var Qe, je;
      const le = ee.get("shaderPackUrl"),
        Me = null !== (Qe = ee.get("shaderPackMode")) && void 0 !== Qe ? Qe : "strict";
      if (null === le) {
        if (ee.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== ee.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(ee) {
          return "strict" === ee || "allow" === ee
        }(Me)) throw new Error(`Unknown shaderPackMode "${Me}" - use strict or allow`);
      const ae = (null !== (je = ee.get("variants")) && void 0 !== je ? je : "").split(",").find((ee => ee.trim().startsWith("liteShaderPack")));
      if (void 0 !== ae) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${ae.trim()}`);
      return {
        url: le,
        mode: Me
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);