export const id = 327;
export const ids = [327, 719];
export const modules = {
  44633: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    class tN {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.ShadersRepository : tN.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.ShadersStore : tN.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tN.IncludesShadersStore : tN.IncludesShadersStoreWGSL
      }
    }
    tN.ShadersRepository = "src/Shaders/", tN.ShadersStore = {}, tN.IncludesShadersStore = {}, tN.ShadersRepositoryWGSL = "src/ShadersWGSL/", tN.ShadersStoreWGSL = {}, tN.IncludesShadersStoreWGSL = {}
  },
  68519: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      postprocessVertexShader: () => uN
    });
    var tN = eN(44633);
    const ON = "postprocessVertexShader",
      VN = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    tN.d.ShadersStore[ON] || (tN.d.ShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);