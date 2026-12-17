export const id = 193;
export const ids = [193];
export const modules = {
  10337: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => AU
    });
    var nU = eU(1985),
      FU = eU(70),
      OU = eU(123),
      pU = eU(2051),
      KU = eU(457),
      TU = eU(460),
      wU = eU(2534);
    const qU = new URL(KU.m[TU.b.PRODUCTION]).origin;
    var uU = eU(1435);

    function AU() {
      const UU = (0, pU.A)();
      return (0, FU.useEffect)((() => {
        const jU = OU.currentUrl.getSearchParam("code");
        OU.currentUrl.removeSearchParam("code"), null === jU && (console.error("No authorization code found in the URL"), window.close());
        const eU = {
          type: `oauth_authentication_${UU.providerName}`,
          code: jU
        };
        for (const UU of (FU = window.location.origin) === qU ? [FU, `https://${wU.d}`] : [FU]) {
          var nU;
          null === (nU = window.opener) || void 0 === nU || nU.postMessage(eU, UU)
        }
        var FU;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, uU.jsx)("div", {
        className: "AuthCallback",
        children: (0, uU.jsx)(nU.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);