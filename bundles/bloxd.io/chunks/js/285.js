export const id = 285;
export const ids = [285];
export const modules = {
  38608: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      harnessPackFiles: () => IO,
      harnessPresetPack: () => uO
    });
    const TO = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function SO(OO) {
      return [{
        path: "pack.wgsl",
        source: (await OO).default
      }]
    }
    const HO = {
      water: () => SO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      sway: () => SO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      crack: () => SO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      vivid: () => SO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      clouds: async () => {
        const [OO, DO] = await Promise.all([Promise.resolve().then((function() {
          var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw OO.code = "MODULE_NOT_FOUND", OO
        })), Promise.resolve().then((function() {
          var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw OO.code = "MODULE_NOT_FOUND", OO
        }))]);
        return [{
          path: "clouds.wgsl",
          source: DO.default
        }, {
          path: "pack.wgsl",
          source: OO.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function IO(OO) {
      return "swizzle" === OO ? Promise.resolve([{
        path: "surface.wgsl",
        source: TO
      }]) : HO[OO]()
    }
    async function uO() {
      const [{
        checkShaderPackPreset: OO
      }, {
        loadShaderPackPreset: DO,
        toStoredPreset: TO
      }] = await Promise.all([MO.e(286).then((() => MO(38610))), MO.e(196).then((() => MO(10088)))]);
      return OO(new URLSearchParams(location.search)), TO(await DO("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);