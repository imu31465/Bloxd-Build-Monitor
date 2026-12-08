export const id = 729;
export const ids = [729];
export const modules = {
  68408: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      lodPixelShader: () => SP
    });
    var AP = RP(44399);
    const fP = "lodPixelShader",
      sP = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
    const SP = {
      name: fP,
      shader: sP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);