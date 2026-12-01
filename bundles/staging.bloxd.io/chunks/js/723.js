export const id = 723;
export const ids = [723];
export const modules = {
  66567: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      proceduralVertexShader: () => Ne
    });
    var Be = Pe(42872);
    const fe = "proceduralVertexShader",
      Ee = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Be.d.ShadersStore[fe] || (Be.d.ShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);