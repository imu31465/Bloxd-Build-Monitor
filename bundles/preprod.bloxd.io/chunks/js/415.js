export const id = 415;
export const ids = [415];
export const modules = {
  66669: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      lod3DPixelShader: () => Ye
    });
    var Me = Ne(42965);
    const qe = "lod3DPixelShader",
      ye = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);