export const id = 705;
export const ids = [705];
export const modules = {
  67034: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      postprocessVertexShader: () => uF
    });
    var KF = IF(43316);
    const sF = "postprocessVertexShader",
      AF = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);