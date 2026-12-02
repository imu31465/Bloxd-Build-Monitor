export const id = 304;
export const ids = [304, 689];
export const modules = {
  43189: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersRepository : tV.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersStore : tV.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.IncludesShadersStore : tV.IncludesShadersStoreWGSL
      }
    }
    tV.ShadersRepository = "src/Shaders/", tV.ShadersStore = {}, tV.IncludesShadersStore = {}, tV.ShadersRepositoryWGSL = "src/ShadersWGSL/", tV.ShadersStoreWGSL = {}, tV.IncludesShadersStoreWGSL = {}
  },
  65867: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      postprocessVertexShader: () => IV
    });
    var tV = PV(43189);
    const pV = "postprocessVertexShader",
      fV = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);