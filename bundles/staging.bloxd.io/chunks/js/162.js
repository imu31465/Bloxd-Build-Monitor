export const id = 162;
export const ids = [162];
export const modules = {
  8773: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Sr
    });
    var mr = or(1743),
      xr = or(68),
      Vr = or(113),
      Zr = or(1820),
      dr = or(405),
      Rr = or(412),
      gr = or(2181);
    const Xr = new URL(dr.q[Rr.d.PRODUCTION]).origin;
    var nr = or(1425);

    function Sr() {
      const rr = (0, Zr.q)();
      return (0, xr.useEffect)((() => {
        const Wr = Vr.currentUrl.getSearchParam("code");
        Vr.currentUrl.removeSearchParam("code"), null === Wr && (console.error("No authorization code found in the URL"), window.close());
        const or = {
          type: `oauth_authentication_${rr.providerName}`,
          code: Wr
        };
        for (const rr of (xr = window.location.origin) === Xr ? [xr, `https://${gr.d}`] : [xr]) {
          var mr;
          null === (mr = window.opener) || void 0 === mr || mr.postMessage(or, rr)
        }
        var xr;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, nr.jsx)("div", {
        className: "AuthCallback",
        children: (0, nr.jsx)(mr.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);