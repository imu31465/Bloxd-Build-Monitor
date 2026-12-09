export const id = 729;
export const ids = [729];
export const modules = {
  68346: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      lodPixelShader: () => Re
    });
    var le = je(44284);
    const Me = "lodPixelShader",
      ae = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    le.d.ShadersStore[Me] || (le.d.ShadersStore[Me] = ae);
    const Re = {
      name: Me,
      shader: ae
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);