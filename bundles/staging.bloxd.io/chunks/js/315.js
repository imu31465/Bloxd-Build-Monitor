export const id = 315;
export const ids = [315, 706];
export const modules = {
  43635: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersRepository : tU.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersStore : tU.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.IncludesShadersStore : tU.IncludesShadersStoreWGSL
      }
    }
    tU.ShadersRepository = "src/Shaders/", tU.ShadersStore = {}, tU.IncludesShadersStore = {}, tU.ShadersRepositoryWGSL = "src/ShadersWGSL/", tU.ShadersStoreWGSL = {}, tU.IncludesShadersStoreWGSL = {}
  },
  67296: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      postprocessVertexShader: () => pU
    });
    var tU = FU(43635);
    const aU = "postprocessVertexShader",
      gU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);