export const id = 154;
export const ids = [154];
export const modules = {
  8552: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => wb
    });
    var Yb = Qb(1821),
      Vb = Qb(73),
      Hb = Qb(116),
      Sb = Qb(1905),
      rb = Qb(427),
      fb = Qb(430),
      mb = Qb(1050);
    const Ab = new URL(rb.p[fb.c.PRODUCTION]).origin;
    var Fb = Qb(1569);

    function wb() {
      const bb = (0, Sb.B)();
      return (0, Vb.useEffect)((() => {
        const Lb = Hb.currentUrl.getSearchParam("code");
        Hb.currentUrl.removeSearchParam("code"), null === Lb && (console.error("No authorization code found in the URL"), window.close());
        const Qb = {
          type: `oauth_authentication_${bb.providerName}`,
          code: Lb
        };
        for (const bb of (Vb = window.location.origin) === Ab ? [Vb, `https://${mb.b}`] : [Vb]) {
          var Yb;
          null === (Yb = window.opener) || void 0 === Yb || Yb.postMessage(Qb, bb)
        }
        var Vb;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Fb.jsx)("div", {
        className: "AuthCallback",
        children: (0, Fb.jsx)(Yb.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);