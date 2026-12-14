export const id = 256;
export const ids = [256];
export const modules = {
  37107: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      harnessPackFiles: () => xT,
      harnessPresetPack: () => YT
    });
    const dT = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function yT(TT) {
      return [{
        path: "pack.wgsl",
        source: (await TT).default
      }]
    }
    const rT = {
      water: () => yT(Promise.resolve().then((function() {
        var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw TT.code = "MODULE_NOT_FOUND", TT
      }))),
      sway: () => yT(Promise.resolve().then((function() {
        var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw TT.code = "MODULE_NOT_FOUND", TT
      }))),
      crack: () => yT(Promise.resolve().then((function() {
        var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw TT.code = "MODULE_NOT_FOUND", TT
      }))),
      vivid: () => yT(Promise.resolve().then((function() {
        var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw TT.code = "MODULE_NOT_FOUND", TT
      }))),
      clouds: async () => {
        const [TT, wT] = await Promise.all([Promise.resolve().then((function() {
          var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw TT.code = "MODULE_NOT_FOUND", TT
        })), Promise.resolve().then((function() {
          var TT = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw TT.code = "MODULE_NOT_FOUND", TT
        }))]);
        return [{
          path: "clouds.wgsl",
          source: wT.default
        }, {
          path: "pack.wgsl",
          source: TT.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function xT(TT) {
      return "swizzle" === TT ? Promise.resolve([{
        path: "surface.wgsl",
        source: dT
      }]) : rT[TT]()
    }
    async function YT() {
      const [{
        checkShaderPackPreset: TT
      }, {
        loadShaderPackPreset: wT,
        toStoredPreset: dT
      }] = await Promise.all([NT.e(257).then((() => NT(37113))), NT.e(174).then((() => NT(9064)))]);
      return TT(new URLSearchParams(location.search)), dT(await wT("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);