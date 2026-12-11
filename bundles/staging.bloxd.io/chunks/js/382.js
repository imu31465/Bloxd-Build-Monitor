export const id = 382;
export const ids = [382];
export const modules = {
  64970: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      passCubePixelShader: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "passCubePixelShader",
      vx = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(textureSampler,vec3(-1.001,uv.y,uv.x));\n#endif\n#ifdef POSITIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,1.001,uv.x));\n#endif\n#ifdef NEGATIVEY\ngl_FragColor=textureCube(textureSampler,vec3(uv.y,-1.001,uv.x));\n#endif\n#ifdef POSITIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,1.001));\n#endif\n#ifdef NEGATIVEZ\ngl_FragColor=textureCube(textureSampler,vec3(uv,-1.001));\n#endif\n}";
    Kx.d.ShadersStore[rx] || (Kx.d.ShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);