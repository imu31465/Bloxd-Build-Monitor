export const id = 395;
export const ids = [395];
export const modules = {
  66083: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      postprocessVertexShader: () => Op
    });
    var Zp = gp(42170);
    const Tp = "postprocessVertexShader",
      zp = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);