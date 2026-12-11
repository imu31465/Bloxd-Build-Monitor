export const id = 373;
export const ids = [373];
export const modules = {
  64914: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      lod3DPixelShader: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "lod3DPixelShader",
      vx = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Kx.d.ShadersStore[rx] || (Kx.d.ShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);