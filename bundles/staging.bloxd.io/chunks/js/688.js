export const id = 688;
export const ids = [688];
export const modules = {
  65216: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      lod3DPixelShader: () => AC
    });
    var oC = lC(42376);
    const aC = "lod3DPixelShader",
      PC = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
    const AC = {
      name: aC,
      shader: PC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);