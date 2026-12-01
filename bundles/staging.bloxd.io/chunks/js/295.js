export const id = 295;
export const ids = [295, 677];
export const modules = {
  42569: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersRepository : rx.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.ShadersStore : rx.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? rx.IncludesShadersStore : rx.IncludesShadersStoreWGSL
      }
    }
    rx.ShadersRepository = "src/Shaders/", rx.ShadersStore = {}, rx.IncludesShadersStore = {}, rx.ShadersRepositoryWGSL = "src/ShadersWGSL/", rx.ShadersStoreWGSL = {}, rx.IncludesShadersStoreWGSL = {}
  },
  65476: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      postprocessVertexShader: () => cx
    });
    var rx = Ox(42569);
    const Kx = "postprocessVertexShader",
      hx = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    rx.d.ShadersStore[Kx] || (rx.d.ShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);