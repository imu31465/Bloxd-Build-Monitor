export const id = 359;
export const ids = [359];
export const modules = {
  55287: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      harnessPackFiles: () => wk,
      harnessPresetPack: () => ik
    });
    const Xk = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Sk(kk) {
      return [{
        path: "pack.wgsl",
        source: (await kk).default
      }]
    }
    const Tk = {
      water: () => Sk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      sway: () => Sk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      crack: () => Sk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      vivid: () => Sk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      clouds: async () => {
        const [kk, ek] = await Promise.all([Promise.resolve().then((function() {
          var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw kk.code = "MODULE_NOT_FOUND", kk
        })), Promise.resolve().then((function() {
          var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw kk.code = "MODULE_NOT_FOUND", kk
        }))]);
        return [{
          path: "clouds.wgsl",
          source: ek.default
        }, {
          path: "pack.wgsl",
          source: kk.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function wk(kk) {
      return "swizzle" === kk ? Promise.resolve([{
        path: "surface.wgsl",
        source: Xk
      }]) : Tk[kk]()
    }
    async function ik() {
      const [{
        checkShaderPackPreset: kk
      }, {
        loadShaderPackPreset: ek,
        toStoredPreset: Xk
      }] = await Promise.all([Ck.e(360).then((() => Ck(55295))), Ck.e(202).then((() => Ck(11193)))]);
      return kk(new URLSearchParams(location.search)), Xk(await ek("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);