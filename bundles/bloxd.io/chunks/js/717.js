export const id = 717;
export const ids = [717];
export const modules = {
  67323: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      lod3DPixelShader: () => Ps
    });
    var ks = ts(43442);
    const os = "lod3DPixelShader",
      Es = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);