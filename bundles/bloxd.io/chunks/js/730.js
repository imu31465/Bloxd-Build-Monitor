export const id = 730;
export const ids = [730];
export const modules = {
  68372: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      postprocessVertexShaderWGSL: () => Es
    });
    var us = Gs(44377);
    const ns = "postprocessVertexShader",
      cs = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    us.e.ShadersStoreWGSL[ns] || (us.e.ShadersStoreWGSL[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);