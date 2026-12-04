export const id = 719;
export const ids = [719];
export const modules = {
  67229: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      lodPixelShader: () => uF
    });
    var KF = IF(43316);
    const sF = "lodPixelShader",
      AF = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);