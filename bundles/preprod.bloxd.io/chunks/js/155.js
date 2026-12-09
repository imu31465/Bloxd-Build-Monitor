export const id = 155;
export const ids = [155];
export const modules = {
  8933: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Tt
    });
    var Lt = ht(1771),
      Rt = ht(64),
      At = ht(111),
      bt = ht(1857),
      Ut = ht(421),
      Gt = ht(424),
      et = ht(1026);
    const kt = new URL(Ut.p[Gt.c.PRODUCTION]).origin;
    var mt = ht(1504);

    function Tt() {
      const tt = (0, bt.w)();
      return (0, Rt.useEffect)((() => {
        const pt = At.currentUrl.getSearchParam("code");
        At.currentUrl.removeSearchParam("code"), null === pt && (console.error("No authorization code found in the URL"), window.close());
        const ht = {
          type: `oauth_authentication_${tt.providerName}`,
          code: pt
        };
        for (const tt of (Rt = window.location.origin) === kt ? [Rt, `https://${et.e}`] : [Rt]) {
          var Lt;
          null === (Lt = window.opener) || void 0 === Lt || Lt.postMessage(ht, tt)
        }
        var Rt;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, mt.jsx)("div", {
        className: "AuthCallback",
        children: (0, mt.jsx)(Lt.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);