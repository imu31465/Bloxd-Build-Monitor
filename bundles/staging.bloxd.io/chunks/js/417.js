export const id = 417;
export const ids = [417];
export const modules = {
  67057: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      lodPixelShader: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "lodPixelShader",
      uw = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Fw.d.ShadersStore[Dw] || (Fw.d.ShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);