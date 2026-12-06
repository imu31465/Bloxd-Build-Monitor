export const id = 719;
export const ids = [719];
export const modules = {
  67335: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      lodPixelShader: () => Ps
    });
    var ks = ts(43442);
    const os = "lodPixelShader",
      Es = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);