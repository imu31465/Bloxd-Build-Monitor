export const id = 183;
export const ids = [183];
export const modules = {
  9570: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => ew
    });
    var Fw = Uw(1951),
      Dw = Uw(76),
      uw = Uw(142),
      jw = Uw(2030),
      pw = Uw(457),
      ow = Uw(459),
      Lw = Uw(2464);
    const Kw = new URL(pw.n[ow.c.PRODUCTION]).origin;
    var tw = Uw(1428);

    function ew() {
      const ww = (0, jw.A)();
      return (0, Dw.useEffect)((() => {
        const Pw = uw.currentUrl.getSearchParam("code");
        uw.currentUrl.removeSearchParam("code"), null === Pw && (console.error("No authorization code found in the URL"), window.close());
        const Uw = {
          type: `oauth_authentication_${ww.providerName}`,
          code: Pw
        };
        for (const ww of (Dw = window.location.origin) === Kw ? [Dw, `https://${Lw.e}`] : [Dw]) {
          var Fw;
          null === (Fw = window.opener) || void 0 === Fw || Fw.postMessage(Uw, ww)
        }
        var Dw;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, tw.jsx)("div", {
        className: "AuthCallback",
        children: (0, tw.jsx)(Fw.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);