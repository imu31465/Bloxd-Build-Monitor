export const id = 395;
export const ids = [395];
export const modules = {
  66380: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      postprocessVertexShader: () => qY
    });
    var lY = bY(42448);
    const HY = "postprocessVertexShader",
      vY = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);