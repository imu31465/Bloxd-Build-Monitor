export const id = 742;
export const ids = [742];
export const modules = {
  67752: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      proceduralVertexShader: () => Ps
    });
    var ks = ts(43442);
    const os = "proceduralVertexShader",
      Es = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);