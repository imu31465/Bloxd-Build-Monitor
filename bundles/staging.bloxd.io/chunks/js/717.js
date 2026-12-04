export const id = 717;
export const ids = [717];
export const modules = {
  67212: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      lod3DPixelShader: () => uF
    });
    var KF = IF(43316);
    const sF = "lod3DPixelShader",
      AF = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
    const uF = {
      name: sF,
      shader: AF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);