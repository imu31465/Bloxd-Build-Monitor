export const id = 327;
export const ids = [327, 719];
export const modules = {
  44701: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
      }
    }
    Lt.ShadersRepository = "src/Shaders/", Lt.ShadersStore = {}, Lt.IncludesShadersStore = {}, Lt.ShadersRepositoryWGSL = "src/ShadersWGSL/", Lt.ShadersStoreWGSL = {}, Lt.IncludesShadersStoreWGSL = {}
  },
  68414: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      postprocessVertexShader: () => bt
    });
    var Lt = ht(44701);
    const Rt = "postprocessVertexShader",
      At = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);