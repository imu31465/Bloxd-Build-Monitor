export const id = 405;
export const ids = [405];
export const modules = {
  65990: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      passCubePixelShader: () => nO
    });
    var kO = EO(42085);
    const LO = "passCubePixelShader",
      zO = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    kO.e.ShadersStore[LO] || (kO.e.ShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);