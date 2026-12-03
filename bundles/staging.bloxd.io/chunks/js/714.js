export const id = 714;
export const ids = [714];
export const modules = {
  67437: (UU, uU, FU) => {
    function tU(UU, uU) {
      for (const FU of UU._frameGraph._tasks)
        if (FU?._config && FU._colorAttachment && (FU._config.rt === uU.scRT || FU._config.rst === uU.scRT)) return FU
    }

    function aU(UU, uU) {
      const FU = UU._renderingContexts[UU._renderingContexts.length - 1];
      if (!FU?._frameGraph) return;
      const aU = tU(uU, UU);
      if (!aU) return;
      if (1 === UU.msaaSamples) return void(aU._config.clr = !1);
      const gU = aU.enabled;
      aU._config.clr = !0, aU.enabled = !1, uU._beforeRender.unshift((() => {
        const uU = tU(FU, UU),
          pU = uU?._config.rst === UU.scRT && uU._config.rt._colorView;
        aU.enabled = !!pU && gU, aU._config.clr = !pU, pU && (aU._colorAttachment.view = pU)
      }))
    }
    FU.r(uU), FU.d(uU, {
      configureSwapchainOverlayScene: () => aU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);