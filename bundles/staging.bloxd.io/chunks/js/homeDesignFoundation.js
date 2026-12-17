export const id = 49;
export const ids = [49];
export const modules = {
  38459: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      applyHomeDesignFoundation: () => IO
    });
    const TO = 400;
    let SO = 0;

    function HO(OO) {
      let DO = OO.state.location.pathname;
      OO.subscribe((OO => {
        OO.location.pathname !== DO && (DO = OO.location.pathname, SO = performance.now() + TO)
      })), document.addEventListener("click", (OO => {
        performance.now() < SO && (OO.preventDefault(), OO.stopPropagation())
      }), !0)
    }

    function IO(OO, DO, MO) {
      document.documentElement.classList.add("HomeDesign", `HomeDesign-${OO}`, "phone" === DO ? "HomeDevicePhone" : "HomeDeviceTablet"), HO(MO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);