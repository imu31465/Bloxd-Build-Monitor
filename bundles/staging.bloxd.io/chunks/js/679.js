export const id = 679;
export const ids = [679];
export const modules = {
  64984: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      for (const cJ of JJ._frameGraph._tasks)
        if (cJ?._config && cJ._colorAttachment && (cJ._config.rt === ZJ.scRT || cJ._config.rst === ZJ.scRT)) return cJ
    }

    function sJ(JJ, ZJ) {
      const cJ = JJ._renderingContexts[JJ._renderingContexts.length - 1];
      if (!cJ?._frameGraph) return;
      const sJ = eJ(ZJ, JJ);
      if (!sJ) return;
      if (1 === JJ.msaaSamples) return void(sJ._config.clr = !1);
      const nJ = sJ.enabled;
      sJ._config.clr = !0, sJ.enabled = !1, ZJ._beforeRender.unshift((() => {
        const ZJ = eJ(cJ, JJ),
          WJ = ZJ?._config.rst === JJ.scRT && ZJ._config.rt._colorView;
        sJ.enabled = !!WJ && nJ, sJ._config.clr = !WJ, WJ && (sJ._colorAttachment.view = WJ)
      }))
    }
    cJ.r(ZJ), cJ.d(ZJ, {
      configureSwapchainOverlayScene: () => sJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);