export const id = 719;
export const ids = [719];
export const modules = {
  67446: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      lodPixelShader: () => bs
    });
    var Ps = qs(43379);
    const as = "lodPixelShader",
      Ys = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Ps.e.ShadersStore[as] || (Ps.e.ShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);