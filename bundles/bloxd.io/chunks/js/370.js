export const id = 370;
export const ids = [370];
export const modules = {
  64722: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      lodPixelShader: () => Zr
    });
    var mr = or(41233);
    const xr = "lodPixelShader",
      Vr = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    mr.b.ShadersStore[xr] || (mr.b.ShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);