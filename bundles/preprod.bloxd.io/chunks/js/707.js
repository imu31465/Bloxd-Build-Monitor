export const id = 707;
export const ids = [707];
export const modules = {
  65932: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      passCubePixelShader: () => WF
    });
    var HF = pF(42669);
    const oF = "passCubePixelShader",
      vF = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
    const WF = {
      name: oF,
      shader: vF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);