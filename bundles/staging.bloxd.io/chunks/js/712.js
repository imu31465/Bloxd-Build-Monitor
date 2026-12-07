export const id = 712;
export const ids = [712];
export const modules = {
  67618: (xx, px, gx) => {
    var Zx;
    gx.r(px), gx.d(px, {
        ShaderLanguage: () => Zx
      }),
      function(xx) {
        xx[xx.GLSL = 0] = "GLSL", xx[xx.WGSL = 1] = "WGSL"
      }(Zx || (Zx = {}))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);