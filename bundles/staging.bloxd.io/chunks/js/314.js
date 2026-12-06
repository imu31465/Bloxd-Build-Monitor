export const id = 314;
export const ids = [314, 705];
export const modules = {
  43442: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersRepository : ks.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersStore : ks.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.IncludesShadersStore : ks.IncludesShadersStoreWGSL
      }
    }
    ks.ShadersRepository = "src/Shaders/", ks.ShadersStore = {}, ks.IncludesShadersStore = {}, ks.ShadersRepositoryWGSL = "src/ShadersWGSL/", ks.ShadersStoreWGSL = {}, ks.IncludesShadersStoreWGSL = {}
  },
  67160: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      postprocessVertexShader: () => Ps
    });
    var ks = ts(43442);
    const os = "postprocessVertexShader",
      Es = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);