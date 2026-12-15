export const id = 262;
export const ids = [262];
export const modules = {
  37597: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      harnessPackFiles: () => nO,
      harnessPresetPack: () => dO
    });
    const kO = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function LO(OO) {
      return [{
        path: "pack.wgsl",
        source: (await OO).default
      }]
    }
    const zO = {
      water: () => LO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      sway: () => LO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      crack: () => LO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      vivid: () => LO(Promise.resolve().then((function() {
        var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw OO.code = "MODULE_NOT_FOUND", OO
      }))),
      clouds: async () => {
        const [OO, yO] = await Promise.all([Promise.resolve().then((function() {
          var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw OO.code = "MODULE_NOT_FOUND", OO
        })), Promise.resolve().then((function() {
          var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw OO.code = "MODULE_NOT_FOUND", OO
        }))]);
        return [{
          path: "clouds.wgsl",
          source: yO.default
        }, {
          path: "pack.wgsl",
          source: OO.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function nO(OO) {
      return "swizzle" === OO ? Promise.resolve([{
        path: "surface.wgsl",
        source: kO
      }]) : zO[OO]()
    }
    async function dO() {
      const [{
        checkShaderPackPreset: OO
      }, {
        loadShaderPackPreset: yO,
        toStoredPreset: kO
      }] = await Promise.all([EO.e(263).then((() => EO(37603))), EO.e(175).then((() => EO(9195)))]);
      return OO(new URLSearchParams(location.search)), kO(await yO("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);