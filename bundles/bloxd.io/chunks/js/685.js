export const id = 685;
export const ids = [685];
export const modules = {
  64946: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      lodPixelShader: () => AX
    });
    var fX = CX(41826);
    const aX = "lodPixelShader",
      nX = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    fX.d.ShadersStore[aX] || (fX.d.ShadersStore[aX] = nX);
    const AX = {
      name: aX,
      shader: nX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);