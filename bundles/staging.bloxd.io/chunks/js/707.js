export const id = 707;
export const ids = [707];
export const modules = {
  65470: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      proceduralVertexShaderWGSL: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "proceduralVertexShader",
      nJ = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    eJ.c.ShadersStoreWGSL[sJ] || (eJ.c.ShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);