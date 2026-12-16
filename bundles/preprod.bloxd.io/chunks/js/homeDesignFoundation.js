export const id = 49;
export const ids = [49];
export const modules = {
  38329: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      applyHomeDesignFoundation: () => gI
    });
    var pI = iI(1432);
    const rI = 400;
    let mI = 0;

    function EI(II) {
      let JI = II.state.location.pathname;
      II.subscribe((II => {
        II.location.pathname !== JI && (JI = II.location.pathname, mI = performance.now() + rI)
      })), document.addEventListener("click", (II => {
        performance.now() < mI && (II.preventDefault(), II.stopPropagation())
      }), !0)
    }

    function gI(II, JI, iI) {
      const rI = document.documentElement.classList;
      rI.add("HomeDesign", `HomeDesign-${II}`, "phone" === JI ? "HomeDevicePhone" : "HomeDeviceTablet"), rI.toggle("HomeDesignNewMenus", pI.b), EI(iI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);