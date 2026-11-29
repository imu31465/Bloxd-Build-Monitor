export const id = 707;
export const ids = [707];
export const modules = {
  65389: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      proceduralVertexShaderWGSL: () => AX
    });
    var fX = CX(41826);
    const aX = "proceduralVertexShader",
      nX = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    fX.d.ShadersStoreWGSL[aX] || (fX.d.ShadersStoreWGSL[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);