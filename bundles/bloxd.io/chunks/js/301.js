export const id = 301;
export const ids = [301, 687];
export const modules = {
  42872: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersRepository : Be.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.ShadersStore : Be.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Be.IncludesShadersStore : Be.IncludesShadersStoreWGSL
      }
    }
    Be.ShadersRepository = "src/Shaders/", Be.ShadersStore = {}, Be.IncludesShadersStore = {}, Be.ShadersRepositoryWGSL = "src/ShadersWGSL/", Be.ShadersStoreWGSL = {}, Be.IncludesShadersStoreWGSL = {}
  },
  66012: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      postprocessVertexShader: () => Ne
    });
    var Be = Pe(42872);
    const fe = "postprocessVertexShader",
      Ee = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Be.d.ShadersStore[fe] || (Be.d.ShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);