export const id = 724;
export const ids = [724];
export const modules = {
  66431: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      proceduralVertexShaderWGSL: () => IV
    });
    var tV = PV(43189);
    const pV = "proceduralVertexShader",
      fV = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    tV.d.ShadersStoreWGSL[pV] || (tV.d.ShadersStoreWGSL[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);