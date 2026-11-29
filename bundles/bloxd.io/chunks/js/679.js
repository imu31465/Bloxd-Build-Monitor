export const id = 679;
export const ids = [679];
export const modules = {
  64883: (XX, RX, CX) => {
    function fX(XX, RX) {
      for (const CX of XX._frameGraph._tasks)
        if (CX?._config && CX._colorAttachment && (CX._config.rt === RX.scRT || CX._config.rst === RX.scRT)) return CX
    }

    function aX(XX, RX) {
      const CX = XX._renderingContexts[XX._renderingContexts.length - 1];
      if (!CX?._frameGraph) return;
      const aX = fX(RX, XX);
      if (!aX) return;
      if (1 === XX.msaaSamples) return void(aX._config.clr = !1);
      const nX = aX.enabled;
      aX._config.clr = !0, aX.enabled = !1, RX._beforeRender.unshift((() => {
        const RX = fX(CX, XX),
          AX = RX?._config.rst === XX.scRT && RX._config.rt._colorView;
        aX.enabled = !!AX && nX, aX._config.clr = !AX, AX && (aX._colorAttachment.view = AX)
      }))
    }
    CX.r(RX), CX.d(RX, {
      configureSwapchainOverlayScene: () => aX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);