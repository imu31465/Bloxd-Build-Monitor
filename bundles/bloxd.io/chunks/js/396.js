export const id = 396;
export const ids = [396];
export const modules = {
  66400: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      lod3DPixelShader: () => qY
    });
    var lY = bY(42448);
    const HY = "lod3DPixelShader",
      vY = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    lY.c.ShadersStore[HY] || (lY.c.ShadersStore[HY] = vY);
    const qY = {
      name: HY,
      shader: vY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);