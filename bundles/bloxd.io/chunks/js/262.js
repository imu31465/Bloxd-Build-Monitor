export const id = 262;
export const ids = [262];
export const modules = {
  37917: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      harnessPackFiles: () => qY,
      harnessPresetPack: () => BY
    });
    const lY = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function HY(YY) {
      return [{
        path: "pack.wgsl",
        source: (await YY).default
      }]
    }
    const vY = {
      water: () => HY(Promise.resolve().then((function() {
        var YY = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw YY.code = "MODULE_NOT_FOUND", YY
      }))),
      sway: () => HY(Promise.resolve().then((function() {
        var YY = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw YY.code = "MODULE_NOT_FOUND", YY
      }))),
      crack: () => HY(Promise.resolve().then((function() {
        var YY = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw YY.code = "MODULE_NOT_FOUND", YY
      }))),
      vivid: () => HY(Promise.resolve().then((function() {
        var YY = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw YY.code = "MODULE_NOT_FOUND", YY
      }))),
      clouds: async () => {
        const [YY, QY] = await Promise.all([Promise.resolve().then((function() {
          var YY = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw YY.code = "MODULE_NOT_FOUND", YY
        })), Promise.resolve().then((function() {
          var YY = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw YY.code = "MODULE_NOT_FOUND", YY
        }))]);
        return [{
          path: "clouds.wgsl",
          source: QY.default
        }, {
          path: "pack.wgsl",
          source: YY.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function qY(YY) {
      return "swizzle" === YY ? Promise.resolve([{
        path: "surface.wgsl",
        source: lY
      }]) : vY[YY]()
    }
    async function BY() {
      const [{
        checkShaderPackPreset: YY
      }, {
        loadShaderPackPreset: QY,
        toStoredPreset: lY
      }] = await Promise.all([bY.e(263).then((() => bY(37924))), bY.e(175).then((() => bY(9465)))]);
      return YY(new URLSearchParams(location.search)), lY(await QY("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);