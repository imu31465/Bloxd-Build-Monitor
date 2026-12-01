export const id = 713;
export const ids = [713];
export const modules = {
  66091: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      proceduralVertexShader: () => cx
    });
    var rx = Ox(42569);
    const Kx = "proceduralVertexShader",
      hx = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    rx.d.ShadersStore[Kx] || (rx.d.ShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);