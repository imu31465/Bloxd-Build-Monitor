export const id = 411;
export const ids = [411];
export const modules = {
  67217: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      postprocessVertexShader: () => IO
    });
    var TO = MO(43051);
    const SO = "postprocessVertexShader",
      HO = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);