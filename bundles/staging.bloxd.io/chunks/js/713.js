export const id = 713;
export const ids = [713];
export const modules = {
  65700: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      proceduralVertexShader: () => Ks
    });
    var Ts = fs(42261);
    const ws = "proceduralVertexShader",
      Ds = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Ts.d.ShadersStore[ws] || (Ts.d.ShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);