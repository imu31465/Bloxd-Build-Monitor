export const id = 281;
export const ids = [281];
export const modules = {
  38163: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      harnessPackFiles: () => jw,
      harnessPresetPack: () => pw
    });
    const Fw = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Dw(ww) {
      return [{
        path: "pack.wgsl",
        source: (await ww).default
      }]
    }
    const uw = {
      water: () => Dw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      sway: () => Dw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      crack: () => Dw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      vivid: () => Dw(Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      }))),
      clouds: async () => {
        const [ww, Pw] = await Promise.all([Promise.resolve().then((function() {
          var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw ww.code = "MODULE_NOT_FOUND", ww
        })), Promise.resolve().then((function() {
          var ww = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw ww.code = "MODULE_NOT_FOUND", ww
        }))]);
        return [{
          path: "clouds.wgsl",
          source: Pw.default
        }, {
          path: "pack.wgsl",
          source: ww.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function jw(ww) {
      return "swizzle" === ww ? Promise.resolve([{
        path: "surface.wgsl",
        source: Fw
      }]) : uw[ww]()
    }
    async function pw() {
      const [{
        checkShaderPackPreset: ww
      }, {
        loadShaderPackPreset: Pw,
        toStoredPreset: Fw
      }] = await Promise.all([Uw.e(282).then((() => Uw(38165))), Uw.e(186).then((() => Uw(9659)))]);
      return ww(new URLSearchParams(location.search)), Fw(await Pw("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);