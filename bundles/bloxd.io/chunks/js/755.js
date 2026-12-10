export const id = 755;
export const ids = [755];
export const modules = {
  68832: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      proceduralVertexShaderWGSL: () => Es
    });
    var us = Gs(44377);
    const ns = "proceduralVertexShader",
      cs = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    us.e.ShadersStoreWGSL[ns] || (us.e.ShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);