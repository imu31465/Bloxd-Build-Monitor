export const id = 716;
export const ids = [716];
export const modules = {
  67427: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      postprocessVertexShaderWGSL: () => bs
    });
    var Ps = qs(43379);
    const as = "postprocessVertexShader",
      Ys = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Ps.e.ShadersStoreWGSL[as] || (Ps.e.ShadersStoreWGSL[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);