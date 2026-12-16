export const id = 49;
export const ids = [49];
export const modules = {
  38004: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      applyHomeDesignFoundation: () => pw
    });
    var Fw = Uw(1401);
    const Dw = 400;
    let uw = 0;

    function jw(ww) {
      let Pw = ww.state.location.pathname;
      ww.subscribe((ww => {
        ww.location.pathname !== Pw && (Pw = ww.location.pathname, uw = performance.now() + Dw)
      })), document.addEventListener("click", (ww => {
        performance.now() < uw && (ww.preventDefault(), ww.stopPropagation())
      }), !0)
    }

    function pw(ww, Pw, Uw) {
      const Dw = document.documentElement.classList;
      Dw.add("HomeDesign", `HomeDesign-${ww}`, "phone" === Pw ? "HomeDevicePhone" : "HomeDeviceTablet"), Dw.toggle("HomeDesignNewMenus", Fw.b), jw(Uw)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);