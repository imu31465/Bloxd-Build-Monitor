export const id = 370;
export const ids = [370];
export const modules = {
  64914: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      lodPixelShader: () => nf
    });
    var bf = If(41197);
    const ef = "lodPixelShader",
      Lf = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    bf.b.ShadersStore[ef] || (bf.b.ShadersStore[ef] = Lf);
    const nf = {
      name: ef,
      shader: Lf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);