export const id = 155;
export const ids = [155];
export const modules = {
  8570: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => ie
    });
    var le = je(1782),
      Me = je(69),
      ae = je(127),
      Re = je(1863),
      ne = je(436),
      Ye = je(439),
      re = je(1019);
    const oe = new URL(ne.k[Ye.d.PRODUCTION]).origin;
    var Ke = je(1515);

    function ie() {
      const ee = (0, Re.z)();
      return (0, Me.useEffect)((() => {
        const Qe = ae.currentUrl.getSearchParam("code");
        ae.currentUrl.removeSearchParam("code"), null === Qe && (console.error("No authorization code found in the URL"), window.close());
        const je = {
          type: `oauth_authentication_${ee.providerName}`,
          code: Qe
        };
        for (const ee of (Me = window.location.origin) === oe ? [Me, `https://${re.b}`] : [Me]) {
          var le;
          null === (le = window.opener) || void 0 === le || le.postMessage(je, ee)
        }
        var Me;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Ke.jsx)("div", {
        className: "AuthCallback",
        children: (0, Ke.jsx)(le.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);