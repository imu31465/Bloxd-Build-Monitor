export const id = 719;
export const ids = [719];
export const modules = {
  68220: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      postprocessVertexShader: () => Es
    });
    var us = Gs(44377);
    const ns = "postprocessVertexShader",
      cs = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    us.e.ShadersStore[ns] || (us.e.ShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);