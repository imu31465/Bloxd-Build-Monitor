export const id = 398;
export const ids = [398];
export const modules = {
  67173: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      postprocessVertexShaderWGSL: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "postprocessVertexShader",
      Tk = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.position*madd+madd)*uniforms.scale;vertexOutputs.position=vec4(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}\n";
    Xk.b.ShadersStoreWGSL[Sk] || (Xk.b.ShadersStoreWGSL[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);