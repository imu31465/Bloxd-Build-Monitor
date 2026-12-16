export const id = 281;
export const ids = [281];
export const modules = {
  38489: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      harnessPackFiles: () => EI,
      harnessPresetPack: () => gI
    });
    const pI = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function rI(II) {
      return [{
        path: "pack.wgsl",
        source: (await II).default
      }]
    }
    const mI = {
      water: () => rI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      sway: () => rI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      crack: () => rI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      vivid: () => rI(Promise.resolve().then((function() {
        var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw II.code = "MODULE_NOT_FOUND", II
      }))),
      clouds: async () => {
        const [II, JI] = await Promise.all([Promise.resolve().then((function() {
          var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw II.code = "MODULE_NOT_FOUND", II
        })), Promise.resolve().then((function() {
          var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw II.code = "MODULE_NOT_FOUND", II
        }))]);
        return [{
          path: "clouds.wgsl",
          source: JI.default
        }, {
          path: "pack.wgsl",
          source: II.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function EI(II) {
      return "swizzle" === II ? Promise.resolve([{
        path: "surface.wgsl",
        source: pI
      }]) : mI[II]()
    }
    async function gI() {
      const [{
        checkShaderPackPreset: II
      }, {
        loadShaderPackPreset: JI,
        toStoredPreset: pI
      }] = await Promise.all([iI.e(282).then((() => iI(38496))), iI.e(186).then((() => iI(9891)))]);
      return II(new URLSearchParams(location.search)), pI(await JI("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);