export const id = 714;
export const ids = [714];
export const modules = {
  67194: (II, RI, sI) => {
    function WI(II, RI) {
      for (const sI of II._frameGraph._tasks)
        if (sI?._config && sI._colorAttachment && (sI._config.rt === RI.scRT || sI._config.rst === RI.scRT)) return sI
    }

    function QI(II, RI) {
      const sI = II._renderingContexts[II._renderingContexts.length - 1];
      if (!sI?._frameGraph) return;
      const QI = WI(RI, II);
      if (!QI) return;
      if (1 === II.msaaSamples) return void(QI._config.clr = !1);
      const TI = QI.enabled;
      QI._config.clr = !0, QI.enabled = !1, RI._beforeRender.unshift((() => {
        const RI = WI(sI, II),
          eI = RI?._config.rst === II.scRT && RI._config.rt._colorView;
        QI.enabled = !!eI && TI, QI._config.clr = !eI, eI && (QI._colorAttachment.view = eI)
      }))
    }
    sI.r(RI), sI.d(RI, {
      configureSwapchainOverlayScene: () => QI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);