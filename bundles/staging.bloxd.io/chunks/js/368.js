export const id = 368;
export const ids = [368];
export const modules = {
  64716: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      lod3DPixelShader: () => Zr
    });
    var mr = or(41233);
    const xr = "lod3DPixelShader",
      Vr = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    mr.b.ShadersStore[xr] || (mr.b.ShadersStore[xr] = Vr);
    const Zr = {
      name: xr,
      shader: Vr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);