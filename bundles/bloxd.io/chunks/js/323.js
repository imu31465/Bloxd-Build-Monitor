export const id = 323;
export const ids = [323, 715];
export const modules = {
  44284: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersRepository : le.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.ShadersStore : le.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? le.IncludesShadersStore : le.IncludesShadersStoreWGSL
      }
    }
    le.ShadersRepository = "src/Shaders/", le.ShadersStore = {}, le.IncludesShadersStore = {}, le.ShadersRepositoryWGSL = "src/ShadersWGSL/", le.ShadersStoreWGSL = {}, le.IncludesShadersStoreWGSL = {}
  },
  68159: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      postprocessVertexShader: () => Re
    });
    var le = je(44284);
    const Me = "postprocessVertexShader",
      ae = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    le.d.ShadersStore[Me] || (le.d.ShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);