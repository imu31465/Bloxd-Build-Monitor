export const id = 262;
export const ids = [262];
export const modules = {
  37720: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      harnessPackFiles: () => Op,
      harnessPresetPack: () => Dp
    });
    const Zp = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
    async function Tp(pp) {
      return [{
        path: "pack.wgsl",
        source: (await pp).default
      }]
    }
    const zp = {
      water: () => Tp(Promise.resolve().then((function() {
        var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
        throw pp.code = "MODULE_NOT_FOUND", pp
      }))),
      sway: () => Tp(Promise.resolve().then((function() {
        var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
        throw pp.code = "MODULE_NOT_FOUND", pp
      }))),
      crack: () => Tp(Promise.resolve().then((function() {
        var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
        throw pp.code = "MODULE_NOT_FOUND", pp
      }))),
      vivid: () => Tp(Promise.resolve().then((function() {
        var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
        throw pp.code = "MODULE_NOT_FOUND", pp
      }))),
      clouds: async () => {
        const [pp, op] = await Promise.all([Promise.resolve().then((function() {
          var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/pack.wgsl?raw'");
          throw pp.code = "MODULE_NOT_FOUND", pp
        })), Promise.resolve().then((function() {
          var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/clouds/clouds.wgsl?raw'");
          throw pp.code = "MODULE_NOT_FOUND", pp
        }))]);
        return [{
          path: "clouds.wgsl",
          source: op.default
        }, {
          path: "pack.wgsl",
          source: pp.default
        }, {
          path: "water.wgsl",
          source: "#define WATER_CLOUDS\n"
        }]
      }
    };

    function Op(pp) {
      return "swizzle" === pp ? Promise.resolve([{
        path: "surface.wgsl",
        source: Zp
      }]) : zp[pp]()
    }
    async function Dp() {
      const [{
        checkShaderPackPreset: pp
      }, {
        loadShaderPackPreset: op,
        toStoredPreset: Zp
      }] = await Promise.all([gp.e(263).then((() => gp(37722))), gp.e(175).then((() => gp(9309)))]);
      return pp(new URLSearchParams(location.search)), Zp(await op("low"), null, "low")
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);