export const id = 321;
export const ids = [321, 713];
export const modules = {
  43975: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {
      static GetShadersRepository() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersRepository : Zx.ShadersRepositoryWGSL
      }
      static GetShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.ShadersStore : Zx.ShadersStoreWGSL
      }
      static GetIncludesShadersStore() {
        return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Zx.IncludesShadersStore : Zx.IncludesShadersStoreWGSL
      }
    }
    Zx.ShadersRepository = "src/Shaders/", Zx.ShadersStore = {}, Zx.IncludesShadersStore = {}, Zx.ShadersRepositoryWGSL = "src/ShadersWGSL/", Zx.ShadersStoreWGSL = {}, Zx.IncludesShadersStoreWGSL = {}
  },
  67621: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      postprocessVertexShader: () => bx
    });
    var Zx = gx(43975);
    const Px = "postprocessVertexShader",
      Ux = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);