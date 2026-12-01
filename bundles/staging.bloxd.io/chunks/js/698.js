export const id = 698;
export const ids = [698];
export const modules = {
  66156: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      lod3DPixelShader: () => Ne
    });
    var Be = Pe(42872);
    const fe = "lod3DPixelShader",
      Ee = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Be.d.ShadersStore[fe] || (Be.d.ShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);