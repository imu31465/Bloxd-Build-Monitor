export const id = 327;
export const ids = [327, 719];
export const modules = {
  44377: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersRepository : us.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersStore : us.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.IncludesShadersStore : us.IncludesShadersStoreWGSL
      }
    }
    us.ShadersRepository = "src/Shaders/", us.ShadersStore = {}, us.IncludesShadersStore = {}, us.ShadersRepositoryWGSL = "src/ShadersWGSL/", us.ShadersStoreWGSL = {}, us.IncludesShadersStoreWGSL = {}
  },
  68220: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      postprocessVertexShader: () => Es
    });
    var us = Gs(44377);
    const ns = "postprocessVertexShader",
      cs = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    us.e.ShadersStore[ns] || (us.e.ShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);