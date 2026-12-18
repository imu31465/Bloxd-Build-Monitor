export const id = 49;
export const ids = [49];
export const modules = {
  38392: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      applyHomeDesignFoundation: () => Ye
    });
    const Me = 400;
    let qe = 0;

    function ye(ee) {
      let Pe = ee.state.location.pathname;
      ee.subscribe((ee => {
        ee.location.pathname !== Pe && (Pe = ee.location.pathname, qe = performance.now() + Me)
      })), document.addEventListener("click", (ee => {
        performance.now() < qe && (ee.preventDefault(), ee.stopPropagation())
      }), !0)
    }

    function Ye(ee, Pe, Ne) {
      document.documentElement.classList.add("HomeDesign", `HomeDesign-${ee}`, "phone" === Pe ? "HomeDevicePhone" : "HomeDeviceTablet"), ye(Ne)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);