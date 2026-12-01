export const id = 690;
export const ids = [690];
export const modules = {
  65634: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      lodPixelShader: () => cx
    });
    var rx = Ox(42569);
    const Kx = "lodPixelShader",
      hx = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    rx.d.ShadersStore[Kx] || (rx.d.ShadersStore[Kx] = hx);
    const cx = {
      name: Kx,
      shader: hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);