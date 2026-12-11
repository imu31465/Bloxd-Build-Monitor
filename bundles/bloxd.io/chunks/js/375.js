export const id = 375;
export const ids = [375];
export const modules = {
  64923: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      lodPixelShader: () => Bx
    });
    var Kx = Hx(41401);
    const rx = "lodPixelShader",
      vx = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Kx.d.ShadersStore[rx] || (Kx.d.ShadersStore[rx] = vx);
    const Bx = {
      name: rx,
      shader: vx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);