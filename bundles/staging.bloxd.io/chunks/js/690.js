export const id = 690;
export const ids = [690];
export const modules = {
  65226: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      lodPixelShader: () => AC
    });
    var oC = lC(42376);
    const aC = "lodPixelShader",
      PC = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);