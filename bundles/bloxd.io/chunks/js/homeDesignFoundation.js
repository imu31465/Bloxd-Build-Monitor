export const id = 47;
export const ids = [47];
export const modules = {
  12627: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      applyHomeDesignFoundation: () => dD
    });
    var kD = FD(1331);
    const sD = 400;
    let UD = 0;

    function xD(DD) {
      let JD = DD.state.location.pathname;
      DD.subscribe((DD => {
        DD.location.pathname !== JD && (JD = DD.location.pathname, UD = performance.now() + sD)
      })), document.addEventListener("click", (DD => {
        performance.now() < UD && (DD.preventDefault(), DD.stopPropagation())
      }), !0)
    }

    function dD(DD, JD, FD) {
      const sD = document.documentElement.classList;
      sD.add("HomeDesign", `HomeDesign-${DD}`, "phone" === JD ? "HomeDevicePhone" : "HomeDeviceTablet"), sD.toggle("HomeDesignNewMenus", kD.b), xD(FD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);