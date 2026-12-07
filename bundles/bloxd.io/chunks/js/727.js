export const id = 727;
export const ids = [727];
export const modules = {
  67783: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      lodPixelShader: () => bx
    });
    var Zx = gx(43975);
    const Px = "lodPixelShader",
      Ux = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
    const bx = {
      name: Px,
      shader: Ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);