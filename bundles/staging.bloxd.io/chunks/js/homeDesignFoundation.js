export const id = 49;
export const ids = [49];
export const modules = {
  38862: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      applyHomeDesignFoundation: () => pU
    });
    const nU = 400;
    let FU = 0;

    function OU(UU) {
      let jU = UU.state.location.pathname;
      UU.subscribe((UU => {
        UU.location.pathname !== jU && (jU = UU.location.pathname, FU = performance.now() + nU)
      })), document.addEventListener("click", (UU => {
        performance.now() < FU && (UU.preventDefault(), UU.stopPropagation())
      }), !0)
    }

    function pU(UU, jU, eU) {
      document.documentElement.classList.add("HomeDesign", `HomeDesign-${UU}`, "phone" === jU ? "HomeDevicePhone" : "HomeDeviceTablet"), OU(eU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);