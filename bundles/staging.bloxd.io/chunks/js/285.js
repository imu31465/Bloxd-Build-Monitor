export const id = 285;
export const ids = [285];
export const modules = {
  38562: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      harnessPackFiles: () => Ye,
      harnessPresetPack: () => te
    });
    const Me = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function qe(ee) {
      return [{
        path: "pack.wgsl",
        source: (await ee).default
      }]
    }
    const ye = {
      water: () => qe(Promise.resolve().then((function() {
        var ee = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw ee.code = "MODULE_NOT_FOUND", ee
      }))),
      sway: () => qe(Promise.resolve().then((function() {
        var ee = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw ee.code = "MODULE_NOT_FOUND", ee
      }))),
      crack: () => qe(Promise.resolve().then((function() {
        var ee = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw ee.code = "MODULE_NOT_FOUND", ee
      }))),
      vivid: () => qe(Promise.resolve().then((function() {
        var ee = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw ee.code = "MODULE_NOT_FOUND", ee
      }))),
      clouds: async () => {
        const [ee, Pe] = await Promise.all([Promise.resolve().then((function() {
          var ee = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw ee.code = "MODULE_NOT_FOUND", ee
        })), Promise.resolve().then((function() {
          var ee = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw ee.code = "MODULE_NOT_FOUND", ee
        }))]);
        return [{
          path: "clouds.wgsl",
          source: Pe.default
        }, {
          path: "pack.wgsl",
          source: ee.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function Ye(ee) {
      return "swizzle" === ee ? Promise.resolve([{
        path: "surface.wgsl",
        source: Me
      }]) : ye[ee]()
    }
    async function te() {
      const [{
        checkShaderPackPreset: ee
      }, {
        loadShaderPackPreset: Pe,
        toStoredPreset: Me
      }] = await Promise.all([Ne.e(286).then((() => Ne(38565))), Ne.e(196).then((() => Ne(10251)))]);
      return ee(new URLSearchParams(location.search)), Me(await Pe("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);