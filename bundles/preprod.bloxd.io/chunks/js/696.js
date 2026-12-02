export const id = 696;
export const ids = [696];
export const modules = {
  65982: (VV, XV, PV) => {
    function tV(VV, XV) {
      for (const PV of VV._frameGraph._tasks)
        if (PV?._config && PV._colorAttachment && (PV._config.rt === XV.scRT || PV._config.rst === XV.scRT)) return PV
    }

    function pV(VV, XV) {
      const PV = VV._renderingContexts[VV._renderingContexts.length - 1];
      if (!PV?._frameGraph) return;
      const pV = tV(XV, VV);
      if (!pV) return;
      if (1 === VV.msaaSamples) return void(pV._config.clr = !1);
      const fV = pV.enabled;
      pV._config.clr = !0, pV.enabled = !1, XV._beforeRender.unshift((() => {
        const XV = tV(PV, VV),
          IV = XV?._config.rst === VV.scRT && XV._config.rt._colorView;
        pV.enabled = !!IV && fV, pV._config.clr = !IV, IV && (pV._colorAttachment.view = IV)
      }))
    }
    PV.r(XV), PV.d(XV, {
      configureSwapchainOverlayScene: () => pV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);