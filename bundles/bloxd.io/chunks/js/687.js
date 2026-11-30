export const id = 687;
export const ids = [687];
export const modules = {
  65288: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      postprocessVertexShaderWGSL: () => Ks
    });
    var Ts = fs(42261);
    const ws = "postprocessVertexShader",
      Ds = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Ts.d.ShadersStoreWGSL[ws] || (Ts.d.ShadersStoreWGSL[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);