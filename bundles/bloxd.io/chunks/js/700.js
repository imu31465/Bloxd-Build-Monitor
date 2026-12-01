export const id = 700;
export const ids = [700];
export const modules = {
  66170: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      lodPixelShader: () => Ne
    });
    var Be = Pe(42872);
    const fe = "lodPixelShader",
      Ee = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Be.d.ShadersStore[fe] || (Be.d.ShadersStore[fe] = Ee);
    const Ne = {
      name: fe,
      shader: Ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);