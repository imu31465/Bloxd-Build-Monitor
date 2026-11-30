export const id = 684;
export const ids = [684];
export const modules = {
  65257: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      for (const fs of ss._frameGraph._tasks)
        if (fs?._config && fs._colorAttachment && (fs._config.rt === Qs.scRT || fs._config.rst === Qs.scRT)) return fs
    }

    function ws(ss, Qs) {
      const fs = ss._renderingContexts[ss._renderingContexts.length - 1];
      if (!fs?._frameGraph) return;
      const ws = Ts(Qs, ss);
      if (!ws) return;
      if (1 === ss.msaaSamples) return void(ws._config.clr = !1);
      const Ds = ws.enabled;
      ws._config.clr = !0, ws.enabled = !1, Qs._beforeRender.unshift((() => {
        const Qs = Ts(fs, ss),
          Ks = Qs?._config.rst === ss.scRT && Qs._config.rt._colorView;
        ws.enabled = !!Ks && Ds, ws._config.clr = !Ks, Ks && (ws._colorAttachment.view = Ks)
      }))
    }
    fs.r(Qs), fs.d(Qs, {
      configureSwapchainOverlayScene: () => ws
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);