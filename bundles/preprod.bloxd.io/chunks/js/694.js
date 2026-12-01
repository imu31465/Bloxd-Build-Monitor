export const id = 694;
export const ids = [694];
export const modules = {
  65828: (FF, jF, pF) => {
    function HF(FF, jF) {
      for (const pF of FF._frameGraph._tasks)
        if (pF?._config && pF._colorAttachment && (pF._config.rt === jF.scRT || pF._config.rst === jF.scRT)) return pF
    }

    function oF(FF, jF) {
      const pF = FF._renderingContexts[FF._renderingContexts.length - 1];
      if (!pF?._frameGraph) return;
      const oF = HF(jF, FF);
      if (!oF) return;
      if (1 === FF.msaaSamples) return void(oF._config.clr = !1);
      const vF = oF.enabled;
      oF._config.clr = !0, oF.enabled = !1, jF._beforeRender.unshift((() => {
        const jF = HF(pF, FF),
          WF = jF?._config.rst === FF.scRT && jF._config.rt._colorView;
        oF.enabled = !!WF && vF, oF._config.clr = !WF, WF && (oF._colorAttachment.view = WF)
      }))
    }
    pF.r(jF), pF.d(jF, {
      configureSwapchainOverlayScene: () => oF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);