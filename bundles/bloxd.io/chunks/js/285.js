export const id = 285;
export const ids = [285];
export const modules = {
  39029: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      harnessPackFiles: () => pU,
      harnessPresetPack: () => KU
    });
    const nU = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function FU(UU) {
      return [{
        path: "pack.wgsl",
        source: (await UU).default
      }]
    }
    const OU = {
      water: () => FU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      sway: () => FU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      crack: () => FU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      vivid: () => FU(Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      }))),
      clouds: async () => {
        const [UU, jU] = await Promise.all([Promise.resolve().then((function() {
          var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw UU.code = "MODULE_NOT_FOUND", UU
        })), Promise.resolve().then((function() {
          var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw UU.code = "MODULE_NOT_FOUND", UU
        }))]);
        return [{
          path: "clouds.wgsl",
          source: jU.default
        }, {
          path: "pack.wgsl",
          source: UU.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function pU(UU) {
      return "swizzle" === UU ? Promise.resolve([{
        path: "surface.wgsl",
        source: nU
      }]) : OU[UU]()
    }
    async function KU() {
      const [{
        checkShaderPackPreset: UU
      }, {
        loadShaderPackPreset: jU,
        toStoredPreset: nU
      }] = await Promise.all([eU.e(286).then((() => eU(39038))), eU.e(196).then((() => eU(10417)))]);
      return UU(new URLSearchParams(location.search)), nU(await jU("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);