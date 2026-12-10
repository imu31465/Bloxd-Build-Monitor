export const id = 756;
export const ids = [756];
export const modules = {
  68835: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      proceduralVertexShader: () => Es
    });
    var us = Gs(44377);
    const ns = "proceduralVertexShader",
      cs = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    us.e.ShadersStore[ns] || (us.e.ShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);