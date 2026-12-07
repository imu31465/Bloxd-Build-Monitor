export const id = 712;
export const ids = [712];
export const modules = {
  68033: (bb, Lb, Qb) => {
    var Yb;
    Qb.r(Lb), Qb.d(Lb, {
        ShaderLanguage: () => Yb
      }),
      function(bb) {
        bb[bb.GLSL = 0] = "GLSL", bb[bb.WGSL = 1] = "WGSL"
      }(Yb || (Yb = {}))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);