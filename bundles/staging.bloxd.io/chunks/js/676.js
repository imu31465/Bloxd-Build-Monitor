export const id = 676;
export const ids = [676];
export const modules = {
  65469: (xx, Hx, Ox) => {
    var rx;
    Ox.r(Hx), Ox.d(Hx, {
        ShaderLanguage: () => rx
      }),
      function(xx) {
        xx[xx.GLSL = 0] = "GLSL", xx[xx.WGSL = 1] = "WGSL"
      }(rx || (rx = {}))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);