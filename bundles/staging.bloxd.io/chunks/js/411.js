export const id = 411;
export const ids = [411];
export const modules = {
  67243: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      postprocessVertexShader: () => pU
    });
    var nU = eU(43404);
    const FU = "postprocessVertexShader",
      OU = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    nU.e.ShadersStore[FU] || (nU.e.ShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);