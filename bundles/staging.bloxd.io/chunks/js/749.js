export const id = 749;
export const ids = [749];
export const modules = {
  68649: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      proceduralVertexShaderWGSL: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "proceduralVertexShader",
      Hb = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Yb.e.ShadersStoreWGSL[Vb] || (Yb.e.ShadersStoreWGSL[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);