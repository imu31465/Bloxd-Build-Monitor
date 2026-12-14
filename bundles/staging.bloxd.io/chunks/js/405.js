export const id = 405;
export const ids = [405];
export const modules = {
  66446: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      passCubePixelShader: () => qY
    });
    var lY = bY(42448);
    const HY = "passCubePixelShader",
      vY = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);