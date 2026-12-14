export const id = 398;
export const ids = [398];
export const modules = {
  66102: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      lodPixelShader: () => Op
    });
    var Zp = gp(42170);
    const Tp = "lodPixelShader",
      zp = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);