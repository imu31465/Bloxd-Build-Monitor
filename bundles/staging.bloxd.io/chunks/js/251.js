export const id = 251;
export const ids = [251];
export const modules = {
  37225: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      harnessPackFiles: () => Bx,
      harnessPresetPack: () => ox
    });
    const Kx = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function rx(xx) {
      return [{
        path: "pack.wgsl",
        source: (await xx).default
      }]
    }
    const vx = {
      water: () => rx(Promise.resolve().then((function() {
        var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw xx.code = "MODULE_NOT_FOUND", xx
      }))),
      sway: () => rx(Promise.resolve().then((function() {
        var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw xx.code = "MODULE_NOT_FOUND", xx
      }))),
      crack: () => rx(Promise.resolve().then((function() {
        var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw xx.code = "MODULE_NOT_FOUND", xx
      }))),
      vivid: () => rx(Promise.resolve().then((function() {
        var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw xx.code = "MODULE_NOT_FOUND", xx
      }))),
      clouds: async () => {
        const [xx, Ex] = await Promise.all([Promise.resolve().then((function() {
          var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw xx.code = "MODULE_NOT_FOUND", xx
        })), Promise.resolve().then((function() {
          var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw xx.code = "MODULE_NOT_FOUND", xx
        }))]);
        return [{
          path: "clouds.wgsl",
          source: Ex.default
        }, {
          path: "pack.wgsl",
          source: xx.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function Bx(xx) {
      return "swizzle" === xx ? Promise.resolve([{
        path: "surface.wgsl",
        source: Kx
      }]) : vx[xx]()
    }
    async function ox() {
      const [{
        checkShaderPackPreset: xx
      }, {
        loadShaderPackPreset: Ex,
        toStoredPreset: Kx
      }] = await Promise.all([Hx.e(252).then((() => Hx(37228))), Hx.e(174).then((() => Hx(9069)))]);
      return xx(new URLSearchParams(location.search)), Kx(await Ex("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);