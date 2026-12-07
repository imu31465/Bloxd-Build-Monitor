export const id = 724;
export const ids = [724];
export const modules = {
  67752: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      postprocessVertexShaderWGSL: () => bx
    });
    var Zx = gx(43975);
    const Px = "postprocessVertexShader",
      Ux = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);