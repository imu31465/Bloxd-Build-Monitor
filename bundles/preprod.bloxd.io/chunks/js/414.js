export const id = 414;
export const ids = [414];
export const modules = {
  67234: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      lodPixelShader: () => IO
    });
    var TO = MO(43051);
    const SO = "lodPixelShader",
      HO = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    TO.e.ShadersStore[SO] || (TO.e.ShadersStore[SO] = HO);
    const IO = {
      name: SO,
      shader: HO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);