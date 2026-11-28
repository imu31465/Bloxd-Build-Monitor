export const id = 682;
export const ids = [682];
export const modules = {
  65014: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      postprocessVertexShaderWGSL: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "postprocessVertexShader",
      nJ = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    eJ.c.ShadersStoreWGSL[sJ] || (eJ.c.ShadersStoreWGSL[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);