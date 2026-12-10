export const id = 162;
export const ids = [162];
export const modules = {
  8673: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => zf
    });
    var bf = If(1776),
      ef = If(77),
      Lf = If(109),
      nf = If(1853),
      Ef = If(433),
      af = If(440),
      df = If(2256);
    const sf = new URL(Ef.k[af.d.PRODUCTION]).origin;
    var Df = If(1474);

    function zf() {
      const ff = (0, nf.x)();
      return (0, ef.useEffect)((() => {
        const tf = Lf.currentUrl.getSearchParam("code");
        Lf.currentUrl.removeSearchParam("code"), null === tf && (console.error("No authorization code found in the URL"), window.close());
        const If = {
          type: `oauth_authentication_${ff.providerName}`,
          code: tf
        };
        for (const ff of (ef = window.location.origin) === sf ? [ef, `https://${df.c}`] : [ef]) {
          var bf;
          null === (bf = window.opener) || void 0 === bf || bf.postMessage(If, ff)
        }
        var ef;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Df.jsx)("div", {
        className: "AuthCallback",
        children: (0, Df.jsx)(bf.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);