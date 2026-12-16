export const id = 415;
export const ids = [415];
export const modules = {
  67048: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      lod3DPixelShader: () => jw
    });
    var Fw = Uw(42936);
    const Dw = "lod3DPixelShader",
      uw = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Fw.d.ShadersStore[Dw] || (Fw.d.ShadersStore[Dw] = uw);
    const jw = {
      name: Dw,
      shader: uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);