export const id = 315;
export const ids = [315, 706];
export const modules = {
  43483: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.ShadersRepository : WI.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.ShadersStore : WI.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? WI.IncludesShadersStore : WI.IncludesShadersStoreWGSL
      }
    }
    WI.ShadersRepository = "src/Shaders/", WI.ShadersStore = {}, WI.IncludesShadersStore = {}, WI.ShadersRepositoryWGSL = "src/ShadersWGSL/", WI.ShadersStoreWGSL = {}, WI.IncludesShadersStoreWGSL = {}
  },
  67065: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      postprocessVertexShader: () => eI
    });
    var WI = sI(43483);
    const QI = "postprocessVertexShader",
      TI = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    WI.d.ShadersStore[QI] || (WI.d.ShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);