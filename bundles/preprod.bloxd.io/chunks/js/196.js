export const id = 196;
export const ids = [196];
export const modules = {
  11093: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Vk
    });
    var Xk = Ck(2019),
      Sk = Ck(62),
      Tk = Ck(129),
      wk = Ck(2092),
      ik = Ck(2622),
      Gk = Ck(1402);

    function Vk() {
      const kk = (0, wk.F)();
      return (0, Sk.useEffect)((() => {
        const ek = Tk.currentUrl.getSearchParam("code");
        Tk.currentUrl.removeSearchParam("code"), null === ek && (console.error("No authorization code found in the URL"), window.close());
        const Ck = {
          type: `oauth_authentication_${kk.providerName}`,
          code: ek
        };
        for (const kk of (0, ik.e)(window.location.origin)) {
          var Xk;
          null === (Xk = window.opener) || void 0 === Xk || Xk.postMessage(Ck, kk)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [kk.providerName]), (0, Gk.jsx)("div", {
        className: "AuthCallback",
        children: (0, Gk.jsx)(Xk.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);