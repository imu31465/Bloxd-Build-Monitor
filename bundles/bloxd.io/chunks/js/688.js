export const id = 688;
export const ids = [688];
export const modules = {
  65303: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      lod3DPixelShader: () => Ks
    });
    var Ts = fs(42261);
    const ws = "lod3DPixelShader",
      Ds = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Ts.d.ShadersStore[ws] || (Ts.d.ShadersStore[ws] = Ds);
    const Ks = {
      name: ws,
      shader: Ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);