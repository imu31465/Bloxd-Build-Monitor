export const id = 683;
export const ids = [683];
export const modules = {
  65026: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      lod3DPixelShader: () => WJ
    });
    var eJ = cJ(41811);
    const sJ = "lod3DPixelShader",
      nJ = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    eJ.c.ShadersStore[sJ] || (eJ.c.ShadersStore[sJ] = nJ);
    const WJ = {
      name: sJ,
      shader: nJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);