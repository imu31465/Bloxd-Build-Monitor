export const id = 707;
export const ids = [707];
export const modules = {
  65258: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      proceduralVertexShaderWGSL: () => Wt
    });
    var dt = bt(41674);
    const qt = "proceduralVertexShader",
      Kt = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInputs.position;vertexOutputs.vUV=vertexInputs.position*madd+madd;vertexOutputs.position= vec4f(vertexInputs.position,0.0,1.0);\n#define CUSTOM_VERTEX_MAIN_END\n}";
    dt.b.ShadersStoreWGSL[qt] || (dt.b.ShadersStoreWGSL[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);