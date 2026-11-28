export const id = 685;
export const ids = [685];
export const modules = {
  64821: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      lodPixelShader: () => Wt
    });
    var dt = bt(41674);
    const qt = "lodPixelShader",
      Kt = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    dt.b.ShadersStore[qt] || (dt.b.ShadersStore[qt] = Kt);
    const Wt = {
      name: qt,
      shader: Kt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);