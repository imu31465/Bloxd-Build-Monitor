export const id = 725;
export const ids = [725];
export const modules = {
  67772: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      lod3DPixelShader: () => bx
    });
    var Zx = gx(43975);
    const Px = "lod3DPixelShader",
      Ux = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);