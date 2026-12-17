export const id = 410;
export const ids = [410];
export const modules = {
  67212: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      postprocessVertexShaderWGSL: () => IO
    });
    var TO = MO(43051);
    const SO = "postprocessVertexShader",
      HO = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    TO.e.ShadersStoreWGSL[SO] || (TO.e.ShadersStoreWGSL[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);