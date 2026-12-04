export const id = 741;
export const ids = [741];
export const modules = {
  67877: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      proceduralVertexShaderWGSL: () => bs
    });
    var Ps = qs(43379);
    const as = "proceduralVertexShader",
      Ys = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    Ps.e.ShadersStoreWGSL[as] || (Ps.e.ShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);