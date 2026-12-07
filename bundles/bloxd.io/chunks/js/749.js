export const id = 749;
export const ids = [749];
export const modules = {
  68217: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      proceduralVertexShaderWGSL: () => bx
    });
    var Zx = gx(43975);
    const Px = "proceduralVertexShader",
      Ux = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);