export const id = 371;
export const ids = [371];
export const modules = {
  64888: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      postprocessVertexShaderWGSL: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "postprocessVertexShader",
      vx = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Kx.d.ShadersStoreWGSL[rx] || (Kx.d.ShadersStoreWGSL[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);