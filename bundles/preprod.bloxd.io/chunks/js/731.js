export const id = 731;
export const ids = [731];
export const modules = {
  68587: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      lod3DPixelShader: () => bt
    });
    var Lt = ht(44701);
    const Rt = "lod3DPixelShader",
      At = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);