export const id = 368;
export const ids = [368];
export const modules = {
  64905: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      lod3DPixelShader: () => nf
    });
    var bf = If(41197);
    const ef = "lod3DPixelShader",
      Lf = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    bf.b.ShadersStore[ef] || (bf.b.ShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);