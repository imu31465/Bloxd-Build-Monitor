export const id = 686;
export const ids = [686];
export const modules = {
  65508: (rr, Lr, tr) => {
    var pr;
    tr.r(Lr), tr.d(Lr, {
        ShaderLanguage: () => pr
      }),
      function(rr) {
        rr[rr.GLSL = 0] = "GLSL", rr[rr.WGSL = 1] = "WGSL"
      }(pr || (pr = {}))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);