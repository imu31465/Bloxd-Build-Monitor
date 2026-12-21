export const id = 49;
export const ids = [49];
export const modules = {
  38592: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      applyHomeDesignFoundation: () => wk
    });
    const rk = 400;
    let Yk = 0;

    function Qk(kk) {
      let Rk = kk.state.location.pathname;
      kk.subscribe((kk => {
        kk.location.pathname !== Rk && (Rk = kk.location.pathname, Yk = performance.now() + rk)
      })), document.addEventListener("click", (kk => {
        performance.now() < Yk && (kk.preventDefault(), kk.stopPropagation())
      }), !0)
    }

    function wk(kk, Rk, jk) {
      document.documentElement.classList.add("HomeDesign", `HomeDesign-${kk}`, "phone" === Rk ? "HomeDevicePhone" : "HomeDeviceTablet"), Qk(jk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);