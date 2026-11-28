export const id = 672;
export const ids = [672];
export const modules = {
  64896: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      postprocessVertexShader: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "postprocessVertexShader",
      nJ = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    eJ.c.ShadersStore[sJ] || (eJ.c.ShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);