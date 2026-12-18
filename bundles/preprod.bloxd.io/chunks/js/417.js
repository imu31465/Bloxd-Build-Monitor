export const id = 417;
export const ids = [417];
export const modules = {
  66685: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      lodPixelShader: () => Ye
    });
    var Me = Ne(42965);
    const qe = "lodPixelShader",
      ye = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Me.e.ShadersStore[qe] || (Me.e.ShadersStore[qe] = ye);
    const Ye = {
      name: qe,
      shader: ye
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);