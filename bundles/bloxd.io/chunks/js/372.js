export const id = 372;
export const ids = [372];
export const modules = {
  64897: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      postprocessVertexShader: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "postprocessVertexShader",
      vx = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Kx.d.ShadersStore[rx] || (Kx.d.ShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);