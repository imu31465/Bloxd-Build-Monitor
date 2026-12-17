export const id = 412;
export const ids = [412];
export const modules = {
  67227: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      lod3DPixelShader: () => IO
    });
    var TO = MO(43051);
    const SO = "lod3DPixelShader",
      HO = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);