export const id = 413;
export const ids = [413];
export const modules = {
  67030: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      postprocessVertexShaderWGSL: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "postprocessVertexShader",
      uw = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Fw.d.ShadersStoreWGSL[Dw] || (Fw.d.ShadersStoreWGSL[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);