export const id = 148;
export const ids = [148];
export const modules = {
  7836: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => yr
    });
    var pr = tr(1548),
      sr = tr(72),
      Kr = tr(120),
      Cr = tr(1746),
      br = tr(1371),
      kr = tr(375),
      Sr = tr(693);
    const Rr = new URL(br.j[kr.b.PRODUCTION]).origin;
    var Nr = tr(1423);

    function yr() {
      const rr = (0, Cr.x)();
      return (0, sr.useEffect)((() => {
        const Lr = Kr.currentUrl.getSearchParam("code");
        Kr.currentUrl.removeSearchParam("code"), null === Lr && (console.error("No authorization code found in the URL"), window.close());
        const tr = {
          type: `oauth_authentication_${rr.providerName}`,
          code: Lr
        };
        for (const rr of (sr = window.location.origin) === Rr ? [sr, `https://${Sr.c}`] : [sr]) {
          var pr;
          null === (pr = window.opener) || void 0 === pr || pr.postMessage(tr, rr)
        }
        var sr;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Nr.jsx)("div", {
        className: "AuthCallback",
        children: (0, Nr.jsx)(pr.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);