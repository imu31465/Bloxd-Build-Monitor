export const id = 275;
export const ids = [275];
export const modules = {
  38119: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      harnessPackFiles: () => xD,
      harnessPresetPack: () => dD
    });
    const kD = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function sD(DD) {
      return [{
        path: "pack.wgsl",
        source: (await DD).default
      }]
    }
    const UD = {
      water: () => sD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      sway: () => sD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      crack: () => sD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      vivid: () => sD(Promise.resolve().then((function() {
        var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw DD.code = "MODULE_NOT_FOUND", DD
      }))),
      clouds: async () => {
        const [DD, JD] = await Promise.all([Promise.resolve().then((function() {
          var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw DD.code = "MODULE_NOT_FOUND", DD
        })), Promise.resolve().then((function() {
          var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw DD.code = "MODULE_NOT_FOUND", DD
        }))]);
        return [{
          path: "clouds.wgsl",
          source: JD.default
        }, {
          path: "pack.wgsl",
          source: DD.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function xD(DD) {
      return "swizzle" === DD ? Promise.resolve([{
        path: "surface.wgsl",
        source: kD
      }]) : UD[DD]()
    }
    async function dD() {
      const [{
        checkShaderPackPreset: DD
      }, {
        loadShaderPackPreset: JD,
        toStoredPreset: kD
      }] = await Promise.all([FD.e(276).then((() => FD(38128))), FD.e(181).then((() => FD(9509)))]);
      return DD(new URLSearchParams(location.search)), kD(await JD("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);