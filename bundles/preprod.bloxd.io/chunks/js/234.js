export const id = 234;
export const ids = [234];
export const modules = {
  36373: (II, RI, sI) => {
    sI.d(RI, {
      parseShaderPack: () => WI
    });

    function WI(II) {
      var RI, sI;
      const WI = II.get("shaderPackUrl"),
        QI = null !== (RI = II.get("shaderPackMode")) && void 0 !== RI ? RI : "strict";
      if (null === WI) {
        if (II.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== II.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
      if (! function(II) {
          return "strict" === II || "allow" === II
        }(QI)) throw new Error(`Unknown shaderPackMode "${QI}" - use strict or allow`);
      const TI = (null !== (sI = II.get("variants")) && void 0 !== sI ? sI : "").split(",").find((II => II.trim().startsWith("liteShaderPack")));
      if (void 0 !== TI) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${TI.trim()}`);
      return {
        url: WI,
        mode: QI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);