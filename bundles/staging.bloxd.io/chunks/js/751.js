export const id = 751;
export const ids = [751];
export const modules = {
  68759: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      proceduralVertexShaderWGSL: () => Re
    });
    var le = je(44284);
    const Me = "proceduralVertexShader",
      ae = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    le.d.ShadersStoreWGSL[Me] || (le.d.ShadersStoreWGSL[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);