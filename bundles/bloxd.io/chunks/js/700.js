export const id = 700;
export const ids = [700];
export const modules = {
  65656: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      lodPixelShader: () => Cr
    });
    var pr = tr(42634);
    const sr = "lodPixelShader",
      Kr = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);