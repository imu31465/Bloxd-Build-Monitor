export const id = 684;
export const ids = [684];
export const modules = {
  65160: (CC, DC, lC) => {
    function oC(CC, DC) {
      for (const lC of CC._frameGraph._tasks)
        if (lC?._config && lC._colorAttachment && (lC._config.rt === DC.scRT || lC._config.rst === DC.scRT)) return lC
    }

    function aC(CC, DC) {
      const lC = CC._renderingContexts[CC._renderingContexts.length - 1];
      if (!lC?._frameGraph) return;
      const aC = oC(DC, CC);
      if (!aC) return;
      if (1 === CC.msaaSamples) return void(aC._config.clr = !1);
      const PC = aC.enabled;
      aC._config.clr = !0, aC.enabled = !1, DC._beforeRender.unshift((() => {
        const DC = oC(lC, CC),
          AC = DC?._config.rst === CC.scRT && DC._config.rt._colorView;
        aC.enabled = !!AC && PC, aC._config.clr = !AC, AC && (aC._colorAttachment.view = AC)
      }))
    }
    lC.r(DC), lC.d(DC, {
      configureSwapchainOverlayScene: () => aC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);