export const id = 716;
export const ids = [716];
export const modules = {
  67313: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      postprocessVertexShaderWGSL: () => Ps
    });
    var ks = ts(43442);
    const os = "postprocessVertexShader",
      Es = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    ks.e.ShadersStoreWGSL[os] || (ks.e.ShadersStoreWGSL[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);