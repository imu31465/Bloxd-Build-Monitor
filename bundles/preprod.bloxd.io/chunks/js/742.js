export const id = 742;
export const ids = [742];
export const modules = {
  67729: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      proceduralVertexShaderWGSL: () => Ys
    });
    var fs = xs(43583);
    const Bs = "proceduralVertexShader",
      Gs = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);