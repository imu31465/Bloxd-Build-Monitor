export const id = 285;
export const ids = [285];
export const modules = {
  38785: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      harnessPackFiles: () => wk,
      harnessPresetPack: () => Tk
    });
    const rk = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Yk(kk) {
      return [{
        path: "pack.wgsl",
        source: (await kk).default
      }]
    }
    const Qk = {
      water: () => Yk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      sway: () => Yk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      crack: () => Yk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      vivid: () => Yk(Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      }))),
      clouds: async () => {
        const [kk, Rk] = await Promise.all([Promise.resolve().then((function() {
          var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw kk.code = "MODULE_NOT_FOUND", kk
        })), Promise.resolve().then((function() {
          var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw kk.code = "MODULE_NOT_FOUND", kk
        }))]);
        return [{
          path: "clouds.wgsl",
          source: Rk.default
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
        source: rk
      }]) : Qk[kk]()
    }
    async function Tk() {
      const [{
        checkShaderPackPreset: kk
      }, {
        loadShaderPackPreset: Rk,
        toStoredPreset: rk
      }] = await Promise.all([jk.e(286).then((() => jk(38791))), jk.e(196).then((() => jk(10138)))]);
      return kk(new URLSearchParams(location.search)), rk(await Rk("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);