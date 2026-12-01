export const id = 687;
export const ids = [687];
export const modules = {
  65616: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      postprocessVertexShaderWGSL: () => cx
    });
    var rx = Ox(42569);
    const Kx = "postprocessVertexShader",
      hx = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    rx.d.ShadersStoreWGSL[Kx] || (rx.d.ShadersStoreWGSL[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);