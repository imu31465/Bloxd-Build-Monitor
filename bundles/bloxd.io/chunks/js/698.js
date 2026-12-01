export const id = 698;
export const ids = [698];
export const modules = {
  65645: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      lod3DPixelShader: () => Cr
    });
    var pr = tr(42634);
    const sr = "lod3DPixelShader",
      Kr = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    pr.b.ShadersStore[sr] || (pr.b.ShadersStore[sr] = Kr);
    const Cr = {
      name: sr,
      shader: Kr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);