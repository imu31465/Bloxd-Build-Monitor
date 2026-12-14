export const id = 405;
export const ids = [405];
export const modules = {
  66143: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      passCubePixelShader: () => Op
    });
    var Zp = gp(42170);
    const Tp = "passCubePixelShader",
      zp = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);