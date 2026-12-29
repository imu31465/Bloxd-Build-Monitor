export const id = 360;
export const ids = [360];
export const modules = {
  55295: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      checkShaderPackPreset: () => Sk,
      parseShaderPack: () => Tk
    });
    var Xk = Ck(6452);

    function Sk(kk) {
      if (!kk.has("shaderPackPreset")) return;
      if (null === (0, Xk.u)(kk)) throw new Error(`Unknown shaderPackPreset "${kk.get("shaderPackPreset")}" - use ${Xk.e.join(", ")}`);
      const ek = (0, Xk.n)(kk);
      if (void 0 !== ek) throw new Error(`shaderPackPreset= runs its own pack: drop ${ek}`)
    }

    function Tk(kk) {
      var ek;
      const Ck = kk.get("shaderPackUrl"),
        Sk = null !== (ek = kk.get("shaderPackMode")) && void 0 !== ek ? ek : "strict";
      if (null === Ck) {
        if (kk.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
        return null
      }
      if ("lite" !== kk.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
      if (! function(kk) {
          return "strict" === kk || "allow" === kk
        }(Sk)) throw new Error(`Unknown shaderPackMode "${Sk}" - use strict or allow`);
      const Tk = (0, Xk.o)(kk);
      if (void 0 !== Tk) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Tk.trim()}`);
      return {
        url: Ck,
        mode: Sk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);