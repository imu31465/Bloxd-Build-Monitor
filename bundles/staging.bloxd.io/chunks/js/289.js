export const id = 289;
export const ids = [289, 672];
export const modules = {
  41826: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersRepository : fX.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.ShadersStore : fX.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? fX.IncludesShadersStore : fX.IncludesShadersStoreWGSL
      }
    }
    fX.ShadersRepository = "src/Shaders/", fX.ShadersStore = {}, fX.IncludesShadersStore = {}, fX.ShadersRepositoryWGSL = "src/ShadersWGSL/", fX.ShadersStoreWGSL = {}, fX.IncludesShadersStoreWGSL = {}
  },
  64789: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      postprocessVertexShader: () => AX
    });
    var fX = CX(41826);
    const aX = "postprocessVertexShader",
      nX = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    fX.d.ShadersStore[aX] || (fX.d.ShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);